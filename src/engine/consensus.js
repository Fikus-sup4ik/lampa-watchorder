/** Общий порядок из многих: в каждой паре произведений побеждает тот, кого большинство ставит раньше. */
import { byDate, uniq } from '../core/util.js'

// Голос базы чуть слабее человеческого: один несогласный зритель её перевешивает, при равенстве она решает спор
const BASE = 0.9
const RELEASE = 0.05

function places(order){
    const out = {}
    order.forEach((ref, index) => { if(out[ref] === undefined) out[ref] = index })
    return out
}

/** Доля пар, стоящих не в порядке выхода: 0 — порядок выхода, около половины — как попало, 1 — задом наперёд. */
export function disorder(order, dateOf){
    let pairs = 0
    let wrong = 0
    for(let i = 0; i < order.length; i++) for(let j = i + 1; j < order.length; j++){
        const side = byDate(dateOf(order[i]), dateOf(order[j]))
        if(!side) continue
        pairs++
        if(side > 0) wrong++
    }
    return pairs ? wrong / pairs : 0
}

/** Доля пар, которые оба порядка ставят одинаково. null — слишком мало общего, чтобы судить. */
export function agreement(first, second){
    const map = places(second)
    const common = uniq(first.filter((ref) => map[ref] !== undefined))
    if(common.length < 3) return null
    let same = 0
    let all = 0
    for(let i = 0; i < common.length; i++) for(let j = i + 1; j < common.length; j++){
        all++
        if(map[common[i]] < map[common[j]]) same++
    }
    return same / all
}

/** Убрать небрежные списки: те, что заметно чаще прочих спорят с остальными. */
function trusted(lists, base){
    if(lists.length < 2) return lists

    const others = lists.map((list) => list.order).concat(base.length > 2 ? [base] : [])
    const marks = lists.map((list) => {
        const all = others.filter((order) => order !== list.order).map((order) => agreement(list.order, order)).filter((value) => value !== null)
        return all.length ? all.reduce((sum, value) => sum + value, 0) / all.length : 1
    })
    const best = Math.max.apply(null, marks)

    return lists.filter((list, index) => marks[index] >= best - 0.08)
}

/** Какие списки годятся для этого вида порядка. */
export function suitable(lists, refs, dateOf, chrono, base){
    const own = lists.map((list) => ({ id: list.id, chrono: list.chrono, order: list.order.filter((ref) => refs.indexOf(ref) >= 0) })).filter((list) => list.order.length > 1)

    // Неподписанный список, далёкий от порядка выхода, — просто набор, а не порядок
    if(!chrono) return trusted(own.filter((list) => !list.chrono && disorder(list.order, dateOf) <= 0.25), base || [])

    // Почти зеркальный порядок — это список «от новых к старым», а не хронология
    const labelled = own.filter((list) => list.chrono && !(list.order.length > 2 && disorder(list.order, dateOf) > 0.8))
    // «Хронологией» нередко подписывают порядок выхода. Если кто-то расставил события иначе, слушаем их
    const real = labelled.filter((list) => disorder(list.order, dateOf) > 0)
    return trusted(real.length ? real : labelled, base || [])
}

/**
 * Ищем расстановку, которая спорит с наименьшим числом голосов: начинаем с порядка базы или выхода
 * и переставляем по одному произведению, пока это уменьшает число недовольных.
 * @param {string[]} refs что расставить
 * @param {Array<{order:string[]}>} lists порядки людей
 * @param {string[]} base порядок из базы, может быть пустым
 */
export function consensus(refs, lists, base, dateOf){
    const maps = lists.map((list) => places(list.order))
    const own = places(base || [])
    const size = refs.length
    // Сколько голосов за то, чтобы i стояло раньше j, минус голоса против
    const lead = refs.map(() => new Array(size))

    for(let i = 0; i < size; i++) for(let j = i + 1; j < size; j++){
        const a = refs[i]
        const b = refs[j]
        let sum = 0

        maps.forEach((map) => { if(map[a] !== undefined && map[b] !== undefined) sum += map[a] < map[b] ? 1 : -1 })
        if(own[a] !== undefined && own[b] !== undefined) sum += own[a] < own[b] ? BASE : -BASE
        sum -= byDate(dateOf(a), dateOf(b)) * RELEASE

        lead[i][j] = sum
        lead[j][i] = -sum
    }

    const order = refs.map((ref, index) => index).sort((x, y) => {
        const a = own[refs[x]]
        const b = own[refs[y]]
        if(a !== undefined && b !== undefined) return a - b
        return byDate(dateOf(refs[x]), dateOf(refs[y])) || x - y
    })

    for(let pass = 0, moved = true; moved && pass < 30; pass++){
        moved = false
        for(let from = 0; from < size; from++){
            const item = order[from]
            let gain = 0
            let best = 0.0001
            let to = from

            for(let i = from - 1; i >= 0; i--){
                gain += lead[item][order[i]]
                if(gain > best){ best = gain; to = i }
            }
            gain = 0
            for(let i = from + 1; i < size; i++){
                gain += lead[order[i]][item]
                if(gain > best){ best = gain; to = i }
            }

            if(to !== from){
                order.splice(from, 1)
                order.splice(to, 0, item)
                moved = true
            }
        }
    }

    return order.map((index) => refs[index])
}
