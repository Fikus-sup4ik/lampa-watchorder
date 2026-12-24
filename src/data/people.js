/**
 * Порядки просмотра от людей: списки, которые составляют пользователи TMDB.
 * Для вселенных из базы списки собраны заранее (catalog/lists.js), для остальных ищем на ходу.
 */
import * as tmdb from './tmdb.js'
import { pool, uniq } from '../core/util.js'

const CHRONO = /chrono|crono|timeline|story order|in.universe|хронолог/i
const ORDER = /order|viewing|marathon|machete|watch ?(guide|through)|порядок/i
// Списки, которые ведёт программа, и рейтинги порядком просмотра не считаются
const ROBOT = /script|speedmonster|agregarr|copied from|copy of|imported|kometa|official tmdb|rank|\bbest\b|\btop\b/i

const LONGEST = 60
const SEEDS = 4
// Сколько страниц читать у самой редкой части, у второй и у остальных
const DEPTH = [12, 4, 1]
const TAKE = 14

/** Подготовленные списки вселенной из базы. */
export function prepared(universe){
    return (universe.lists || []).map((list) => ({ id: list.id, chrono: Boolean(list.chrono), order: list.order.split(' ') }))
}

/** Название без номера части и подзаголовка: по нему узнаём списки о той же франшизе. */
export function stem(title){
    return (title || '').toLowerCase()
        .replace(/\s*[(（].*$/, '')
        .split(/\s*[:–—]\s*|\s+-\s+/)[0]
        .replace(/\b(collection|part|chapter|vol\.?|volume)\b.*$/, '')
        .replace(/[\s,]+(\d{1,2}|[ivx]{2,4})$/, '')
        .trim()
}

const words = (text) => ' ' + (text || '').toLowerCase().replace(/[\s:;,.!?'"«»()\[\]&\/|+_*#-]+/g, ' ').replace(/[–—’“”]/g, ' ').trim() + ' '
const EMPTY = /^( (the|a|an|of|and|in|to|for|part|\d+|[ivx]+|и|в|на|из))* $/

/** Встречается ли название франшизы отдельными словами: «Oscars 2020» — не о «Тачках» (Cars). */
export function mentions(text, stem){
    const key = words(stem).replace(/^ the /, ' ')
    return key.length > 4 && words(text).indexOf(key) >= 0
}

const trimName = (piece) => piece.trim().replace(/^((the|a|an|of|and|in|to|for) )+/, '').replace(/( (the|a|an|of|and|in|to|for|part))+$/, '')

/** Общая часть названий: из «Восстание…», «Рассвет…» и «Война планеты обезьян» получаем «планеты обезьян». */
export function commonName(titles){
    const all = titles.map(words)
    const need = Math.max(2, Math.ceil(all.length * 0.6))
    const parts = (all[0] || '').trim().split(' ')

    for(let size = parts.length; size > 0; size--) for(let from = 0; from + size <= parts.length; from++){
        const piece = ' ' + parts.slice(from, from + size).join(' ') + ' '
        if(!EMPTY.test(piece) && all.filter((title) => title.indexOf(piece) >= 0).length >= need) return trimName(piece)
    }
    return ''
}

/** Насколько список похож на порядок просмотра именно этой франшизы. */
export function rate(list, stems){
    const text = list.name + ' ' + list.about
    if(list.size < 2 || list.size > LONGEST || ROBOT.test(text)) return -1
    const own = stems.some((stem) => mentions(list.name, stem))
    return (own ? 4 : 0) + (CHRONO.test(text) ? 2 : ORDER.test(text) ? 1 : 0) + (list.size <= 15 ? 1 : 0)
}

/**
 * Найти списки, в которых люди ставят эти произведения рядом с другими.
 * Известный фильм лежит в тысячах общих подборок, редкая часть франшизы — почти только в нужных,
 * и все части ведут к одним и тем же спискам. Поэтому глубоко читаем только самую редкую.
 */
export function gather(refs, stems){
    const seen = {}
    const keep = (pages) => pages.filter(Boolean).forEach((page) => page.lists.forEach((list) => { seen[list.id] = list }))

    return pool(refs.slice(0, SEEDS), 6, (ref) => tmdb.listsWith(ref, 1).then((page) => ({ ref: ref, page: page }))).then((all) => {
        const known = all.filter(Boolean)
        if(!known.length && refs.length) throw new Error('lists')

        known.sort((a, b) => a.page.total - b.page.total)
        keep(known.map((item) => item.page))

        const more = []
        known.forEach((item, index) => { for(let i = 2; i <= Math.min(item.page.pages, DEPTH[Math.min(index, 2)]); i++) more.push([item.ref, i]) })

        return pool(more, 6, (job) => tmdb.listsWith(job[0], job[1]))
    }).then((pages) => {
        keep(pages)

        const best = Object.keys(seen).map((id) => ({ list: seen[id], rate: rate(seen[id], stems) }))
            .filter((item) => item.rate > 0)
            .sort((a, b) => b.rate - a.rate || a.list.size - b.list.size)
            .slice(0, TAKE)

        return pool(best, 6, (item) => tmdb.list(item.list.id).then((list) => ({
            id: list.id, by: list.by, order: list.order,
            named: item.rate > 3,
            chrono: CHRONO.test(list.name + ' ' + list.about)
        })))
    }).then((lists) => {
        const voted = {}
        return lists.filter(Boolean).filter((list) => {
            // Один человек — один голос в каждом виде порядка
            const key = list.by + (list.chrono ? ':chrono' : '')
            if(voted[key]) return false
            return voted[key] = true
        }).map((list) => ({ id: list.id, named: list.named, chrono: list.chrono, order: list.order }))
    })
}

/** Сколько человек поставили произведение в свои списки. */
export function votes(lists){
    const out = {}
    lists.forEach((list) => uniq(list.order).forEach((ref) => { out[ref] = (out[ref] || 0) + 1 }))
    return out
}
