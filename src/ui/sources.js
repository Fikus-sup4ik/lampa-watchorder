/** Окно «Откуда эти данные». */
import { el } from './dom.js'
import { t } from '../core/lang.js'
import * as catalog from '../data/catalog.js'

export function showSources(guide){
    const curated = Boolean(guide.data.universe.curated)
    const lines = [
        t('src_note'),
        t('src_people') + (curated ? ' ' + t('src_people_date', { date: catalog.collected() }) : ''),
        curated ? t('src_catalog', { v: catalog.info() }) : t('src_auto'),
        t('src_tmdb')
    ].concat(guide.own ? t('people_link', { id: guide.own.id }) : [], guide.warnings())

    Lampa.Modal.open({
        title: t('src_title'),
        size: 'medium',
        html: $(el('div', 'wo-sources', lines.map((line) => el('p', '', line)))),
        onBack: () => {
            Lampa.Modal.close()
            Lampa.Controller.toggle('content')
        }
    })
}
