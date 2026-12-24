/**
 * Компактная запись базы связей.
 * items: «ссылка роль [b=ветка] [r=ТИП] | подсказка», роль: core — основа, rec — рекомендуется, opt — дополнительно, alt — другая ветка.
 * needs: «цель < обязательно ; рекомендуется ; дополнительно». Перечень исчерпывающий: чего в нём нет, перед целью не нужно.
 * Подсказка с названием нужна только проверке идентификаторов, в интерфейс она не попадает.
 */
const words = (text) => (text || '').trim().split(/\s+/).filter(Boolean)
const lines = (text) => (text || '').split('\n').map((line) => line.trim()).filter(Boolean)

export function universe(data){
    const items = {}
    const needs = {}

    lines(data.items).forEach((line) => {
        const parts = line.split('|')
        const head = words(parts[0])
        const item = { k: head[1], h: (parts[1] || '').trim() }
        head.slice(2).forEach((flag) => { item[flag.charAt(0)] = flag.slice(2) })
        items[head[0]] = item
    })

    lines(data.needs).forEach((line) => {
        const parts = line.split('<')
        const lists = parts[1].split(';').map(words)
        words(parts[0]).forEach((target) => { needs[target] = { req: lists[0] || [], rec: lists[1] || [], opt: lists[2] || [] } })
    })

    for(const target in data.why || {}) if(needs[target]) needs[target].why = data.why[target]

    const order = words(data.order)

    return {
        id: data.id,
        title: data.title,
        about: data.about || null,
        alias: data.alias || [],
        wd: data.wd || [],
        collections: data.collections || [],
        exclude: words(data.exclude),
        items: items,
        order: order,
        chrono: data.chrono === 'order' ? order : words(data.chrono),
        needs: needs
    }
}
