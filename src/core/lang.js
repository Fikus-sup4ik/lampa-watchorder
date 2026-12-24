/** Тексты интерфейса. Остальные языки Lampa подставляет из русского. */
const TEXT = {
    button: { ru: 'Порядок просмотра', en: 'Watch order' },
    menu: { ru: 'Порядок просмотра', en: 'Watch order' },

    mode_recommended: { ru: 'Рекомендуемый', en: 'Recommended' },
    mode_release: { ru: 'По дате выхода', en: 'Release' },
    mode_chrono: { ru: 'По хронологии', en: 'Chronological' },

    level_0: { ru: 'Обязательно', en: 'Essential' },
    level_1: { ru: 'Рекомендуется', en: 'Recommended' },
    level_2: { ru: 'Дополнительно', en: 'Optional' },
    level_3: { ru: 'Другая ветка', en: 'Other branch' },

    status_none: { ru: 'Не смотрел', en: 'Not watched' },
    status_watching: { ru: 'Смотрю', en: 'Watching' },
    status_watched: { ru: 'Просмотрено', en: 'Watched' },
    status_skipped: { ru: 'Пропущено', en: 'Skipped' },
    status_want: { ru: 'Хочу посмотреть', en: 'Want to watch' },
    status_auto: { ru: 'отмечено по истории Lampa', en: 'from Lampa history' },

    rel_DIRECT_SEQUEL: { ru: 'Продолжение', en: 'Sequel' },
    rel_PREQUEL: { ru: 'Приквел', en: 'Prequel' },
    rel_SPIN_OFF: { ru: 'Спин-офф', en: 'Spin-off' },
    rel_REBOOT: { ru: 'Перезапуск', en: 'Reboot' },
    rel_REMAKE: { ru: 'Ремейк', en: 'Remake' },
    rel_CROSSOVER: { ru: 'Кроссовер', en: 'Crossover' },
    rel_SHARED_UNIVERSE: { ru: 'Общая вселенная', en: 'Shared universe' },
    rel_RELATED_SERIES: { ru: 'Связанный сериал', en: 'Related series' },
    rel_SPECIAL_EPISODE: { ru: 'Специальный выпуск', en: 'Special' },
    rel_ANIMATED_EXTENSION: { ru: 'Анимационное дополнение', en: 'Animated extension' },
    rel_SHORT_FILM: { ru: 'Короткометражка', en: 'Short' },
    rel_ALTERNATE_TIMELINE: { ru: 'Другая версия событий', en: 'Alternate timeline' },

    quality_HIGH: { ru: 'связь подтверждена', en: 'link confirmed' },
    quality_MEDIUM: { ru: 'связь подтверждена косвенно', en: 'link confirmed indirectly' },
    quality_LOW: { ru: 'связь не проверена', en: 'link not verified' },
    source_watchorder: { ru: 'база WatchOrder', en: 'WatchOrder database' },
    source_wikidata: { ru: 'Wikidata', en: 'Wikidata' },
    source_tmdb: { ru: 'TMDB', en: 'TMDB' },

    why_characters: { ru: 'Общие герои: {names}', en: 'Shared characters: {names}' },
    why_story: { ru: 'Сюжет продолжается отсюда', en: 'The story continues from here' },
    why_context: { ru: 'Даёт полезный контекст', en: 'Adds useful context' },
    why_extra: { ru: 'Необязательное дополнение', en: 'Optional extra' },
    why_origin: { ru: 'С этого началась серия', en: 'Where the series began' },
    why_previous: { ru: 'Предыдущая часть серии', en: 'The previous entry' },
    why_same_series: { ru: 'Часть той же серии', en: 'Part of the same series' },
    why_prequel_of: { ru: 'По сюжету идёт позже, но вышло раньше и знакомит с героями', en: 'Set later but released earlier; introduces the characters' },
    why_spinoff_of: { ru: 'Отсюда вырос этот спин-офф', en: 'The spin-off grew out of this' },
    why_short: { ru: 'Короткая история в той же вселенной', en: 'A short story in the same universe' },
    why_special: { ru: 'Специальный выпуск', en: 'A special' },
    why_branch: { ru: 'Отдельная версия событий, в основной порядок не входит', en: 'A separate version of events, outside the main order' },
    why_recast: { ru: 'Те же герои, другие актёры: отдельная версия истории', en: 'Same characters, different cast: a separate version' },
    why_core: { ru: 'Основная линия', en: 'Main storyline' },
    why_found: { ru: 'Найдено в Wikidata, в проверенный порядок пока не входит', en: 'Found in Wikidata, not yet part of the verified order' },
    why_animated: { ru: 'Анимация в той же вселенной', en: 'Animation in the same universe' },
    why_universe: { ru: 'Та же вселенная', en: 'Same universe' },

    lead_before: { ru: 'Сначала посмотрите: {list}. {time}', en: 'Watch first: {list}. {time}' },
    lead_before_only: { ru: 'Обязательного нет. Для полноты картины: {list}. {time}', en: 'Nothing essential. For a fuller picture: {list}. {time}' },
    lead_start: { ru: 'С этого можно начинать: заранее ничего смотреть не нужно.', en: 'You can start here: nothing to watch beforehand.' },
    lead_standalone: { ru: 'Это самостоятельное произведение. Дополнительный порядок просмотра не требуется.', en: 'This is a standalone title. No watch order needed.' },
    lead_unknown: { ru: 'Проверить все связи не удалось: источник не отвечает. Попробуйте позже.', en: 'Could not check all the links: a source is not responding. Try again later.' },
    lead_filtered: { ru: 'Всё, что нашлось, скрыто настройками или фильтром.', en: 'Everything found is hidden by settings or the filter.' },
    lead_done: { ru: 'Всё нужное просмотрено. Можно смотреть!', en: 'You are all caught up. Enjoy!' },
    lead_universe: { ru: '{list}. {time}', en: '{list}. {time}' },
    n_required: { ru: '{n} обязательных', en: '{n} essential', ru1: '{n} обязательное', ru2: '{n} обязательных' },
    n_recommended: { ru: '{n} рекомендуемых', en: '{n} recommended', ru1: '{n} рекомендуемое', ru2: '{n} рекомендуемых' },
    n_optional: { ru: '{n} дополнительных', en: '{n} optional', ru1: '{n} дополнительное', ru2: '{n} дополнительных' },
    n_works: { ru: '{n} произведений', en: '{n} titles', en1: '{n} title', ru1: '{n} произведение', ru2: '{n} произведения' },
    n_movies: { ru: '{n} фильмов', en: '{n} films', en1: '{n} film', ru1: '{n} фильм', ru2: '{n} фильма' },
    n_tv: { ru: '{n} сериалов', en: '{n} series', ru1: '{n} сериал', ru2: '{n} сериала' },
    about_time: { ru: 'Всего около {time}.', en: 'About {time} in total.' },
    hours: { ru: '{h}\u00a0ч', en: '{h}\u00a0h' },
    hours_min: { ru: '{h}\u00a0ч {m}\u00a0мин', en: '{h}\u00a0h {m}\u00a0min' },
    minutes: { ru: '{m}\u00a0мин', en: '{m}\u00a0min' },

    progress: { ru: 'Просмотрено {done} из {all}', en: 'Watched {done} of {all}' },
    progress_left: { ru: 'впереди {list}, около {time}', en: '{list} left, about {time}' },

    act_next: { ru: 'Дальше: {title}', en: 'Next: {title}' },
    act_watch: { ru: 'Смотреть: {title}', en: 'Watch: {title}' },
    act_whole: { ru: 'Вся вселенная', en: 'Whole universe' },
    act_before: { ru: 'Что посмотреть до', en: 'What to watch first' },
    act_required: { ru: 'Только обязательное', en: 'Essential only' },
    act_all: { ru: 'Показать всё', en: 'Show everything' },
    act_timeline: { ru: 'Лента времени', en: 'Timeline' },
    act_list: { ru: 'Список', en: 'List' },
    act_favorite: { ru: 'Добавить в избранное', en: 'Add to favourites' },
    act_unfavorite: { ru: 'Убрать из избранного', en: 'Remove from favourites' },
    act_sources: { ru: 'Источники', en: 'Sources' },
    act_scope: { ru: 'Другая вселенная', en: 'Another universe' },
    act_retry: { ru: 'Повторить', en: 'Try again' },
    act_open: { ru: 'Открыть карточку', en: 'Open the title' },
    act_order: { ru: 'Что посмотреть до этого', en: 'What to watch before this' },
    act_status: { ru: 'Отметка о просмотре', en: 'Watch status' },
    act_mark_before: { ru: 'Отметить всё до этого просмотренным', en: 'Mark everything before this as watched' },

    act_more: { ru: 'Ещё', en: 'More' },
    fav_added: { ru: 'Вселенная добавлена в избранное', en: 'Universe added to favourites' },
    fav_removed: { ru: 'Вселенная убрана из избранного', en: 'Universe removed from favourites' },
    act_find: { ru: 'Найти', en: 'Search' },
    here: { ru: 'вы здесь', en: 'you are here' },
    evidence: { ru: '{quality}: {sources}', en: '{quality}: {sources}' },
    more_branches: { ru: 'ещё {n} в других ветках', en: '{n} more in other branches' },
    before_title: { ru: 'До «{title}»', en: 'Before “{title}”' },
    updated: { ru: 'Отмечено просмотренным: {n}', en: 'Marked as watched: {n}' },

    choose_scope: { ru: 'Какую вселенную показать?', en: 'Which universe?' },
    now_target: { ru: 'Теперь можно смотреть', en: 'Now you are ready for' },
    seasons: { ru: 'сезоны {a}–{b}', en: 'seasons {a}–{b}' },
    season: { ru: 'сезон {a}', en: 'season {a}' },
    movie: { ru: 'Фильм', en: 'Film' },
    tv: { ru: 'Сериал', en: 'Series' },
    unreleased: { ru: 'ещё не вышло', en: 'not released yet' },
    section_other: { ru: 'Другие версии и ветки', en: 'Other versions and branches' },
    section_unplaced: { ru: 'Место в хронологии неизвестно', en: 'Place in the chronology unknown' },
    hint_status: { ru: 'Удерживайте OK, чтобы поставить отметку', en: 'Hold OK to set a status' },

    warn_wikidata: { ru: 'Wikidata не отвечает: список может быть неполным.', en: 'Wikidata is not responding: the list may be incomplete.' },
    warn_partial: { ru: 'Часть карточек не загрузилась.', en: 'Some titles failed to load.' },
    warn_chrono: { ru: 'Точной хронологии в открытых базах нет. Раньше остальных поставлены только известные приквелы.', en: 'Open databases have no exact chronology. Only known prequels were moved forward.' },
    warn_chrono_none: { ru: 'Хронология событий неизвестна, показан порядок выхода.', en: 'The in-story chronology is unknown; release order is shown.' },

    loading: { ru: 'Ищу связи', en: 'Looking for links' },
    loading_step: { ru: 'Загружаю карточки: {done} из {all}', en: 'Loading titles: {done} of {all}' },
    error_title: { ru: 'Не удалось построить порядок', en: 'Could not build the order' },
    error_descr: { ru: 'TMDB не отвечает. Проверьте интернет или включите прокси TMDB в настройках Lampa.', en: 'TMDB is not responding. Check the connection or enable the TMDB proxy in Lampa settings.' },

    home_search: { ru: 'Фильм, сериал, франшиза, персонаж, актёр, год или ID', en: 'Film, series, franchise, character, actor, year or ID' },
    home_continue: { ru: 'Продолжить', en: 'Continue' },
    home_recent: { ru: 'Недавние вселенные', en: 'Recent universes' },
    home_favorite: { ru: 'Избранные вселенные', en: 'Favourite universes' },
    home_catalog: { ru: 'Проверенные порядки просмотра', en: 'Verified watch orders' },
    home_popular: { ru: 'Популярные франшизы', en: 'Popular franchises' },
    home_tv: { ru: 'Популярные сериалы', en: 'Popular series' },

    search_title: { ru: 'Поиск порядка просмотра', en: 'Find a watch order' },
    search_empty: { ru: 'Ничего не нашлось', en: 'Nothing found' },
    search_empty_d: { ru: 'Попробуйте оригинальное название, год или ID из TMDB либо IMDb.', en: 'Try the original title, a year, or a TMDB or IMDb ID.' },
    search_groups: { ru: 'Франшизы и вселенные', en: 'Franchises and universes' },
    search_movies: { ru: 'Фильмы', en: 'Films' },
    search_tv: { ru: 'Сериалы', en: 'Series' },
    search_characters: { ru: 'Персонажи', en: 'Characters' },
    search_people: { ru: 'Актёры и создатели', en: 'People' },

    set_mode: { ru: 'Порядок по умолчанию', en: 'Default order' },
    set_mode_d: { ru: 'В каком порядке открывать список', en: 'Which order opens first' },
    set_optional: { ru: 'Дополнительные произведения', en: 'Optional titles' },
    set_optional_d: { ru: 'То, без чего сюжет понятен', en: 'Titles you can skip without losing the plot' },
    set_shorts: { ru: 'Короткометражки', en: 'Shorts' },
    set_shorts_d: { ru: 'Короткие фильмы и веб-серии', en: 'Short films and web episodes' },
    set_specials: { ru: 'Специальные выпуски', en: 'Specials' },
    set_specials_d: { ru: 'Праздничные серии и телевизионные спецвыпуски', en: 'Holiday episodes and TV specials' },
    set_animation: { ru: 'Анимация в игровых вселенных', en: 'Animation in live-action universes' },
    set_animation_d: { ru: 'Например, «Войны клонов» в «Звёздных войнах»', en: 'For example, The Clone Wars in Star Wars' },
    set_spoilers: { ru: 'Описания непросмотренного', en: 'Descriptions of unwatched titles' },
    set_spoilers_d: { ru: 'Могут содержать спойлеры, поэтому обычно скрыты', en: 'They may contain spoilers, so they are hidden by default' },
    set_auto: { ru: 'Отмечать просмотренное автоматически', en: 'Mark watched automatically' },
    set_auto_d: { ru: 'По истории, закладкам и таймкодам Lampa', en: 'From Lampa history, bookmarks and timecodes' },
    set_group_data: { ru: 'Данные', en: 'Data' },
    set_export: { ru: 'Экспортировать прогресс', en: 'Export progress' },
    set_export_d: { ru: 'Отметки и избранные вселенные', en: 'Statuses and favourite universes' },
    set_import: { ru: 'Импортировать прогресс', en: 'Import progress' },
    set_import_d: { ru: 'Из файла, текста или по ссылке. Более новые отметки сохраняются', en: 'From a file, text or a link. Newer statuses are kept' },
    set_clear: { ru: 'Очистить кэш', en: 'Clear cache' },
    set_clear_d: { ru: 'Отметки о просмотре останутся', en: 'Watch statuses are kept' },
    set_group_sources: { ru: 'Источники', en: 'Sources' },
    set_key: { ru: 'Свой ключ TMDB', en: 'Your TMDB key' },
    set_key_d: { ru: 'Необязательно: без него работает ключ Lampa', en: 'Optional: Lampa’s key is used otherwise' },
    set_catalog: { ru: 'Адрес базы связей', en: 'Relations database URL' },
    set_catalog_d: { ru: 'Необязательно: ссылка на более свежий catalog.json', en: 'Optional: link to a newer catalog.json' },

    copy: { ru: 'Скопировать текст', en: 'Copy as text' },
    save_file: { ru: 'Сохранить файлом', en: 'Save as a file' },
    paste: { ru: 'Вставить текст', en: 'Paste text' },
    open_file: { ru: 'Открыть файл', en: 'Open a file' },
    open_url: { ru: 'Загрузить по ссылке', en: 'Load from a link' },
    done_copy: { ru: 'Прогресс скопирован', en: 'Progress copied' },
    fail_copy: { ru: 'Устройство не разрешает копирование', en: 'This device does not allow copying' },
    fail_load: { ru: 'Файл по ссылке не загрузился', en: 'The file could not be loaded' },
    no_id: { ru: 'У карточки нет идентификатора TMDB или IMDb', en: 'This title has no TMDB or IMDb ID' },
    done_import: { ru: 'Импортировано отметок: {n}', en: 'Statuses imported: {n}' },
    fail_import: { ru: 'Это не файл прогресса WatchOrder', en: 'This is not a WatchOrder progress file' },
    done_clear: { ru: 'Кэш очищен', en: 'Cache cleared' },
    done_catalog: { ru: 'База связей: версия {v}', en: 'Relations database: version {v}' },

    src_title: { ru: 'Откуда эти данные', en: 'Where this comes from' },
    src_tmdb: { ru: 'TMDB: названия, постеры, даты, актёры и роли, коллекции. Продукт использует TMDB API, но не одобрен и не сертифицирован TMDB.', en: 'TMDB: titles, posters, dates, cast and roles, collections. This product uses the TMDB API but is not endorsed or certified by TMDB.' },
    src_wikidata: { ru: 'Wikidata: франшизы, серии, вселенные, спин-оффы. Лицензия CC0.', en: 'Wikidata: franchises, series, universes, spin-offs. CC0 licence.' },
    src_catalog: { ru: 'База WatchOrder: хронология, ветки и необходимость, составлены вручную. Версия {v}.', en: 'WatchOrder database: chronology, branches and importance, curated by hand. Version {v}.' },
    src_auto: { ru: 'Для этой вселенной ручной базы нет: порядок рассчитан автоматически.', en: 'No curated data for this universe: the order was computed automatically.' },
    src_note: { ru: 'Единственно верного порядка не существует: это рекомендация, а не правило.', en: 'There is no single correct order: this is a suggestion, not a rule.' }
}

export function init(){
    const data = {}
    for(const key in TEXT) data['watchorder_' + key] = TEXT[key]
    Lampa.Lang.add(data)
}

function code(){
    return typeof Lampa !== 'undefined' && Lampa.Storage ? Lampa.Storage.get('language', 'ru') : 'ru'
}

function fill(text, params){
    for(const name in params || {}) text = text.split('{' + name + '}').join(params[name])
    return text
}

const russian = (lang) => lang === 'ru' || lang === 'uk' || lang === 'be'

/** Выбрать язык из записи вида { ru, en }. */
export function local(row){
    if(!row) return ''
    const lang = code()
    return row[lang] || (russian(lang) ? row.ru : row.en) || row.ru
}

export function t(key, params){
    return TEXT[key] ? fill(local(TEXT[key]), params) : key
}

/** Число с правильной формой слова. */
export function plural(key, n){
    const row = TEXT[key]
    let text = local(row)

    if(russian(code())){
        const ten = n % 10
        const hundred = n % 100
        if(ten === 1 && hundred !== 11) text = row.ru1 || row.ru
        else if(ten >= 2 && ten <= 4 && (hundred < 12 || hundred > 14)) text = row.ru2 || row.ru
    }
    else if(n === 1 && row.en1) text = row.en1

    return fill(text, { n: n })
}

export function duration(minutes){
    const h = Math.floor(minutes / 60)
    const m = Math.round(minutes % 60)
    if(h >= 10) return t('hours', { h: Math.round(minutes / 60) })
    if(h && m) return t('hours_min', { h: h, m: m })
    return h ? t('hours', { h: h }) : t('minutes', { m: m })
}
