/** Минимальная среда Lampa для проверок в Node: хранилище, язык, запросы. */
export function fakeLampa(start = {}){
    const store = { language: 'ru', ...start }
    globalThis.Lampa = {
        Storage: {
            get: (name, fallback) => {
                const value = store[name] === undefined ? fallback : store[name]
                try{ return typeof value === 'string' && /^[[{]/.test(value) ? JSON.parse(value) : value }
                catch(e){ return fallback }
            },
            set: (name, value) => { store[name] = JSON.parse(JSON.stringify(value)) },
            field: (name) => store[name] || ''
        },
        Utils: { hash: (text) => text },
        TMDB: { api: (path) => 'https://tmdb/' + path, key: () => 'k', image: (path) => path }
    }
    return store
}

let next = 1
export const person = (id, ...names) => ({ p: id, n: 'actor ' + id, c: names, o: 0 })

/** Карточка в том же виде, в каком её отдаёт normalizeWork. */
export function work(ref, date, extra = {}){
    const tv = ref[0] === 't'
    const made = {
        ref, type: tv ? 'tv' : 'movie', id: Number(ref.slice(1)), title: extra.title || ref, original: extra.title || ref, date, end: '',
        overview: '', poster: '', backdrop: '', runtime: 100, episodes: 0, seasons: [], collection: null, cast: [], directors: [], keywords: [],
        genres: [], animation: false, votes: 1000 - next++, rating: 7, imdb: '', tvdb: 0, wikidata: '', ...extra
    }
    made.cast = made.cast.map((item, index) => ({ ...item, o: index }))
    return made
}

export const byRef = (...works) => Object.fromEntries(works.map((item) => [item.ref, item]))
export const ALL = { optional: true, shorts: true, specials: true, animation: true }
