/**
 * Собственная база связей WatchOrder.
 * Хранит состав вселенных, ветки, необходимость и порядки, собранные из списков зрителей.
 * Названия, постеры, даты и длительность всегда приходят из TMDB.
 */
import builtin from './catalog/index.js'
import { collected as builtinDate } from './catalog/lists.js'
import { getJSON } from '../core/net.js'
import { get as setting } from '../core/settings.js'
import { report } from '../core/errors.js'
import { local } from '../core/lang.js'

let universes = builtin.universes
let version = builtin.version
let date = builtinDate
let loading = null

export function valid(data){
    return Boolean(data && data.format === 1 && data.version && Array.isArray(data.universes) && data.universes.every((u) =>
        u.id && u.title && u.items && Array.isArray(u.order) && Array.isArray(u.chrono) && u.needs))
}

/** Подключить более свежую базу по адресу из настроек. Ошибка не мешает работать со встроенной. */
export function ready(){
    if(loading) return loading

    const url = setting('catalog_url')

    loading = !/^https?:\/\//.test(url) ? Promise.resolve() : getJSON(url, { source: 'other', key: 'catalog:' + url, ttl: 1440 }).then((data) => {
        if(!valid(data)) throw new Error('catalog format')
        if(data.version >= builtin.version){
            universes = data.universes
            version = data.version
            date = data.collected || date
        }
    }).catch((error) => report('catalog', error))

    return loading
}

export function reload(){
    loading = null
    universes = builtin.universes
    version = builtin.version
    date = builtinDate
    return ready()
}

export const all = () => universes
export const info = () => version
export const collected = () => date
export const byId = (id) => universes.filter((universe) => universe.id === id)[0] || null

export const title = (universe) => local(universe.title)
export const about = (universe) => local(universe.about)

/** Вселенные каталога, в которых записано произведение. */
export function find(target){
    if(!target) return []
    const direct = universes.filter((universe) => universe.items[target.ref])

    // Сначала те, где произведение в основной линии, а не гость из другой вселенной
    const guest = (universe) => universe.items[target.ref].b ? 1 : 0
    return direct.sort((a, b) => guest(a) - guest(b))
}

export function searchLocal(query){
    const text = query.toLowerCase().trim()
    if(text.length < 2) return []
    return universes.filter((universe) => [universe.title.ru, universe.title.en].concat(universe.alias || []).some((name) => name.toLowerCase().indexOf(text) >= 0))
}
