/**
 * Cache Manager.
 * Память + собственная база IndexedDB (через Lampa.DB, если она есть).
 * База отдельная, поэтому «Очистить кэш» не трогает данные Lampa.
 */
import { report } from './errors.js'

const TABLE = 'responses'
const MEMORY_LIMIT = 400

let memory = {}
let order = []
let db = null
let opening = null

function remember(key, record){
    if(!memory[key]) order.push(key)
    memory[key] = record
    while(order.length > MEMORY_LIMIT) delete memory[order.shift()]
}

function open(){
    if(opening) return opening

    opening = new Promise((resolve) => {
        if(typeof Lampa === 'undefined' || typeof Lampa.DB !== 'function') return resolve(null)

        // На части телевизоров открытие IndexedDB не отвечает вовсе — не ждём его вечно
        const timer = setTimeout(() => resolve(null), 3000)

        try{
            const base = new Lampa.DB('watchorder', [TABLE], 1)
            base.logs = false
            base.openDatabase().then(() => {
                clearTimeout(timer)
                db = base
                resolve(base)
            }, (e) => {
                clearTimeout(timer)
                report('cache.open', e)
                resolve(null)
            })
        }
        catch(e){
            clearTimeout(timer)
            report('cache.open', e)
            resolve(null)
        }
    })

    return opening
}

/** @returns Promise<{value, time, fresh}|null> */
export function read(key, ttlMinutes){
    const wrap = (record) => record ? {
        value: record.value,
        time: record.time,
        fresh: Date.now() - record.time < ttlMinutes * 60000
    } : null

    if(memory[key]) return Promise.resolve(wrap(memory[key]))

    return open().then((base) => {
        if(!base) return null
        return base.getData(TABLE, key, -1, true).then((row) => {
            if(!row) return null
            const record = { value: row.value, time: row.time }
            remember(key, record)
            return wrap(record)
        }, () => null)
    })
}

export function write(key, value){
    remember(key, { value: value, time: Date.now() })
    return open().then((base) => base ? base.rewriteData(TABLE, key, value).then(() => true, () => false) : false)
}

export function clear(){
    memory = {}
    order = []
    return open().then((base) => base ? base.clearTable(TABLE).then(() => true, () => false) : true)
}
