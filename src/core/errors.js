/** Error Handler: единый журнал и понятные пользователю сообщения. */

const journal = []

/** Сбой источника. Обычная функция, а не класс: наследование Error в ES5 тянет за собой Map и Reflect. */
export function SourceError(source, status, message){
    const error = new Error(message || (source + ' ' + status))
    error.source = source
    error.status = status || 0
    return error
}

/** Есть ли смысл повторить запрос. */
export function isTemporary(error){
    const status = error && error.status || 0
    return status === 0 || status === 408 || status === 429 || status >= 500
}

export function report(where, error){
    const message = (error && (error.message || error.statusText)) || String(error)
    journal.push({ time: Date.now(), where: where, message: message })
    if(journal.length > 50) journal.shift()
    if(typeof console !== 'undefined') console.log('WatchOrder', where, message)
}

export function errorLog(){
    return journal.slice()
}

/** Обёртка для обработчиков интерфейса: сбой плагина не должен ломать Lampa. */
export function guard(where, fn){
    return function(){
        try{
            return fn.apply(this, arguments)
        }
        catch(e){
            report(where, e)
        }
    }
}
