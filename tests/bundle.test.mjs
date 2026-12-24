import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'acorn'

for(const file of ['dist/watchorder.js', 'dist/watchorder.min.js']) test(file + ' — чистый ES5 без новых методов', () => {
    const code = readFileSync(file, 'utf8')
    assert.doesNotThrow(() => parse(code, { ecmaVersion: 5 }))
    // Этих методов нет в браузерах телевизоров, а полифилы плагин не несёт
    for(const name of ['Object.assign', 'Object.values', 'Object.entries', 'Array.from', '.includes(', '.findIndex(', '.startsWith(', '.endsWith(', '.repeat(', '.padStart(', '.flat(', 'Symbol.', '.finally(', 'new Map', 'new Set', 'fetch(', '.closest(', '.replaceChildren(']) assert.ok(!code.includes(name), name)
})

test('в сборке нет ключей TMDB', () => {
    assert.doesNotMatch(readFileSync('dist/watchorder.js', 'utf8'), /['"][0-9a-f]{32}['"]/)
})
