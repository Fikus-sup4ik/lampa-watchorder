import { test } from 'node:test'
import assert from 'node:assert/strict'
import catalog from '../src/data/catalog/index.js'
import { valid } from '../src/data/catalog.js'
import { parseEntry } from '../src/core/util.js'
import { RELATION } from '../src/engine/types.js'

test('формат базы верен', () => assert.ok(valid(catalog)))

for(const universe of catalog.universes) test('база: ' + universe.id, () => {
    const items = Object.keys(universe.items)
    const known = (ref, where) => assert.ok(universe.items[ref], where + ': ' + ref + ' не описан в items')

    items.forEach((ref) => {
        assert.match(ref, /^[mt]\d+$/)
        assert.ok(['core', 'rec', 'opt', 'alt'].includes(universe.items[ref].k), ref)
        if(universe.items[ref].r) assert.ok(RELATION[universe.items[ref].r], ref + ' ' + universe.items[ref].r)
    })

    for(const name of ['order', 'chrono']){
        universe[name].map(parseEntry).forEach((item) => known(item.ref, name))
        assert.equal(new Set(universe[name]).size, universe[name].length, name + ': повтор')
    }

    // Основная линия целиком стоит в рекомендуемом порядке. В хронологии места может не быть:
    // такие произведения интерфейс показывает отдельно, «Место в хронологии неизвестно»
    items.filter((ref) => universe.items[ref].k === 'core' && !universe.items[ref].b).forEach((ref) => {
        assert.ok(universe.order.some((item) => parseEntry(item).ref === ref), 'order: нет ' + ref)
    })

    for(const [target, need] of Object.entries(universe.needs)){
        known(target, 'needs')
        const all = [...need.req, ...need.rec, ...need.opt]
        all.forEach((ref) => known(ref, 'needs ' + target))
        assert.equal(new Set(all).size, all.length, 'needs ' + target + ': повтор')
        assert.ok(!all.includes(target), target + ' требует сам себя')
    }
})
