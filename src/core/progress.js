/**
 * Progress Manager: отметки пользователя, избранные и недавние вселенные, экспорт и импорт.
 * Данные лежат в Lampa.Storage; закладки и таймкоды самой Lampa только читаются.
 */
import { get as setting } from './settings.js'

export const STATUSES = ['none', 'watching', 'watched', 'skipped', 'want']

const ITEMS = 'watchorder_progress'
const RECENT = 'watchorder_recent'
const FAVORITE = 'watchorder_favorite'

const object = (value) => value && typeof value === 'object' && !Array.isArray(value) ? value : {}
const array = (value) => Array.isArray(value) ? value : []

const items = () => object(Lampa.Storage.get(ITEMS, '{}'))

export function set(ref, status){
    const all = items()
    if(STATUSES.indexOf(status) < 0) return
    // «Не смотрел» храним явно: иначе автоматическая отметка тут же вернулась бы
    all[ref] = { s: status, t: Date.now() }
    Lampa.Storage.set(ITEMS, all)
}

/** Карта «ссылка → отметка» из закладок Lampa. Строится один раз на показ экрана. */
export function lampaMarks(){
    const map = {}
    if(!setting('auto') || !Lampa.Favorite || !Lampa.Favorite.get) return map

    const put = (type, status) => {
        let cards = []
        try{ cards = Lampa.Favorite.get({ type: type }) || [] }
        catch(e){ cards = [] }
        cards.forEach((card) => {
            if(card && card.id && (!card.source || card.source === 'tmdb' || card.source === 'cub')) map[(card.original_name || card.name ? 't' : 'm') + card.id] = status
        })
    }

    // От слабого признака к сильному: последний побеждает
    put('scheduled', 'want')
    put('wath', 'want')
    put('continued', 'watching')
    put('look', 'watching')
    put('thrown', 'skipped')
    put('viewed', 'watched')

    return map
}

function fromTimeline(work){
    if(!Lampa.Timeline || !Lampa.Timeline.view || !Lampa.Utils.hash) return ''

    const link = (season, episode) => Lampa.Timeline.link ? Lampa.Timeline.link(work.type === 'tv' ? { id: work.id, original_name: work.original } : { id: work.id }, season, episode) : undefined

    if(work.type === 'movie'){
        const percent = Lampa.Timeline.view(Lampa.Utils.hash(work.original), link()).percent
        return percent >= 85 ? 'watched' : percent >= 3 ? 'watching' : ''
    }

    let total = 0
    let done = 0
    let touched = false

    work.seasons.forEach((season) => {
        for(let i = 1; i <= season.eps; i++){
            const percent = Lampa.Timeline.view(Lampa.Utils.hash([season.n, season.n > 10 ? ':' : '', i, work.original].join('')), link(season.n, i)).percent
            total++
            if(percent >= 85) done++
            if(percent >= 3) touched = true
        }
    })

    return total && done === total ? 'watched' : touched ? 'watching' : ''
}

/** @returns {{status:string, auto:boolean}} */
export function status(work, marks){
    const own = items()[work.ref]
    if(own) return { status: own.s, auto: false }
    if(!setting('auto')) return { status: 'none', auto: false }

    const played = fromTimeline(work)
    const found = played === 'watched' ? played : (marks || {})[work.ref] || played

    return { status: found || 'none', auto: Boolean(found) }
}

/** Сводка по последовательности. Пропущенное не мешает дойти до 100 %. */
export function summary(sequence, states){
    const seen = {}
    const out = { all: 0, done: 0, percent: 0, movies: 0, tv: 0, runtime: 0, next: null }

    sequence.forEach((item) => {
        const state = states[item.ref].status

        if(!out.next && item.released && state !== 'watched' && state !== 'skipped') out.next = item
        if(seen[item.ref] || state === 'skipped' || !item.released) return

        seen[item.ref] = true
        out.all++

        if(state === 'watched') out.done++
        else{
            out[item.work.type === 'tv' ? 'tv' : 'movies']++
            out.runtime += item.work.runtime
        }
    })

    out.percent = out.all ? Math.round(out.done / out.all * 100) : 0

    return out
}

export const recent = () => array(Lampa.Storage.get(RECENT, '[]'))
export const favorites = () => array(Lampa.Storage.get(FAVORITE, '[]'))

/** Запомнить открытую вселенную. entry: {scope, ref, title, backdrop, before, target, done, all} */
export function visit(entry){
    if(!entry.scope) return
    const list = recent().filter((item) => item.scope !== entry.scope)
    entry.t = Date.now()
    list.unshift(entry)
    Lampa.Storage.set(RECENT, list.slice(0, 20))
}

export const isFavorite = (scope) => favorites().some((item) => item.scope === scope)

export function toggleFavorite(entry){
    const list = favorites()
    const rest = list.filter((item) => item.scope !== entry.scope)
    const added = rest.length === list.length
    if(added) rest.unshift({ scope: entry.scope, ref: entry.ref, title: entry.title, backdrop: entry.backdrop, t: Date.now() })
    Lampa.Storage.set(FAVORITE, rest)
    return added
}

export function exportData(){
    return JSON.stringify({ app: 'watchorder', format: 1, date: new Date().toISOString(), items: items(), favorites: favorites(), recent: recent() })
}

const validScope = (scope) => /^[a-z]:[\w-]{1,40}$/i.test(scope || '')

function cleanEntries(list){
    return array(list).filter((item) => item && validScope(item.scope) && typeof item.title === 'string').map((item) => ({
        scope: item.scope,
        ref: /^[mt]\d+$/.test(item.ref || '') ? item.ref : '',
        title: item.title.slice(0, 200),
        backdrop: /^\/[\w.-]+$/.test(item.backdrop || '') ? item.backdrop : '',
        before: item.before === true,
        target: typeof item.target === 'string' ? item.target.slice(0, 200) : '',
        done: Number(item.done) || 0,
        all: Number(item.all) || 0,
        t: Number(item.t) || 0
    }))
}

/** Слить чужие данные со своими: побеждает более поздняя отметка. Возвращает число принятых или -1. */
export function importData(source){
    let data = source

    if(typeof source === 'string'){
        try{ data = JSON.parse(source) }
        catch(e){ return -1 }
    }

    if(!data || data.app !== 'watchorder' || data.format !== 1) return -1

    const mine = items()
    const incoming = object(data.items)
    let count = 0

    for(const ref in incoming){
        const item = incoming[ref]
        if(!/^[mt]\d+$/.test(ref) || !item || STATUSES.indexOf(item.s) < 0) continue
        const time = Number(item.t) || 0
        if(mine[ref] && mine[ref].t >= time) continue
        mine[ref] = { s: item.s, t: time }
        count++
    }

    Lampa.Storage.set(ITEMS, mine)

    const merge = (name, current, extra, limit) => {
        const known = current.map((item) => item.scope)
        Lampa.Storage.set(name, current.concat(cleanEntries(extra).filter((item) => known.indexOf(item.scope) < 0)).slice(0, limit))
    }

    merge(FAVORITE, favorites(), data.favorites, 100)
    merge(RECENT, recent(), data.recent, 20)

    return count
}
