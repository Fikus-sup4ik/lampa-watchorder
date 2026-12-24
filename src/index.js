/** Lampa Integration: точка входа. Подключает экраны, меню, настройки и кнопку в карточке. */
import styles from './ui/styles.css'
import * as lang from './core/lang.js'
import * as settings from './core/settings.js'
import { guard, report, errorLog } from './core/errors.js'
import { LOGO } from './ui/dom.js'
import { SCREEN, openHome, openGuide } from './ui/open.js'
import { Home } from './ui/home.js'
import { Guide } from './ui/guide.js'
import { Search, List } from './ui/find.js'
import { manifest, watchCards } from './ui/card.js'
import * as transfer from './ui/transfer.js'
import { resolve } from './engine/resolver.js'
import { compose } from './engine/order.js'
import { search } from './search/search.js'

function addStyles(){
    const tag = document.createElement('style')
    tag.appendChild(document.createTextNode(styles))
    document.head.appendChild(tag)
}

function addMenu(){
    if(Lampa.Menu && Lampa.Menu.addButton) return Lampa.Menu.addButton(LOGO, lang.t('menu'), openHome)

    const item = $('<li class="menu__item selector" data-action="watchorder"><div class="menu__ico">' + LOGO + '</div><div class="menu__text"></div></li>')
    item.find('.menu__text').text(lang.t('menu'))
    item.on('hover:enter', openHome)
    $('.menu .menu__list').eq(0).append(item)
}

const start = guard('start', () => {
    lang.init()
    addStyles()

    Lampa.Component.add(SCREEN.home, Home)
    Lampa.Component.add(SCREEN.guide, Guide)
    Lampa.Component.add(SCREEN.search, Search)
    Lampa.Component.add(SCREEN.list, List)

    // Части независимы: сбой одной на старой версии Lampa не отключает остальные
    guard('settings', () => settings.init(LOGO, transfer))()
    guard('card', watchCards)()
    guard('menu', addMenu)()
    guard('manifest', () => {
        if(!Lampa.Manifest) return
        // Lampa показывает в меню карточки название плагина, а описание — подписью под ним
        manifest.description = lang.t('button')
        Lampa.Manifest.plugins = manifest
    })()
})

// Плагин могли добавить дважды: из разных адресов или вместе со сборкой
if(!window.LampaWatchOrder){
    window.LampaWatchOrder = { version: WATCHORDER_VERSION, open: openGuide, resolve: resolve, compose: compose, search: search, errors: errorLog }

    if(window.appready) start()
    else if(window.Lampa) Lampa.Listener.follow('app', (event) => { if(event.type === 'ready') start() })
    else report('start', 'Lampa not found')
}
