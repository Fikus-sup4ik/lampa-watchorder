/**
 * Сеть: очередь на каждый источник, один запрос на один ключ, повторы, тайм-ауты,
 * устаревший кэш вместо ошибки, если источник не отвечает.
 */
import * as cache from './cache.js'
import { SourceError, isTemporary, report } from './errors.js'

const LIMITS = { tmdb: 6, wikidata: 2, other: 2 }
const TIMEOUTS = { tmdb: 12000, wikidata: 15000, other: 15000 }
const RETRIES = 2

const queues = {}
const inflight = {}

let transport = lampaTransport

/** Подмена транспорта для тестов вне Lampa. */
export function setTransport(fn){
    transport = fn || lampaTransport
}

function lampaTransport(url, options){
    return new Promise((resolve, reject) => {
        const net = new Lampa.Reguest()
        net.timeout(options.timeout)
        net.silent(url, resolve, (xhr) => {
            const retry = xhr && xhr.getResponseHeader ? parseInt(xhr.getResponseHeader('Retry-After'), 10) : 0
            const error = new SourceError(options.source, xhr ? xhr.status : 0)
            error.retryAfter = retry || 0
            reject(error)
        })
    })
}

function schedule(source, job){
    const queue = queues[source] || (queues[source] = { active: 0, wait: [] })

    return new Promise((resolve, reject) => {
        const start = () => {
            queue.active++
            const finish = () => {
                queue.active--
                if(queue.wait.length) queue.wait.shift()()
            }
            job().then((value) => { finish(); resolve(value) }, (error) => { finish(); reject(error) })
        }

        if(queue.active < (LIMITS[source] || LIMITS.other)) start()
        else queue.wait.push(start)
    })
}

function attempt(url, options, left){
    let started = 0

    return schedule(options.source, () => {
        started = Date.now()
        return transport(url, options)
    }).catch((error) => {
        // Источник уже молчал полный тайм-аут: повтор только удвоит ожидание зрителя
        const silent = Date.now() - started >= options.timeout * 0.9
        if(left <= 0 || silent || !isTemporary(error)) throw error

        const step = RETRIES - left + 1
        const pause = Math.min(error.retryAfter ? error.retryAfter * 1000 : 500 * Math.pow(2, step) + Math.random() * 300, 20000)

        return new Promise((resolve) => setTimeout(resolve, pause)).then(() => attempt(url, options, left - 1))
    })
}

/**
 * @param {string} url
 * @param {{source:string, key:string, ttl:number, map?:function}} params
 *   key — ключ кэша без API-ключа; map — сжать ответ перед сохранением
 */
export function getJSON(url, params){
    const key = params.key

    if(inflight[key]) return inflight[key]

    const request = cache.read(key, params.ttl).then((hit) => {
        if(hit && hit.fresh) return hit.value

        const options = { source: params.source, timeout: TIMEOUTS[params.source] || TIMEOUTS.other }

        return attempt(url, options, RETRIES).then((data) => {
            const value = params.map ? params.map(data) : data
            cache.write(key, value)
            return value
        }, (error) => {
            if(hit && isTemporary(error)){
                report('net.stale ' + params.source, error)
                return hit.value
            }
            throw error
        })
    })

    const release = () => { delete inflight[key] }

    inflight[key] = request
    request.then(release, release)

    return request
}
