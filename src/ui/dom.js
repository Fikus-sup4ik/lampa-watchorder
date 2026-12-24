/** Построение DOM. Данные попадают в страницу только как текст, поэтому разметка из источников не исполняется. */
import { image } from '../data/tmdb.js'

export function el(tag, name, children){
    const node = document.createElement(tag)
    if(name) node.className = name
    put(node, children)
    return node
}

export function put(node, children){
    if(children === undefined || children === null || children === false) return node
    if(Array.isArray(children)) children.forEach((child) => put(node, child))
    else node.appendChild(typeof children === 'object' ? children : document.createTextNode(children + ''))
    return node
}

export function empty(node){
    while(node.firstChild) node.removeChild(node.firstChild)
    return node
}

export function icon(name){
    const box = document.createElement('span')
    box.className = 'wo-icon'
    box.innerHTML = ICONS[name] || ''
    return box
}

const svg = (body) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>'

/** Знак плагина: последовательность, которая приводит к главному фильму. */
export const LOGO = svg('<path d="M5 4v16"/><circle cx="5" cy="5" r="2" fill="currentColor"/><circle cx="5" cy="12" r="2" fill="currentColor"/><path d="M11 5h9M11 12h9"/><path d="M10 16.5l7 3.5-7 3.5z" transform="translate(1 -2)" fill="currentColor"/>')

const ICONS = {
    play: svg('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
    all: svg('<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M4 7a10 10 0 0 0 0 10M20 7a10 10 0 0 1 0 10"/>'),
    before: svg('<path d="M4 6h10M4 12h7M4 18h10"/><path d="M21 7l-5 5 5 5"/>'),
    timeline: svg('<path d="M2 12h20"/><circle cx="6" cy="12" r="2.4" fill="currentColor"/><circle cx="13" cy="12" r="2.4" fill="currentColor"/><circle cx="19.5" cy="12" r="1.6" fill="currentColor"/>'),
    list: svg('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01" stroke-width="3"/>'),
    people: svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14c2.2 1 3.5 3.2 3.5 6"/>'),
    more: svg('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>'),
    retry: svg('<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4v7h-7"/>'),
    search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>'),
    none: svg('<circle cx="12" cy="12" r="8"/>'),
    watching: svg('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>'),
    watched: svg('<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M8 12.5l2.7 2.7L16 9.5" class="wo-check"/>'),
    skipped: svg('<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>'),
    want: svg('<path d="M7 4h10v16l-5-4-5 4z"/>')
}

/** Картинка, которая грузится, только когда приближается к экрану. Без картинки остаётся подпись. */
export function picture(path, size, name, caption){
    const box = el('div', name + ' layer--visible')

    if(!path){
        box.classList.add('is-empty')
        return put(box, el('span', 'wo-noimage', caption))
    }

    whenVisible(box, () => load(box, path, size, caption))

    return box
}

export function load(box, path, size, caption){
    const img = document.createElement('img')
    img.alt = ''
    img.onload = () => box.classList.add('is-ready')
    img.onerror = () => {
        if(img.parentNode) box.removeChild(img)
        box.classList.add('is-empty')
        if(caption) put(box, el('span', 'wo-noimage', caption))
    }
    img.src = image(path, size)
    box.appendChild(img)
}

export function whenVisible(node, call){
    node.classList.add('layer--visible')
    // До версии 2 Lampa не сообщала о появлении элемента на экране
    if(Lampa.Layer && Lampa.Layer.visible) $(node).one('visible', call)
    else call()
}
