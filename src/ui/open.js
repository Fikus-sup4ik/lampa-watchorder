/** Переходы: экраны плагина и карточка произведения в Lampa. */
import { escapeHtml } from '../core/util.js'
import { t } from '../core/lang.js'

export const SCREEN = {
    home: 'watchorder_home',
    guide: 'watchorder_guide',
    search: 'watchorder_search',
    list: 'watchorder_list'
}

// Параметры только простые: Lampa сохраняет их, чтобы восстановить экран
const push = (component, title, params) => {
    const activity = { url: '', title: title, component: component, page: 1 }
    for(const name in params) activity[name] = params[name]
    Lampa.Activity.push(activity)
}

export const openHome = () => push(SCREEN.home, t('menu'), {})
export const openSearch = (query) => push(SCREEN.search, t('search_title'), { query: query })
export const openList = (kind, id, name, role) => push(SCREEN.list, name, { kind: kind, id: id, name: name, role: role || '' })

/** @param {{ref?:string, scope?:string, before?:boolean}} params */
export const openGuide = (params) => push(SCREEN.guide, t('button'), {
    ref: params.ref || '',
    scope: params.scope || '',
    before: Boolean(params.before)
})

export function openCard(work){
    const tv = work.type === 'tv'
    const card = {
        id: work.id,
        source: 'tmdb',
        poster_path: work.poster,
        backdrop_path: work.backdrop,
        overview: work.overview || '',
        vote_average: work.rating || 0
    }

    card[tv ? 'name' : 'title'] = work.title
    card[tv ? 'original_name' : 'original_title'] = work.original
    card[tv ? 'first_air_date' : 'release_date'] = work.date

    Lampa.Activity.push({ url: '', component: 'full', id: work.id, method: work.type, card: card, source: 'tmdb', page: 1 })
}

/** Список выбора, который всегда возвращает управление туда, откуда его вызвали. */
export function choose(title, items, onSelect, onBack){
    const from = Lampa.Controller.enabled().name
    const back = () => Lampa.Controller.toggle(from === 'select' ? 'content' : from)

    Lampa.Select.show({
        title: title,
        // Lampa вставляет подписи как HTML
        items: items.map((item) => {
            const row = {}
            for(const name in item) row[name] = item[name]
            row.title = escapeHtml(item.title)
            if(item.subtitle) row.subtitle = escapeHtml(item.subtitle)
            return row
        }),
        onSelect: (item) => {
            back()
            onSelect(item)
        },
        onBack: () => {
            back()
            if(onBack) onBack()
        }
    })
}

export function notify(text){
    Lampa.Noty.show(escapeHtml(text))
}

export function ask(title, value, call){
    const from = Lampa.Controller.enabled().name

    Lampa.Input.edit({ title: title, value: value || '', free: true, nosave: true }, (text) => {
        Lampa.Controller.toggle(from)
        call((text || '').trim())
    })
}
