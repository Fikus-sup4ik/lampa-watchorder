/** Главный экран раздела. Каждая строка грузится сама и только когда до неё дошли. */
import { Screen } from './screen.js'
import { el, icon, load, put, whenVisible } from './dom.js'
import { choose, notify, openGuide, openSearch, openCard, ask } from './open.js'
import * as tmdb from '../data/tmdb.js'
import * as catalog from '../data/catalog.js'
import * as progress from '../core/progress.js'
import { t, plural } from '../core/lang.js'
import { parseRef, pool, uniq } from '../core/util.js'
import { report } from '../core/errors.js'

/** Кадр вселенной из каталога: берём у первого произведения основной линии. */
export function coverOf(universe){
    const first = universe.order.map((item) => item.split(':')[0]).filter((ref) => universe.items[ref].k === 'core')[0] || Object.keys(universe.items)[0]
    const id = parseRef(first)
    return tmdb.work(id.type, id.id).then((work) => work.backdrop)
}

/** Широкая карточка вселенной. data: {title, note, backdrop | cover(), percent} */
export function wideCard(screen, data, options){
    const image = el('div', 'wo-wide__image')
    const card = el('div', 'wo-wide', [image, el('div', 'wo-wide__title', data.title), el('div', 'wo-wide__note', data.note || '')])

    if(data.percent !== undefined){
        const fill = el('div', 'wo-progress__fill')
        fill.style.width = data.percent + '%'
        image.appendChild(el('div', 'wo-progress__bar', fill))
    }

    const plain = () => image.classList.add('is-empty')

    if(data.backdrop) whenVisible(image, () => load(image, data.backdrop, 'w500'))
    else if(data.cover) whenVisible(image, () => data.cover().then((path) => path ? load(image, path, 'w500') : plain(), (e) => { report('cover', e); plain() }))
    else plain()

    return screen.selectable(card, options)
}

export class Home extends Screen {
    build(){
        this.search = this.selectable(el('div', 'wo-search', [icon('search'), el('span', '', t('home_search'))]), {
            key: 'search', top: true,
            enter: () => ask(t('search_title'), '', (text) => { if(text) openSearch(text) })
        })
        this.personal = el('div')
        this.catalog = el('div')
        this.popular = el('div')
        this.series = el('div')

        put(this.body, [this.search, this.personal, this.catalog, this.popular, this.series])

        catalog.ready().then(() => {
            if(this.gone) return
            put(this.catalog, this.rail(t('home_catalog'), catalog.all(), (universe, rail, block) => wideCard(this, {
                title: catalog.title(universe),
                note: plural('n_works', Object.keys(universe.items).length),
                cover: () => coverOf(universe)
            }, { key: 'c:' + universe.id, rail: rail, anchor: block, enter: () => openGuide({ scope: 'c:' + universe.id }) })))
            this.refocus()

            this.lazy(this.popular, t('home_popular'), () => this.franchises(), (item, rail, block) => wideCard(this, item, { key: 'k:' + item.id, rail: rail, anchor: block, enter: () => openGuide({ ref: item.ref, before: false }) }))
            this.lazy(this.series, t('home_tv'), () => tmdb.popular('tv'), (work, rail, block) => this.posterCard(work, { key: 's:' + work.ref, rail: rail, anchor: block, enter: () => openGuide({ ref: work.ref, before: true }), long: () => openCard(work) }))
        })
    }

    /** Строка из сети: место под неё есть сразу, запрос уходит при приближении. */
    lazy(place, title, request, draw){
        const wait = el('div', 'wo-rail wo-rail--wait', [el('div', 'wo-rail__title', title), el('div', 'wo-rail__blank')])
        const fail = (error) => {
            report('home', error)
            if(this.gone) return
            place.removeChild(wait)
            put(place, el('div', 'wo-rail', [el('div', 'wo-rail__title', title), this.button('retry', t('act_retry'), { key: 'retry:' + title, enter: () => {
                while(place.firstChild) place.removeChild(place.firstChild)
                this.lazy(place, title, request, draw)
                this.refocus()
            } })]))
            this.refocus()
        }

        put(place, wait)
        whenVisible(wait, () => request().then((items) => {
            if(this.gone) return
            place.removeChild(wait)
            if(items.length) put(place, this.rail(title, items, draw))
            this.refocus()
        }).catch(fail))
    }

    /** Франшизы, к которым относятся самые популярные сейчас фильмы. */
    franchises(){
        const known = catalog.all().reduce((list, universe) => list.concat(Object.keys(universe.items)), [])

        return Promise.all([tmdb.popularFranchiseSeeds(1), tmdb.popularFranchiseSeeds(2)]).then((pages) => {
            const seeds = pages[0].concat(pages[1]).filter((item) => known.indexOf(item.ref) < 0)
            return pool(seeds, 6, (item) => tmdb.work('movie', item.id))
        }).then((works) => {
            const ids = uniq(works.filter((work) => work && work.collection).map((work) => work.collection.id))
            return pool(ids, 4, (id) => tmdb.collection(id))
        }).then((collections) => collections.filter((collection) => collection && collection.parts.length > 1).map((collection) => {
            const parts = collection.parts.filter((part) => part.date).sort((a, b) => a.date < b.date ? -1 : 1)
            return { id: collection.id, title: collection.title, note: plural('n_movies', parts.length), backdrop: collection.backdrop, ref: parts.length ? parts[0].ref : '' }
        }).filter((item) => item.ref))
    }

    /** Личные строки перечитываем при каждом возвращении: прогресс мог измениться. */
    wake(){
        const recent = progress.recent()
        const favorites = progress.favorites()
        const stamp = JSON.stringify([recent, favorites])

        if(stamp === this.stamp) return
        this.stamp = stamp

        while(this.personal.firstChild) this.personal.removeChild(this.personal.firstChild)

        const going = recent.filter((item) => item.done && item.done < item.all)
        const add = (title, list, prefix) => {
            if(list.length) put(this.personal, this.rail(title, list, (item, rail, block) => this.saved(item, prefix, rail, block)))
        }

        add(t('home_continue'), going, 'go:')
        add(t('home_recent'), recent.filter((item) => going.indexOf(item) < 0), 'recent:')
        add(t('home_favorite'), favorites, 'fav:')
    }

    saved(item, prefix, rail, block){
        const data = {
            title: item.before && item.target ? t('before_title', { title: item.target }) : item.title,
            note: item.all ? t('progress', { done: item.done, all: item.all }) : item.title,
            backdrop: item.backdrop
        }
        if(item.all) data.percent = Math.round(item.done / item.all * 100)

        return wideCard(this, data, {
            key: prefix + item.scope, rail: rail, anchor: block,
            enter: () => openGuide({ ref: item.ref, scope: item.scope, before: item.before }),
            long: () => choose(item.title, [{ title: t(progress.isFavorite(item.scope) ? 'act_unfavorite' : 'act_favorite') }], () => {
                notify(t(progress.toggleFavorite(item) ? 'fav_added' : 'fav_removed'))
                this.wake()
                this.refocus()
            })
        })
    }
}
