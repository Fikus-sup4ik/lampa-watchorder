/**
 * Metadata Provider: Wikidata (лицензия CC0). Отсюда берём связи: серия (P179), франшиза (P8345),
 * вымышленная вселенная (P1434), предыдущее/следующее (P155/P156), спин-офф (P2512), основа (P144).
 * Ключ не нужен, сервер разрешает запросы из браузера (CORS).
 */
import { getJSON } from '../core/net.js'
import { makeRef, uniq } from '../core/util.js'

const DAY = 1440
const ENDPOINT = 'https://query.wikidata.org/sparql'
const API = 'https://www.wikidata.org/w/api.php'
const ENTITY = 'http://www.wikidata.org/entity/'

// «Серии», которые на деле являются списками, брендами, реестрами или подборками
const NOT_A_STORY = ['Q431289', 'Q138337574', 'Q13406463', 'Q861437', 'Q10387680']

function sparql(name, query, ttl){
    const text = query.replace(/\s+/g, ' ').trim()

    return getJSON(ENDPOINT + '?format=json&query=' + encodeURIComponent(text), {
        source: 'wikidata',
        key: 'wd2:' + name + ':' + text,
        ttl: ttl || DAY * 7,
        map: (json) => json.results.bindings.map((row) => {
            const out = {}
            for(const field in row) out[field] = row[field].value.replace(ENTITY, '')
            return out
        })
    })
}

const list = (text) => text ? text.split(',') : []
const strip = (name) => 'REPLACE(STR(' + name + '),"' + ENTITY + '","")'

function refOf(row, m, t){
    return row[m] ? makeRef('movie', row[m]) : row[t] ? makeRef('tv', row[t]) : ''
}

const values = (qids) => qids.map((q) => 'wd:' + q).join(' ')

// Планировщик Wikidata быстро выполняет UNION и подзапросы, но не «путь через |» и не VALUES по свойствам
const membership = (item, group) =>
    ' { ' + item + ' wdt:P179 ' + group + ' BIND("S" AS ?how) } UNION { ' + item + ' wdt:P8345 ' + group + ' BIND("F" AS ?how) } UNION { ' + item + ' wdt:P1434 ' + group + ' BIND("U" AS ?how) }'

const known = (item) => ' { ' + item + ' wdt:P4947 [] } UNION { ' + item + ' wdt:P4983 [] }'

const isStory = (types) => !types.some((type) => NOT_A_STORY.indexOf(type) >= 0)

/** Найти произведение: сначала по идентификатору TMDB, затем по ссылке из самой TMDB. */
function locate(type, id, qid){
    return sparql('item', 'SELECT ?i WHERE { ?i wdt:' + (type === 'tv' ? 'P4983' : 'P4947') + ' "' + id + '" } LIMIT 3').then((rows) => {
        const found = rows.map((row) => row.i)
        if(!found.length) return /^Q\d+$/.test(qid || '') ? [qid] : []
        return found
    })
}

/** Группы, в которые входит произведение, и прямые связи с другими произведениями. */
export function context(type, id, qid, lang){
    return locate(type, id, qid).then((seeds) => {
        if(!seeds.length) return { groups: [], edges: [], found: false }

        const seed = ' VALUES ?i { ' + values(seeds) + ' }'

        const groups = sparql('groups',
            'SELECT ?how ?g ?label ?en ?c WHERE {' + seed + membership('?i', '?g') + ' OPTIONAL { ?g wdt:P31 ?c }' +
            ' OPTIONAL { ?g rdfs:label ?en FILTER(LANG(?en)="en") } OPTIONAL { ?g rdfs:label ?label FILTER(LANG(?label)="' + lang + '") } }')

        const links = sparql('links',
            'SELECT DISTINCT ?rel ?m ?t WHERE {' + seed +
            ' { ?i wdt:P155 ?x BIND("prev" AS ?rel) } UNION { ?i wdt:P156 ?x BIND("next" AS ?rel) } UNION { ?i wdt:P2512 ?x BIND("child" AS ?rel) }' +
            ' UNION { ?i wdt:P144 ?x BIND("based" AS ?rel) } UNION { ?x wdt:P2512 ?i BIND("parent" AS ?rel) } UNION { ?x wdt:P144 ?i BIND("basis" AS ?rel) }' +
            ' OPTIONAL { ?x wdt:P4947 ?m } OPTIONAL { ?x wdt:P4983 ?t } FILTER(BOUND(?m) || BOUND(?t)) }')

        return Promise.all([groups, links]).then((result) => {
            const seen = {}
            let found = []

            result[0].forEach((row) => {
                // «Batman in film», «Superman in other media» — подборки о персонаже, а не одна история
                if(/ in (film|films|other media|television|popular culture)$/i.test(row.en || '')) return
                const group = seen[row.g] || { q: row.g, title: row.label || row.en || row.g, types: [], size: 0, how: [] }
                if(row.c && group.types.indexOf(row.c) < 0) group.types.push(row.c)
                if(group.how.indexOf(row.how) < 0) group.how.push(row.how)
                if(!seen[row.g]) found.push(seen[row.g] = group)
            })

            found = found.filter((group) => isStory(group.types) || group.types.indexOf('Q196600') >= 0 || group.types.indexOf('Q130371093') >= 0)

            const edges = result[1].map((row) => ({ rel: row.rel, ref: refOf(row, 'm', 't') }))

            if(!found.length) return { groups: found, edges: edges, found: true }

            return sparql('sizes', 'SELECT ?g (COUNT(DISTINCT ?x) AS ?n) WHERE { VALUES ?g { ' + values(found.map((group) => group.q)) + ' }' + membership('?x', '?g') + known('?x') + ' } GROUP BY ?g', DAY * 3).then((sizes) => {
                sizes.forEach((row) => { seen[row.g].size = parseInt(row.n, 10) || 0 })
                return { groups: found, edges: edges, found: true }
            })
        })
    })
}

const inside = (qids) => ' { SELECT DISTINCT ?i ?how WHERE { VALUES ?g { ' + values(qids) + ' }' + membership('?i', '?g') + ' } }'

/** Состав групп: всё, у чего есть идентификатор TMDB. */
export function members(qids){
    const group = (name) => '(GROUP_CONCAT(DISTINCT ' + strip('?' + name) + ';separator=",") AS ?' + name + 's)'

    return sparql('members',
        'SELECT ?i ?m ?t (MIN(?d) AS ?date) ' + group('c') + ' ' + group('gn') + ' ' + group('s') +
        ' (GROUP_CONCAT(DISTINCT ?how;separator=",") AS ?hows) (SAMPLE(?en) AS ?title) WHERE {' + inside(qids) +
        ' OPTIONAL { ?i wdt:P4947 ?m } OPTIONAL { ?i wdt:P4983 ?t } FILTER(BOUND(?m) || BOUND(?t))' +
        ' OPTIONAL { ?i wdt:P577 ?d1 } OPTIONAL { ?i wdt:P580 ?d2 } BIND(COALESCE(?d1, ?d2) AS ?d)' +
        ' OPTIONAL { ?i wdt:P31 ?c } OPTIONAL { ?i wdt:P136 ?gn } OPTIONAL { ?i wdt:P179 ?s }' +
        ' OPTIONAL { ?i rdfs:label ?en FILTER(LANG(?en)="en") } } GROUP BY ?i ?m ?t LIMIT 400', DAY * 3).then((rows) => {
        const seen = {}
        const result = rows.map((row) => ({
            q: row.i,
            ref: refOf(row, 'm', 't'),
            title: row.title || '',
            date: (row.date || '').slice(0, 10),
            types: list(row.cs),
            genres: list(row.gns),
            lines: list(row.ss),
            hows: list(row.hows)
        })).filter((item) => {
            if(!item.ref || seen[item.ref]) return false
            return seen[item.ref] = true
        })

        let lines = []
        result.forEach((item) => { lines = lines.concat(item.lines) })
        lines = uniq(lines)

        if(!lines.length) return result

        // Фазы, бренды и подборки линиями повествования не считаем
        return sparql('lines', 'SELECT ?s ?c WHERE { VALUES ?s { ' + values(lines) + ' } ?s wdt:P31 ?c }').then((types) => {
            const bad = types.filter((row) => NOT_A_STORY.indexOf(row.c) >= 0).map((row) => row.s)
            result.forEach((item) => { item.lines = item.lines.filter((line) => bad.indexOf(line) < 0) })
            return result
        })
    })
}

/** Связи между участниками групп. Принимает результат members(). */
export function edges(list){
    const refs = {}
    list.forEach((item) => { (refs[item.q] = refs[item.q] || []).push(item.ref) })

    const qids = Object.keys(refs).sort()
    if(qids.length < 2) return Promise.resolve([])

    return sparql('edges',
        'SELECT ?i ?rel ?b WHERE { VALUES ?i { ' + values(qids) + ' }' +
        ' { ?i wdt:P155 ?b BIND("prev" AS ?rel) } UNION { ?i wdt:P156 ?b BIND("next" AS ?rel) } UNION { ?i wdt:P2512 ?b BIND("child" AS ?rel) } }', DAY * 3).then((rows) => {
        const seen = {}
        const out = []

        rows.forEach((row) => (refs[row.i] || []).forEach((a) => (refs[row.b] || []).forEach((b) => {
            // Приводим к одному направлению: from предшествует to
            const edge = row.rel === 'prev' ? { rel: 'next', from: b, to: a } : { rel: row.rel === 'next' ? 'next' : 'spinoff', from: a, to: b }
            const key = edge.rel + edge.from + edge.to
            if(edge.from === edge.to || seen[key]) return
            seen[key] = true
            out.push(edge)
        })))

        return out
    })
}

export function groupInfo(qid, lang){
    return sparql('info', 'SELECT ?label ?en WHERE { OPTIONAL { wd:' + qid + ' rdfs:label ?label FILTER(LANG(?label)="' + lang + '") } OPTIONAL { wd:' + qid + ' rdfs:label ?en FILTER(LANG(?en)="en") } }', DAY * 30)
        .then((rows) => ({ q: qid, title: rows[0] && (rows[0].label || rows[0].en) || qid }))
}

/** Поиск франшиз и персонажей по названию. */
export function searchEntities(query, lang){
    const url = API + '?action=wbsearchentities&format=json&origin=*&type=item&limit=20&language=' + lang + '&uselang=' + lang + '&search=' + encodeURIComponent(query)

    return getJSON(url, {
        source: 'wikidata',
        key: 'wd2:search:' + lang + ':' + query.toLowerCase(),
        ttl: DAY,
        map: (json) => (json.search || []).map((item) => ({ q: item.id, title: item.label || item.id, descr: item.description || '' }))
    }).then((found) => {
        if(!found.length) return { groups: [], characters: [] }

        const all = values(found.map((f) => f.q))

        return sparql('kinds',
            'SELECT ?q ?kind (COUNT(DISTINCT ?i) AS ?n) WHERE { VALUES ?q { ' + all + ' } { {' + membership('?i', '?q') + ' } BIND("group" AS ?kind) }' +
            ' UNION { ?i wdt:P674 ?q BIND("character" AS ?kind) } UNION { ?q wdt:P1441 ?i BIND("character" AS ?kind) }' + known('?i') + ' } GROUP BY ?q ?kind', DAY).then((rows) => {
            const pick = (kind, min) => rows.filter((row) => row.kind === kind && parseInt(row.n, 10) >= min).map((row) => {
                const item = found.filter((f) => f.q === row.q)[0]
                return { q: row.q, title: item.title, descr: item.descr, size: parseInt(row.n, 10) }
            }).sort((a, b) => b.size - a.size)

            return { groups: pick('group', 2), characters: pick('character', 1) }
        })
    })
}

/** Произведения, в которых есть персонаж. */
export function characterWorks(qid){
    return sparql('character',
        'SELECT DISTINCT ?m ?t WHERE { { ?i wdt:P674 wd:' + qid + ' } UNION { wd:' + qid + ' wdt:P1441 ?i }' +
        ' OPTIONAL { ?i wdt:P4947 ?m } OPTIONAL { ?i wdt:P4983 ?t } FILTER(BOUND(?m) || BOUND(?t)) } LIMIT 80')
        .then((rows) => uniq(rows.map((row) => refOf(row, 'm', 't')).filter(Boolean)))
}
