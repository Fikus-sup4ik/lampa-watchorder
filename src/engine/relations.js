/**
 * Relationship Engine.
 * Решает, чем произведение приходится целевому, насколько оно нужно и откуда это известно.
 */
import { RELATION as R, LEVEL as L, QUALITY as Q, WD } from './types.js'
import { sharedCharacters, recastLeads } from './characters.js'
import { intersects } from '../core/util.js'

const LINE_MAX = 25

const has = (work, words) => work.keywords.some((word) => words.indexOf(word) >= 0)

export const isPrequel = (work) => has(work, ['prequel'])
export const isRestart = (work) => has(work, ['reboot', 'remake'])

/** Отсев по Wikidata: до загрузки карточек, чтобы не тратить запросы. */
export function isJunkMember(member){
    if(intersects(member.types, WD.junk) || intersects(member.genres, WD.junkGenres)) return true
    return /^lego\b/i.test(member.title)
}

/** Отсев по TMDB: документальные, новости, ток-шоу, реалити и почти никому не известные записи. */
export function isJunkWork(work){
    if(work.genres.some((id) => id === 99 || id === 10763 || id === 10767 || id === 10764)) return true
    if(/^lego\b/i.test(work.original) || /^lego\b/i.test(work.title)) return true
    return Boolean(work.date) && work.votes < 5 && work.runtime > 0 && work.runtime < 45 && work.type === 'movie'
}

/** Форма произведения: полноценная часть, короткометражка или специальный выпуск. */
export function formOf(work, member){
    const types = member ? member.types : []
    if(intersects(types, WD.short) && !(work.runtime > 45)) return 'short'
    if(work.type === 'movie' && work.runtime > 0 && work.runtime < 40) return intersects(types, WD.special) ? 'special' : 'short'
    if(intersects(types, WD.webShort)) return 'short'
    if(intersects(types, WD.special)) return 'special'
    return 'full'
}

export class Universe {
    /**
     * @param {{id,title,works,members,edges,curated,qids}} data
     *   works — карточки TMDB по ссылке, members — сведения Wikidata по ссылке
     */
    constructor(data){
        this.id = data.id
        this.title = data.title
        this.works = data.works
        this.members = data.members || {}
        this.edges = data.edges || []
        this.curated = data.curated || null
        this.items = this.curated ? this.curated.items : {}
        this.lines = this.collectLines()
        this.shared = {}
    }

    refs(){
        return Object.keys(this.works)
    }

    /** Линии повествования: коллекции TMDB и серии Wikidata разумного размера. */
    collectLines(){
        const sizes = {}
        const lines = {}

        this.refs().forEach((ref) => {
            const work = this.works[ref]
            const member = this.members[ref]
            const own = (member ? member.lines : []).slice()
            if(work.collection) own.push('c' + work.collection.id)
            lines[ref] = own
            own.forEach((line) => { sizes[line] = (sizes[line] || 0) + 1 })
        })

        for(const ref in lines) lines[ref] = lines[ref].filter((line) => sizes[line] > 1 && sizes[line] <= LINE_MAX)

        this.sizes = sizes

        return lines
    }

    sameLine(a, b){
        return intersects(this.lines[a], this.lines[b]) || this.linked('next', a, b) || this.linked('next', b, a)
    }

    sameCollection(a, b){
        const x = this.works[a].collection
        const y = this.works[b].collection
        return Boolean(x && y && x.id === y.id)
    }

    linked(rel, from, to){
        return this.edges.some((edge) => edge.rel === rel && edge.from === from && edge.to === to)
    }

    characters(first, second){
        const key = first + '>' + second
        return this.shared[key] || (this.shared[key] = sharedCharacters(this.works[first], this.works[second]))
    }

    form(ref){
        const item = this.items[ref]
        return item && item.f || formOf(this.works[ref], this.members[ref])
    }

    prequel(ref){
        const item = this.items[ref]
        if(item && item.r) return item.r === R.PREQUEL
        const member = this.members[ref]
        return isPrequel(this.works[ref]) || Boolean(member && intersects(member.types, WD.prequel))
    }

    /** Тип связи для подписи. Без target — роль внутри вселенной. */
    relation(ref, target){
        const work = this.works[ref]
        const item = this.items[ref]
        const form = this.form(ref)

        if(item && item.r) return item.r
        if(form === 'short') return R.SHORT_FILM
        if(form === 'special') return R.SPECIAL_EPISODE
        if(has(work, ['remake'])) return R.REMAKE
        if(has(work, ['reboot'])) return R.REBOOT
        if(this.edges.some((edge) => edge.rel === 'spinoff' && edge.to === ref) || has(work, ['spin off', 'spin-off', 'spinoff'])) return R.SPIN_OFF
        if(this.prequel(ref)) return R.PREQUEL

        const base = target ? this.works[target] : this.main()

        if(base && work.animation && !base.animation) return R.ANIMATED_EXTENSION
        if(this.lines[ref].length && !this.firstInLine(ref)){
            // «Первый мститель» стоит в общей линии Marvel, но продолжением чужого фильма от этого не становится
            return work.collection && this.firstInCollection(ref) ? R.SHARED_UNIVERSE : R.DIRECT_SEQUEL
        }
        if(this.lines[ref].length) return null
        if(has(work, ['crossover'])) return R.CROSSOVER
        if(base && base.ref === ref) return null
        if(work.type === 'tv') return R.RELATED_SERIES
        return this.refs().length > 1 ? R.SHARED_UNIVERSE : null
    }

    firstInLine(ref){
        const date = this.works[ref].date || '9999'
        return !this.refs().some((other) => other !== ref && this.sameLine(ref, other) && (this.works[other].date || '9999') < date)
    }

    firstInCollection(ref){
        const date = this.works[ref].date || '9999'
        return !this.refs().some((other) => other !== ref && this.sameCollection(ref, other) && (this.works[other].date || '9999') < date)
    }

    /** Представитель главной линии: самое известное произведение самой длинной линии. */
    main(){
        if(this.anchor) return this.anchor
        const rank = (ref) => Math.max.apply(null, [0].concat(this.lines[ref].map((line) => this.sizes[line])))
        const refs = this.refs().filter((ref) => this.form(ref) === 'full')
        refs.sort((a, b) => (rank(b) - rank(a)) || (this.works[b].votes - this.works[a].votes))
        return this.anchor = this.works[refs[0] || this.refs()[0]]
    }

    /** Кто подтверждает, что произведение относится к этой вселенной. */
    evidence(ref, target){
        const sources = []
        const member = this.members[ref]
        const work = this.works[ref]
        const hows = member ? member.hows : []

        if(this.items[ref]) sources.push('watchorder')
        if(member) sources.push('wikidata')
        if(work.collection && (target ? this.sameCollection(ref, target) : this.sizes['c' + work.collection.id] > 1)) sources.push('tmdb')

        const chars = target ? this.characters(ref, target).length > 0 : false
        let quality = Q.LOW

        if(this.items[ref] || sources.indexOf('tmdb') >= 0 || hows.indexOf('S') >= 0) quality = Q.HIGH
        else if(target && (this.sameLine(ref, target) || this.linked('spinoff', target, ref) || this.linked('spinoff', ref, target))) quality = Q.HIGH
        else if(member) quality = (hows.indexOf('F') >= 0 && hows.indexOf('U') >= 0) || chars ? Q.HIGH : Q.MEDIUM
        else if(chars) quality = Q.MEDIUM

        if(chars && sources.indexOf('tmdb') < 0) sources.push('tmdb')

        return { sources: sources, quality: quality }
    }

    /**
     * Насколько ref нужен перед просмотром target.
     * @returns {{level:number, reasons:Array, quality:string, sources:Array, relation:string}}
     */
    need(ref, target){
        const result = this.judge(ref, target)
        const proof = this.evidence(ref, target)

        result.quality = result.editorial ? Q.HIGH : proof.quality
        result.sources = proof.sources
        result.relation = result.relation || this.relation(ref, target)

        // Непроверенная связь никогда не становится обязательной
        if(result.level === L.REQUIRED && result.quality === Q.LOW) result.level = L.OPTIONAL

        return result
    }

    judge(ref, target){
        const y = this.works[ref]
        const x = this.works[target]
        const item = this.items[ref]
        const own = this.items[target]
        const needs = this.curated && this.curated.needs[target]

        if(needs){
            const note = needs.why && needs.why[ref]
            const reasons = note ? [{ code: 'text', text: note }] : this.characterReason(ref, target)
            if((needs.req || []).indexOf(ref) >= 0) return { level: L.REQUIRED, editorial: true, reasons: reasons.length ? reasons : [{ code: 'story' }] }
            if((needs.rec || []).indexOf(ref) >= 0) return { level: L.RECOMMENDED, editorial: true, reasons: reasons.length ? reasons : [{ code: 'context' }] }
            if((needs.opt || []).indexOf(ref) >= 0) return { level: L.OPTIONAL, editorial: true, reasons: reasons.length ? reasons : [{ code: 'extra' }] }
        }

        if(item && (item.b || '') !== (own && own.b || '') && item.b) return { level: L.ALTERNATE, editorial: true, relation: item.r || R.ALTERNATE_TIMELINE, reasons: [{ code: 'branch', text: item.n }] }
        // Список редакции исчерпывающий: остальное для этого произведения не нужно
        if(needs) return { level: L.NONE, editorial: true, reasons: [{ code: 'not_needed' }] }

        // В проверенном порядке ref стоит позже target: смотреть его заранее нельзя
        if(this.place(ref) >= 0 && this.place(target) >= 0 && this.place(ref) > this.place(target)) return { level: L.NONE, editorial: true, reasons: [{ code: 'not_needed' }] }

        const line = this.sameLine(ref, target)
        const chars = this.characters(ref, target)
        const form = this.form(ref)
        const strong = chars.filter((c) => c.a < 5 && c.b < 15 || c.a < 15 && c.b < 5)
        const reasons = this.characterReason(ref, target)

        if(form === 'short') return { level: chars.length || line ? L.OPTIONAL : L.NONE, reasons: reasons.length ? reasons : [{ code: 'short' }] }
        if(form === 'special') return { level: chars.length || line ? L.OPTIONAL : L.NONE, reasons: reasons.length ? reasons : [{ code: 'special' }] }
        if(item && item.k === 'opt') return { level: L.OPTIONAL, editorial: true, reasons: reasons.length ? reasons : [{ code: 'extra' }] }

        // Перезапуск: всё, что вышло раньше и без общих героев, — прежняя версия
        if(!chars.length && (isRestart(x) && line || recastLeads(y, x))){
            return { level: L.ALTERNATE, relation: isRestart(x) && line ? R.REBOOT : R.ALTERNATE_TIMELINE, reasons: [{ code: 'recast' }] }
        }

        // Приквел можно понять без фильмов, которые идут после него по сюжету
        const soft = this.prequel(target) && !this.prequel(ref)

        // Полнометражные фильмы по аниме-сериалу — отдельные приключения, друг от друга они почти не зависят
        const filler = x.animation && y.animation && x.type === 'movie' && this.longestLine(target) > 4 && this.hasParentSeries(target)

        if(filler && y.type === 'movie') return { level: L.OPTIONAL, reasons: reasons.length ? reasons : [{ code: 'same_series' }] }

        if(line){
            if(strong.length) return { level: soft ? L.RECOMMENDED : L.REQUIRED, reasons: soft ? [{ code: 'prequel_of' }] : reasons }
            const near = this.linked('next', ref, target) || this.lineDistance(ref, target) === 1
            if(near) return { level: L.RECOMMENDED, reasons: reasons.length ? reasons : [{ code: 'previous' }] }
            if(this.firstInLine(ref)) return { level: L.RECOMMENDED, reasons: [{ code: 'origin' }] }
            return { level: this.lineDistance(ref, target) <= 4 ? L.RECOMMENDED : L.OPTIONAL, reasons: reasons.length ? reasons : [{ code: 'same_series' }] }
        }

        // Анимационные фильмы и сериалы по одной франшизе чаще дополняют друг друга, чем продолжают
        const cartoons = y.animation && x.animation && y.type !== x.type

        if(this.linked('spinoff', ref, target)){
            return { level: strong.length && !soft ? L.REQUIRED : L.RECOMMENDED, reasons: [{ code: 'spinoff_of' }].concat(reasons) }
        }

        if(strong.length){
            const lead = strong.some((c) => c.a < 3 && c.b < 3)
            if(cartoons && x.type === 'tv') return { level: L.OPTIONAL, reasons: reasons }
            // Общий голос у мультсериала и игрового фильма ещё не делает их одной историей
            if(filler || y.animation !== x.animation) return { level: L.RECOMMENDED, reasons: reasons }
            if(lead && y.type === 'tv' && !soft) return { level: L.REQUIRED, reasons: reasons }
            return { level: L.RECOMMENDED, reasons: reasons }
        }

        return { level: L.NONE, reasons: [{ code: 'universe' }] }
    }

    place(ref){
        if(!this.curated) return -1
        if(!this.places){
            this.places = {}
            this.curated.order.forEach((item, index) => { this.places[item.split(':')[0]] = index })
        }
        return this.places[ref] === undefined ? -1 : this.places[ref]
    }

    longestLine(ref){
        return Math.max.apply(null, [0].concat(this.lines[ref].map((line) => this.sizes[line])))
    }

    hasParentSeries(ref){
        return this.refs().some((other) => {
            const work = this.works[other]
            return work.type === 'tv' && work.animation && (work.date || '9999') < (this.works[ref].date || '') && this.characters(other, ref).some((c) => c.a < 5 && c.b < 5)
        })
    }

    characterReason(ref, target){
        const names = this.characters(ref, target).slice(0, 3).map((c) => c.name)
        return names.length ? [{ code: 'characters', names: names }] : []
    }

    /** Сколько частей той же линии вышло между ref и target (1 — соседние). */
    lineDistance(ref, target){
        const from = this.works[ref].date || ''
        const to = this.works[target].date || '9999'
        return 1 + this.refs().filter((other) => other !== ref && other !== target && this.sameLine(other, target) && this.form(other) === 'full' &&
            (this.works[other].date || '9999') > from && (this.works[other].date || '9999') < to).length
    }

    /** Роль произведения во вселенной целиком, без привязки к конкретному фильму. */
    standing(ref){
        const item = this.items[ref]
        const form = this.form(ref)
        const work = this.works[ref]
        const proof = this.evidence(ref)
        const main = this.main()
        const out = (level, code) => ({ level: level, reasons: [{ code: code, text: item && item.n }], quality: proof.quality, sources: proof.sources, relation: this.relation(ref) })

        if(item){
            if(item.b) return out(L.ALTERNATE, 'branch')
            if(item.k === 'core') return out(L.REQUIRED, 'core')
            if(item.k === 'rec') return out(L.RECOMMENDED, 'context')
            if(item.k === 'opt') return out(L.OPTIONAL, 'extra')
        }

        if(form === 'short') return out(L.OPTIONAL, 'short')
        if(form === 'special') return out(L.OPTIONAL, 'special')
        if(ref !== main.ref && !this.sameLine(ref, main.ref) && !this.characters(ref, main.ref).length && !this.characters(main.ref, ref).length && recastLeads(work, main)){
            const result = out(L.ALTERNATE, 'recast')
            result.relation = R.ALTERNATE_TIMELINE
            return result
        }

        // Найдено автоматически поверх проверенного списка — не навязываем
        if(this.curated) return out(L.OPTIONAL, 'found')

        if(ref === main.ref || this.sameLine(ref, main.ref)) return out(L.REQUIRED, 'core')
        if(proof.quality === Q.LOW) return out(L.OPTIONAL, 'universe')
        if(work.animation && !main.animation) return out(L.OPTIONAL, 'animated')
        return out(this.lines[ref].length || this.characters(ref, main.ref).length || work.type === 'tv' ? L.RECOMMENDED : L.OPTIONAL, 'universe')
    }
}
