/** Watch Order Generator: три порядка просмотра и подбор «что посмотреть до». */
import { LEVEL as L, QUALITY as Q, RELATION as R } from './types.js'
import { consensus, suitable } from './consensus.js'
import { byDate, parseEntry, today, uniq } from '../core/util.js'

const byRelease = (universe, refs) => refs.slice().sort((a, b) => byDate(universe.works[a].date, universe.works[b].date) || (a < b ? -1 : 1))
const entry = (ref, from, to) => ({ ref: ref, from: from || 0, to: to || 0 })

/** Порядок выхода. Сериал делится на сезоны там, где между ними вышло что-то ещё. */
export function releaseOrder(universe, refs){
    const flat = []

    refs.forEach((ref) => {
        const work = universe.works[ref]
        const seasons = work.type === 'tv' ? work.seasons.filter((s) => s.date) : []
        if(seasons.length < 2) flat.push({ ref: ref, from: 0, to: 0, date: work.date })
        else seasons.forEach((season) => flat.push({ ref: ref, from: season.n, to: season.n, date: season.date }))
    })

    flat.sort((a, b) => byDate(a.date, b.date) || (a.ref < b.ref ? -1 : a.ref > b.ref ? 1 : a.from - b.from))

    const merged = []
    const pieces = {}

    flat.forEach((item) => {
        const last = merged[merged.length - 1]
        if(last && last.ref === item.ref && item.from) last.to = item.to
        else{
            merged.push(entry(item.ref, item.from, item.to))
            pieces[item.ref] = (pieces[item.ref] || 0) + 1
        }
    })

    // Сериал одним куском показываем без номеров сезонов
    merged.forEach((item) => { if(pieces[item.ref] === 1) item.from = item.to = 0 })

    return merged
}

/** Вставить произведения, которых нет в готовом порядке, на место по дате выхода. */
function insertByRelease(universe, ordered, rest){
    const out = ordered.slice()
    const date = (ref) => universe.works[ref].date || '9999-99-99'

    byRelease(universe, rest).forEach((ref) => {
        let place = -1
        out.forEach((item, index) => { if(date(item.ref) <= date(ref)) place = index })
        // Найденное сверх проверенного списка не должно становиться первым шагом
        out.splice(place < 0 ? out.length : place + 1, 0, entry(ref))
    })

    return out
}

/** Вернуть сериалам деление на сезоны, если оно записано в базе: зрители ставят сериал в список целиком. */
function withSeasons(refs, entries){
    const out = refs.map((ref) => entry(ref))
    const last = {}

    entries.forEach((item, index) => {
        if(!item.from || refs.indexOf(item.ref) < 0) return
        const spot = (ref, from) => out.map((other) => other.ref === ref && (from === undefined || other.from === from)).lastIndexOf(true)

        if(!last[item.ref]){
            last[item.ref] = item.from
            const first = out[spot(item.ref)]
            first.from = item.from
            first.to = item.to
            return
        }

        // Следующий кусок ставим после того, что стоит перед ним в базе, но не раньше предыдущего куска
        let before = index - 1
        while(before >= 0 && (entries[before].ref === item.ref || spot(entries[before].ref) < 0)) before--
        const place = Math.max(spot(item.ref, last[item.ref]), before < 0 ? -1 : spot(entries[before].ref))
        out.splice(place + 1, 0, entry(item.ref, item.from, item.to))
        last[item.ref] = item.from
    })

    return out
}

/** Порядок большинства зрителей. Возвращает null, если подходящих списков нет. */
function byPeople(universe, refs, entries, chrono){
    const dateOf = (ref) => universe.works[ref].date
    const base = uniq(entries.map((item) => item.ref)).filter((ref) => refs.indexOf(ref) >= 0)
    const lists = suitable(universe.lists, refs, dateOf, chrono, base)
    if(!lists.length) return null

    // Место в хронологии есть лишь у того, что туда поставил человек или база
    const known = chrono ? refs.filter((ref) => base.indexOf(ref) >= 0 || lists.some((list) => list.order.indexOf(ref) >= 0)) : refs
    // Хронология пары фильмов из большой серии ничего не говорит о серии
    if(known.length < refs.length / 2) return null

    return {
        list: withSeasons(consensus(known, lists, base, dateOf), entries),
        exact: true,
        people: lists.length,
        unplaced: refs.filter((ref) => known.indexOf(ref) < 0)
    }
}

const entriesOf = (universe, name) => universe.curated ? universe.curated[name].map(parseEntry) : []

/** @returns {{list:Array, exact:boolean, unplaced:Array, people:number}} */
export function recommendedOrder(universe, refs){
    const entries = entriesOf(universe, 'order')
    const people = byPeople(universe, refs, entries, false)
    if(people) return people

    const known = entries.filter((item) => refs.indexOf(item.ref) >= 0)
    const names = known.map((item) => item.ref)
    // Порядок выхода не раскрывает будущих событий: приквелы сняты для тех, кто видел оригинал
    const list = known.length ? insertByRelease(universe, known, refs.filter((ref) => names.indexOf(ref) < 0)) : byRelease(universe, refs).map((ref) => entry(ref))

    return { list: list, exact: true, people: 0, unplaced: [] }
}

/** @returns {{list:Array, exact:boolean, unplaced:Array, people:number}} */
export function chronologicalOrder(universe, refs){
    const entries = entriesOf(universe, 'chrono')
    const people = byPeople(universe, refs, entries, true)
    if(people) return people

    if(universe.curated){
        const known = entries.filter((item) => refs.indexOf(item.ref) >= 0)
        const names = known.map((item) => item.ref)
        return { list: known, exact: true, people: 0, unplaced: refs.filter((ref) => names.indexOf(ref) < 0) }
    }

    // Никто не составил хронологию. Известно лишь, что приквелы идут раньше своей линии.
    const out = []
    let moved = false

    recommendedOrder(universe, refs).list.forEach((item) => {
        if(!universe.prequel(item.ref)) return out.push(item)
        let place = -1
        out.forEach((other, index) => {
            if(place < 0 && !universe.prequel(other.ref) && (universe.sameLine(other.ref, item.ref) || universe.characters(other.ref, item.ref).length)) place = index
        })
        if(place < 0) return out.push(item)
        moved = true
        out.splice(place, 0, item)
    })

    return { list: out, exact: false, moved: moved, people: 0, unplaced: [] }
}

export function orderBy(universe, refs, mode){
    if(mode === 'release') return { list: releaseOrder(universe, refs), exact: true, people: 0, unplaced: [] }
    if(mode === 'chrono') return chronologicalOrder(universe, refs)
    return recommendedOrder(universe, refs)
}

function allowed(universe, ref, level, filters){
    const form = universe.form(ref)
    const work = universe.works[ref]
    const main = universe.main()

    if(form === 'short' && !filters.shorts) return false
    if(form === 'special' && !filters.specials) return false
    if(level === L.OPTIONAL && !filters.optional) return false
    if(work.animation && !main.animation && !filters.animation) return false
    return true
}

/** Вышло ли произведение раньше целевого. Сериалы, начавшиеся раньше, тоже подходят. */
function earlier(universe, ref, target){
    const needs = universe.curated && universe.curated.needs[target]
    if(needs && ['req', 'rec', 'opt'].some((k) => (needs[k] || []).indexOf(ref) >= 0)) return true
    if(universe.place(ref) >= 0 && universe.place(target) >= 0) return universe.place(ref) < universe.place(target)
    const a = universe.works[ref].date
    return Boolean(a) && byDate(a, universe.works[target].date) < 0
}

/**
 * Собрать готовый список.
 * @param {Universe} universe
 * @param {{target:string, before:boolean, mode:string, filters:object, onlyRequired:boolean, own:string[]}} options
 *   own — порядок одного зрителя: показываем его как есть, без своих правок
 */
export function compose(universe, options){
    const target = options.target
    const before = Boolean(options.before && target)
    const filters = options.filters
    const verdict = {}
    const main = []
    const alternate = []
    const now = today()
    let filtered = 0

    if(options.own) return single(universe, options, before)

    universe.refs().forEach((ref) => {
        if(before && ref === target) return
        const info = before ? universe.need(ref, target) : universe.standing(ref)

        verdict[ref] = info

        if(before && info.level !== L.ALTERNATE && (info.level === L.NONE || !earlier(universe, ref, target))) return
        // Для ответа «что до» альтернативные версии нужны, только если они уже вышли
        if(before && info.level === L.ALTERNATE && !earlier(universe, ref, target)) return
        // Гость из соседней вселенной — не другая версия этой истории
        if(before && info.level === L.ALTERNATE && info.relation === R.CROSSOVER) return
        if(ref !== target && !allowed(universe, ref, info.level, filters)) return filtered++
        if(info.level === L.ALTERNATE) return alternate.push(ref)
        if(options.onlyRequired && info.level !== L.REQUIRED && ref !== target) return filtered++
        main.push(ref)
    })

    const ordered = orderBy(universe, main, options.mode)
    const dress = (item) => dressed(universe, item, verdict[item.ref], now)

    const sequence = ordered.list.map(dress)

    return {
        sequence: sequence,
        alternate: byRelease(universe, alternate).map((ref) => dress(entry(ref))),
        unplaced: byRelease(universe, ordered.unplaced).map((ref) => dress(entry(ref))),
        chronoExact: ordered.exact,
        chronoMoved: Boolean(ordered.moved),
        people: ordered.people,
        filtered: filtered,
        counts: count(sequence)
    }
}

function dressed(universe, item, info, now){
    const work = universe.works[item.ref]
    return {
        ref: item.ref, from: item.from, to: item.to, work: work,
        level: info.level, relation: info.relation, reasons: info.reasons,
        quality: info.quality, sources: info.sources, votes: universe.votes[item.ref] || 0,
        released: Boolean(work.date) && work.date <= now
    }
}

/** Список одного зрителя. Перед фильмом — всё, что автор поставил раньше него. */
function single(universe, options, before){
    const now = today()
    const stop = before ? options.own.indexOf(options.target) : -1
    const refs = (stop < 0 ? options.own : options.own.slice(0, stop)).filter((ref) => universe.works[ref] && !(before && ref === options.target))
    let filtered = 0

    const sequence = refs.map((ref) => {
        const info = before ? universe.need(ref, options.target) : universe.standing(ref)
        // Автор списка счёл это нужным, даже если база думает иначе
        if(info.level === L.NONE || info.level === L.ALTERNATE) info.level = L.OPTIONAL
        return dressed(universe, entry(ref), info, now)
    }).filter((item) => {
        if(allowed(universe, item.ref, item.level, options.filters) && !(options.onlyRequired && item.level !== L.REQUIRED)) return true
        filtered++
        return false
    })

    return { sequence: sequence, alternate: [], unplaced: [], chronoExact: true, chronoMoved: false, people: 1, filtered: filtered, counts: count(sequence) }
}

function count(sequence){
    const seen = {}
    const out = { required: 0, recommended: 0, optional: 0, movies: 0, tv: 0, total: 0, runtime: 0, lowQuality: 0 }

    sequence.forEach((item) => {
        if(seen[item.ref]) return
        seen[item.ref] = true
        out.total++
        out[item.work.type === 'tv' ? 'tv' : 'movies']++
        out.runtime += item.work.runtime
        if(item.level === L.REQUIRED) out.required++
        else if(item.level === L.RECOMMENDED) out.recommended++
        else out.optional++
        if(item.quality === Q.LOW) out.lowQuality++
    })

    return out
}
