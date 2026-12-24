/** Кнопка «Порядок просмотра» в карточке Lampa и пункт в контекстном меню карточек. */
import { LOGO } from './dom.js'
import { notify, openGuide } from './open.js'
import { findExternal } from '../data/tmdb.js'
import { t } from '../core/lang.js'
import { makeRef } from '../core/util.js'
import { guard, report } from '../core/errors.js'

const isTv = (movie, method) => method === 'tv' || Boolean(movie.original_name || movie.first_air_date || movie.number_of_seasons)

/** Ссылка WatchOrder для карточки. У чужих источников id свой, поэтому ищем по IMDb. */
export function refOf(movie, method){
    const source = movie.source || 'tmdb'
    if((source === 'tmdb' || source === 'cub') && /^\d+$/.test(movie.id + '')) return Promise.resolve(makeRef(isTv(movie, method) ? 'tv' : 'movie', movie.id))
    if(!/^tt\d+$/.test(movie.imdb_id || '')) return Promise.resolve('')
    return findExternal(movie.imdb_id, 'imdb_id').then((works) => works.length ? works[0].ref : '')
}

const open = (movie, method) => refOf(movie, method).then((ref) => {
    if(ref) openGuide({ ref: ref, before: true })
    else notify(t('no_id'))
}, (error) => {
    report('card', error)
    notify(t('error_descr'))
})

export function watchCards(){
    Lampa.Listener.follow('full', guard('full', (event) => {
        if(event.type !== 'complite' || !event.data || !event.data.movie || !event.object || !event.object.activity) return

        const movie = event.data.movie
        const page = event.object.activity.render()
        let place = page.find('.full-start-new__buttons')
        if(!place.length) place = page.find('.full-start__buttons')
        if(!place.length || place.find('.watchorder-button').length) return

        const button = $('<div class="full-start__button selector watchorder-button">' + LOGO + '<span></span></div>')
        button.find('span').text(t('button'))
        button.on('hover:enter', () => open(movie, event.object.method))

        const after = place.find('.button--book')
        if(after.length) after.first().after(button)
        else place.append(button)

        // Навигация по кнопкам уже собрана — добавляем в неё новую
        if(Lampa.Activity.active() && Lampa.Activity.active().activity === event.object.activity && Lampa.Controller.enabled().name === 'full_start') Lampa.Controller.toggle('full_start')
    }))
}

/** Описание плагина в формате Lampa: по нему в меню карточек появляется пункт. */
export const manifest = {
    type: 'video',
    version: WATCHORDER_VERSION,
    name: 'WatchOrder',
    description: '',
    component: 'watchorder_guide',
    onContextMenu: () => ({ name: t('button'), description: '' }),
    onContextLauch: (movie) => open(movie)
}
