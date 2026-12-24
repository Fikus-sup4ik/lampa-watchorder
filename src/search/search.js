/** Search Engine: названия, франшизы, персонажи, люди, год и внешние идентификаторы. */
import * as tmdb from '../data/tmdb.js'
import * as catalog from '../data/catalog.js'
import { report } from '../core/errors.js'
import { stem } from '../data/people.js'
import { parseRef, pool, uniq, yearOf } from '../core/util.js'

/** Разобрать запрос. Чистая функция: проверяется тестами. */
export function parseQuery(text){
    const query = (text || '').trim().replace(/\s+/g, ' ')
    let match

    if((match = /(?:^|\/)(tt\d{6,10})(?:\/|\?|$)/.exec(query))) return { kind: 'imdb', id: match[1] }
    if((match = /themoviedb\.org\/(movie|tv)\/(\d+)/.exec(query))) return { kind: 'tmdb', type: match[1], id: match[2] }
    if((match = /^(movie|tv|фильм|сериал)\s*[:#\/ ]\s*(\d+)$/i.exec(query))) return { kind: 'tmdb', type: /^(tv|сериал)$/i.test(match[1]) ? 'tv' : 'movie', id: match[2] }
    if((match = /^tmdb\s*[:#\/ ]\s*(\d+)$/i.exec(query))) return { kind: 'tmdb', type: '', id: match[1] }
    if((match = /^tvdb\s*[:#\/ ]\s*(\d+)$/i.exec(query))) return { kind: 'tvdb', id: match[1] }
    if((match = /^((?:19|20)\d{2})$/.exec(query))) return { kind: 'year', year: parseInt(match[1], 10), text: query }
    if((match = /^(.+?)[\s(]+((?:19|20)\d{2})\)?$/.exec(query))) return { kind: 'text', text: match[1].trim(), year: parseInt(match[2], 10), full: query }

    return { kind: 'text', text: query }
}

const empty = () => ({ groups: [], movies: [], tv: [], characters: [], people: [] })
const quiet = (promise, value) => promise.catch((error) => { report('search', error); return value })

function split(works, out){
    works.forEach((work) => out[work.type === 'tv' ? 'tv' : 'movies'].push(work))
    return out
}

const asBrief = (work) => ({ ref: work.ref, type: work.type, id: work.id, title: work.title, original: work.original, date: work.date, poster: work.poster, backdrop: work.backdrop, votes: work.votes, popularity: 0 })

/** Играл ли человек героя с таким именем. Сравниваем целиком: «Batman» — не «Batman Fan». */
export const plays = (roles, name) => (roles || []).some((role) => role.toLowerCase() === name.toLowerCase())

/**
 * Поиска по персонажам у TMDB нет, зато есть роли. Смотрим, кто играет героя в найденных фильмах,
 * а список персонажа собираем из фильмографий этих актёров.
 */
function heroes(text, works, collections){
    const query = text.toLowerCase()
    // Роли в TMDB записаны латиницей: «Бэтмен» узнаём по оригинальному названию
    const names = /[a-z]/i.test(text) ? [text] : works.filter((work) => stem(work.title) === query).map((work) => stem(work.original))
        .concat(collections.filter((item) => stem(item.title) === query).map((item) => stem(item.original)))
    const wanted = uniq(names).filter((name) => /[a-z]/i.test(name)).slice(0, 3)
    if(!wanted.length || !works.length) return Promise.resolve([])

    // В серии о герое его играли разные люди: берём фильмы равномерно по всей её длине
    const saga = collections.filter((item) => stem(item.title) === query || stem(item.original) === query)[0]
    const parts = saga ? tmdb.collection(saga.id).then((collection) => {
        const refs = collection.parts.filter((part) => part.date).map((part) => part.ref)
        const step = Math.max(1, refs.length / 8)
        return refs.filter((ref, index) => Math.floor(index / step) !== Math.floor((index - 1) / step))
    }).catch(() => []) : Promise.resolve([])

    return parts.then((refs) => pool(uniq(refs.concat(works.slice(0, 8).map((work) => work.ref))), 6, (ref) => {
        const id = parseRef(ref)
        return tmdb.work(id.type, id.id)
    })).then((full) => {
        return wanted.map((name) => {
            const actors = []
            full.filter(Boolean).forEach((work) => work.cast.forEach((person) => {
                if(person.o < 12 && plays(person.c, name) && actors.indexOf(person.p) < 0) actors.push(person.p)
            }))
            const role = name.replace(/(^|[\s-])[a-z]/g, (letter) => letter.toUpperCase())
            return { id: actors.slice(0, 8).join(','), actors: Math.min(actors.length, 8), role: role, title: text }
        }).filter((item) => item.actors).slice(0, 1)
    })
}

/** Все произведения, где эти актёры играют героя. */
export function worksOfHero(ids, role){
    return pool(ids.split(','), 4, (id) => tmdb.person(id)).then((lists) => {
        const seen = {}
        const known = lists.filter(Boolean)
        if(!known.length) throw new Error('credits')
        return known.reduce((all, list) => all.concat(list), []).filter((work) => {
            if(seen[work.ref] || !plays(work.roles, role)) return false
            return seen[work.ref] = true
        })
    })
}

export function search(text){
    const query = parseQuery(text)
    const out = empty()

    if(query.kind === 'imdb' || query.kind === 'tvdb') return tmdb.findExternal(query.id, query.kind + '_id').then((works) => split(works, out))

    if(query.kind === 'tmdb'){
        const types = query.type ? [query.type] : ['movie', 'tv']
        return Promise.all(types.map((type) => quiet(tmdb.work(type, query.id), null))).then((works) => split(works.filter(Boolean).map(asBrief), out))
    }

    if(query.kind === 'text' && query.text.length < 2) return Promise.resolve(out)

    const jobs = [
        quiet(tmdb.search(query.full || query.text), { works: [], people: [] }),
        query.kind === 'year' ? Promise.resolve([]) : quiet(tmdb.searchCollections(query.text), []),
        query.kind === 'year' ? quiet(tmdb.byYear('movie', query.year), []) : query.year ? quiet(tmdb.searchTyped('movie', query.text, query.year), []) : Promise.resolve([]),
        query.kind === 'year' ? quiet(tmdb.byYear('tv', query.year), []) : query.year ? quiet(tmdb.searchTyped('tv', query.text, query.year), []) : Promise.resolve([])
    ]

    return catalog.ready().then(() => Promise.all(jobs)).then((found) => {
        const seen = {}
        const works = found[2].concat(found[3], found[0].works).filter((work) => {
            if(seen[work.ref] || (query.kind === 'text' && query.year && Math.abs(yearOf(work.date) - query.year) > 1)) return false
            return seen[work.ref] = true
        })

        split(works, out)

        const local = query.kind === 'text' ? catalog.searchLocal(query.text) : []
        out.groups = local.map((universe) => ({ scope: 'c:' + universe.id, title: catalog.title(universe), size: Object.keys(universe.items).length }))

        const names = local.reduce((list, universe) => list.concat([universe.title.ru, universe.title.en], universe.alias || []), []).map((name) => name.toLowerCase())

        found[1].slice(0, 12).forEach((item) => {
            // Коллекция «Гарри Поттер» рядом с готовым порядком по Гарри Поттеру только запутает
            const twin = names.some((name) => item.title.toLowerCase().indexOf(name) >= 0)
            if(!twin) out.groups.push({ scope: 'k:' + item.id, title: item.title, backdrop: item.backdrop })
        })

        out.people = found[0].people.filter((person) => person.popularity > 0.5).slice(0, 12)
        if(query.kind !== 'text') return out

        return quiet(heroes(query.text, works, found[1]), []).then((list) => {
            out.characters = list
            return out
        })
    })
}
