/** Search Engine: названия, франшизы, персонажи, люди, год и внешние идентификаторы. */
import * as tmdb from '../data/tmdb.js'
import * as wikidata from '../data/wikidata.js'
import * as catalog from '../data/catalog.js'
import { report } from '../core/errors.js'
import { yearOf } from '../core/util.js'

/** Разобрать запрос. Чистая функция: проверяется тестами. */
export function parseQuery(text){
    const query = (text || '').trim().replace(/\s+/g, ' ')
    let match

    if((match = /(?:^|\/)(tt\d{6,10})(?:\/|\?|$)/.exec(query))) return { kind: 'imdb', id: match[1] }
    if((match = /themoviedb\.org\/(movie|tv)\/(\d+)/.exec(query))) return { kind: 'tmdb', type: match[1], id: match[2] }
    if((match = /^(movie|tv|фильм|сериал)\s*[:#\/ ]\s*(\d+)$/i.exec(query))) return { kind: 'tmdb', type: /^(tv|сериал)$/i.test(match[1]) ? 'tv' : 'movie', id: match[2] }
    if((match = /^tmdb\s*[:#\/ ]\s*(\d+)$/i.exec(query))) return { kind: 'tmdb', type: '', id: match[1] }
    if((match = /^tvdb\s*[:#\/ ]\s*(\d+)$/i.exec(query))) return { kind: 'tvdb', id: match[1] }
    if((match = /^(Q\d+)$/i.exec(query))) return { kind: 'wikidata', id: match[1].toUpperCase() }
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

export function search(text, lang){
    const query = parseQuery(text)
    const out = empty()

    if(query.kind === 'imdb' || query.kind === 'tvdb') return tmdb.findExternal(query.id, query.kind + '_id').then((works) => split(works, out))

    if(query.kind === 'tmdb'){
        const types = query.type ? [query.type] : ['movie', 'tv']
        return Promise.all(types.map((type) => quiet(tmdb.work(type, query.id), null))).then((works) => split(works.filter(Boolean).map(asBrief), out))
    }

    if(query.kind === 'wikidata') return wikidata.groupInfo(query.id, lang).then((info) => {
        out.groups.push({ scope: 'q:' + query.id, title: info.title })
        return out
    })

    if(query.kind === 'text' && query.text.length < 2) return Promise.resolve(out)

    const jobs = [
        quiet(tmdb.search(query.full || query.text), { works: [], people: [] }),
        query.kind === 'year' ? Promise.resolve({ groups: [], characters: [] }) : quiet(wikidata.searchEntities(query.text, lang), { groups: [], characters: [] }),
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

        const covered = catalog.all().reduce((list, universe) => list.concat(universe.wd), [])
        const names = local.reduce((list, universe) => list.concat([universe.title.ru, universe.title.en], universe.alias || []), []).map((name) => name.toLowerCase())

        found[1].groups.forEach((group) => {
            // «Вселенная Гарри Поттера» рядом с проверенным порядком по Гарри Поттеру только запутает
            const twin = names.some((name) => group.title.toLowerCase().indexOf(name) >= 0)
            if(covered.indexOf(group.q) < 0 && !twin) out.groups.push({ scope: 'q:' + group.q, title: group.title, descr: group.descr, size: group.size })
        })

        out.characters = found[1].characters.slice(0, 12)
        out.people = found[0].people.filter((person) => person.popularity > 0.5).slice(0, 12)

        return out
    })
}
