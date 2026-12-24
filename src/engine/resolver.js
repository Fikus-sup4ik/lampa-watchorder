/**
 * Сборка вселенной вокруг произведения: кто участвует, откуда это известно, какие есть варианты.
 * Недоступный источник не ломает ответ, а превращается в предупреждение.
 */
import * as tmdb from '../data/tmdb.js'
import * as wikidata from '../data/wikidata.js'
import * as catalog from '../data/catalog.js'
import { Universe, isJunkMember, isJunkWork } from './relations.js'
import { sharedCharacters } from './characters.js'
import { parseRef, pool, uniq, byDate } from '../core/util.js'
import { report } from '../core/errors.js'

const AUTO_LIMIT = 60
const HARD_LIMIT = 120

const language = () => {
    const code = Lampa.Storage.get('language', 'ru')
    return typeof code === 'string' && /^[a-z]{2}$/.test(code) ? code : 'en'
}

const soft = (promise, name, warnings, empty) => promise.catch((error) => {
    report('resolve.' + name, error)
    if(warnings.indexOf(name) < 0) warnings.push(name)
    return empty
})

/** Не ждать дольше ms. Ответ всё равно дойдёт до кэша и пригодится в следующий раз. */
const within = (promise, ms) => ms ? Promise.race([promise, new Promise((done, fail) => setTimeout(() => fail(new Error('slow')), ms))]) : promise

// Проверенная вселенная полна и без Wikidata: из-за медленных ответов не задерживаем зрителя дольше этого
const PATIENCE = 6000

/** Общий запас времени на все запросы к Wikidata: сколько осталось. */
function countdown(){
    const started = Date.now()
    return () => Math.max(500, PATIENCE - (Date.now() - started))
}

/** Сбой источника отмечаем, отсутствие записи (404) — нет: такого произведения просто больше не существует. */
function note(error, warnings){
    if(error.status !== 404 && warnings.indexOf('partial') < 0) warnings.push('partial')
    throw error
}

/** Какие круги произведений предложить пользователю. Первый используется по умолчанию. */
export function buildScopes(target, context, curated){
    const scopes = []
    const groups = context ? context.groups.filter((group) => group.size > 1) : []

    // Кроссовер вроде «Чужого против Хищника» везде гость — тогда на равных все вселенные, где он записан
    const listed = curated.filter((universe) => target && universe.items[target.ref])
    const home = listed.filter((universe) => !universe.items[target.ref].b)
    const equal = home.length ? home : listed

    curated.forEach((universe) => scopes.push({ id: 'c:' + universe.id, main: equal.indexOf(universe) >= 0, title: catalog.title(universe), size: Object.keys(universe.items).length }))

    const taken = []
    curated.forEach((universe) => universe.wd.forEach((q) => taken.push(q)))

    // Объединяем группы от самой тесной к широкой, пока круг остаётся обозримым
    const near = []
    let total = 0
    groups.slice().sort((a, b) => a.size - b.size).forEach((group) => {
        if(total + group.size <= AUTO_LIMIT || !near.length && group.size <= HARD_LIMIT){
            near.push(group.q)
            total += group.size
        }
    })

    if(!curated.length && target && (near.length || target.collection)){
        const widest = groups.filter((group) => near.indexOf(group.q) >= 0).sort((a, b) => b.size - a.size)[0]
        scopes.push({ id: 'r:' + target.ref, title: widest ? widest.title : target.collection.name, qids: near, size: total })
    }

    groups.slice().sort((a, b) => b.size - a.size).forEach((group) => {
        if(taken.indexOf(group.q) >= 0 || group.size > HARD_LIMIT) return
        if(scopes.some((scope) => scope.size === group.size && scope.title === group.title)) return
        scopes.push({ id: 'q:' + group.q, title: group.title, size: group.size, qids: [group.q] })
    })

    if(target && target.collection) scopes.push({ id: 'k:' + target.collection.id, title: target.collection.name, collections: [target.collection.id] })

    return scopes
}

/** Однофамильцы в каталоге TMDB: последний шанс, когда ни одна база не знает о связях. */
function byTitle(target){
    const base = target.original.split(/\s*[:–—]\s*|\s+-\s+/)[0].trim()
    if(base.length < 4) return Promise.resolve([])

    return Promise.all([tmdb.searchTyped('movie', base), tmdb.searchTyped('tv', base)]).then((found) => {
        const near = found[0].concat(found[1]).filter((item) => item.ref !== target.ref && item.votes >= 10 && item.original.toLowerCase().indexOf(base.toLowerCase()) === 0).slice(0, 8)
        return pool(near, 4, (item) => tmdb.work(item.type, item.id))
    }).then((works) => works.filter((work) => work && sharedCharacters(work, target).length))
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
    const lang = language()
    const start = request.ref ? parseRef(request.ref) : null

    return catalog.ready().then(() => start ? tmdb.work(start.type, start.id) : null).then((target) => {
        const listed = catalog.find(target, null).length > 0
        let left = countdown()
        const contextRequest = target ? soft(within(wikidata.context(target.type, target.id, target.wikidata, lang), listed && left()), 'wikidata', warnings, null) : Promise.resolve(null)

        return contextRequest.then((context) => {
            const curated = catalog.find(target, context)
            const scopes = target ? buildScopes(target, context, curated) : []
            const equal = scopes.filter((scope) => scope.main)
            const asked = !request.scope && equal.length > 1 && choose ? choose(equal).then((id) => {
                left = countdown()
                return id
            }) : Promise.resolve(request.scope)

            return asked.then((id) => {
                const scope = id ? scopes.filter((item) => item.id === id)[0] || { id: id, title: '' } : scopes[0]

                return expand(scope, target, context, warnings, lang, onStep, left).then((universe) => ({
                    target: target,
                    scopes: scopes,
                    scope: scope || null,
                    universe: universe,
                    warnings: warnings
                }))
            })
        })
    })
}

function expand(scope, target, context, warnings, lang, onStep, left){
    const kind = scope ? scope.id.charAt(0) : ''
    const value = scope ? scope.id.slice(2) : ''
    const curated = kind === 'c' ? catalog.byId(value) : null

    if(kind === 'c' && !curated) return Promise.reject(new Error('unknown universe ' + value))

    const qids = curated ? curated.wd : kind === 'q' ? [value] : scope && scope.qids || []
    const collections = curated ? curated.collections || [] : kind === 'k' ? [value] : scope && scope.collections || []
    if(target && target.collection && !curated && kind !== 'q') collections.push(target.collection.id)

    const members = {}
    const works = {}
    let info = { title: curated ? catalog.title(curated) : scope ? scope.title : '', overview: curated ? catalog.about(curated) : '', backdrop: '' }

    const load = (refs, from) => pool(refs.filter((ref) => !works[ref]), 6, (ref) => {
        const id = parseRef(ref)
        return tmdb.work(id.type, id.id).catch((error) => note(error, warnings))
    }, (done, all) => onStep && onStep((from || 0) + done, (from || 0) + all)).then((list) => {
        list.forEach((work) => { if(work) works[work.ref] = work })
    })

    // Без списка серии нельзя обещать, что смотреть заранее нечего, поэтому сбой здесь тоже виден зрителю
    const collectionOf = (id) => tmdb.collection(id).catch((error) => note(error, warnings))

    // Состав проверенной вселенной известен заранее: грузим карточки, не дожидаясь Wikidata
    const early = curated ? load(Object.keys(curated.items)) : Promise.resolve()

    const membersRequest = qids.length ? soft(within(wikidata.members(qids), curated && left()), 'wikidata', warnings, []) : Promise.resolve([])
    const edgesRequest = membersRequest.then((list) => soft(within(wikidata.edges(list), curated && left()), 'edges', warnings, []))
    const collectionRequest = pool(uniq(collections), 3, collectionOf)
    const titleRequest = !info.title && kind === 'q' ? soft(wikidata.groupInfo(value, lang), 'wikidata', warnings, null) : Promise.resolve(null)

    if(target) works[target.ref] = target

    return Promise.all([membersRequest, collectionRequest, titleRequest, early]).then((result) => {
        let refs = []
        const dropped = {}

        result[0].forEach((member) => {
            members[member.ref] = member
            if(isJunkMember(member) && !(target && target.ref === member.ref)) dropped[member.ref] = true
        })

        if(curated) refs = Object.keys(curated.items)
        // Анонсы без даты в порядок просмотра не ставим
        refs = refs.concat(result[0].filter((member) => member.date && !dropped[member.ref]).map((member) => member.ref))

        result[1].forEach((collection) => {
            if(!collection) return
            refs = refs.concat(collection.parts.filter((part) => part.date).map((part) => part.ref))
            if(!info.title) info.title = collection.title
            if(!info.overview) info.overview = collection.overview
            if(!info.backdrop) info.backdrop = collection.backdrop
        })

        if(result[2]) info.title = result[2].title

        // Прямые связи целевого произведения, даже если общей группы нет
        if(context && target && (kind === 'r' || !scope)){
            refs = refs.concat(context.edges.filter((edge) => edge.rel !== 'based' && edge.rel !== 'basis').map((edge) => edge.ref))
        }

        const skip = curated ? curated.exclude || [] : []
        refs = uniq(refs.filter((ref) => (!dropped[ref] || curated && curated.items[ref]) && skip.indexOf(ref) < 0)).slice(0, HARD_LIMIT)

        return load(refs)
    }).then(() => {
        // Wikidata знает не о каждом фильме: добираем пропуски из коллекций TMDB, где уже есть двое участников
        const seen = {}
        Object.keys(works).forEach((ref) => {
            const collection = works[ref].collection
            // Гость из соседней вселенной не должен приводить за собой всю свою серию
            const guest = curated && curated.items[ref] && curated.items[ref].b
            if(collection && !guest) seen[collection.id] = (seen[collection.id] || 0) + 1
        })
        const extra = Object.keys(seen).filter((id) => seen[id] > 1 && collections.map(String).indexOf(id) < 0).slice(0, 8)

        return pool(extra, 4, collectionOf).then((list) => {
            const skip = curated ? curated.exclude || [] : []
            const missing = []
            list.forEach((collection) => collection && collection.parts.forEach((part) => { if(part.date && !works[part.ref] && skip.indexOf(part.ref) < 0 && !(members[part.ref] && isJunkMember(members[part.ref]))) missing.push(part.ref) }))
            return load(uniq(missing), Object.keys(works).length)
        })
    }).then(() => {
        if(target && Object.keys(works).length === 1 && !(context && context.groups.length)){
            return soft(byTitle(target), 'tmdb', warnings, []).then((found) => found.forEach((work) => { works[work.ref] = work }))
        }
    }).then(() => edgesRequest).then((edges) => {
        const all = edges.slice()

        if(context && target){
            context.edges.forEach((edge) => {
                if(edge.rel === 'prev') all.push({ rel: 'next', from: edge.ref, to: target.ref })
                if(edge.rel === 'next') all.push({ rel: 'next', from: target.ref, to: edge.ref })
                if(edge.rel === 'parent') all.push({ rel: 'spinoff', from: edge.ref, to: target.ref })
                if(edge.rel === 'child') all.push({ rel: 'spinoff', from: target.ref, to: edge.ref })
            })
        }

        Object.keys(works).forEach((ref) => {
            const listed = curated && curated.items[ref]
            if(!listed && !(target && target.ref === ref) && isJunkWork(works[ref])) delete works[ref]
        })

        const universe = new Universe({ id: scope ? scope.id : '', title: info.title, works: works, members: members, edges: all, curated: curated })

        universe.overview = info.overview
        universe.backdrop = info.backdrop || cover(works, target)

        return universe
    })
}

/** Фон вселенной — кадр самого известного произведения. */
function cover(works, target){
    if(target && target.backdrop) return target.backdrop
    const list = Object.keys(works).map((ref) => works[ref]).filter((work) => work.backdrop)
    list.sort((a, b) => b.votes - a.votes || byDate(a.date, b.date))
    return list.length ? list[0].backdrop : ''
}
