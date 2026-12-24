/** Экраны поиска и списка произведений персонажа или человека. */
import { Screen } from './screen.js'
import { el, empty, icon, picture, put } from './dom.js'
import { ask, openCard, openGuide, openList } from './open.js'
import { coverOf, wideCard } from './home.js'
import { search } from '../search/search.js'
import * as tmdb from '../data/tmdb.js'
import * as wikidata from '../data/wikidata.js'
import * as catalog from '../data/catalog.js'
import { t, plural } from '../core/lang.js'
import { byDate, parseRef, pool } from '../core/util.js'
import { isJunkWork } from '../engine/relations.js'

export class Search extends Screen {
    build(){
        this.query = this.object.query || ''
        this.load()
    }

    field(){
        return this.selectable(el('div', 'wo-search', [icon('search'), el('span', 'wo-search__query', this.query || t('home_search'))]), {
            key: 'search', top: true,
            enter: () => ask(t('search_title'), this.query, (text) => {
                if(!text || text === this.query) return
                this.query = this.object.query = text
                this.load()
            })
        })
    }

    load(){
        this.loading()
        const query = this.query

        search(query, Lampa.Storage.get('language', 'ru')).then((found) => {
            if(!this.gone && query === this.query) this.draw(found)
        }).catch((error) => this.failed(error, () => this.load()))
    }

    draw(found){
        const total = found.groups.length + found.movies.length + found.tv.length + found.characters.length + found.people.length

        if(!total) return this.message(t('search_empty'), t('search_empty_d'), [this.button('search', t('act_find'), { key: 'search', enter: () => ask(t('search_title'), this.query, (text) => {
            if(!text) return
            this.query = this.object.query = text
            this.load()
        }) })])

        this.clearRails()
        this.last = null
        empty(this.body)
        put(this.body, this.field())

        const add = (title, items, draw) => { if(items.length) put(this.body, this.rail(t(title), items, draw)) }
        const work = (item, rail, block) => this.posterCard(item, { key: item.ref, rail: rail, anchor: block, enter: () => openGuide({ ref: item.ref, before: true }), long: () => openCard(item) })

        add('search_groups', found.groups, (group, rail, block) => {
            const universe = group.scope.charAt(0) === 'c' ? catalog.byId(group.scope.slice(2)) : null
            return wideCard(this, { title: group.title, note: [group.size && plural('n_works', group.size), group.descr].filter(Boolean).join(' · '), cover: universe ? () => coverOf(universe) : null }, {
                key: group.scope, rail: rail, anchor: block, enter: () => openGuide({ scope: group.scope })
            })
        })
        add('search_movies', found.movies, work)
        add('search_tv', found.tv, work)
        add('search_characters', found.characters, (item, rail, block) => this.selectable(el('div', 'wo-tile', [el('div', 'wo-tile__title', item.title), el('div', 'wo-tile__note', item.descr)]), {
            key: 'char:' + item.q, rail: rail, anchor: block, enter: () => openList('character', item.q, item.title)
        }))
        add('search_people', found.people, (item, rail, block) => this.selectable(el('div', 'wo-poster', [picture(item.photo, 'w300', 'wo-poster__image', item.name), el('div', 'wo-poster__title', item.name)]), {
            key: 'person:' + item.id, rail: rail, anchor: block, enter: () => openList('person', item.id, item.name)
        }))

        this.refocus()
    }
}

export class List extends Screen {
    build(){
        this.load()
    }

    load(){
        const step = this.loading()

        this.request(step).then((works) => {
            if(this.gone) return
            if(!works.length) return this.message(t('search_empty'), '', null)

            empty(this.body)
            put(this.body, el('div', 'wo-heading', this.object.name))
            put(this.body, el('div', 'wo-grid', works.map((work) => this.posterCard(work, { key: work.ref, enter: () => openGuide({ ref: work.ref, before: true }), long: () => openCard(work) }))))
            this.refocus()
        }).catch((error) => this.failed(error, () => this.load()))
    }

    request(step){
        const sort = (works) => works.filter((work) => work && work.date).sort((a, b) => byDate(a.date, b.date))

        if(this.object.kind === 'person') return tmdb.person(this.object.id).then(sort)

        return wikidata.characterWorks(this.object.id).then((refs) => pool(refs, 6, (ref) => {
            const id = parseRef(ref)
            return tmdb.work(id.type, id.id)
        }, step)).then((works) => sort(works.filter((work) => work && !isJunkWork(work))))
    }
}
