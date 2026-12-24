/** Общие мелочи без зависимостей от Lampa. */

/** Короткая ссылка на произведение: m603 — фильм, t1396 — сериал. */
export function makeRef(type, id){
    return (type === 'tv' ? 't' : 'm') + id
}

export function parseRef(ref){
    return { type: ref.charAt(0) === 't' ? 'tv' : 'movie', id: parseInt(ref.slice(1), 10) }
}

/** Ссылка с сезонами: t1403:1-2 → { ref:'t1403', from:1, to:2 }. */
export function parseEntry(text){
    const parts = text.split(':')
    if(!parts[1]) return { ref: parts[0], from: 0, to: 0 }
    const range = parts[1].split('-')
    return { ref: parts[0], from: parseInt(range[0], 10), to: parseInt(range[1] || range[0], 10) }
}

export function uniq(list){
    const seen = {}
    return list.filter((item) => {
        if(seen['_' + item]) return false
        seen['_' + item] = true
        return true
    })
}

export function intersects(a, b){
    return (a || []).some((item) => (b || []).indexOf(item) >= 0)
}

export function yearOf(date){
    const year = parseInt((date || '').slice(0, 4), 10)
    return year > 1800 ? year : 0
}

/** Сравнение дат ISO; произведения без даты всегда в конце. */
export function byDate(a, b){
    const x = a || '9999-99-99'
    const y = b || '9999-99-99'
    return x < y ? -1 : x > y ? 1 : 0
}

export function today(){
    const d = new Date()
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)
}

export function escapeHtml(text){
    return String(text === undefined || text === null ? '' : text)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

/** Выполнить задачи не более чем по limit одновременно. Ошибка одной не останавливает остальные. */
export function pool(items, limit, worker, onStep){
    return new Promise((resolve) => {
        const results = new Array(items.length)
        let next = 0
        let done = 0

        if(!items.length) return resolve(results)

        const settle = (index, value) => {
            results[index] = value
            done++
            if(onStep) onStep(done, items.length)
            if(done === items.length) resolve(results)
            else run()
        }

        const run = () => {
            if(next >= items.length) return
            const index = next++
            worker(items[index], index).then((value) => settle(index, value), () => settle(index, null))
        }

        for(let i = 0; i < Math.min(limit, items.length); i++) run()
    })
}
