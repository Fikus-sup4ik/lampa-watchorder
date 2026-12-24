/** Timeline Renderer: лента событий. На широком экране горизонтальная, на узком вертикальная. */
import { el, icon, picture, put } from './dom.js'
import { openCard } from './open.js'
import { seasons } from './text.js'
import { t } from '../core/lang.js'
import { yearOf } from '../core/util.js'

export const isWide = () => window.innerWidth > window.innerHeight

export function buildTimeline(guide){
    const wide = isWide()
    const box = el('div', 'wo-timeline ' + (wide ? 'wo-timeline--wide' : 'wo-timeline--tall'))
    const line = el('div', 'wo-timeline__line')
    const scroll = wide ? new Lampa.Scroll({ horizontal: true, over: true, step: 300 }) : null
    const release = guide.order() === 'release'
    let lastYear = 0

    guide.list.sequence.forEach((item, index) => {
        const own = item.from ? item.work.seasons.filter((s) => s.n === item.from)[0] : null
        const year = yearOf(own && own.date || item.work.date)
        const mark = el('div', 'wo-stop__mark')
        // В порядке выхода опора — год, в остальных — место в последовательности
        const point = release ? (year !== lastYear ? year || '' : '') : index + 1
        const stop = el('div', 'wo-stop wo-level-' + item.level, [
            el('div', 'wo-stop__point', point),
            el('div', 'wo-stop__axis', el('div', 'wo-stop__node')),
            el('div', 'wo-stop__card', [
                picture(item.work.poster, 'w300', 'wo-stop__poster', item.work.title),
                el('div', 'wo-stop__text', [
                    el('div', 'wo-stop__title', item.work.title + (seasons(item) ? ', ' + seasons(item) : '')),
                    el('div', 'wo-stop__meta', [release ? '№ ' + (index + 1) : year, t(item.work.type)].filter(Boolean).join(' · ')),
                    el('div', 'wo-level', t('level_' + item.level))
                ])
            ])
        ])

        lastYear = year
        stop.querySelector('.wo-stop__poster').appendChild(mark)
        guide.selectable(stop, {
            key: 'stop:' + item.ref + ':' + item.from, rail: scroll, anchor: wide ? box : stop,
            enter: () => openCard(item.work),
            long: () => guide.menu(item)
        })
        guide.watchMark(stop, mark, item)
        put(line, stop)
    })

    if(guide.before){
        const target = guide.data.target
        const stop = el('div', 'wo-stop wo-stop--final', [
            el('div', 'wo-stop__point', icon('play')),
            el('div', 'wo-stop__axis', el('div', 'wo-stop__node')),
            el('div', 'wo-stop__card', [
                picture(target.poster, 'w300', 'wo-stop__poster', target.title),
                el('div', 'wo-stop__text', [el('div', 'wo-stop__title', target.title), el('div', 'wo-stop__meta', t('now_target'))])
            ])
        ])
        guide.selectable(stop, { key: 'final', rail: scroll, anchor: wide ? box : stop, enter: () => openCard(target) })
        put(line, stop)
    }

    if(scroll){
        scroll.append(line)
        guide.rails.push(scroll)
        put(box, $(scroll.render())[0])
    }
    else put(box, line)

    return box
}
