import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { fakeLampa, work } from './helpers.mjs'
import { getJSON, setTransport } from '../src/core/net.js'
import { SourceError } from '../src/core/errors.js'
import * as progress from '../src/core/progress.js'
import { duration, plural } from '../src/core/lang.js'
import { parseQuery } from '../src/search/search.js'
import { parseEntry, pool } from '../src/core/util.js'

let store
beforeEach(() => { store = fakeLampa() })

test('поисковый запрос распознаёт идентификаторы, год и текст', () => {
    assert.deepEqual(parseQuery('tt0903747'), { kind: 'imdb', id: 'tt0903747' })
    assert.deepEqual(parseQuery('https://www.imdb.com/title/tt0903747/?ref_=x'), { kind: 'imdb', id: 'tt0903747' })
    assert.deepEqual(parseQuery('https://www.themoviedb.org/movie/603-the-matrix'), { kind: 'tmdb', type: 'movie', id: '603' })
    assert.deepEqual(parseQuery('tvdb:81189'), { kind: 'tvdb', id: '81189' })
    assert.equal(parseQuery('q642878').id, 'Q642878')
    assert.equal(parseQuery('1999').year, 1999)
    assert.deepEqual(parseQuery('Dune 2021'), { kind: 'text', text: 'Dune', year: 2021, full: 'Dune 2021' })
    assert.deepEqual(parseQuery('  Чужой  '), { kind: 'text', text: 'Чужой' })
})

test('повторяет запрос при временном сбое и не повторяет при 404', async () => {
    let calls = 0
    setTransport(() => ++calls < 2 ? Promise.reject(new SourceError('tmdb', 503)) : Promise.resolve({ ok: 1 }))
    assert.deepEqual(await getJSON('u', { source: 'tmdb', key: 'retry', ttl: 1 }), { ok: 1 })
    assert.equal(calls, 2)

    calls = 0
    setTransport(() => { calls++; return Promise.reject(new SourceError('tmdb', 404)) })
    await assert.rejects(getJSON('u', { source: 'tmdb', key: 'missing', ttl: 1 }))
    assert.equal(calls, 1)
})

test('одинаковые запросы объединяются, ответ берётся из кэша', async () => {
    let calls = 0
    setTransport(() => { calls++; return new Promise((done) => setTimeout(() => done(calls), 10)) })
    const ask = () => getJSON('u', { source: 'tmdb', key: 'same', ttl: 1 })
    assert.deepEqual(await Promise.all([ask(), ask(), ask()]), [1, 1, 1])
    assert.equal(await ask(), 1)
    assert.equal(calls, 1)
})

test('не больше шести запросов к TMDB одновременно', async () => {
    let now = 0, most = 0
    setTransport(() => { most = Math.max(most, ++now); return new Promise((done) => setTimeout(() => { now--; done(1) }, 5)) })
    await Promise.all(Array.from({ length: 20 }, (_, i) => getJSON('u', { source: 'tmdb', key: 'limit' + i, ttl: 1 })))
    assert.equal(most, 6)
})

test('устаревший кэш лучше ошибки', async () => {
    setTransport(() => Promise.resolve('old'))
    await getJSON('u', { source: 'tmdb', key: 'stale', ttl: 1 })
    setTransport(() => Promise.reject(new SourceError('tmdb', 500)))
    assert.equal(await getJSON('u', { source: 'tmdb', key: 'stale', ttl: 0 }), 'old')
})

test('отметки, сводка и следующее произведение', () => {
    const works = [work('m1', '2000-01-01'), work('m2', '2001-01-01'), work('t3', '2002-01-01', { runtime: 600 }), work('m4', '2999-01-01')]
    progress.set('m1', 'watched')
    progress.set('m2', 'skipped')
    const states = Object.fromEntries(works.map((item) => [item.ref, progress.status(item, {})]))
    const total = progress.summary(works.map((item) => ({ ref: item.ref, work: item, released: item.ref !== 'm4' })), states)
    assert.deepEqual([total.done, total.all, total.percent, total.movies, total.tv, total.runtime, total.next.ref], [1, 2, 50, 0, 1, 600, 't3'])
})

test('автоматическая отметка уступает ручной и отключается настройкой', () => {
    const film = work('m1', '2000-01-01')
    assert.deepEqual(progress.status(film, { m1: 'watched' }), { status: 'watched', auto: true })
    progress.set('m1', 'none')
    assert.deepEqual(progress.status(film, { m1: 'watched' }), { status: 'none', auto: false })
    store.watchorder_auto = false
    assert.equal(progress.status(work('m2', ''), { m2: 'watched' }).status, 'none')
})

test('экспорт и импорт: новая отметка побеждает, мусор отбрасывается', () => {
    progress.set('m1', 'watched')
    progress.toggleFavorite({ scope: 'c:mcu', ref: 'm1', title: 'Marvel', backdrop: '/a.jpg' })
    const saved = progress.exportData()

    store = fakeLampa()
    assert.equal(progress.importData(saved), 1)
    assert.ok(progress.isFavorite('c:mcu'))
    assert.equal(progress.importData(saved), 0, 'повторный импорт ничего не меняет')

    assert.equal(progress.importData('не json'), -1)
    assert.equal(progress.importData('{"app":"other"}'), -1)
    assert.equal(progress.importData({ app: 'watchorder', format: 1, items: { '<img>': { s: 'watched', t: 1 }, m5: { s: 'hack', t: 1 } }, favorites: [{ scope: '"><', title: 'x' }] }), 0)
    assert.equal(progress.favorites().length, 1)
})

test('формы слов и длительность', () => {
    assert.deepEqual([1, 2, 5, 11, 21].map((n) => plural('n_movies', n)), ['1 фильм', '2 фильма', '5 фильмов', '11 фильмов', '21 фильм'])
    assert.equal(duration(126), '2\u00a0ч 6\u00a0мин')
    assert.equal(duration(1320), '22\u00a0ч')
})

test('вспомогательные функции', async () => {
    assert.deepEqual(parseEntry('t1403:1-2'), { ref: 't1403', from: 1, to: 2 })
    assert.deepEqual(await pool([1, 2, 3], 2, (n) => n === 2 ? Promise.reject(new Error('x')) : Promise.resolve(n * 2)), [2, null, 6])
})
