import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ALL, byRef, person, work } from './helpers.mjs'
import { Universe } from '../src/engine/relations.js'
import { compose, releaseOrder } from '../src/engine/order.js'
import { recastLeads, sameCharacter, sharedCharacters } from '../src/engine/characters.js'
import { universe as parse } from '../src/data/catalog/parse.js'
import { splitCharacters } from '../src/data/tmdb.js'
import { LEVEL, RELATION } from '../src/engine/types.js'

const refs = (list) => list.map((item) => item.ref)
const saga = { collection: { id: 1, name: 'Saga' } }

test('один актёр в разных ролях связью не считается', () => {
    const a = work('m1', '2000-01-01', { cast: [person(5, 'John Smith')] })
    const b = work('m2', '2005-01-01', { cast: [person(5, 'Peter Brown')] })
    assert.equal(sharedCharacters(a, b).length, 0)
    const universe = new Universe({ works: byRef(a, b) })
    assert.equal(compose(universe, { target: 'm2', before: true, mode: 'recommended', filters: ALL }).sequence.length, 0)
})

test('тот же актёр в той же роли — общий герой', () => {
    assert.ok(sameCharacter(['Tony Stark', 'Iron Man'], ['Iron Man']))
    assert.ok(sameCharacter(['James T. Kirk'], ['Captain Kirk']))
    assert.ok(!sameCharacter(['The Doctor'], ['The King']))
})

test('героя называем именем, общим для обоих произведений', () => {
    const a = work('m1', '2000-01-01', { cast: [person(7, 'Hotel Manager', 'Charon')] })
    const b = work('m2', '2005-01-01', { cast: [person(7, 'Charon')] })
    assert.equal(sharedCharacters(a, b)[0].name, 'Charon')
})

test('роли разбираются на имена, безымянные отбрасываются', () => {
    assert.deepEqual(splitCharacters('Tony Stark / Iron Man (voice)'), ['Tony Stark', 'Iron Man'])
    assert.deepEqual(splitCharacters('Self'), [])
})

test('продолжение требует предыдущие части с теми же героями', () => {
    const cast = [person(1, 'Anna Bell'), person(2, 'Tom Reed')]
    const universe = new Universe({ works: byRef(work('m1', '2000-01-01', { ...saga, cast }), work('m2', '2003-01-01', { ...saga, cast }), work('m3', '2006-01-01', { ...saga, cast })) })
    const result = compose(universe, { target: 'm3', before: true, mode: 'recommended', filters: ALL })
    assert.deepEqual(refs(result.sequence), ['m1', 'm2'])
    assert.ok(result.sequence.every((item) => item.level === LEVEL.REQUIRED && item.quality === 'HIGH' && item.reasons.length))
    assert.deepEqual(refs(compose(universe, { target: 'm1', before: true, mode: 'recommended', filters: ALL }).sequence), [])
})

test('связь с низкой уверенностью не становится обязательной', () => {
    const cast = [person(1, 'Anna Bell')]
    const universe = new Universe({ works: byRef(work('m1', '2000-01-01', { cast }), work('t2', '2003-01-01', { cast })) })
    universe.evidence = () => ({ sources: [], quality: 'LOW' })
    assert.notEqual(universe.need('m1', 't2').level, LEVEL.REQUIRED)
})

test('перезапуск с другими актёрами уходит в другую ветку', () => {
    const a = work('m1', '1990-01-01', { ...saga, cast: [person(1, 'Sarah Connor')] })
    const b = work('m2', '2015-01-01', { ...saga, cast: [person(9, 'Sarah Connor')], keywords: ['reboot'] })
    assert.ok(recastLeads(a, b))
    const result = compose(new Universe({ works: byRef(a, b) }), { target: 'm2', before: true, mode: 'recommended', filters: ALL })
    assert.deepEqual(refs(result.sequence), [])
    assert.deepEqual(refs(result.alternate), ['m1'])
    assert.equal(result.alternate[0].relation, RELATION.REBOOT)
})

test('порядок выхода делит сериал там, где между сезонами вышел фильм', () => {
    const show = work('t1', '2010-01-01', { seasons: [{ n: 1, date: '2010-01-01', eps: 8 }, { n: 2, date: '2011-01-01', eps: 8 }, { n: 3, date: '2013-01-01', eps: 8 }] })
    const works = byRef(show, work('m2', '2012-01-01'))
    assert.deepEqual(releaseOrder({ works }, ['t1', 'm2']), [{ ref: 't1', from: 1, to: 2 }, { ref: 'm2', from: 0, to: 0 }, { ref: 't1', from: 3, to: 3 }])
    assert.deepEqual(releaseOrder({ works }, ['t1']), [{ ref: 't1', from: 0, to: 0 }])
})

const curated = () => parse({
    id: 'x', title: { ru: 'Х', en: 'X' },
    items: `m1 core | A 2000
            m2 core | B 2002
            m3 core r=PREQUEL | C 2004
            m4 opt | D 2005
            m5 alt b=old | E 1990
            m6 alt b=guest r=CROSSOVER | F 1991`,
    order: 'm1 m2 m3 m4', chrono: 'm3 m1 m2 m4',
    needs: 'm4 < m1 m2 ; m3 ;'
})

const curatedWorks = () => byRef(work('m1', '2000-01-01'), work('m2', '2002-01-01'), work('m3', '2004-01-01'), work('m4', '2005-01-01'), work('m5', '1990-01-01'), work('m6', '1991-01-01'))

test('проверенная база задаёт порядок, хронологию и важность', () => {
    const universe = new Universe({ works: curatedWorks(), curated: curated() })
    const run = (options) => compose(universe, { filters: ALL, mode: 'recommended', ...options })

    assert.deepEqual(refs(run({}).sequence), ['m1', 'm2', 'm3', 'm4'])
    assert.deepEqual(refs(run({ mode: 'chrono' }).sequence), ['m3', 'm1', 'm2', 'm4'])
    assert.deepEqual(refs(run({}).alternate), ['m5', 'm6'])

    const before = run({ target: 'm4', before: true })
    assert.deepEqual(before.sequence.map((item) => item.ref + item.level), ['m10', 'm20', 'm31'])
    assert.deepEqual(refs(before.alternate), ['m5'], 'гость из соседней вселенной не показывается перед фильмом')
    assert.deepEqual(refs(run({ target: 'm4', before: true, onlyRequired: true }).sequence), ['m1', 'm2'])
})

test('фильтры прячут необязательное и считают скрытое', () => {
    const universe = new Universe({ works: curatedWorks(), curated: curated() })
    const result = compose(universe, { mode: 'recommended', filters: { ...ALL, optional: false } })
    assert.deepEqual(refs(result.sequence), ['m1', 'm2', 'm3'])
    assert.equal(result.filtered, 1)
})

test('найденное сверх базы не становится первым шагом', () => {
    const works = { ...curatedWorks(), ...byRef(work('m9', '1980-01-01')) }
    const result = compose(new Universe({ works, curated: curated() }), { mode: 'recommended', filters: ALL })
    assert.equal(result.sequence[0].ref, 'm1')
    assert.equal(result.sequence.filter((item) => item.ref === 'm9')[0].level, LEVEL.OPTIONAL)
})
