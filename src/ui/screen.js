/** Основа экранов: прокрутка, пульт, память фокуса, строки с карточками, загрузка и ошибки. */
import { el, empty, icon, picture, put } from './dom.js'
import { t } from '../core/lang.js'
import { guard, report } from '../core/errors.js'

const node = (thing) => $(thing)[0]

export class Screen {
    constructor(object){
        this.object = object
        this.gone = false
        this.last = null
        this.rails = []
        this.root = el('div', 'wo')
    }

    create(){
        this.scroll = new Lampa.Scroll({ mask: true, over: true, step: 250 })
        this.scroll.minus()
        this.body = el('div', 'wo__body')
        this.scroll.append(this.body)
        this.root.appendChild(node(this.scroll.render()))
        this.build()

        return this.render()
    }

    render(js){
        return js ? this.root : $(this.root)
    }

    /* ---------- пульт ---------- */

    start(){
        Lampa.Controller.add('content', {
            link: this,
            toggle: guard('screen.toggle', () => {
                this.wake()
                this.collect()
            }),
            left: () => { if(Navigator.canmove('left')) Navigator.move('left'); else Lampa.Controller.toggle('menu') },
            right: () => Navigator.move('right'),
            up: () => { if(!this.step('up')) Lampa.Controller.toggle('head') },
            down: () => { this.step('down') },
            back: () => Lampa.Activity.backward()
        })
        Lampa.Controller.toggle('content')
    }

    /**
     * Шаг по вертикали: ближайший ряд, в нём ближайший элемент.
     * Навигатор Lampa требует пересечения по ширине и поэтому перескакивает через строки списка.
     */
    step(direction){
        if(!this.last || !this.root.contains(this.last)){
            if(!Navigator.canmove(direction)) return false
            Navigator.move(direction)
            return true
        }

        const from = this.last.getBoundingClientRect()
        const all = this.root.querySelectorAll('.selector')
        let best = null
        let least = Infinity

        for(let i = 0; i < all.length; i++){
            const box = all[i].getBoundingClientRect()
            const gap = direction === 'down' ? box.top - from.bottom : from.top - box.bottom
            if(all[i] === this.last || gap < -2) continue
            const distance = gap * 10 + Math.abs(box.left - from.left)
            if(distance < least){
                least = distance
                best = all[i]
            }
        }

        if(best) Navigator.focus(best)
        return Boolean(best)
    }

    /** Вызывается при каждом возвращении на экран: из карточки, меню, настроек. */
    wake(){}

    collect(){
        if(!this.root.querySelector('.selector')) return Lampa.Controller.clear()

        const known = this.last && this.root.contains(this.last) ? this.last : this.find(this.lastKey)

        Lampa.Controller.collectionSet(this.root)
        Lampa.Controller.collectionFocus(known || false, this.root)
        this.reveal()
    }

    /** Содержимое поменялось: пересобрать навигацию, если экран сейчас активен. */
    refocus(){
        const active = Lampa.Activity.active()
        if(this.gone || !active || active.activity !== this.activity) return
        if(Lampa.Controller.enabled().name === 'content') this.collect()
        else this.reveal()
    }

    reveal(){
        if(Lampa.Layer && Lampa.Layer.visible) Lampa.Layer.visible(this.root)
    }

    find(key){
        if(!key) return null
        const all = this.root.querySelectorAll('.selector')
        for(let i = 0; i < all.length; i++) if(all[i].getAttribute('data-key') === key) return all[i]
        return null
    }

    /**
     * Сделать элемент доступным пульту, мыши и касанию.
     * @param {{key:string, enter:function, long?:function, anchor?:HTMLElement, rail?:object}} options
     *   anchor — что показать целиком при фокусе, rail — горизонтальная строка, внутри которой лежит элемент
     */
    selectable(element, options){
        const remember = () => {
            this.last = element
            this.lastKey = options.key
            if(options.focus) options.focus()
        }

        element.classList.add('selector')
        if(options.key) element.setAttribute('data-key', options.key)

        $(element)
            .on('hover:focus', guard('focus', () => {
                remember()
                if(options.rail) options.rail.update($(element), true)
                this.scroll.update($(options.anchor || element), !options.top)
            }))
            .on('hover:hover hover:touch', remember)
            .on('hover:enter', guard('enter', () => {
                remember()
                options.enter()
            }))

        if(options.long) $(element).on('hover:long', guard('long', () => {
            remember()
            options.long()
        }))

        return element
    }

    button(name, text, options){
        return this.selectable(el('div', 'wo-button' + (options.primary ? ' wo-button--primary' : ''), [icon(name), el('span', 'wo-button__text', text)]), options)
    }

    /* ---------- строки карточек ---------- */

    /** Горизонтальная строка. draw получает (item, rail, block) и возвращает готовую карточку. */
    rail(title, items, draw){
        const block = el('div', 'wo-rail', el('div', 'wo-rail__title', title))
        const scroll = new Lampa.Scroll({ horizontal: true, over: true, step: 300 })
        const line = el('div', 'wo-rail__line')

        items.forEach((item) => line.appendChild(draw(item, scroll, block)))
        scroll.append(line)
        block.appendChild(node(scroll.render()))
        this.rails.push(scroll)

        return block
    }

    /** Карточка с постером: 2:3, название, год. */
    posterCard(work, options){
        const year = (work.date || '').slice(0, 4)
        const card = el('div', 'wo-poster', [
            picture(work.poster, 'w300', 'wo-poster__image', work.title),
            el('div', 'wo-poster__title', work.title),
            el('div', 'wo-poster__note', options.note === undefined ? [t(work.type), year].filter(Boolean).join(', ') : options.note)
        ])
        return this.selectable(card, options)
    }

    /* ---------- состояния ---------- */

    message(title, text, buttons){
        this.last = null
        empty(this.body)
        put(this.body, el('div', 'wo-message', [
            el('div', 'wo-message__title', title),
            text && el('div', 'wo-message__text', text),
            buttons && el('div', 'wo-actions', buttons)
        ]))
        this.refocus()
    }

    loading(text){
        const label = el('div', 'wo-loading__text', text || t('loading'))
        empty(this.body)
        put(this.body, el('div', 'wo-loading', [el('div', 'wo-loading__bar', el('div', 'wo-loading__fill')), label]))
        this.refocus()
        return (done, all) => {
            if(this.gone || !label.parentNode) return
            label.textContent = t('loading_step', { done: done, all: all })
            label.previousSibling.classList.add('is-exact')
            label.previousSibling.firstChild.style.width = Math.round(done / all * 100) + '%'
        }
    }

    failed(error, retry){
        if(this.gone) return
        report('screen', error)
        this.message(t('error_title'), t('error_descr'), [this.button('retry', t('act_retry'), { key: 'retry', enter: retry })])
    }

    clearRails(){
        this.rails.forEach((rail) => rail.destroy())
        this.rails = []
    }

    pause(){}
    stop(){}

    destroy(){
        this.gone = true
        this.clearRails()
        if(this.scroll) this.scroll.destroy()
        if(this.root.parentNode) this.root.parentNode.removeChild(this.root)
        this.last = null
    }
}
