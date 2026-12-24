/** Metadata Provider: TMDB. Адреса и ключ берём у Lampa, поэтому её прокси и зеркала работают сами. */
import { getJSON } from '../core/net.js'
import { makeRef, uniq } from '../core/util.js'
import { get as setting } from '../core/settings.js'

const DAY = 1440
const CAST_LIMIT = 30

function language(){
    return Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru'
}

function request(path, params, ttl, map){
    const query = ['language=' + language()]
    for(const name in params) query.push(name + '=' + encodeURIComponent(params[name]))
    const tail = query.join('&')

    return getJSON(Lampa.TMDB.api(path + '?api_key=' + (setting('tmdb_key') || Lampa.TMDB.key()) + '&' + tail), {
        source: 'tmdb',
        key: 'tmdb2:' + path + '?' + tail,
        ttl: ttl,
        map: map
    })
}

export function image(path, size){
    return path ? Lampa.TMDB.image('t/p/' + size + path) : ''
}

/** Делим «Tony Stark / Iron Man (voice)» на имена. Безымянные роли связью не считаются. */
export function splitCharacters(text){
    return uniq((text || '')
        .replace(/\([^)]*\)/g, ' ')
        .split(/\s*(?:\/|,|;|\||、)\s*/)
        .map((name) => name.replace(/["“”«»]/g, '').replace(/\s+/g, ' ').trim())
        .filter((name) => name.length > 1 && !/^(self|himself|herself|narrator|additional voices?|various|host|various characters|extra)$/i.test(name)))
}

function castOf(json, isTv){
    const source = isTv ? json.aggregate_credits : json.credits
    const list = source && source.cast || []

    return list.slice(0, CAST_LIMIT).map((person, index) => {
        const raw = isTv ? (person.roles || []).map((role) => role.character).join(' / ') : person.character
        return {
            p: person.id,
            n: person.name,
            c: /archive footage/i.test(raw || '') ? [] : splitCharacters(raw),
            o: index
        }
    }).filter((person) => person.c.length)
}

/** Привести ответ TMDB к компактному виду: в кэш уходят только нужные поля. */
export function normalizeWork(json, type){
    const isTv = type === 'tv'
    const date = (isTv ? json.first_air_date : json.release_date) || ''
    const words = json.keywords && (json.keywords.keywords || json.keywords.results) || []
    const genres = (json.genres || []).map((genre) => genre.id)
    const ids = json.external_ids || {}
    const crew = json.credits && json.credits.crew || []
    const episode = isTv ? (json.episode_run_time && json.episode_run_time[0]) || (json.last_episode_to_air && json.last_episode_to_air.runtime) || 0 : 0

    return {
        ref: makeRef(type, json.id),
        type: type,
        id: json.id,
        title: (isTv ? json.name : json.title) || '',
        original: (isTv ? json.original_name : json.original_title) || '',
        date: date,
        end: isTv && /ended|canceled/i.test(json.status || '') ? json.last_air_date || '' : '',
        overview: json.overview || '',
        poster: json.poster_path || '',
        backdrop: json.backdrop_path || '',
        runtime: isTv ? episode * (json.number_of_episodes || 0) : json.runtime || 0,
        episodes: json.number_of_episodes || 0,
        seasons: isTv ? (json.seasons || []).filter((s) => s.season_number > 0).map((s) => ({ n: s.season_number, date: s.air_date || '', eps: s.episode_count || 0 })) : [],
        collection: json.belongs_to_collection ? { id: json.belongs_to_collection.id, name: json.belongs_to_collection.name } : null,
        cast: castOf(json, isTv),
        directors: (isTv ? json.created_by || [] : crew.filter((c) => c.job === 'Director')).map((c) => c.name).slice(0, 3),
        keywords: words.map((word) => (word.name || '').toLowerCase()),
        genres: genres,
        animation: genres.indexOf(16) >= 0,
        votes: json.vote_count || 0,
        rating: json.vote_average || 0,
        imdb: json.imdb_id || ids.imdb_id || '',
        tvdb: ids.tvdb_id || 0,
        wikidata: ids.wikidata_id || ''
    }
}

export function work(type, id){
    return request(type + '/' + id, {
        append_to_response: (type === 'tv' ? 'aggregate_credits' : 'credits') + ',keywords,external_ids'
    }, DAY * 7, (json) => normalizeWork(json, type))
}

export function collection(id){
    return request('collection/' + id, {}, DAY * 7, (json) => ({
        id: json.id,
        title: json.name || '',
        overview: json.overview || '',
        poster: json.poster_path || '',
        backdrop: json.backdrop_path || '',
        parts: (json.parts || []).filter((part) => !part.media_type || part.media_type === 'movie').map((part) => ({ ref: makeRef('movie', part.id), date: part.release_date || '' }))
    }))
}

/** Краткая запись для списков и поиска. */
export function brief(json, forced){
    const type = forced || json.media_type || (json.first_air_date !== undefined || json.name ? 'tv' : 'movie')
    return {
        ref: makeRef(type, json.id),
        type: type,
        id: json.id,
        title: json.title || json.name || '',
        original: json.original_title || json.original_name || '',
        date: json.release_date || json.first_air_date || '',
        poster: json.poster_path || '',
        backdrop: json.backdrop_path || '',
        votes: json.vote_count || 0,
        popularity: json.popularity || 0
    }
}

const isWork = (item) => item.media_type === 'movie' || item.media_type === 'tv'

export function search(query){
    return request('search/multi', { query: query, include_adult: false }, 60, (json) => {
        const list = json.results || []
        return {
            works: list.filter(isWork).map((item) => brief(item)),
            people: list.filter((item) => item.media_type === 'person').map((item) => ({ id: item.id, name: item.name, photo: item.profile_path || '', popularity: item.popularity || 0 }))
        }
    })
}

export function searchTyped(type, query, year){
    const params = { query: query, include_adult: false }
    if(year) params[type === 'tv' ? 'first_air_date_year' : 'primary_release_year'] = year
    return request('search/' + type, params, 60, (json) => (json.results || []).map((item) => brief(item, type)))
}

export function byYear(type, year){
    const params = { sort_by: 'popularity.desc', 'vote_count.gte': 50 }
    params[type === 'tv' ? 'first_air_date_year' : 'primary_release_year'] = year
    return request('discover/' + type, params, DAY, (json) => (json.results || []).map((item) => brief(item, type)))
}

export function findExternal(id, source){
    return request('find/' + id, { external_source: source }, DAY * 7, (json) =>
        (json.movie_results || []).map((item) => brief(item, 'movie')).concat((json.tv_results || []).map((item) => brief(item, 'tv'))))
}

export function person(id){
    return request('person/' + id + '/combined_credits', {}, DAY, (json) => {
        const seen = {}
        return (json.cast || []).filter((item) => {
            const ref = makeRef(item.media_type, item.id)
            // Ток-шоу, церемонии и документальные съёмки к фильмографии историй не относятся
            const noise = (item.genre_ids || []).some((g) => g === 10767 || g === 10763 || g === 99)
            if(seen[ref] || noise || (item.vote_count || 0) < 20) return false
            return seen[ref] = true
        }).map((item) => brief(item))
    })
}

export function popular(type){
    return request('trending/' + type + '/week', {}, DAY, (json) => (json.results || []).map((item) => brief(item, type)))
}

export function popularFranchiseSeeds(page){
    return request('discover/movie', { sort_by: 'popularity.desc', 'vote_count.gte': 3000, page: page }, DAY, (json) => (json.results || []).map((item) => brief(item, 'movie')))
}
