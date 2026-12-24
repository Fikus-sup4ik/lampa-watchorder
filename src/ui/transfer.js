/** Экспорт, импорт прогресса и очистка кэша — вызываются из настроек. */
import { ask, choose, notify } from './open.js'
import { exportData, importData } from '../core/progress.js'
import { getJSON } from '../core/net.js'
import { clear } from '../core/cache.js'
import * as catalog from '../data/catalog.js'
import { report } from '../core/errors.js'
import { t } from '../core/lang.js'

// На телевизорах нет ни файлов, ни буфера обмена: там остаётся перенос по ссылке
const canSaveFile = () => typeof Blob !== 'undefined' && window.URL && window.URL.createObjectURL && 'download' in document.createElement('a') && !(Lampa.Platform && Lampa.Platform.is && (Lampa.Platform.is('tizen') || Lampa.Platform.is('webos') || Lampa.Platform.is('orsay')))
const canOpenFile = () => typeof FileReader !== 'undefined' && canSaveFile()

function copy(text){
    if(!Lampa.Utils.copyTextToClipboard) return notify(t('fail_copy'))
    Lampa.Utils.copyTextToClipboard(text, () => notify(t('done_copy')), () => notify(t('fail_copy')))
}

function save(text){
    const link = document.createElement('a')
    const url = window.URL.createObjectURL(new Blob([text], { type: 'application/json' }))
    link.href = url
    link.download = 'watchorder-' + new Date().toISOString().slice(0, 10) + '.json'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setTimeout(() => window.URL.revokeObjectURL(url), 10000)
}

export function exportProgress(){
    const items = [{ title: t('copy'), run: copy }]
    if(canSaveFile()) items.push({ title: t('save_file'), run: save })
    choose(t('set_export'), items, (item) => item.run(exportData()))
}

function accept(data){
    const count = importData(data)
    notify(count < 0 ? t('fail_import') : t('done_import', { n: count }))
}

function pickFile(){
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json,application/json'
    input.onchange = () => {
        if(!input.files[0]) return
        const reader = new FileReader()
        reader.onload = () => accept(reader.result)
        reader.onerror = () => notify(t('fail_import'))
        reader.readAsText(input.files[0])
    }
    input.click()
}

export function importProgress(){
    const items = [
        { title: t('paste'), run: () => ask(t('paste'), '', (text) => { if(text) accept(text) }) },
        { title: t('open_url'), run: () => ask(t('open_url'), 'https://', (url) => {
            if(!/^https?:\/\/.+/.test(url)) return
            // ttl 0: файл по ссылке мог обновиться
            getJSON(url, { source: 'other', key: 'import:' + url, ttl: 0 }).then(accept, (error) => {
                report('import', error)
                notify(t('fail_load'))
            })
        }) }
    ]
    if(canOpenFile()) items.splice(1, 0, { title: t('open_file'), run: pickFile })
    choose(t('set_import'), items, (item) => item.run())
}

export const clearCache = () => clear().then(() => notify(t('done_clear')))

export const reloadCatalog = () => catalog.reload().then(() => notify(t('done_catalog', { v: catalog.info() })))
