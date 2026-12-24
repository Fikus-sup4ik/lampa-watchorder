/**
 * Сборка вселенной вокруг произведения: кто участвует, откуда это известно, какие есть варианты.
 * Недоступный источник не ломает ответ, а превращается в предупреждение.
 */
import * as tmdb from '../data/tmdb.js'
import * as people from '../data/people.js'
import * as catalog from '../data/catalog.js'
import { Universe, isJunkWork } from './relations.js'
import { sharedCharacters } from './characters.js'
import { byDate, intersects, parseRef, pool, today, uniq } from '../core/util.js'
import { report } from '../core/errors.js'

const HARD_LIMIT = 120
// Дольше списки зрителей не ждём: порядок покажем и без них, а ответ пригодится в следующий раз
const PATIENCE = 9000

/** Сбой источника отмечаем, отсутствие записи (404) — нет: такого произведения просто больше не существует. */
function note(error, warnings){
    if(error.status !== 404 && warnings.indexOf('partial') < 0) warnings.push('partial')
    throw error
}

const within = (promise, ms) => Promise.race([promise, new Promise((done, fail) => setTimeout(() => fail(new Error('slow')), ms))])

/** Какие круги произведений предложить зрителю. Первый используется по умолчанию. */
export function buildScopes(target, curated){
    const scopes = []

    // Кроссовер вроде «Чужого против Хищника» везде гость — тогда на равных все вселенные, где он записан
    const home = curated.filter((universe) => !universe.items[target.ref].b)
    const equal = home.length ? home : curated

    curated.forEach((universe) => scopes.push({ id: 'c:' + universe.id, main: equal.indexOf(universe) >= 0, title: catalog.title(universe), size: Object.keys(universe.items).length }))

    if(target.collection){
        if(!curated.length) scopes.push({ id: 'r:' + target.ref, title: target.collection.name })
        scopes.push({ id: 'k:' + target.collection.id, title: target.collection.name, collections: [target.collection.id] })
    }

    return scopes
}

const sameDirector = (a, b) => intersects(a.directors, b.directors)

/** Произведения с тем же названием: так находятся сериалы, приквелы и продолжения вне коллекций. */
function byTitle(target){
    const base = people.stem(target.original)
    if(base.length < 3) return Promise.resolve([])

    return Promise.all([tmdb.searchTyped('movie', base), tmdb.searchTyped('tv', base)]).then((found) => {
        const near = found[0].concat(found[1]).filter((item) => item.ref !== target.ref && item.votes >= 10 && item.original.toLowerCase().indexOf(base) === 0).slice(0, 8)
        return pool(near, 4, (item) => tmdb.work(item.type, item.id))
    }).then((works) => works.filter((work) => work && (sharedCharacters(work, target).length || sameDirector(work, target))))
}

/**
 * @param {{ref?:string, scope?:string}} request
 * @param {{onStep?:function(number, number), choose?:function(Array):Promise<string>}} hooks
 *   choose спрашивает зрителя, если произведение на равных входит в несколько вселенных
 */
export function resolve(request, hooks){
    const onStep = hooks && hooks.onStep
    const choose = hooks && hooks.choose
    const warnings = []
    const start = request.ref ? parseRef(request.ref) : null
    // Группы Wikidata из старых версий плагина больше не открываются: собираем вселенную заново от произведения
    const wanted = /^q:/.test(request.scope || '') ? '' : request.scope

    return catalog.ready().then(() => start ? tmdb.work(start.type, start.id) : null).then((target) => {
        const scopes = target ? buildScopes(target, catalog.find(target)) : []
        const equal = scopes.filter((scope) => scope.main)
        const asked = !wanted && equal.length > 1 && choose ? choose(equal) : Promise.resolve(wanted)

        return asked.then((id) => {
            const scope = id ? scopes.filter((item) => item.id === id)[0] || { id: id, title: '' } : scopes[0]
            if(!scope && !target) throw new Error('nothing to resolve')

            return expand(scope, target, warnings, onStep).then((universe) => ({
                target: target,
                scopes: scopes,
                scope: scope || null,
                universe: universe,
                warnings: warnings
            }))
        })
    })
}

function expand(scope, target, warnings, onStep){
    const kind = scope ? scope.id.charAt(0) : ''
    const value = scope ? scope.id.slice(2) : ''
    const curated = kind === 'c' ? catalog.byId(value) : null

    if(kind === 'c' && !curated) return Promise.reject(new Error('unknown universe ' + value))

    const collections = curated ? (curated.collections || []).slice() : kind === 'k' ? [value] : []
    if(target && target.collection && !curated && kind !== 'k') collections.push(target.collection.id)

    const skip = curated ? curated.exclude || [] : []
    const works = {}
    const info = { title: curated ? catalog.title(curated) : scope ? scope.title : '', overview: curated ? catalog.about(curated) : '', backdrop: '' }

    // Без списка серии нельзя обещать, что смотреть заранее нечего, поэтому сбой здесь виден зрителю
    const collectionOf = (id) => tmdb.collection(id).catch((error) => note(error, warnings))

    const load = (refs) => {
        const from = Object.keys(works).length
        return pool(uniq(refs).filter((ref) => !works[ref] && skip.indexOf(ref) < 0).slice(0, HARD_LIMIT), 6, (ref) => {
            const id = parseRef(ref)
            return tmdb.work(id.type, id.id).catch((error) => note(error, warnings))
        }, (done, all) => onStep && onStep(from + done, from + all)).then((list) => list.filter(Boolean))
    }
    const add = (list) => list.forEach((work) => { works[work.ref] = work })

    if(target) works[target.ref] = target

    let lists = curated ? people.prepared(curated) : []

    return pool(uniq(collections), 3, collectionOf).then((found) => {
        let refs = curated ? Object.keys(curated.items).concat(newcomers(curated, lists)) : []

        found.filter(Boolean).forEach((collection) => {
            // Анонсы без даты в порядок просмотра не ставим
            refs = refs.concat(collection.parts.filter((part) => part.date).map((part) => part.ref))
            if(!info.title) info.title = collection.title
            if(!info.overview) info.overview = collection.overview
            if(!info.backdrop) info.backdrop = collection.backdrop
        })

        return load(refs)
    }).then(add).then(() => {
        if(curated) return addCollections()
        const title = target && kind !== 'k' ? byTitle(target).catch((error) => { report('resolve.title', error); return [] }) : Promise.resolve([])
        return title.then(add).then(complete).then(askPeople).then(complete)
    }).then(() => {
        Object.keys(works).forEach((ref) => {
            const listed = curated && curated.items[ref]
            const lost = !works[ref].date && !listed
            if(!listed && !(target && target.ref === ref) && (lost || isJunkWork(works[ref]))) delete works[ref]
        })

        const universe = new Universe({ id: scope ? scope.id : '', title: info.title, works: works, lists: lists, curated: curated })

        universe.overview = info.overview
        universe.backdrop = info.backdrop || cover(works, target)

        return universe
    })

    /** Части, вышедшие после правки базы, добираем из коллекций TMDB, где уже есть двое участников. */
    function addCollections(){
        const seen = {}
        Object.keys(works).forEach((ref) => {
            const collection = works[ref].collection
            // Гость из соседней вселенной не должен приводить за собой всю свою серию
            const guest = curated.items[ref] && curated.items[ref].b
            if(collection && !guest) seen[collection.id] = (seen[collection.id] || 0) + 1
        })
        const extra = Object.keys(seen).filter((id) => seen[id] > 1 && collections.map(String).indexOf(id) < 0).slice(0, 8)

        return pool(extra, 4, collectionOf).then((found) => load(found.filter(Boolean).reduce((refs, collection) => refs.concat(collection.parts.filter((part) => part.date).map((part) => part.ref)), []))).then(add)
    }

    /** Если нашлась одна часть серии, нужна вся серия: порядок с пропусками хуже, чем никакого. */
    function complete(){
        const found = uniq(Object.keys(works).filter((ref) => works[ref].collection && works[ref] !== target).map((ref) => String(works[ref].collection.id)))
        const extra = found.filter((id) => collections.map(String).indexOf(id) < 0).slice(0, 6)
        extra.forEach((id) => collections.push(id))

        return pool(extra, 3, collectionOf).then((list) => load(list.filter(Boolean).reduce((refs, collection) => refs.concat(collection.parts.filter((part) => part.date).map((part) => part.ref)), []))).then(add)
    }

    /** Кого зрители ставят рядом с этими произведениями и в каком порядке. */
    function askPeople(){
        const family = Object.keys(works).map((ref) => works[ref])
        const name = people.commonName(family.map((work) => work.original))
        const stems = uniq([info.title, name].concat(target ? [target.original, target.title] : []).map(people.stem)).filter(Boolean)

        // Короткометражки и анонсы лежат в случайных подборках. Из остальных к нужным спискам быстрее ведут редкие
        const full = family.filter((work) => work.date && work.date <= today() && !(work.type === 'movie' && work.runtime < 60))
        const seeds = (full.length ? full : family).sort((a, b) => a.votes - b.votes).map((work) => work.ref)

        return within(people.gather(uniq((target ? [target.ref] : []).concat(seeds)), stems), PATIENCE).catch((error) => {
            report('resolve.people', error)
            warnings.push('people')
            return []
        }).then((found) => {
            // Список о чём-то своём, где наши фильмы попались случайно, голоса не имеет
            lists = found.filter((list) => {
                const own = list.order.filter((ref) => works[ref]).length
                return own > 1 && own / list.order.length >= 0.5 || list.named && own >= Math.max(2, seeds.length / 2)
            })
            const votes = people.votes(lists)
            const often = Object.keys(votes).filter((ref) => !works[ref] && votes[ref] > 1).sort((a, b) => votes[b] - votes[a]).slice(0, 14)

            return load(often).then((candidates) => candidates.forEach((work) => {
                // Соседство — лишь повод проверить: нужны общие герои, общее название или согласие заметной доли зрителей
                const near = family.some((own) => sharedCharacters(own, work).length) || name && people.mentions(work.original, name)
                if(near || votes[work.ref] > 2 && votes[work.ref] >= lists.length * 0.4) works[work.ref] = work
            }))
        })
    }
}

/** Новинки, которых ещё нет в базе, но которые зрители уже внесли в свои списки. */
function newcomers(curated, lists){
    const votes = people.votes(lists)
    const need = Math.max(3, lists.length * 0.3)
    return Object.keys(votes).filter((ref) => !curated.items[ref] && votes[ref] >= need)
}

/** Фон вселенной — кадр самого известного произведения. */
function cover(works, target){
    if(target && target.backdrop) return target.backdrop
    const list = Object.keys(works).map((ref) => works[ref]).filter((work) => work.backdrop)
    list.sort((a, b) => b.votes - a.votes || byDate(a.date, b.date))
    return list.length ? list[0].backdrop : ''
}
