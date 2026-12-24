/** Settings Manager: страница настроек и чтение параметров. */
import { t } from './lang.js'

export const COMPONENT = 'watchorder_settings'

const DEFAULTS = {
    watchorder_mode: 'recommended',
    watchorder_optional: true,
    watchorder_shorts: true,
    watchorder_specials: true,
    watchorder_animation: true,
    watchorder_spoilers: false,
    watchorder_auto: true,
    watchorder_tmdb_key: '',
    watchorder_catalog_url: ''
}

export function get(name){
    const key = 'watchorder_' + name
    const value = Lampa.Storage.get(key, DEFAULTS[key] + '')

    if(typeof DEFAULTS[key] === 'boolean') return value === true || value === 'true'

    return value === undefined || value === null ? DEFAULTS[key] : value + ''
}

/** Снимок параметров, от которых зависит состав списка. */
export function filters(){
    return {
        optional: get('optional'),
        shorts: get('shorts'),
        specials: get('specials'),
        animation: get('animation')
    }
}

export function init(icon, actions){
    if(!Lampa.SettingsApi) return

    Lampa.SettingsApi.addComponent({ component: COMPONENT, icon: icon, name: 'WatchOrder' })

    const add = (param, name, descr, onChange) => Lampa.SettingsApi.addParam({
        component: COMPONENT,
        param: param,
        field: { name: name, description: descr || '' },
        onChange: onChange || function(){}
    })

    const trigger = (id) => add(
        { name: 'watchorder_' + id, type: 'trigger', default: DEFAULTS['watchorder_' + id] },
        t('set_' + id), t('set_' + id + '_d')
    )

    add({
        name: 'watchorder_mode',
        type: 'select',
        values: { recommended: t('mode_recommended'), release: t('mode_release'), chrono: t('mode_chrono') },
        default: DEFAULTS.watchorder_mode
    }, t('set_mode'), t('set_mode_d'))

    ;['optional', 'shorts', 'specials', 'animation', 'spoilers', 'auto'].forEach(trigger)

    add({ type: 'title' }, t('set_group_data'))
    add({ name: 'watchorder_export', type: 'button' }, t('set_export'), t('set_export_d'), actions.exportProgress)
    add({ name: 'watchorder_import', type: 'button' }, t('set_import'), t('set_import_d'), actions.importProgress)
    add({ name: 'watchorder_clear', type: 'button' }, t('set_clear'), t('set_clear_d'), actions.clearCache)

    add({ type: 'title' }, t('set_group_sources'))
    add({ name: 'watchorder_tmdb_key', type: 'input', values: '', default: '', placeholder: '' }, t('set_key'), t('set_key_d'))
    add({ name: 'watchorder_catalog_url', type: 'input', values: '', default: '', placeholder: '' }, t('set_catalog'), t('set_catalog_d'), actions.reloadCatalog)
}
