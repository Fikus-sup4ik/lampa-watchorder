import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ALL, byRef, fakeLampa, person, work } from './helpers.mjs'
import { agreement, consensus, disorder, suitable } from '../src/engine/consensus.js'
import { Universe } from '../src/engine/relations.js'
import { compose } from '../src/engine/order.js'
import { universe as parse } from '../src/data/catalog/parse.js'
import { commonName, gather, mentions, rate, stem, votes } from '../src/data/people.js'
import { setTransport } from '../src/core/net.js'
import catalog from '../src/data/catalog/index.js'

const refs = (list) => list.map((item) => item.ref)
const list = (id, order, chrono = false) => ({ id, chrono, order: order.split(' ') })
const dates = { m1: '2001', m2: '2002', m3: '2003', m4: '2004', m5: '2005' }
const dateOf = (ref) => dates[ref]
const all = Object.keys(dates)

test('в каждой паре побеждает большинство', () => {
    const lists = [list(1, 'm2 m1 m3 m4 m5'), list(2, 'm2 m1 m3 m4 m5'), list(3, 'm1 m2 m3 m4 m5')]
    assert.deepEqual(consensus(all, lists, [], dateOf), ['m2', 'm1', 'm3', 'm4', 'm5'])
})

test('один несогласный зритель перевешивает базу, при равенстве решает база', () => {
    assert.deepEqual(consensus(['m1', 'm2'], [list(1, 'm2 m1')], ['m1', 'm2'], dateOf), ['m2', 'm1'])
    assert.deepEqual(consensus(['m1', 'm2'], [list(1, 'm2 m1'), list(2, 'm1 m2')], ['m2', 'm1'], dateOf), ['m2', 'm1'])
})

test('чего нет ни в одном списке, встаёт по дате выхода', () => {
    assert.deepEqual(consensus(all, [list(1, 'm1 m3 m5')], [], dateOf), all)
})

test('списки, расставленные как попало или задом наперёд, не голосуют', () => {
    assert.equal(disorder(['m3', 'm2', 'm1'], dateOf), 1)
    const lists = [list(1, 'm1 m2 m3 m4 m5'), list(2, 'm5 m4 m3 m2 m1'), list(3, 'm5 m1 m4 m2 m3')]
    assert.deepEqual(suitable(lists, all, dateOf, false, []).map((item) => item.id), [1])
})

test('небрежная хронология отсеивается, если спорит с остальными', () => {
    const good = 'm3 m1 m2 m4 m5'
    const lists = [list(1, good, true), list(2, good, true), list(3, 'm5 m4 m2 m3 m1', true), list(4, 'm1 m2 m3 m4 m5')]
    assert.deepEqual(suitable(lists, all, dateOf, true, []).map((item) => item.id), [1, 2])
    assert.equal(agreement(['m1', 'm2'], ['m1', 'm2']), null)
})

test('порядок выхода с подписью «хронология» уступает настоящей хронологии', () => {
    const lists = [list(1, 'm1 m2 m3 m4 m5', true), list(2, 'm3 m1 m2 m4 m5', true)]
    assert.deepEqual(suitable(lists, all, dateOf, true, []).map((item) => item.id), [2])
})

const saga = () => {
    const cast = [person(1, 'Anna Bell')]
    const seasons = [1, 2, 3].map((n) => ({ n, date: '200' + n + '-01-01', eps: 8 }))
    return byRef(work('t1', '2001-01-01', { cast, seasons }), work('m2', '2002-06-01', { cast }), work('m3', '2004-01-01', { cast }))
}

test('сериалу возвращается деление на сезоны из базы', () => {
    const curated = parse({ id: 'x', title: { ru: 'Х', en: 'X' }, items: 't1 core | A 2001\nm2 core | B 2002\nm3 core | C 2004', order: 't1:1-2 m2 t1:3 m3', chrono: 't1 m2 m3' })
    const universe = new Universe({ works: saga(), curated, lists: [list(1, 't1 m2 m3'), list(2, 't1 m2 m3')] })
    const result = compose(universe, { mode: 'recommended', filters: ALL })
    assert.deepEqual(result.sequence.map((item) => item.ref + ':' + item.from + '-' + item.to), ['t1:1-2', 'm2:0-0', 't1:3-3', 'm3:0-0'])
    assert.equal(result.people, 2)
    assert.equal(result.sequence[0].votes, 2)
    assert.ok(result.sequence[0].sources.includes('people'))
})

test('выбранный список зрителя показывается как есть, перед фильмом — его начало', () => {
    const universe = new Universe({ works: saga(), lists: [list(1, 'm3 t1 m2')] })
    const own = ['m3', 't1', 'm99', 'm2']
    assert.deepEqual(refs(compose(universe, { mode: 'recommended', filters: ALL, own }).sequence), ['m3', 't1', 'm2'])
    assert.deepEqual(refs(compose(universe, { mode: 'recommended', filters: ALL, own, target: 'm2', before: true }).sequence), ['m3', 't1'])
})

test('список от новых к старым хронологией не считается, обрывок — тоже', () => {
    assert.equal(suitable([list(1, 'm5 m4 m3 m2 m1', true)], all, dateOf, true, []).length, 0)
    const works = byRef(...all.map((ref) => work(ref, dates[ref] + '-01-01')))
    assert.equal(compose(new Universe({ works, lists: [list(1, 'm2 m1', true)] }), { mode: 'chrono', filters: ALL }).people, 0)
})

test('дыра в серии, которая почти вся связана с фильмом, заполняется', () => {
    const cast = [person(1, 'Mr Spock')]
    const line = { collection: { id: 7, name: 'Trek' } }
    const universe = new Universe({ works: byRef(work('m1', '1979-01-01', { ...line, cast }), work('m2', '1982-01-01', { ...line, cast }), work('m3', '1984-01-01', line), work('m4', '2009-01-01', { cast })) })
    assert.deepEqual(refs(compose(universe, { target: 'm4', before: true, mode: 'recommended', filters: ALL }).sequence), ['m1', 'm2', 'm3'])
})

test('без списков хронология честно помечается неточной', () => {
    const result = compose(new Universe({ works: saga() }), { mode: 'chrono', filters: ALL })
    assert.equal(result.people, 0)
    assert.equal(result.chronoExact, false)
})

test('название франшизы очищается от номера части', () => {
    assert.equal(stem('John Wick: Chapter 4'), 'john wick')
    assert.equal(stem('Cars 3'), 'cars')
    assert.equal(stem('Rocky II'), 'rocky')
    assert.equal(stem('The Matrix Collection'), 'the matrix')
    assert.equal(stem('Тачки (Коллекция)'), 'тачки')
})

test('общая часть названий и упоминание франшизы целыми словами', () => {
    assert.equal(commonName(['Rise of the Planet of the Apes', 'Dawn of the Planet of the Apes', 'War of the Planet of the Apes']), 'planet of the apes')
    assert.equal(commonName(['Raiders of the Lost Ark', 'The Godfather']), '')
    assert.ok(mentions('My Hunger Games order', 'The Hunger Games'))
    assert.ok(!mentions('Oscars 2020', 'cars'))
})

test('рейтинги, автоматические и огромные списки отбрасываются', () => {
    const make = (name, size = 5) => ({ id: 1, name, about: '', size })
    assert.equal(rate(make('Cars ranked'), ['cars']), -1)
    assert.equal(rate(make('Cars', 500), ['cars']), -1)
    assert.ok(rate(make('Cars chronological order'), ['cars']) > rate(make('Cars'), ['cars']))
    assert.equal(rate(make('Weekend', 40), ['cars']), 0)
})

test('от одного автора берётся один голос, имя автора дальше не идёт', async () => {
    fakeLampa()
    const lists = { 1: ['ann', [1, 2]], 2: ['ann', [2, 1]], 3: ['bob', [1, 2]] }
    setTransport((url) => {
        const id = /list\/(\d+)/.exec(url)
        if(!id) return Promise.resolve({ total_results: 3, total_pages: 1, results: [1, 2, 3].map((n) => ({ id: n, name: 'Cars order', item_count: 2 })) })
        const [by, order] = lists[id[1]]
        return Promise.resolve({ id: id[1], name: 'Cars order', created_by: by, item_count: 2, total_pages: 1, items: order.map((n) => ({ id: n, media_type: 'movie' })) })
    })
    const found = await gather(['m1', 'm2'], ['cars'])
    assert.equal(found.length, 2)
    assert.deepEqual(votes([{ order: ['m1', 'm2', 'm1'] }, { order: ['m1'] }]), { m1: 2, m2: 1 })
})

test('собранные списки в порядке: без повторов, без имён авторов, по делу', () => {
    let total = 0
    catalog.universes.forEach((universe) => {
        const ids = universe.lists.map((item) => item.id)
        assert.equal(new Set(ids).size, ids.length, universe.id)
        universe.lists.forEach((item) => {
            total++
            assert.deepEqual(Object.keys(item).sort(), ['chrono', 'id', 'order'])
            const order = item.order.split(' ')
            assert.ok(order.every((ref) => /^[mt]\d+$/.test(ref)), universe.id)
            assert.ok(order.filter((ref) => universe.items[ref]).length > 1, universe.id + ' ' + item.id)
        })
    })
    assert.ok(total > 150)
})
