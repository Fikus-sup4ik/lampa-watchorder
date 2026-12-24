/** Подписи к произведению: сезоны, факты, причина, источник и уверенность. */
import { t, plural, duration, local } from '../core/lang.js'
import { yearOf } from '../core/util.js'

export function seasons(item){
    if(!item.from) return ''
    return item.from === item.to ? t('season', { a: item.from }) : t('seasons', { a: item.from, b: item.to })
}

export function facts(item){
    const work = item.work
    const own = item.from ? work.seasons.filter((s) => s.n >= item.from && s.n <= item.to) : []
    const episodes = own.reduce((sum, s) => sum + s.eps, 0)
    const runtime = item.from && work.episodes ? work.runtime / work.episodes * episodes : work.runtime
    const year = yearOf(own.length && own[0].date || work.date)

    return [
        year,
        t(work.type),
        runtime && duration(runtime),
        item.relation && t('rel_' + item.relation),
        !item.released && t('unreleased')
    ].filter(Boolean).join(' · ')
}

export function reason(item){
    return item.reasons.map((r) => {
        if(r.names) return t('why_characters', { names: r.names.join(', ') })
        if(r.text) return local(r.text)
        return t('why_' + r.code)
    }).filter(Boolean).join('. ')
}

export function evidence(item){
    const list = item.sources.map((name) => name === 'people' ? plural('source_people', item.votes) : t('source_' + name)).join(', ')
    const quality = t('quality_' + item.quality)
    const text = quality.charAt(0).toUpperCase() + quality.slice(1)
    return list ? t('evidence', { quality: text, sources: list }) : text
}
