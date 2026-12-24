/** Главный экран: порядок просмотра для произведения или всей вселенной. */
import { Screen } from './screen.js'
import { el, empty, icon, picture, put, load } from './dom.js'
import { choose, notify, openCard, openGuide } from './open.js'
import { showSources } from './sources.js'
import { buildTimeline } from './timeline.js'
import { resolve } from '../engine/resolver.js'
import { compose } from '../engine/order.js'
import { LEVEL } from '../engine/types.js'
import * as progress from '../core/progress.js'
import * as settings from '../core/settings.js'
import { seasons, facts, reason, evidence } from './text.js'
import { t, plural, duration } from '../core/lang.js'
import { listName } from '../data/tmdb.js'
import { pool, yearOf } from '../core/util.js'

const MODES = ['recommended', 'release', 'chrono']

export class Guide extends Screen {
    build(){
        this.before = Boolean(this.object.before && this.object.ref)
        this.mode = ''
        this.onlyRequired = false
        this.view = 'list'
        // Порядок одного зрителя, если его выбрали вместо общего
        this.own = null
        this.load()
    }

    load(){
        const step = this.loading()

        this.data = null

        resolve({ ref: this.object.ref, scope: this.object.scope }, { onStep: step, choose: (scopes) => this.askScope(scopes) }).then((data) => {
            if(this.gone) return
            this.data = data
            this.object.scope = data.scope ? data.scope.id : ''
            this.draw()
        }).catch((error) => this.failed(error, () => this.load()))
    }

    /** Произведение на равных входит в несколько вселенных: решает зритель. */
    askScope(scopes){
        return new Promise((done) => {
            const active = Lampa.Activity.active()
            if(this.gone || !active || active.activity !== this.activity) return done(scopes[0].id)
            choose(t('choose_scope'), scopes.map((scope) => ({ title: scope.title, subtitle: plural('n_works', scope.size), id: scope.id })), (item) => done(item.id), () => done(scopes[0].id))
        })
    }

    /* ---------- данные ---------- */

    /** Всё, от чего зависит состав списка. Меняется в настройках, пока экран открыт. */
    stamp(){
        return JSON.stringify([settings.filters(), settings.get('mode'), settings.get('spoilers'), settings.get('auto')])
    }

    wake(){
        if(!this.data) return
        if(this.stamped !== this.stamp()) this.draw()
        else this.refresh()
    }

    order(){
        return this.mode || (MODES.indexOf(settings.get('mode')) >= 0 ? settings.get('mode') : MODES[0])
    }

    count(){
        this.marks = progress.lampaMarks()
        this.states = {}
        const works = this.data.universe.works
        this.list.sequence.concat(this.list.alternate, this.list.unplaced).forEach((item) => { this.states[item.ref] = progress.status(works[item.ref], this.marks) })
        if(this.data.target) this.states[this.data.target.ref] = progress.status(this.data.target, this.marks)
        this.total = progress.summary(this.list.sequence, this.states)
    }

    /* ---------- отрисовка ---------- */

    draw(){
        const data = this.data
        const target = data.target

        this.stamped = this.stamp()
        this.list = compose(data.universe, {
            target: target ? target.ref : '',
            before: this.before,
            mode: this.order(),
            filters: settings.filters(),
            onlyRequired: this.onlyRequired,
            own: this.own && this.own.order
        })
        this.rows = []
        this.count()
        this.clearRails()
        this.last = null
        empty(this.body)

        this.hero = el('div', 'wo-hero')
        put(this.body, this.hero)
        this.drawHero()

        const listed = this.list.sequence.length > 0
        if(listed || this.onlyRequired || this.own) put(this.body, this.drawModes())
        if(listed) put(this.body, el('div', 'wo-origin', this.origin()))

        this.warnings().forEach((text) => put(this.body, el('div', 'wo-warning', text)))

        if(listed){
            put(this.body, this.view === 'timeline' ? buildTimeline(this) : this.drawList())
            this.drawExtra('section_unplaced', this.list.unplaced)
        }
        this.drawExtra('section_other', this.list.alternate)

        this.visit()
        this.refocus()
        this.background()
    }

    background(){
        const work = this.data.target || this.data.universe.main()
        const active = Lampa.Activity.active()
        if(work && work.poster && active && active.activity === this.activity && Lampa.Background) Lampa.Background.immediately(Lampa.TMDB.image('t/p/w200' + work.poster))
    }

    title(){
        return this.before ? this.data.target.title : this.data.universe.title || this.data.target && this.data.target.title || t('button')
    }

    lead(){
        const list = this.list
        const c = list.counts
        const time = c.runtime ? t('about_time', { time: duration(c.runtime) }) : ''

        if(!list.sequence.length){
            if(list.filtered) return t('lead_filtered')
            const lonely = this.data.universe.refs().length < 2
            // Неполные данные не дают права обещать, что смотреть ничего не нужно
            if(this.data.warnings.indexOf('partial') >= 0 || lonely && this.data.warnings.length) return t('lead_unknown')
            return t(lonely && !this.data.scopes.length ? 'lead_standalone' : 'lead_start')
        }

        if(!this.before) return t('lead_universe', { list: [c.movies && plural('n_movies', c.movies), c.tv && plural('n_tv', c.tv)].filter(Boolean).join(', '), time: time })
        if(this.total.all && this.total.done === this.total.all) return t('lead_done')

        const parts = [c.required && plural('n_required', c.required), c.recommended && plural('n_recommended', c.recommended), c.optional && plural('n_optional', c.optional)].filter(Boolean)

        return t(c.required ? 'lead_before' : 'lead_before_only', { list: parts.join(', '), time: time })
    }

    drawHero(){
        const data = this.data
        const target = data.target
        const universe = data.universe
        const total = this.total
        const hero = empty(this.hero)
        const backdrop = this.before && target.backdrop || universe.backdrop
        const about = !this.before && universe.overview

        // Кадр не перегружаем при каждой смене режима, иначе он мигает
        if(!this.art || this.artPath !== backdrop){
            this.art = el('div', 'wo-hero__art')
            this.artPath = backdrop
            if(backdrop) load(this.art, backdrop, 'w1280')
        }

        const facts = this.before
            ? [t(target.type), yearOf(target.date), universe.refs().length > 1 && universe.title !== target.title && universe.title]
            : [plural('n_works', this.list.counts.total), this.list.alternate.length > 0 && t('more_branches', { n: this.list.alternate.length })]

        put(hero, [
            this.art,
            el('div', 'wo-hero__title', this.title()),
            el('div', 'wo-hero__facts', facts.filter(Boolean).join(' · ')),
            el('div', 'wo-hero__lead', this.lead()),
            about && el('div', 'wo-hero__about', about)
        ])

        if(total.all){
            const left = [total.movies && plural('n_movies', total.movies), total.tv && plural('n_tv', total.tv)].filter(Boolean).join(', ')
            const bar = el('div', 'wo-progress__fill')
            bar.style.width = total.percent + '%'
            put(hero, el('div', 'wo-progress', [
                el('div', 'wo-progress__bar', bar),
                el('div', 'wo-progress__text', total.percent + ' % · ' + t('progress', { done: total.done, all: total.all }) + (left ? ', ' + t('progress_left', { list: left, time: duration(total.runtime) }) : ''))
            ]))
        }

        put(hero, el('div', 'wo-actions', this.actions()))
    }

    actions(){
        const data = this.data
        const target = data.target
        const next = this.total.next
        const many = data.universe.refs().length > 1
        const top = { anchor: this.hero, top: true }
        const make = (name, text, key, enter, primary) => this.button(name, text, { key: key, enter: enter, primary: primary, anchor: top.anchor, top: true })
        const buttons = []

        if(next) buttons.push(make('play', t('act_next', { title: next.work.title }), 'next', () => openCard(next.work), true))
        else if(target) buttons.push(make('play', t('act_watch', { title: target.title }), 'next', () => openCard(target), true))

        if(data.warnings.length) buttons.push(make('retry', t('act_retry'), 'retry', () => this.load()))

        if(target && many) buttons.push(this.before
            ? make('all', t('act_whole'), 'scope', () => this.turn({ before: false }))
            : make('before', t('before_title', { title: target.title }), 'scope', () => this.turn({ before: true })))

        if(this.list.sequence.length > 1) buttons.push(this.view === 'timeline'
            ? make('list', t('act_list'), 'view', () => this.turn({ view: 'list' }))
            : make('timeline', t('act_timeline'), 'view', () => this.turn({ view: 'timeline' })))

        if(data.universe.lists.length) buttons.push(make('people', t('act_people'), 'people', () => this.choosePeople()))

        buttons.push(make('more', t('act_more'), 'more', () => this.more()))

        return buttons
    }

    turn(change){
        for(const name in change) this[name] = change[name]
        this.object.before = this.before
        this.draw()
    }

    drawModes(){
        const row = el('div', 'wo-modes')
        const group = el('div', 'wo-segment')

        MODES.forEach((mode) => put(group, this.selectable(el('div', 'wo-segment__item' + (mode === this.order() && !this.own ? ' is-active' : ''), t('mode_' + mode)), {
            key: 'mode:' + mode, anchor: this.hero, top: true,
            enter: () => { if(mode !== this.order() || this.own) this.turn({ mode: mode, own: null }) }
        })))

        put(row, group)
        put(row, this.selectable(el('div', 'wo-toggle' + (this.onlyRequired ? ' is-active' : ''), [el('span', 'wo-toggle__box'), t('act_required')]), {
            key: 'required', anchor: this.hero, top: true, enter: () => this.turn({ onlyRequired: !this.onlyRequired })
        }))

        return row
    }

    warnings(){
        const names = this.data.warnings
        const out = []
        if(names.indexOf('people') >= 0) out.push(t('warn_people'))
        if(names.indexOf('partial') >= 0) out.push(t('warn_partial'))
        if(!this.own && this.order() === 'chrono' && !this.list.chronoExact && this.list.sequence.length > 1) out.push(t(this.list.chronoMoved ? 'warn_chrono' : 'warn_chrono_none'))
        return out
    }

    /** Одна строка о том, кто составил этот порядок. */
    origin(){
        if(this.own) return t('by_one', { title: this.own.title })
        if(this.order() === 'release') return ''
        if(this.list.people) return plural('by_people', this.list.people)
        if(this.data.universe.curated) return t('by_base')
        return this.order() === 'chrono' ? '' : t('by_release')
    }

    /** Показать порядок конкретного человека или вернуться к общему. */
    choosePeople(){
        const lists = this.data.universe.lists

        pool(lists, 6, (list) => listName(list.id)).then((found) => {
            if(this.gone) return
            const items = [{ title: t('people_common'), selected: !this.own, run: () => this.turn({ own: null }) }]

            lists.forEach((list, index) => {
                const known = found[index]
                if(!known || !known.name) return
                items.push({
                    title: known.name,
                    subtitle: [plural('n_works', known.size), list.chrono && t('people_chrono')].filter(Boolean).join(' · '),
                    selected: Boolean(this.own && this.own.id === list.id),
                    run: () => this.turn({ own: { id: list.id, title: known.name, order: list.order } })
                })
            })

            if(items.length < 2) return notify(t('warn_people'))
            choose(t('act_people'), items, (item) => item.run())
        })
    }

    drawList(){
        const box = el('div', 'wo-list')
        this.list.sequence.forEach((item, index) => put(box, this.row(item, index + 1)))
        if(this.before) put(box, this.finale())
        return box
    }

    row(item, number){
        const work = item.work
        const key = item.ref + ':' + item.from
        const here = !this.before && this.data.target && this.data.target.ref === item.ref
        const row = el('div', 'wo-row wo-level-' + item.level)
        const status = el('div', 'wo-row__status')
        const text = settings.get('spoilers') && work.overview

        const main = el('div', 'wo-row__main', [
            picture(work.poster, 'w200', 'wo-row__poster', work.title),
            el('div', 'wo-row__text', [
                el('div', 'wo-row__title', [work.title, seasons(item) && el('span', 'wo-row__seasons', seasons(item)), here && el('span', 'wo-row__here', t('here'))]),
                el('div', 'wo-row__meta', [el('span', 'wo-level', t('level_' + item.level)), facts(item)]),
                el('div', 'wo-row__why', reason(item)),
                text && el('div', 'wo-row__about', text),
                el('div', 'wo-row__proof', evidence(item))
            ])
        ])

        this.selectable(main, { key: 'row:' + key, anchor: row, enter: () => openCard(work), long: () => this.menu(item) })
        this.selectable(status, { key: 'status:' + key, anchor: row, enter: () => this.askStatus(work), long: () => this.menu(item) })

        put(row, [el('div', 'wo-row__number', number), el('div', 'wo-row__thread', el('div', 'wo-row__node')), main, status])
        this.watchMark(row, status, item, true)

        return row
    }

    /** Связать элемент с отметкой, чтобы менять её на месте, не перерисовывая экран. */
    watchMark(element, box, item, full){
        const update = () => {
            const state = this.states[item.ref]
            STATUS_CLASSES.forEach((name) => element.classList.remove(name))
            element.classList.add('is-' + state.status)
            empty(box)
            put(box, icon(state.status))
            if(full) put(box, el('span', 'wo-row__label', t('status_' + state.status)))
        }
        this.rows.push(update)
        update()
    }

    finale(){
        const target = this.data.target
        const main = el('div', 'wo-row__main', [
            picture(target.poster, 'w200', 'wo-row__poster', target.title),
            el('div', 'wo-row__text', [
                el('div', 'wo-row__why', t('now_target')),
                el('div', 'wo-row__title', target.title),
                el('div', 'wo-row__meta', [t(target.type), yearOf(target.date)].filter(Boolean).join(' · '))
            ])
        ])
        const row = el('div', 'wo-row wo-row--final', [el('div', 'wo-row__number', icon('play')), el('div', 'wo-row__thread', el('div', 'wo-row__node')), main])
        this.selectable(main, { key: 'final', anchor: row, enter: () => openCard(target) })
        return row
    }

    drawExtra(title, items){
        if(!items.length) return
        put(this.body, this.rail(t(title), items, (item, rail, block) => {
            const card = this.posterCard(item.work, {
                key: title + ':' + item.ref, rail: rail, anchor: block,
                note: [t(item.work.type), yearOf(item.work.date), item.relation && t('rel_' + item.relation)].filter(Boolean).join(' · '),
                enter: () => openCard(item.work),
                long: () => this.menu(item)
            })
            const mark = el('div', 'wo-poster__mark')
            card.firstChild.appendChild(mark)
            this.watchMark(card, mark, item)
            return card
        }))
    }

    /* ---------- отметки ---------- */

    refresh(){
        const before = JSON.stringify(this.states)
        this.count()
        if(JSON.stringify(this.states) === before) return
        this.rows.forEach((update) => update())
        this.drawHero()
        this.visit()
    }

    mark(refs, status){
        refs.forEach((ref) => progress.set(ref, status))
        this.refresh()
        this.refocus()
    }

    statusItems(ref){
        return progress.STATUSES.map((status) => ({ title: t('status_' + status), subtitle: this.states[ref].status === status && this.states[ref].auto ? t('status_auto') : '', status: status, selected: this.states[ref].status === status, picked: this.states[ref].status === status }))
    }

    askStatus(work){
        choose(work.title, this.statusItems(work.ref), (item) => this.mark([work.ref], item.status))
    }

    menu(item){
        const work = item.work
        const index = this.list.sequence.indexOf(item)
        const earlier = this.list.sequence.slice(0, Math.max(index, 0)).map((other) => other.ref).filter((ref) => ref !== item.ref && this.states[ref].status !== 'watched')
        const items = [
            { title: t('act_open'), run: () => openCard(work) },
            { title: t('act_order'), run: () => openGuide({ ref: item.ref, scope: this.data.scope && this.data.scope.id.charAt(0) !== 'r' ? this.data.scope.id : '', before: true }) }
        ]

        if(earlier.length) items.push({ title: t('act_mark_before'), run: () => {
            const refs = earlier.filter((ref, i) => earlier.indexOf(ref) === i)
            this.mark(refs, 'watched')
            notify(t('updated', { n: refs.length }))
        } })

        items.push({ title: t('act_status'), separator: true })

        choose(work.title, items.concat(this.statusItems(item.ref)), (picked) => picked.status ? this.mark([item.ref], picked.status) : picked.run())
    }

    /* ---------- прочее ---------- */

    entry(){
        const data = this.data
        return {
            scope: data.scope ? data.scope.id : '',
            ref: data.target ? data.target.ref : '',
            title: data.universe.title || this.title(),
            backdrop: data.universe.backdrop,
            before: this.before,
            target: this.before ? data.target.title : '',
            done: this.total.done,
            all: this.total.all
        }
    }

    visit(){
        progress.visit(this.entry())
    }

    more(){
        const data = this.data
        const items = []

        if(data.scope) items.push({ title: t(progress.isFavorite(data.scope.id) ? 'act_unfavorite' : 'act_favorite'), checkbox: false, run: () => {
            notify(t(progress.toggleFavorite(this.entry()) ? 'fav_added' : 'fav_removed'))
        } })
        if(data.scopes.length > 1) items.push({ title: t('act_scope'), run: () => this.changeScope() })
        if(data.target) items.push({ title: t('act_open'), subtitle: data.target.title, run: () => openCard(data.target) })
        items.push({ title: t('act_sources'), run: () => showSources(this) })

        choose(this.title(), items, (item) => item.run())
    }

    changeScope(){
        choose(t('choose_scope'), this.data.scopes.map((scope) => ({
            title: scope.title,
            subtitle: scope.size ? plural('n_works', scope.size) : '',
            id: scope.id,
            selected: this.data.scope && scope.id === this.data.scope.id
        })), (item) => {
            if(this.data.scope && item.id === this.data.scope.id) return
            this.object.scope = item.id
            this.load()
        })
    }
}

const STATUS_CLASSES = progress.STATUSES.map((status) => 'is-' + status)
