/* Lampa WatchOrder 1.1.0 */
(function () {
   'use strict';

   var WATCHORDER_VERSION = "1.1.0";

   var styles = ".wo{color: #fff;}.wo:before{content: '';position: fixed;top: 0;left: 0;right: 0;bottom: 0;z-index: -1;background: rgba(17,19,21,0.82);}.wo__body{padding: 0 1.5em 4em;}.wo .selector{cursor: pointer;}.wo-icon{display: inline-block;width: 1.5em;height: 1.5em;flex-shrink: 0;}.wo-check{stroke: #16181a;}.wo-row__status.focus .wo-check{stroke: #fff;}.wo-icon svg{display: block;width: 100%;height: 100%;}.wo-level{font-weight: 600;}.wo-level-0 .wo-level{color: #f3b95f;}.wo-level-1 .wo-level{color: #8dbcf5;}.wo-level-2 .wo-level{color: #b9bec4;}.wo-level-0 .wo-row__node,.wo-level-0 .wo-stop__node{border-color: #f3b95f;}.wo-level-1 .wo-row__node,.wo-level-1 .wo-stop__node{border-color: #8dbcf5;}.wo-level-2 .wo-row__node,.wo-level-2 .wo-stop__node{border-color: #82888f;}.wo-hero{position: relative;padding: 1em 0 1.6em;}.wo-hero__art{position: absolute;top: -2.5em;right: -1.5em;width: 62%;height: 27em;overflow: hidden;opacity: 0;transition: opacity 0.5s;-webkit-mask-image: linear-gradient(to left,#000 35%,transparent),linear-gradient(to top,transparent,#000 45%);-webkit-mask-composite: source-in;mask-image: linear-gradient(to left,#000 35%,transparent),linear-gradient(to top,transparent,#000 45%);mask-composite: intersect;}.wo-hero__art.is-ready{opacity: 0.55;}.wo-hero__art img{width: 100%;height: 100%;object-fit: cover;object-position: 50% 20%;}.wo-hero__title{position: relative;max-width: 14.5em;font-size: 3.4em;line-height: 1.1;font-weight: 600;}.wo-hero__facts{position: relative;margin-top: 0.7em;font-size: 1.2em;color: rgba(255,255,255,0.65);}.wo-hero__lead{position: relative;max-width: 32em;margin-top: 0.9em;font-size: 1.55em;line-height: 1.4;}.wo-hero__about{position: relative;max-width: 44em;margin-top: 0.7em;font-size: 1.2em;line-height: 1.5;color: rgba(255,255,255,0.7);display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 3;overflow: hidden;max-height: 4.5em;}.wo-progress{position: relative;max-width: 44em;margin-top: 1.4em;}.wo-progress__bar{height: 0.35em;border-radius: 0.2em;background: rgba(255,255,255,0.18);overflow: hidden;}.wo-progress__fill{height: 100%;border-radius: 0.2em;background: #fff;transition: width 0.4s;}.wo-progress__text{margin-top: 0.6em;font-size: 1.15em;color: rgba(255,255,255,0.65);}.wo-actions{position: relative;display: flex;flex-wrap: wrap;margin: 1.3em -0.6em -0.6em 0;}.wo-button{display: flex;align-items: center;max-width: 30em;height: 2.9em;padding: 0 1.1em;margin: 0 0.6em 0.6em 0;border-radius: 0.8em;font-size: 1.2em;background: rgba(255,255,255,0.12);}.wo-button__text{margin-left: 0.6em;line-height: 1.4;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.wo-button--primary{background: rgba(255,255,255,0.24);}.wo-button.focus{background: #fff;color: #16181a;}.wo-modes{position: relative;display: flex;flex-wrap: wrap;align-items: center;margin: 0.4em 0 1em;}.wo-segment{display: flex;margin: 0 1.2em 0.6em 0;padding: 0.3em;border-radius: 1em;background: rgba(0,0,0,0.3);}.wo-segment__item{padding: 0.65em 1.1em;border-radius: 0.6em;font-size: 1.15em;line-height: 1.2;color: rgba(255,255,255,0.75);white-space: nowrap;}.wo-segment__item.is-active{background: rgba(255,255,255,0.18);color: #fff;}.wo-toggle{display: flex;align-items: center;margin-bottom: 0.6em;padding: 0.75em 1em;border-radius: 0.7em;font-size: 1.15em;line-height: 1.2;}.wo-toggle__box{position: relative;width: 1.1em;height: 1.1em;margin-right: 0.6em;border: 0.14em solid currentColor;border-radius: 0.3em;flex-shrink: 0;}.wo-toggle.is-active .wo-toggle__box:after{content: '';position: absolute;top: 0.14em;left: 0.14em;right: 0.14em;bottom: 0.14em;border-radius: 0.12em;background: currentColor;}.wo-segment__item.focus,.wo-toggle.focus{background: #fff;color: #16181a;}.wo-origin{margin: -0.4em 0 1.2em;font-size: 1.15em;line-height: 1.4;color: rgba(255,255,255,0.65);}.wo-origin:empty{display: none;}.wo-warning{max-width: 50em;margin-bottom: 1em;font-size: 1.15em;line-height: 1.4;color: #f3b95f;}.wo-row{position: relative;display: flex;align-items: stretch;}.wo-row__number{width: 1.7em;padding-top: 0.62em;font-size: 2.3em;line-height: 1;font-weight: 300;text-align: right;color: rgba(255,255,255,0.8);flex-shrink: 0;}.wo-row__thread{position: relative;width: 3.4em;flex-shrink: 0;}.wo-row__thread:before{content: '';position: absolute;top: 0;bottom: 0;left: 50%;width: 0.14em;margin-left: -0.07em;background: rgba(255,255,255,0.18);}.wo-row:first-child .wo-row__thread:before{top: 2.1em;}.wo-row:last-child .wo-row__thread:before{bottom: auto;height: 2.1em;}.wo-row__node{position: absolute;top: 1.7em;left: 50%;width: 1em;height: 1em;margin-left: -0.5em;border: 0.22em solid #82888f;border-radius: 50%;background: #1d1f20;box-sizing: border-box;}.is-watched>.wo-row__thread .wo-row__node{background: #fff;border-color: #fff;}.wo-row__main{display: flex;flex: 1 1 auto;min-width: 0;margin: 0.35em 0;padding: 0.7em;border-radius: 1em;}.wo-row__poster{position: relative;width: 5.6em;height: 8.4em;border-radius: 0.5em;background: rgba(255,255,255,0.08);overflow: hidden;flex-shrink: 0;}.wo-row__text{flex: 1 1 auto;min-width: 0;margin-left: 1.2em;align-self: center;}.wo-row__title{font-size: 1.55em;line-height: 1.25;font-weight: 600;}.wo-row__seasons{margin-left: 0.5em;font-weight: 400;color: rgba(255,255,255,0.75);}.wo-row__here{display: inline-block;margin-left: 0.7em;padding: 0.15em 0.55em;border-radius: 0.4em;font-size: 0.68em;font-weight: 400;vertical-align: middle;background: rgba(255,255,255,0.2);}.wo-row__meta{margin-top: 0.4em;font-size: 1.15em;line-height: 1.35;color: rgba(255,255,255,0.7);}.wo-row__meta .wo-level{margin-right: 0.8em;}.wo-row__why{margin-top: 0.35em;font-size: 1.15em;line-height: 1.4;}.wo-row__about{max-width: 60em;max-height: 2.8em;margin-top: 0.35em;font-size: 1.05em;line-height: 1.4;color: rgba(255,255,255,0.7);overflow: hidden;display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 2;}.wo-row__proof{margin-top: 0.4em;font-size: 1em;line-height: 1.35;color: rgba(255,255,255,0.5);}.wo-row__status{display: flex;align-items: center;align-self: center;width: 13em;margin-left: 0.8em;padding: 0.8em 0.9em;border-radius: 0.8em;font-size: 1.1em;line-height: 1.2;color: rgba(255,255,255,0.75);flex-shrink: 0;box-sizing: border-box;}.wo-row__label{margin-left: 0.6em;}.wo-row.is-watched .wo-row__poster,.wo-row.is-watched .wo-row__text,.wo-row.is-skipped .wo-row__poster,.wo-row.is-skipped .wo-row__text{opacity: 0.55;}.wo-row.is-watched .wo-row__main.focus>div,.wo-row.is-skipped .wo-row__main.focus>div{opacity: 1;}.wo-row__main.focus{background: rgba(255,255,255,0.12);box-shadow: 0 0 0 0.2em #fff;}.wo-row__status.focus{background: #fff;color: #16181a;}.wo-row__number .wo-icon{width: 0.8em;height: 0.8em;}.wo-timeline{margin: 0 -1.5em;}.wo-stop{position: relative;}.wo-stop__point{font-weight: 300;line-height: 1;color: rgba(255,255,255,0.85);}.wo-stop__axis{position: relative;}.wo-stop__axis:before{content: '';position: absolute;background: rgba(255,255,255,0.2);}.wo-stop__node{position: absolute;width: 1em;height: 1em;border: 0.22em solid #82888f;border-radius: 50%;background: #1d1f20;box-sizing: border-box;}.wo-stop.is-watched .wo-stop__node{background: #fff;border-color: #fff;}.wo-stop__poster{position: relative;border-radius: 0.7em;background: rgba(255,255,255,0.08);}.wo-stop__poster img{border-radius: 0.7em;}.wo-stop__title{font-size: 1.2em;line-height: 1.3;font-weight: 600;overflow: hidden;}.wo-stop__meta{margin: 0.35em 0;font-size: 1.05em;color: rgba(255,255,255,0.65);}.wo-stop.focus .wo-stop__poster{box-shadow: 0 0 0 0.22em #fff;}.wo-timeline--wide .wo-timeline__line{display: flex;padding: 0.5em 0;}.wo-timeline--wide .wo-stop{width: 12em;padding-right: 1.4em;box-sizing: content-box;flex-shrink: 0;}.wo-timeline--wide .wo-stop__point{height: 1em;font-size: 2em;}.wo-timeline--wide .wo-stop__axis{height: 2.6em;margin-right: -1.4em;}.wo-timeline--wide .wo-stop__axis:before{top: 50%;left: 0;right: 0;height: 0.14em;margin-top: -0.07em;}.wo-timeline--wide .wo-stop:last-child .wo-stop__axis:before{right: auto;width: 0.5em;}.wo-timeline--wide .wo-stop__node{top: 50%;left: 0;margin-top: -0.5em;}.wo-timeline--wide .wo-stop__poster{height: 18em;}.wo-timeline--wide .wo-stop__text{margin-top: 0.8em;}.wo-timeline--wide .wo-stop__title{max-height: 2.6em;}.wo-timeline--tall{margin: 0;}.wo-timeline--tall .wo-stop{display: flex;padding: 0.7em 0;}.wo-timeline--tall .wo-stop__point{width: 2.3em;font-size: 1.7em;text-align: right;padding-top: 0.2em;flex-shrink: 0;}.wo-timeline--tall .wo-stop__axis{width: 2.6em;margin: -0.7em 0;flex-shrink: 0;}.wo-timeline--tall .wo-stop__axis:before{top: 0;bottom: 0;left: 50%;width: 0.14em;margin-left: -0.07em;}.wo-timeline--tall .wo-stop__node{top: 1.35em;left: 50%;margin-left: -0.5em;}.wo-timeline--tall .wo-stop__card{display: flex;flex: 1 1 auto;min-width: 0;}.wo-timeline--tall .wo-stop__poster{width: 7em;height: 10.5em;flex-shrink: 0;}.wo-timeline--tall .wo-stop__text{min-width: 0;margin-left: 1.2em;align-self: center;}.wo-rail{margin: 0 -1.5em 2.2em;}.wo-rail__title{padding: 0 1.15em;margin-bottom: 0.7em;font-size: 1.4em;font-weight: 600;}.wo-rail__line{display: flex;padding: 0.4em 0;}.wo-rail>.wo-button{margin-left: 1.25em;display: inline-flex;}.wo-rail__blank{height: 17em;}.wo-list + .wo-rail,.wo-timeline + .wo-rail,.wo-hero + .wo-rail{margin-top: 2.4em;}.wo-poster{width: 11em;margin-right: 1.3em;flex-shrink: 0;}.wo-poster__image{position: relative;height: 16.5em;border-radius: 0.8em;background: rgba(255,255,255,0.08);}.wo-poster__image img{border-radius: 0.8em;}.wo-poster__title{max-height: 2.6em;margin-top: 0.8em;font-size: 1.15em;line-height: 1.3;overflow: hidden;}.wo-poster__note{margin-top: 0.4em;font-size: 1em;line-height: 1.3;color: rgba(255,255,255,0.6);}.wo-poster.focus .wo-poster__image{box-shadow: 0 0 0 0.22em #fff;}.wo-poster__mark,.wo-stop__mark{position: absolute;top: 0.5em;right: 0.5em;width: 2.2em;height: 2.2em;padding: 0.35em;border-radius: 50%;background: rgba(0,0,0,0.7);box-sizing: border-box;z-index: 1;}.is-none .wo-poster__mark,.is-none .wo-stop__mark{display: none;}.wo-wide{width: 21em;margin-right: 1.3em;flex-shrink: 0;}.wo-wide__image{position: relative;height: 11.8em;border-radius: 0.8em;background: rgba(255,255,255,0.08);overflow: hidden;}.wo-wide__image .wo-progress__bar{position: absolute;left: 0.9em;right: 0.9em;bottom: 0.9em;z-index: 1;background: rgba(255,255,255,0.35);}.wo-wide__title{margin-top: 0.7em;font-size: 1.2em;line-height: 1.3;font-weight: 600;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.wo-wide__note{margin-top: 0.3em;font-size: 1.05em;line-height: 1.3;color: rgba(255,255,255,0.6);white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.wo-wide.focus .wo-wide__image{box-shadow: 0 0 0 0.22em #fff;}.wo-tile{width: 17em;padding: 1.1em;margin-right: 1.1em;border-radius: 0.8em;background: rgba(255,255,255,0.08);flex-shrink: 0;box-sizing: border-box;}.wo-tile__title{font-size: 1.2em;line-height: 1.3;font-weight: 600;}.wo-tile__note{max-height: 2.8em;margin-top: 0.4em;font-size: 1em;line-height: 1.4;color: rgba(255,255,255,0.6);overflow: hidden;}.wo-tile.focus{background: #fff;color: #16181a;}.wo-tile.focus .wo-tile__note{color: rgba(0,0,0,0.65);}.wo-row__poster img,.wo-stop__poster img,.wo-poster__image img,.wo-wide__image img{position: absolute;top: 0;left: 0;width: 100%;height: 100%;object-fit: cover;opacity: 0;transition: opacity 0.3s;}.is-ready>img{opacity: 1 !important;}.wo-noimage{position: absolute;top: 0;left: 0;right: 0;bottom: 0;display: flex;align-items: center;justify-content: center;padding: 0.6em;font-size: 0.95em;line-height: 1.25;text-align: center;color: rgba(255,255,255,0.6);overflow: hidden;word-wrap: break-word;}.wo-search{display: flex;align-items: center;max-width: 46em;height: 3.2em;margin: 0.5em 0 2em;padding: 0 1.2em;border-radius: 0.9em;font-size: 1.3em;background: rgba(255,255,255,0.1);color: rgba(255,255,255,0.7);box-sizing: border-box;}.wo-search span + span{margin-left: 0.8em;line-height: 1.4;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.wo-search__query{color: #fff;}.wo-search.focus,.wo-search.focus .wo-search__query{background: #fff;color: #16181a;}.wo-heading{margin: 0.4em 0 0.9em;font-size: 2.2em;font-weight: 600;}.wo-grid{display: flex;flex-wrap: wrap;margin-right: -1.3em;}.wo-grid .wo-poster{margin-bottom: 1.8em;}.wo-message,.wo-loading{max-width: 46em;padding: 7em 0 0;}.wo-message__title{font-size: 2.2em;line-height: 1.2;font-weight: 600;}.wo-message__text{margin-top: 0.7em;font-size: 1.3em;line-height: 1.5;color: rgba(255,255,255,0.75);}.wo-loading__bar{width: 24em;max-width: 100%;height: 0.35em;border-radius: 0.2em;background: rgba(255,255,255,0.15);overflow: hidden;}.wo-loading__fill{width: 25%;height: 100%;border-radius: 0.2em;background: #fff;-webkit-animation: wo-wait 1.4s ease-in-out infinite alternate;animation: wo-wait 1.4s ease-in-out infinite alternate;}.wo-loading__bar.is-exact .wo-loading__fill{-webkit-animation: none;animation: none;transition: width 0.3s;}.wo-loading__text{margin-top: 1em;font-size: 1.3em;color: rgba(255,255,255,0.75);}@-webkit-keyframes wo-wait{from{-webkit-transform: translateX(0);}to{-webkit-transform: translateX(300%);}}@keyframes wo-wait{from{transform: translateX(0);}to{transform: translateX(300%);}}.wo-sources{font-size: 1.2em;line-height: 1.5;}.wo-sources p{margin: 0 0 1em;}body.no--animation .wo *,body.no--animation .wo{transition: none !important;-webkit-animation: none !important;animation: none !important;}@media screen and (max-width: 767px){.wo-hero__art{width: auto;left: -1.5em;height: 24em;-webkit-mask-image: linear-gradient(to top,transparent,#000 70%);mask-image: linear-gradient(to top,transparent,#000 70%);}.wo-hero__art.is-ready{opacity: 0.4;}.wo-hero{padding-top: 5em;}.wo-hero__title{font-size: 2.7em;}.wo-button{height: 3.4em;max-width: 100%;box-sizing: border-box;}.wo-segment{width: 100%;margin-right: 0;}.wo-segment__item{flex: 1 1 auto;padding: 0.9em 0.4em;text-align: center;}.wo-row__number{width: 1.25em;font-size: 1.7em;padding-top: 0.95em;}.wo-row__thread{width: 2em;}.wo-row__main{padding: 0.6em 0.3em;}.wo-row__text{margin-left: 1em;align-self: flex-start;}.wo-row__title{font-size: 1.45em;}.wo-row__status{width: 4em;height: 4em;margin-left: 0;padding: 0;justify-content: center;align-self: flex-start;margin-top: 0.6em;}.wo-row__label{display: none;}.wo-poster{width: 11.5em;}.wo-poster__image{height: 17.2em;}.wo-search{font-size: 1.35em;}}";

   /** Тексты интерфейса. Остальные языки Lampa подставляет из русского. */
   var TEXT = {
     button: {
       ru: 'Порядок просмотра',
       en: 'Watch order'
     },
     menu: {
       ru: 'Порядок просмотра',
       en: 'Watch order'
     },
     mode_recommended: {
       ru: 'Рекомендуемый',
       en: 'Recommended'
     },
     mode_release: {
       ru: 'По дате выхода',
       en: 'Release'
     },
     mode_chrono: {
       ru: 'По хронологии',
       en: 'Chronological'
     },
     level_0: {
       ru: 'Обязательно',
       en: 'Essential'
     },
     level_1: {
       ru: 'Рекомендуется',
       en: 'Recommended'
     },
     level_2: {
       ru: 'Дополнительно',
       en: 'Optional'
     },
     level_3: {
       ru: 'Другая ветка',
       en: 'Other branch'
     },
     status_none: {
       ru: 'Не смотрел',
       en: 'Not watched'
     },
     status_watching: {
       ru: 'Смотрю',
       en: 'Watching'
     },
     status_watched: {
       ru: 'Просмотрено',
       en: 'Watched'
     },
     status_skipped: {
       ru: 'Пропущено',
       en: 'Skipped'
     },
     status_want: {
       ru: 'Хочу посмотреть',
       en: 'Want to watch'
     },
     status_auto: {
       ru: 'отмечено по истории Lampa',
       en: 'from Lampa history'
     },
     rel_DIRECT_SEQUEL: {
       ru: 'Продолжение',
       en: 'Sequel'
     },
     rel_PREQUEL: {
       ru: 'Приквел',
       en: 'Prequel'
     },
     rel_SPIN_OFF: {
       ru: 'Спин-офф',
       en: 'Spin-off'
     },
     rel_REBOOT: {
       ru: 'Перезапуск',
       en: 'Reboot'
     },
     rel_REMAKE: {
       ru: 'Ремейк',
       en: 'Remake'
     },
     rel_CROSSOVER: {
       ru: 'Кроссовер',
       en: 'Crossover'
     },
     rel_SHARED_UNIVERSE: {
       ru: 'Общая вселенная',
       en: 'Shared universe'
     },
     rel_RELATED_SERIES: {
       ru: 'Связанный сериал',
       en: 'Related series'
     },
     rel_SPECIAL_EPISODE: {
       ru: 'Специальный выпуск',
       en: 'Special'
     },
     rel_ANIMATED_EXTENSION: {
       ru: 'Анимационное дополнение',
       en: 'Animated extension'
     },
     rel_SHORT_FILM: {
       ru: 'Короткометражка',
       en: 'Short'
     },
     rel_ALTERNATE_TIMELINE: {
       ru: 'Другая версия событий',
       en: 'Alternate timeline'
     },
     quality_HIGH: {
       ru: 'связь подтверждена',
       en: 'link confirmed'
     },
     quality_MEDIUM: {
       ru: 'связь подтверждена косвенно',
       en: 'link confirmed indirectly'
     },
     quality_LOW: {
       ru: 'связь не проверена',
       en: 'link not verified'
     },
     source_watchorder: {
       ru: 'база WatchOrder',
       en: 'WatchOrder database'
     },
     source_people: {
       ru: '{n} списков зрителей',
       en: '{n} viewer lists',
       ru1: '{n} список зрителей',
       ru2: '{n} списка зрителей',
       en1: '{n} viewer list'
     },
     source_tmdb: {
       ru: 'TMDB',
       en: 'TMDB'
     },
     why_characters: {
       ru: 'Общие герои: {names}',
       en: 'Shared characters: {names}'
     },
     why_story: {
       ru: 'Сюжет продолжается отсюда',
       en: 'The story continues from here'
     },
     why_context: {
       ru: 'Даёт полезный контекст',
       en: 'Adds useful context'
     },
     why_extra: {
       ru: 'Необязательное дополнение',
       en: 'Optional extra'
     },
     why_origin: {
       ru: 'С этого началась серия',
       en: 'Where the series began'
     },
     why_gap: {
       ru: 'Часть серии, остальные фильмы которой связаны с этим',
       en: 'Part of a series whose other films tie into this one'
     },
     why_previous: {
       ru: 'Предыдущая часть серии',
       en: 'The previous entry'
     },
     why_same_series: {
       ru: 'Часть той же серии',
       en: 'Part of the same series'
     },
     why_prequel_of: {
       ru: 'По сюжету идёт позже, но вышло раньше и знакомит с героями',
       en: 'Set later but released earlier; introduces the characters'
     },
     why_short: {
       ru: 'Короткая история в той же вселенной',
       en: 'A short story in the same universe'
     },
     why_special: {
       ru: 'Специальный выпуск',
       en: 'A special'
     },
     why_branch: {
       ru: 'Отдельная версия событий, в основной порядок не входит',
       en: 'A separate version of events, outside the main order'
     },
     why_recast: {
       ru: 'Те же герои, другие актёры: отдельная версия истории',
       en: 'Same characters, different cast: a separate version'
     },
     why_core: {
       ru: 'Основная линия',
       en: 'Main storyline'
     },
     why_found: {
       ru: 'Зрители ставят это рядом, в базу WatchOrder пока не внесено',
       en: 'Viewers list it alongside; not in the WatchOrder database yet'
     },
     why_animated: {
       ru: 'Анимация в той же вселенной',
       en: 'Animation in the same universe'
     },
     why_universe: {
       ru: 'Та же вселенная',
       en: 'Same universe'
     },
     lead_before: {
       ru: 'Сначала посмотрите: {list}. {time}',
       en: 'Watch first: {list}. {time}'
     },
     lead_before_only: {
       ru: 'Обязательного нет. Для полноты картины: {list}. {time}',
       en: 'Nothing essential. For a fuller picture: {list}. {time}'
     },
     lead_start: {
       ru: 'С этого можно начинать: заранее ничего смотреть не нужно.',
       en: 'You can start here: nothing to watch beforehand.'
     },
     lead_standalone: {
       ru: 'Это самостоятельное произведение. Дополнительный порядок просмотра не требуется.',
       en: 'This is a standalone title. No watch order needed.'
     },
     lead_unknown: {
       ru: 'Проверить все связи не удалось: источник не отвечает. Попробуйте позже.',
       en: 'Could not check all the links: a source is not responding. Try again later.'
     },
     lead_filtered: {
       ru: 'Всё, что нашлось, скрыто настройками или фильтром.',
       en: 'Everything found is hidden by settings or the filter.'
     },
     lead_done: {
       ru: 'Всё нужное просмотрено. Можно смотреть!',
       en: 'You are all caught up. Enjoy!'
     },
     lead_universe: {
       ru: '{list}. {time}',
       en: '{list}. {time}'
     },
     n_required: {
       ru: '{n} обязательных',
       en: '{n} essential',
       ru1: '{n} обязательное',
       ru2: '{n} обязательных'
     },
     n_recommended: {
       ru: '{n} рекомендуемых',
       en: '{n} recommended',
       ru1: '{n} рекомендуемое',
       ru2: '{n} рекомендуемых'
     },
     n_optional: {
       ru: '{n} дополнительных',
       en: '{n} optional',
       ru1: '{n} дополнительное',
       ru2: '{n} дополнительных'
     },
     n_works: {
       ru: '{n} произведений',
       en: '{n} titles',
       en1: '{n} title',
       ru1: '{n} произведение',
       ru2: '{n} произведения'
     },
     n_movies: {
       ru: '{n} фильмов',
       en: '{n} films',
       en1: '{n} film',
       ru1: '{n} фильм',
       ru2: '{n} фильма'
     },
     n_tv: {
       ru: '{n} сериалов',
       en: '{n} series',
       ru1: '{n} сериал',
       ru2: '{n} сериала'
     },
     about_time: {
       ru: 'Всего около {time}.',
       en: 'About {time} in total.'
     },
     hours: {
       ru: "{h}\xA0\u0447",
       en: "{h}\xA0h"
     },
     hours_min: {
       ru: "{h}\xA0\u0447 {m}\xA0\u043C\u0438\u043D",
       en: "{h}\xA0h {m}\xA0min"
     },
     minutes: {
       ru: "{m}\xA0\u043C\u0438\u043D",
       en: "{m}\xA0min"
     },
     progress: {
       ru: 'Просмотрено {done} из {all}',
       en: 'Watched {done} of {all}'
     },
     progress_left: {
       ru: 'впереди {list}, около {time}',
       en: '{list} left, about {time}'
     },
     act_next: {
       ru: 'Дальше: {title}',
       en: 'Next: {title}'
     },
     act_watch: {
       ru: 'Смотреть: {title}',
       en: 'Watch: {title}'
     },
     act_whole: {
       ru: 'Вся вселенная',
       en: 'Whole universe'
     },
     act_before: {
       ru: 'Что посмотреть до',
       en: 'What to watch first'
     },
     act_required: {
       ru: 'Только обязательное',
       en: 'Essential only'
     },
     act_all: {
       ru: 'Показать всё',
       en: 'Show everything'
     },
     act_timeline: {
       ru: 'Лента времени',
       en: 'Timeline'
     },
     act_list: {
       ru: 'Список',
       en: 'List'
     },
     act_favorite: {
       ru: 'Добавить в избранное',
       en: 'Add to favourites'
     },
     act_unfavorite: {
       ru: 'Убрать из избранного',
       en: 'Remove from favourites'
     },
     act_sources: {
       ru: 'Источники',
       en: 'Sources'
     },
     act_scope: {
       ru: 'Другая вселенная',
       en: 'Another universe'
     },
     act_retry: {
       ru: 'Повторить',
       en: 'Try again'
     },
     act_open: {
       ru: 'Открыть карточку',
       en: 'Open the title'
     },
     act_order: {
       ru: 'Что посмотреть до этого',
       en: 'What to watch before this'
     },
     act_status: {
       ru: 'Отметка о просмотре',
       en: 'Watch status'
     },
     act_mark_before: {
       ru: 'Отметить всё до этого просмотренным',
       en: 'Mark everything before this as watched'
     },
     act_more: {
       ru: 'Ещё',
       en: 'More'
     },
     fav_added: {
       ru: 'Вселенная добавлена в избранное',
       en: 'Universe added to favourites'
     },
     fav_removed: {
       ru: 'Вселенная убрана из избранного',
       en: 'Universe removed from favourites'
     },
     act_find: {
       ru: 'Найти',
       en: 'Search'
     },
     here: {
       ru: 'вы здесь',
       en: 'you are here'
     },
     evidence: {
       ru: '{quality}: {sources}',
       en: '{quality}: {sources}'
     },
     more_branches: {
       ru: 'ещё {n} в других ветках',
       en: '{n} more in other branches'
     },
     before_title: {
       ru: 'До «{title}»',
       en: 'Before “{title}”'
     },
     updated: {
       ru: 'Отмечено просмотренным: {n}',
       en: 'Marked as watched: {n}'
     },
     choose_scope: {
       ru: 'Какую вселенную показать?',
       en: 'Which universe?'
     },
     now_target: {
       ru: 'Теперь можно смотреть',
       en: 'Now you are ready for'
     },
     seasons: {
       ru: 'сезоны {a}–{b}',
       en: 'seasons {a}–{b}'
     },
     season: {
       ru: 'сезон {a}',
       en: 'season {a}'
     },
     movie: {
       ru: 'Фильм',
       en: 'Film'
     },
     tv: {
       ru: 'Сериал',
       en: 'Series'
     },
     unreleased: {
       ru: 'ещё не вышло',
       en: 'not released yet'
     },
     section_other: {
       ru: 'Другие версии и ветки',
       en: 'Other versions and branches'
     },
     section_unplaced: {
       ru: 'Место в хронологии неизвестно',
       en: 'Place in the chronology unknown'
     },
     hint_status: {
       ru: 'Удерживайте OK, чтобы поставить отметку',
       en: 'Hold OK to set a status'
     },
     warn_people: {
       ru: 'Списки зрителей не загрузились: показано только то, что знает TMDB.',
       en: 'Viewer lists did not load: only what TMDB knows is shown.'
     },
     by_people: {
       ru: 'Порядок по {n} спискам зрителей TMDB',
       en: 'Order based on {n} TMDB viewer lists',
       ru1: 'Порядок по {n} списку зрителя TMDB',
       en1: 'Order based on {n} TMDB viewer list'
     },
     by_base: {
       ru: 'Зрители такой порядок не составляли, показан порядок из базы WatchOrder',
       en: 'No viewer has made this order; the WatchOrder database order is shown'
     },
     by_release: {
       ru: 'Списков зрителей не нашлось, показан порядок выхода',
       en: 'No viewer lists found; release order is shown'
     },
     by_one: {
       ru: 'Список зрителя «{title}», как он его составил',
       en: 'A viewer’s list “{title}”, exactly as they made it'
     },
     act_people: {
       ru: 'Списки зрителей',
       en: 'Viewer lists'
     },
     people_common: {
       ru: 'Общий порядок большинства',
       en: 'What most viewers agree on'
     },
     people_chrono: {
       ru: 'по хронологии событий',
       en: 'in story order'
     },
     people_link: {
       ru: 'Список целиком: themoviedb.org/list/{id}',
       en: 'Full list: themoviedb.org/list/{id}'
     },
     warn_partial: {
       ru: 'Часть карточек не загрузилась.',
       en: 'Some titles failed to load.'
     },
     warn_chrono: {
       ru: 'Хронологию зрители не составляли. Раньше остальных поставлены только известные приквелы.',
       en: 'No viewer has made a chronology. Only known prequels were moved forward.'
     },
     warn_chrono_none: {
       ru: 'Хронология событий неизвестна, показан порядок выхода.',
       en: 'The in-story chronology is unknown; release order is shown.'
     },
     loading: {
       ru: 'Ищу связи',
       en: 'Looking for links'
     },
     loading_step: {
       ru: 'Загружаю карточки: {done} из {all}',
       en: 'Loading titles: {done} of {all}'
     },
     error_title: {
       ru: 'Не удалось построить порядок',
       en: 'Could not build the order'
     },
     error_descr: {
       ru: 'TMDB не отвечает. Проверьте интернет или включите прокси TMDB в настройках Lampa.',
       en: 'TMDB is not responding. Check the connection or enable the TMDB proxy in Lampa settings.'
     },
     home_search: {
       ru: 'Фильм, сериал, франшиза, персонаж, актёр, год или ID',
       en: 'Film, series, franchise, character, actor, year or ID'
     },
     home_continue: {
       ru: 'Продолжить',
       en: 'Continue'
     },
     home_recent: {
       ru: 'Недавние вселенные',
       en: 'Recent universes'
     },
     home_favorite: {
       ru: 'Избранные вселенные',
       en: 'Favourite universes'
     },
     home_catalog: {
       ru: 'Порядки от зрителей',
       en: 'Orders from viewers'
     },
     home_popular: {
       ru: 'Популярные франшизы',
       en: 'Popular franchises'
     },
     home_tv: {
       ru: 'Популярные сериалы',
       en: 'Popular series'
     },
     search_title: {
       ru: 'Поиск порядка просмотра',
       en: 'Find a watch order'
     },
     search_empty: {
       ru: 'Ничего не нашлось',
       en: 'Nothing found'
     },
     search_empty_d: {
       ru: 'Попробуйте оригинальное название, год или ID из TMDB либо IMDb.',
       en: 'Try the original title, a year, or a TMDB or IMDb ID.'
     },
     search_groups: {
       ru: 'Франшизы и вселенные',
       en: 'Franchises and universes'
     },
     search_movies: {
       ru: 'Фильмы',
       en: 'Films'
     },
     search_tv: {
       ru: 'Сериалы',
       en: 'Series'
     },
     search_characters: {
       ru: 'Персонажи',
       en: 'Characters'
     },
     n_actors: {
       ru: '{n} актёров в этой роли',
       en: '{n} actors in this role',
       ru1: '{n} актёр в этой роли',
       ru2: '{n} актёра в этой роли',
       en1: '{n} actor in this role'
     },
     search_people: {
       ru: 'Актёры и создатели',
       en: 'People'
     },
     set_mode: {
       ru: 'Порядок по умолчанию',
       en: 'Default order'
     },
     set_mode_d: {
       ru: 'В каком порядке открывать список',
       en: 'Which order opens first'
     },
     set_optional: {
       ru: 'Дополнительные произведения',
       en: 'Optional titles'
     },
     set_optional_d: {
       ru: 'То, без чего сюжет понятен',
       en: 'Titles you can skip without losing the plot'
     },
     set_shorts: {
       ru: 'Короткометражки',
       en: 'Shorts'
     },
     set_shorts_d: {
       ru: 'Короткие фильмы и веб-серии',
       en: 'Short films and web episodes'
     },
     set_specials: {
       ru: 'Специальные выпуски',
       en: 'Specials'
     },
     set_specials_d: {
       ru: 'Праздничные серии и телевизионные спецвыпуски',
       en: 'Holiday episodes and TV specials'
     },
     set_animation: {
       ru: 'Анимация в игровых вселенных',
       en: 'Animation in live-action universes'
     },
     set_animation_d: {
       ru: 'Например, «Войны клонов» в «Звёздных войнах»',
       en: 'For example, The Clone Wars in Star Wars'
     },
     set_spoilers: {
       ru: 'Описания непросмотренного',
       en: 'Descriptions of unwatched titles'
     },
     set_spoilers_d: {
       ru: 'Могут содержать спойлеры, поэтому обычно скрыты',
       en: 'They may contain spoilers, so they are hidden by default'
     },
     set_auto: {
       ru: 'Отмечать просмотренное автоматически',
       en: 'Mark watched automatically'
     },
     set_auto_d: {
       ru: 'По истории, закладкам и таймкодам Lampa',
       en: 'From Lampa history, bookmarks and timecodes'
     },
     set_group_data: {
       ru: 'Данные',
       en: 'Data'
     },
     set_export: {
       ru: 'Экспортировать прогресс',
       en: 'Export progress'
     },
     set_export_d: {
       ru: 'Отметки и избранные вселенные',
       en: 'Statuses and favourite universes'
     },
     set_import: {
       ru: 'Импортировать прогресс',
       en: 'Import progress'
     },
     set_import_d: {
       ru: 'Из файла, текста или по ссылке. Более новые отметки сохраняются',
       en: 'From a file, text or a link. Newer statuses are kept'
     },
     set_clear: {
       ru: 'Очистить кэш',
       en: 'Clear cache'
     },
     set_clear_d: {
       ru: 'Отметки о просмотре останутся',
       en: 'Watch statuses are kept'
     },
     set_group_sources: {
       ru: 'Источники',
       en: 'Sources'
     },
     set_key: {
       ru: 'Свой ключ TMDB',
       en: 'Your TMDB key'
     },
     set_key_d: {
       ru: 'Необязательно: без него работает ключ Lampa',
       en: 'Optional: Lampa’s key is used otherwise'
     },
     set_catalog: {
       ru: 'Адрес базы связей',
       en: 'Relations database URL'
     },
     set_catalog_d: {
       ru: 'Необязательно: ссылка на более свежий catalog.json',
       en: 'Optional: link to a newer catalog.json'
     },
     copy: {
       ru: 'Скопировать текст',
       en: 'Copy as text'
     },
     save_file: {
       ru: 'Сохранить файлом',
       en: 'Save as a file'
     },
     paste: {
       ru: 'Вставить текст',
       en: 'Paste text'
     },
     open_file: {
       ru: 'Открыть файл',
       en: 'Open a file'
     },
     open_url: {
       ru: 'Загрузить по ссылке',
       en: 'Load from a link'
     },
     done_copy: {
       ru: 'Прогресс скопирован',
       en: 'Progress copied'
     },
     fail_copy: {
       ru: 'Устройство не разрешает копирование',
       en: 'This device does not allow copying'
     },
     fail_load: {
       ru: 'Файл по ссылке не загрузился',
       en: 'The file could not be loaded'
     },
     no_id: {
       ru: 'У карточки нет идентификатора TMDB или IMDb',
       en: 'This title has no TMDB or IMDb ID'
     },
     done_import: {
       ru: 'Импортировано отметок: {n}',
       en: 'Statuses imported: {n}'
     },
     fail_import: {
       ru: 'Это не файл прогресса WatchOrder',
       en: 'This is not a WatchOrder progress file'
     },
     done_clear: {
       ru: 'Кэш очищен',
       en: 'Cache cleared'
     },
     done_catalog: {
       ru: 'База связей: версия {v}',
       en: 'Relations database: version {v}'
     },
     src_title: {
       ru: 'Откуда эти данные',
       en: 'Where this comes from'
     },
     src_tmdb: {
       ru: 'TMDB: названия, постеры, даты, актёры и роли, коллекции. Продукт использует TMDB API, но не одобрен и не сертифицирован TMDB.',
       en: 'TMDB: titles, posters, dates, cast and roles, collections. This product uses the TMDB API but is not endorsed or certified by TMDB.'
     },
     src_people: {
       ru: 'Порядок: списки, которые составляют пользователи TMDB. В каждой паре раньше стоит то, что раньше ставит большинство. У каждого автора один голос.',
       en: 'Order: lists made by TMDB users. In every pair, the title most viewers put first comes first. One vote per author.'
     },
     src_people_date: {
       ru: 'Списки собраны {date}.',
       en: 'Lists collected on {date}.'
     },
     src_catalog: {
       ru: 'База WatchOrder: состав вселенной, ветки и важность. Порядок в ней решает только спорные места. Версия {v}.',
       en: 'WatchOrder database: members, branches and importance. Its order only settles ties. Version {v}.'
     },
     src_auto: {
       ru: 'Этой вселенной нет в базе WatchOrder: состав и важность определены автоматически по коллекциям TMDB, общим героям и спискам зрителей.',
       en: 'This universe is not in the WatchOrder database: members and importance come from TMDB collections, shared characters and viewer lists.'
     },
     src_note: {
       ru: 'Единственно верного порядка не существует: это рекомендация, а не правило.',
       en: 'There is no single correct order: this is a suggestion, not a rule.'
     }
   };
   function init$1() {
     var data = {};
     for (var key in TEXT) data['watchorder_' + key] = TEXT[key];
     Lampa.Lang.add(data);
   }
   function code() {
     return typeof Lampa !== 'undefined' && Lampa.Storage ? Lampa.Storage.get('language', 'ru') : 'ru';
   }
   function fill(text, params) {
     for (var name in params || {}) text = text.split('{' + name + '}').join(params[name]);
     return text;
   }
   var russian = function russian(lang) {
     return lang === 'ru' || lang === 'uk' || lang === 'be';
   };

   /** Выбрать язык из записи вида { ru, en }. */
   function local(row) {
     if (!row) return '';
     var lang = code();
     return row[lang] || (russian(lang) ? row.ru : row.en) || row.ru;
   }
   function t(key, params) {
     return TEXT[key] ? fill(local(TEXT[key]), params) : key;
   }

   /** Число с правильной формой слова. */
   function plural(key, n) {
     var row = TEXT[key];
     var text = local(row);
     if (russian(code())) {
       var ten = n % 10;
       var hundred = n % 100;
       if (ten === 1 && hundred !== 11) text = row.ru1 || row.ru;else if (ten >= 2 && ten <= 4 && (hundred < 12 || hundred > 14)) text = row.ru2 || row.ru;
     } else if (n === 1 && row.en1) text = row.en1;
     return fill(text, {
       n: n
     });
   }
   function duration(minutes) {
     var h = Math.floor(minutes / 60);
     var m = Math.round(minutes % 60);
     if (h >= 10) return t('hours', {
       h: Math.round(minutes / 60)
     });
     if (h && m) return t('hours_min', {
       h: h,
       m: m
     });
     return h ? t('hours', {
       h: h
     }) : t('minutes', {
       m: m
     });
   }

   /** Settings Manager: страница настроек и чтение параметров. */
   var COMPONENT = 'watchorder_settings';
   var DEFAULTS = {
     watchorder_mode: 'recommended',
     watchorder_optional: true,
     watchorder_shorts: true,
     watchorder_specials: true,
     watchorder_animation: true,
     watchorder_spoilers: false,
     watchorder_auto: true,
     watchorder_tmdb_key: '',
     watchorder_catalog_url: ''
   };
   function get(name) {
     var key = 'watchorder_' + name;
     var value = Lampa.Storage.get(key, DEFAULTS[key] + '');
     if (typeof DEFAULTS[key] === 'boolean') return value === true || value === 'true';
     return value === undefined || value === null ? DEFAULTS[key] : value + '';
   }

   /** Снимок параметров, от которых зависит состав списка. */
   function filters() {
     return {
       optional: get('optional'),
       shorts: get('shorts'),
       specials: get('specials'),
       animation: get('animation')
     };
   }
   function init(icon, actions) {
     if (!Lampa.SettingsApi) return;
     Lampa.SettingsApi.addComponent({
       component: COMPONENT,
       icon: icon,
       name: 'WatchOrder'
     });
     var add = function add(param, name, descr, onChange) {
       return Lampa.SettingsApi.addParam({
         component: COMPONENT,
         param: param,
         field: {
           name: name,
           description: descr || ''
         },
         onChange: onChange || function () {}
       });
     };
     var trigger = function trigger(id) {
       return add({
         name: 'watchorder_' + id,
         type: 'trigger',
         default: DEFAULTS['watchorder_' + id]
       }, t('set_' + id), t('set_' + id + '_d'));
     };
     add({
       name: 'watchorder_mode',
       type: 'select',
       values: {
         recommended: t('mode_recommended'),
         release: t('mode_release'),
         chrono: t('mode_chrono')
       },
       default: DEFAULTS.watchorder_mode
     }, t('set_mode'), t('set_mode_d'));
     ['optional', 'shorts', 'specials', 'animation', 'spoilers', 'auto'].forEach(trigger);
     add({
       type: 'title'
     }, t('set_group_data'));
     add({
       name: 'watchorder_export',
       type: 'button'
     }, t('set_export'), t('set_export_d'), actions.exportProgress);
     add({
       name: 'watchorder_import',
       type: 'button'
     }, t('set_import'), t('set_import_d'), actions.importProgress);
     add({
       name: 'watchorder_clear',
       type: 'button'
     }, t('set_clear'), t('set_clear_d'), actions.clearCache);
     add({
       type: 'title'
     }, t('set_group_sources'));
     add({
       name: 'watchorder_tmdb_key',
       type: 'input',
       values: '',
       default: '',
       placeholder: ''
     }, t('set_key'), t('set_key_d'));
     add({
       name: 'watchorder_catalog_url',
       type: 'input',
       values: '',
       default: '',
       placeholder: ''
     }, t('set_catalog'), t('set_catalog_d'), actions.reloadCatalog);
   }

   /** Error Handler: единый журнал и понятные пользователю сообщения. */

   var journal = [];

   /** Сбой источника. Обычная функция, а не класс: наследование Error в ES5 тянет за собой Map и Reflect. */
   function SourceError(source, status, message) {
     var error = new Error(message || source + ' ' + status);
     error.source = source;
     error.status = status || 0;
     return error;
   }

   /** Есть ли смысл повторить запрос. */
   function isTemporary(error) {
     var status = error && error.status || 0;
     return status === 0 || status === 408 || status === 429 || status >= 500;
   }
   function report(where, error) {
     var message = error && (error.message || error.statusText) || String(error);
     journal.push({
       time: Date.now(),
       where: where,
       message: message
     });
     if (journal.length > 50) journal.shift();
     if (typeof console !== 'undefined') console.log('WatchOrder', where, message);
   }
   function errorLog() {
     return journal.slice();
   }

   /** Обёртка для обработчиков интерфейса: сбой плагина не должен ломать Lampa. */
   function guard(where, fn) {
     return function () {
       try {
         return fn.apply(this, arguments);
       } catch (e) {
         report(where, e);
       }
     };
   }

   /**
    * Cache Manager.
    * Память + собственная база IndexedDB (через Lampa.DB, если она есть).
    * База отдельная, поэтому «Очистить кэш» не трогает данные Lampa.
    */
   var TABLE = 'responses';
   var MEMORY_LIMIT = 400;
   var memory = {};
   var order = [];
   var db = null;
   var opening = null;
   function remember(key, record) {
     if (!memory[key]) order.push(key);
     memory[key] = record;
     while (order.length > MEMORY_LIMIT) delete memory[order.shift()];
   }
   function open$1() {
     if (opening) return opening;
     opening = new Promise(function (resolve) {
       if (typeof Lampa === 'undefined' || typeof Lampa.DB !== 'function') return resolve(null);

       // На части телевизоров открытие IndexedDB не отвечает вовсе — не ждём его вечно
       var timer = setTimeout(function () {
         return resolve(null);
       }, 3000);
       try {
         var base = new Lampa.DB('watchorder', [TABLE], 1);
         base.logs = false;
         base.openDatabase().then(function () {
           clearTimeout(timer);
           db = base;
           resolve(base);
         }, function (e) {
           clearTimeout(timer);
           report('cache.open', e);
           resolve(null);
         });
       } catch (e) {
         clearTimeout(timer);
         report('cache.open', e);
         resolve(null);
       }
     });
     return opening;
   }

   /** @returns Promise<{value, time, fresh}|null> */
   function read(key, ttlMinutes) {
     var wrap = function wrap(record) {
       return record ? {
         value: record.value,
         time: record.time,
         fresh: Date.now() - record.time < ttlMinutes * 60000
       } : null;
     };
     if (memory[key]) return Promise.resolve(wrap(memory[key]));
     return open$1().then(function (base) {
       if (!base) return null;
       return base.getData(TABLE, key, -1, true).then(function (row) {
         if (!row) return null;
         var record = {
           value: row.value,
           time: row.time
         };
         remember(key, record);
         return wrap(record);
       }, function () {
         return null;
       });
     });
   }
   function write(key, value) {
     remember(key, {
       value: value,
       time: Date.now()
     });
     return open$1().then(function (base) {
       return base ? base.rewriteData(TABLE, key, value).then(function () {
         return true;
       }, function () {
         return false;
       }) : false;
     });
   }
   function clear() {
     memory = {};
     order = [];
     return open$1().then(function (base) {
       return base ? base.clearTable(TABLE).then(function () {
         return true;
       }, function () {
         return false;
       }) : true;
     });
   }

   /**
    * Сеть: очередь на каждый источник, один запрос на один ключ, повторы, тайм-ауты,
    * устаревший кэш вместо ошибки, если источник не отвечает.
    */
   var LIMITS = {
     tmdb: 6,
     other: 2
   };
   var TIMEOUTS = {
     tmdb: 12000,
     other: 15000
   };
   var RETRIES = 2;
   var queues = {};
   var inflight = {};
   var transport = lampaTransport;
   function lampaTransport(url, options) {
     return new Promise(function (resolve, reject) {
       var net = new Lampa.Reguest();
       net.timeout(options.timeout);
       net.silent(url, resolve, function (xhr) {
         var retry = xhr && xhr.getResponseHeader ? parseInt(xhr.getResponseHeader('Retry-After'), 10) : 0;
         var error = new SourceError(options.source, xhr ? xhr.status : 0);
         error.retryAfter = retry || 0;
         reject(error);
       });
     });
   }
   function schedule(source, job) {
     var queue = queues[source] || (queues[source] = {
       active: 0,
       wait: []
     });
     return new Promise(function (resolve, reject) {
       var start = function start() {
         queue.active++;
         var finish = function finish() {
           queue.active--;
           if (queue.wait.length) queue.wait.shift()();
         };
         job().then(function (value) {
           finish();
           resolve(value);
         }, function (error) {
           finish();
           reject(error);
         });
       };
       if (queue.active < (LIMITS[source] || LIMITS.other)) start();else queue.wait.push(start);
     });
   }
   function attempt(url, options, left) {
     var started = 0;
     return schedule(options.source, function () {
       started = Date.now();
       return transport(url, options);
     }).catch(function (error) {
       // Источник уже молчал полный тайм-аут: повтор только удвоит ожидание зрителя
       var silent = Date.now() - started >= options.timeout * 0.9;
       if (left <= 0 || silent || !isTemporary(error)) throw error;
       var step = RETRIES - left + 1;
       var pause = Math.min(error.retryAfter ? error.retryAfter * 1000 : 500 * Math.pow(2, step) + Math.random() * 300, 20000);
       return new Promise(function (resolve) {
         return setTimeout(resolve, pause);
       }).then(function () {
         return attempt(url, options, left - 1);
       });
     });
   }

   /**
    * @param {string} url
    * @param {{source:string, key:string, ttl:number, map?:function}} params
    *   key — ключ кэша без API-ключа; map — сжать ответ перед сохранением
    */
   function getJSON(url, params) {
     var key = params.key;
     if (inflight[key]) return inflight[key];
     var request = read(key, params.ttl).then(function (hit) {
       if (hit && hit.fresh) return hit.value;
       var options = {
         source: params.source,
         timeout: TIMEOUTS[params.source] || TIMEOUTS.other
       };
       return attempt(url, options, RETRIES).then(function (data) {
         var value = params.map ? params.map(data) : data;
         write(key, value);
         return value;
       }, function (error) {
         if (hit && isTemporary(error)) {
           report('net.stale ' + params.source, error);
           return hit.value;
         }
         throw error;
       });
     });
     var release = function release() {
       delete inflight[key];
     };
     inflight[key] = request;
     request.then(release, release);
     return request;
   }

   /** Общие мелочи без зависимостей от Lampa. */

   /** Короткая ссылка на произведение: m603 — фильм, t1396 — сериал. */
   function makeRef(type, id) {
     return (type === 'tv' ? 't' : 'm') + id;
   }
   function parseRef(ref) {
     return {
       type: ref.charAt(0) === 't' ? 'tv' : 'movie',
       id: parseInt(ref.slice(1), 10)
     };
   }

   /** Ссылка с сезонами: t1403:1-2 → { ref:'t1403', from:1, to:2 }. */
   function parseEntry(text) {
     var parts = text.split(':');
     if (!parts[1]) return {
       ref: parts[0],
       from: 0,
       to: 0
     };
     var range = parts[1].split('-');
     return {
       ref: parts[0],
       from: parseInt(range[0], 10),
       to: parseInt(range[1] || range[0], 10)
     };
   }
   function uniq(list) {
     var seen = {};
     return list.filter(function (item) {
       if (seen['_' + item]) return false;
       seen['_' + item] = true;
       return true;
     });
   }
   function intersects(a, b) {
     return (a || []).some(function (item) {
       return (b || []).indexOf(item) >= 0;
     });
   }
   function yearOf(date) {
     var year = parseInt((date || '').slice(0, 4), 10);
     return year > 1800 ? year : 0;
   }

   /** Сравнение дат ISO; произведения без даты всегда в конце. */
   function byDate(a, b) {
     var x = a || '9999-99-99';
     var y = b || '9999-99-99';
     return x < y ? -1 : x > y ? 1 : 0;
   }
   function today() {
     var d = new Date();
     return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
   }
   function escapeHtml(text) {
     return String(text === undefined || text === null ? '' : text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
   }

   /** Выполнить задачи не более чем по limit одновременно. Ошибка одной не останавливает остальные. */
   function pool(items, limit, worker, onStep) {
     return new Promise(function (resolve) {
       var results = new Array(items.length);
       var next = 0;
       var done = 0;
       if (!items.length) return resolve(results);
       var settle = function settle(index, value) {
         results[index] = value;
         done++;
         if (onStep) onStep(done, items.length);
         if (done === items.length) resolve(results);else run();
       };
       var run = function run() {
         if (next >= items.length) return;
         var index = next++;
         worker(items[index], index).then(function (value) {
           return settle(index, value);
         }, function () {
           return settle(index, null);
         });
       };
       for (var i = 0; i < Math.min(limit, items.length); i++) run();
     });
   }

   /** Metadata Provider: TMDB. Адреса и ключ берём у Lampa, поэтому её прокси и зеркала работают сами. */
   var DAY = 1440;
   var CAST_LIMIT = 30;
   function language() {
     return Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru';
   }
   function request(path, params, ttl, map, anyLanguage) {
     var query = anyLanguage ? [] : ['language=' + language()];
     for (var name in params) query.push(name + '=' + encodeURIComponent(params[name]));
     var tail = query.join('&');
     return getJSON(Lampa.TMDB.api(path + '?api_key=' + (get('tmdb_key') || Lampa.TMDB.key()) + '&' + tail), {
       source: 'tmdb',
       key: 'tmdb3:' + path + '?' + tail,
       ttl: ttl,
       map: map
     });
   }
   function image(path, size) {
     return path ? Lampa.TMDB.image('t/p/' + size + path) : '';
   }

   /** Делим «Tony Stark / Iron Man (voice)» на имена. Безымянные роли связью не считаются. */
   function splitCharacters(text) {
     return uniq((text || '').replace(/\([^)]*\)/g, ' ').split(/\s*(?:\/|,|;|\||、)\s*/).map(function (name) {
       return name.replace(/["“”«»]/g, '').replace(/\s+/g, ' ').trim();
     }).filter(function (name) {
       return name.length > 1 && !/^(self|himself|herself|narrator|additional voices?|various|host|various characters|extra)$/i.test(name);
     }));
   }
   function castOf(json, isTv) {
     var source = isTv ? json.aggregate_credits : json.credits;
     var list = source && source.cast || [];
     return list.slice(0, CAST_LIMIT).map(function (person, index) {
       var raw = isTv ? (person.roles || []).map(function (role) {
         return role.character;
       }).join(' / ') : person.character;
       return {
         p: person.id,
         n: person.name,
         c: /archive footage/i.test(raw || '') ? [] : splitCharacters(raw),
         o: index
       };
     }).filter(function (person) {
       return person.c.length;
     });
   }

   /** Привести ответ TMDB к компактному виду: в кэш уходят только нужные поля. */
   function normalizeWork(json, type) {
     var isTv = type === 'tv';
     var date = (isTv ? json.first_air_date : json.release_date) || '';
     var words = json.keywords && (json.keywords.keywords || json.keywords.results) || [];
     var genres = (json.genres || []).map(function (genre) {
       return genre.id;
     });
     var ids = json.external_ids || {};
     var crew = json.credits && json.credits.crew || [];
     var episode = isTv ? json.episode_run_time && json.episode_run_time[0] || json.last_episode_to_air && json.last_episode_to_air.runtime || 0 : 0;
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
       seasons: isTv ? (json.seasons || []).filter(function (s) {
         return s.season_number > 0;
       }).map(function (s) {
         return {
           n: s.season_number,
           date: s.air_date || '',
           eps: s.episode_count || 0
         };
       }) : [],
       collection: json.belongs_to_collection ? {
         id: json.belongs_to_collection.id,
         name: json.belongs_to_collection.name
       } : null,
       cast: castOf(json, isTv),
       directors: (isTv ? json.created_by || [] : crew.filter(function (c) {
         return c.job === 'Director';
       })).map(function (c) {
         return c.name;
       }).slice(0, 3),
       keywords: words.map(function (word) {
         return (word.name || '').toLowerCase();
       }),
       genres: genres,
       animation: genres.indexOf(16) >= 0,
       votes: json.vote_count || 0,
       rating: json.vote_average || 0,
       imdb: json.imdb_id || ids.imdb_id || '',
       tvdb: ids.tvdb_id || 0
     };
   }
   function work(type, id) {
     return request(type + '/' + id, {
       append_to_response: (type === 'tv' ? 'aggregate_credits' : 'credits') + ',keywords,external_ids'
     }, DAY * 7, function (json) {
       return normalizeWork(json, type);
     });
   }
   function collection(id) {
     return request('collection/' + id, {}, DAY * 7, function (json) {
       return {
         id: json.id,
         title: json.name || '',
         overview: json.overview || '',
         poster: json.poster_path || '',
         backdrop: json.backdrop_path || '',
         parts: (json.parts || []).filter(function (part) {
           return !part.media_type || part.media_type === 'movie';
         }).map(function (part) {
           return {
             ref: makeRef('movie', part.id),
             date: part.release_date || ''
           };
         })
       };
     });
   }

   /** Краткая запись для списков и поиска. */
   function brief(json, forced) {
     var type = forced || json.media_type || (json.first_air_date !== undefined || json.name ? 'tv' : 'movie');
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
     };
   }
   var isWork = function isWork(item) {
     return item.media_type === 'movie' || item.media_type === 'tv';
   };
   function search$1(query) {
     return request('search/multi', {
       query: query,
       include_adult: false
     }, 60, function (json) {
       var list = json.results || [];
       return {
         works: list.filter(isWork).map(function (item) {
           return brief(item);
         }),
         people: list.filter(function (item) {
           return item.media_type === 'person';
         }).map(function (item) {
           return {
             id: item.id,
             name: item.name,
             photo: item.profile_path || '',
             popularity: item.popularity || 0
           };
         })
       };
     });
   }
   function searchTyped(type, query, year) {
     var params = {
       query: query,
       include_adult: false
     };
     if (year) params[type === 'tv' ? 'first_air_date_year' : 'primary_release_year'] = year;
     return request('search/' + type, params, 60, function (json) {
       return (json.results || []).map(function (item) {
         return brief(item, type);
       });
     });
   }
   function byYear(type, year) {
     var params = {
       sort_by: 'popularity.desc',
       'vote_count.gte': 50
     };
     params[type === 'tv' ? 'first_air_date_year' : 'primary_release_year'] = year;
     return request('discover/' + type, params, DAY, function (json) {
       return (json.results || []).map(function (item) {
         return brief(item, type);
       });
     });
   }
   function findExternal(id, source) {
     return request('find/' + id, {
       external_source: source
     }, DAY * 7, function (json) {
       return (json.movie_results || []).map(function (item) {
         return brief(item, 'movie');
       }).concat((json.tv_results || []).map(function (item) {
         return brief(item, 'tv');
       }));
     });
   }
   function person(id) {
     return request('person/' + id + '/combined_credits', {}, DAY, function (json) {
       var seen = {};
       return (json.cast || []).filter(function (item) {
         var ref = makeRef(item.media_type, item.id);
         // Ток-шоу, церемонии и документальные съёмки к фильмографии историй не относятся
         var noise = (item.genre_ids || []).some(function (g) {
           return g === 10767 || g === 10763 || g === 99;
         });
         if (seen[ref] || noise || (item.vote_count || 0) < 20) return false;
         return seen[ref] = true;
       }).map(function (item) {
         var work = brief(item);
         work.roles = splitCharacters(item.character);
         return work;
       });
     });
   }
   function popular(type) {
     return request('trending/' + type + '/week', {}, DAY, function (json) {
       return (json.results || []).map(function (item) {
         return brief(item, type);
       });
     });
   }
   function popularFranchiseSeeds(page) {
     return request('discover/movie', {
       sort_by: 'popularity.desc',
       'vote_count.gte': 3000,
       page: page
     }, DAY, function (json) {
       return (json.results || []).map(function (item) {
         return brief(item, 'movie');
       });
     });
   }

   /** Списки пользователей, в которые входит произведение. Язык не указываем: с ним TMDB отдаёт лишь малую часть. */
   function listsWith(ref, page) {
     var path = (ref.charAt(0) === 't' ? 'tv/' : 'movie/') + ref.slice(1) + '/lists';
     return request(path, {
       page: page
     }, DAY * 14, function (json) {
       return {
         total: json.total_results || 0,
         pages: json.total_pages || 0,
         lists: (json.results || []).map(function (list) {
           return {
             id: list.id,
             name: list.name || '',
             about: (list.description || '').slice(0, 200),
             size: list.item_count || 0
           };
         })
       };
     }, true);
   }
   var listPage = function listPage(id, page) {
     return request('list/' + id, {
       page: page
     }, DAY * 14, function (json) {
       return {
         id: Number(json.id),
         name: json.name || '',
         about: (json.description || '').slice(0, 200),
         by: json.created_by || '',
         size: json.item_count || 0,
         pages: json.total_pages || Math.ceil((json.item_count || 0) / 20),
         order: (json.items || []).map(function (item) {
           return makeRef(item.media_type, item.id);
         })
       };
     }, true);
   };

   /** Список целиком, в том порядке, в каком его составил автор. */
   function list(id) {
     return listPage(id, 1).then(function (first) {
       var rest = [];
       for (var i = 2; i <= Math.min(first.pages, 6); i++) rest.push(listPage(id, i));
       return Promise.all(rest).then(function (pages) {
         return {
           id: first.id,
           name: first.name,
           about: first.about,
           by: first.by,
           size: first.size,
           order: uniq(pages.reduce(function (all, page) {
             return all.concat(page.order);
           }, first.order))
         };
       });
     });
   }
   var listName = function listName(id) {
     return listPage(id, 1).then(function (list) {
       return {
         id: id,
         name: list.name,
         size: list.size
       };
     });
   };
   function searchCollections(query) {
     return request('search/collection', {
       query: query
     }, 60, function (json) {
       return (json.results || []).map(function (item) {
         return {
           id: item.id,
           title: item.name || '',
           original: item.original_name || '',
           backdrop: item.backdrop_path || ''
         };
       });
     });
   }

   /** Построение DOM. Данные попадают в страницу только как текст, поэтому разметка из источников не исполняется. */
   function el(tag, name, children) {
     var node = document.createElement(tag);
     if (name) node.className = name;
     put(node, children);
     return node;
   }
   function put(node, children) {
     if (children === undefined || children === null || children === false) return node;
     if (Array.isArray(children)) children.forEach(function (child) {
       return put(node, child);
     });else node.appendChild(typeof children === 'object' ? children : document.createTextNode(children + ''));
     return node;
   }
   function empty$1(node) {
     while (node.firstChild) node.removeChild(node.firstChild);
     return node;
   }
   function icon(name) {
     var box = document.createElement('span');
     box.className = 'wo-icon';
     box.innerHTML = ICONS[name] || '';
     return box;
   }
   var svg = function svg(body) {
     return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
   };

   /** Знак плагина: последовательность, которая приводит к главному фильму. */
   var LOGO = svg('<path d="M5 4v16"/><circle cx="5" cy="5" r="2" fill="currentColor"/><circle cx="5" cy="12" r="2" fill="currentColor"/><path d="M11 5h9M11 12h9"/><path d="M10 16.5l7 3.5-7 3.5z" transform="translate(1 -2)" fill="currentColor"/>');
   var ICONS = {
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
   };

   /** Картинка, которая грузится, только когда приближается к экрану. Без картинки остаётся подпись. */
   function picture(path, size, name, caption) {
     var box = el('div', name + ' layer--visible');
     if (!path) {
       box.classList.add('is-empty');
       return put(box, el('span', 'wo-noimage', caption));
     }
     whenVisible(box, function () {
       return load(box, path, size, caption);
     });
     return box;
   }
   function load(box, path, size, caption) {
     var img = document.createElement('img');
     img.alt = '';
     img.onload = function () {
       return box.classList.add('is-ready');
     };
     img.onerror = function () {
       if (img.parentNode) box.removeChild(img);
       box.classList.add('is-empty');
       if (caption) put(box, el('span', 'wo-noimage', caption));
     };
     img.src = image(path, size);
     box.appendChild(img);
   }
   function whenVisible(node, call) {
     node.classList.add('layer--visible');
     // До версии 2 Lampa не сообщала о появлении элемента на экране
     if (Lampa.Layer && Lampa.Layer.visible) $(node).one('visible', call);else call();
   }

   /** Переходы: экраны плагина и карточка произведения в Lampa. */
   var SCREEN = {
     home: 'watchorder_home',
     guide: 'watchorder_guide',
     search: 'watchorder_search',
     list: 'watchorder_list'
   };

   // Параметры только простые: Lampa сохраняет их, чтобы восстановить экран
   var push = function push(component, title, params) {
     var activity = {
       url: '',
       title: title,
       component: component,
       page: 1
     };
     for (var name in params) activity[name] = params[name];
     Lampa.Activity.push(activity);
   };
   var openHome = function openHome() {
     return push(SCREEN.home, t('menu'), {});
   };
   var openSearch = function openSearch(query) {
     return push(SCREEN.search, t('search_title'), {
       query: query
     });
   };
   var openList = function openList(kind, id, name, role) {
     return push(SCREEN.list, name, {
       kind: kind,
       id: id,
       name: name,
       role: role || ''
     });
   };

   /** @param {{ref?:string, scope?:string, before?:boolean}} params */
   var openGuide = function openGuide(params) {
     return push(SCREEN.guide, t('button'), {
       ref: params.ref || '',
       scope: params.scope || '',
       before: Boolean(params.before)
     });
   };
   function openCard(work) {
     var tv = work.type === 'tv';
     var card = {
       id: work.id,
       source: 'tmdb',
       poster_path: work.poster,
       backdrop_path: work.backdrop,
       overview: work.overview || '',
       vote_average: work.rating || 0
     };
     card[tv ? 'name' : 'title'] = work.title;
     card[tv ? 'original_name' : 'original_title'] = work.original;
     card[tv ? 'first_air_date' : 'release_date'] = work.date;
     Lampa.Activity.push({
       url: '',
       component: 'full',
       id: work.id,
       method: work.type,
       card: card,
       source: 'tmdb',
       page: 1
     });
   }

   /** Список выбора, который всегда возвращает управление туда, откуда его вызвали. */
   function choose(title, items, _onSelect, _onBack) {
     var from = Lampa.Controller.enabled().name;
     var back = function back() {
       return Lampa.Controller.toggle(from === 'select' ? 'content' : from);
     };
     Lampa.Select.show({
       title: title,
       // Lampa вставляет подписи как HTML
       items: items.map(function (item) {
         var row = {};
         for (var name in item) row[name] = item[name];
         row.title = escapeHtml(item.title);
         if (item.subtitle) row.subtitle = escapeHtml(item.subtitle);
         return row;
       }),
       onSelect: function onSelect(item) {
         back();
         _onSelect(item);
       },
       onBack: function onBack() {
         back();
         if (_onBack) _onBack();
       }
     });
   }
   function notify(text) {
     Lampa.Noty.show(escapeHtml(text));
   }
   function ask(title, value, call) {
     var from = Lampa.Controller.enabled().name;
     Lampa.Input.edit({
       title: title,
       value: value || '',
       free: true,
       nosave: true
     }, function (text) {
       Lampa.Controller.toggle(from);
       call((text || '').trim());
     });
   }

   function _inheritsLoose(t, o) {
     t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o);
   }
   function _setPrototypeOf(t, e) {
     return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
       return t.__proto__ = e, t;
     }, _setPrototypeOf(t, e);
   }

   /** Основа экранов: прокрутка, пульт, память фокуса, строки с карточками, загрузка и ошибки. */
   var node = function node(thing) {
     return $(thing)[0];
   };
   var Screen = /*#__PURE__*/function () {
     function Screen(object) {
       this.object = object;
       this.gone = false;
       this.last = null;
       this.rails = [];
       this.root = el('div', 'wo');
     }
     var _proto = Screen.prototype;
     _proto.create = function create() {
       this.scroll = new Lampa.Scroll({
         mask: true,
         over: true,
         step: 250
       });
       this.scroll.minus();
       this.body = el('div', 'wo__body');
       this.scroll.append(this.body);
       this.root.appendChild(node(this.scroll.render()));
       this.build();
       return this.render();
     };
     _proto.render = function render(js) {
       return js ? this.root : $(this.root);
     }

     /* ---------- пульт ---------- */;
     _proto.start = function start() {
       var _this = this;
       Lampa.Controller.add('content', {
         link: this,
         toggle: guard('screen.toggle', function () {
           _this.wake();
           _this.collect();
         }),
         left: function left() {
           if (Navigator.canmove('left')) Navigator.move('left');else Lampa.Controller.toggle('menu');
         },
         right: function right() {
           return Navigator.move('right');
         },
         up: function up() {
           if (!_this.step('up')) Lampa.Controller.toggle('head');
         },
         down: function down() {
           _this.step('down');
         },
         back: function back() {
           return Lampa.Activity.backward();
         }
       });
       Lampa.Controller.toggle('content');
     }

     /**
      * Шаг по вертикали: ближайший ряд, в нём ближайший элемент.
      * Навигатор Lampa требует пересечения по ширине и поэтому перескакивает через строки списка.
      */;
     _proto.step = function step(direction) {
       if (!this.last || !this.root.contains(this.last)) {
         if (!Navigator.canmove(direction)) return false;
         Navigator.move(direction);
         return true;
       }
       var from = this.last.getBoundingClientRect();
       var all = this.root.querySelectorAll('.selector');
       var best = null;
       var least = Infinity;
       for (var i = 0; i < all.length; i++) {
         var box = all[i].getBoundingClientRect();
         var gap = direction === 'down' ? box.top - from.bottom : from.top - box.bottom;
         if (all[i] === this.last || gap < -2) continue;
         var distance = gap * 10 + Math.abs(box.left - from.left);
         if (distance < least) {
           least = distance;
           best = all[i];
         }
       }
       if (best) Navigator.focus(best);
       return Boolean(best);
     }

     /** Вызывается при каждом возвращении на экран: из карточки, меню, настроек. */;
     _proto.wake = function wake() {};
     _proto.collect = function collect() {
       if (!this.root.querySelector('.selector')) return Lampa.Controller.clear();
       var known = this.last && this.root.contains(this.last) ? this.last : this.find(this.lastKey);
       Lampa.Controller.collectionSet(this.root);
       Lampa.Controller.collectionFocus(known || false, this.root);
       this.reveal();
     }

     /** Содержимое поменялось: пересобрать навигацию, если экран сейчас активен. */;
     _proto.refocus = function refocus() {
       var active = Lampa.Activity.active();
       if (this.gone || !active || active.activity !== this.activity) return;
       if (Lampa.Controller.enabled().name === 'content') this.collect();else this.reveal();
     };
     _proto.reveal = function reveal() {
       if (Lampa.Layer && Lampa.Layer.visible) Lampa.Layer.visible(this.root);
     };
     _proto.find = function find(key) {
       if (!key) return null;
       var all = this.root.querySelectorAll('.selector');
       for (var i = 0; i < all.length; i++) if (all[i].getAttribute('data-key') === key) return all[i];
       return null;
     }

     /**
      * Сделать элемент доступным пульту, мыши и касанию.
      * @param {{key:string, enter:function, long?:function, anchor?:HTMLElement, rail?:object}} options
      *   anchor — что показать целиком при фокусе, rail — горизонтальная строка, внутри которой лежит элемент
      */;
     _proto.selectable = function selectable(element, options) {
       var _this2 = this;
       var remember = function remember() {
         _this2.last = element;
         _this2.lastKey = options.key;
         if (options.focus) options.focus();
       };
       element.classList.add('selector');
       if (options.key) element.setAttribute('data-key', options.key);
       $(element).on('hover:focus', guard('focus', function () {
         remember();
         if (options.rail) options.rail.update($(element), true);
         _this2.scroll.update($(options.anchor || element), !options.top);
       })).on('hover:hover hover:touch', remember).on('hover:enter', guard('enter', function () {
         remember();
         options.enter();
       }));
       if (options.long) $(element).on('hover:long', guard('long', function () {
         remember();
         options.long();
       }));
       return element;
     };
     _proto.button = function button(name, text, options) {
       return this.selectable(el('div', 'wo-button' + (options.primary ? ' wo-button--primary' : ''), [icon(name), el('span', 'wo-button__text', text)]), options);
     }

     /* ---------- строки карточек ---------- */

     /** Горизонтальная строка. draw получает (item, rail, block) и возвращает готовую карточку. */;
     _proto.rail = function rail(title, items, draw) {
       var block = el('div', 'wo-rail', el('div', 'wo-rail__title', title));
       var scroll = new Lampa.Scroll({
         horizontal: true,
         over: true,
         step: 300
       });
       var line = el('div', 'wo-rail__line');
       items.forEach(function (item) {
         return line.appendChild(draw(item, scroll, block));
       });
       scroll.append(line);
       block.appendChild(node(scroll.render()));
       this.rails.push(scroll);
       return block;
     }

     /** Карточка с постером: 2:3, название, год. */;
     _proto.posterCard = function posterCard(work, options) {
       var year = (work.date || '').slice(0, 4);
       var card = el('div', 'wo-poster', [picture(work.poster, 'w300', 'wo-poster__image', work.title), el('div', 'wo-poster__title', work.title), el('div', 'wo-poster__note', options.note === undefined ? [t(work.type), year].filter(Boolean).join(', ') : options.note)]);
       return this.selectable(card, options);
     }

     /* ---------- состояния ---------- */;
     _proto.message = function message(title, text, buttons) {
       this.last = null;
       empty$1(this.body);
       put(this.body, el('div', 'wo-message', [el('div', 'wo-message__title', title), text && el('div', 'wo-message__text', text), buttons && el('div', 'wo-actions', buttons)]));
       this.refocus();
     };
     _proto.loading = function loading(text) {
       var _this3 = this;
       var label = el('div', 'wo-loading__text', text || t('loading'));
       empty$1(this.body);
       put(this.body, el('div', 'wo-loading', [el('div', 'wo-loading__bar', el('div', 'wo-loading__fill')), label]));
       this.refocus();
       return function (done, all) {
         if (_this3.gone || !label.parentNode) return;
         label.textContent = t('loading_step', {
           done: done,
           all: all
         });
         label.previousSibling.classList.add('is-exact');
         label.previousSibling.firstChild.style.width = Math.round(done / all * 100) + '%';
       };
     };
     _proto.failed = function failed(error, retry) {
       if (this.gone) return;
       report('screen', error);
       this.message(t('error_title'), t('error_descr'), [this.button('retry', t('act_retry'), {
         key: 'retry',
         enter: retry
       })]);
     };
     _proto.clearRails = function clearRails() {
       this.rails.forEach(function (rail) {
         return rail.destroy();
       });
       this.rails = [];
     };
     _proto.pause = function pause() {};
     _proto.stop = function stop() {};
     _proto.destroy = function destroy() {
       this.gone = true;
       this.clearRails();
       if (this.scroll) this.scroll.destroy();
       if (this.root.parentNode) this.root.parentNode.removeChild(this.root);
       this.last = null;
     };
     return Screen;
   }();

   /**
    * Компактная запись базы связей.
    * items: «ссылка роль [b=ветка] [r=ТИП] | подсказка», роль: core — основа, rec — рекомендуется, opt — дополнительно, alt — другая ветка.
    * needs: «цель < обязательно ; рекомендуется ; дополнительно». Перечень исчерпывающий: чего в нём нет, перед целью не нужно.
    * Подсказка с названием нужна только проверке идентификаторов, в интерфейс она не попадает.
    */
   var words$1 = function words(text) {
     return (text || '').trim().split(/\s+/).filter(Boolean);
   };
   var lines = function lines(text) {
     return (text || '').split('\n').map(function (line) {
       return line.trim();
     }).filter(Boolean);
   };
   function universe(data) {
     var items = {};
     var needs = {};
     lines(data.items).forEach(function (line) {
       var parts = line.split('|');
       var head = words$1(parts[0]);
       var item = {
         k: head[1],
         h: (parts[1] || '').trim()
       };
       head.slice(2).forEach(function (flag) {
         item[flag.charAt(0)] = flag.slice(2);
       });
       items[head[0]] = item;
     });
     lines(data.needs).forEach(function (line) {
       var parts = line.split('<');
       var lists = parts[1].split(';').map(words$1);
       words$1(parts[0]).forEach(function (target) {
         needs[target] = {
           req: lists[0] || [],
           rec: lists[1] || [],
           opt: lists[2] || []
         };
       });
     });
     for (var target in data.why || {}) if (needs[target]) needs[target].why = data.why[target];
     var order = words$1(data.order);
     return {
       id: data.id,
       title: data.title,
       about: data.about || null,
       alias: data.alias || [],
       collections: data.collections || [],
       exclude: words$1(data.exclude),
       items: items,
       order: order,
       chrono: data.chrono === 'order' ? order : words$1(data.chrono),
       needs: needs
     };
   }

   var mcu = universe({
     id: 'mcu',
     title: {
       ru: 'Кинематографическая вселенная Marvel',
       en: 'Marvel Cinematic Universe'
     },
     about: {
       ru: 'Фильмы и сериалы Marvel Studios с общим сюжетом. Начать можно с «Железного человека»: порядок выхода лучше всего бережёт сюрпризы.',
       en: 'Films and series by Marvel Studios sharing one continuity. Start with Iron Man: release order keeps the surprises intact.'
     },
     alias: ['MCU', 'КВМ', 'Марвел', 'Мстители', 'Avengers'],
     items: "\n        m1726 core | Iron Man 2008\n        m1724 core | The Incredible Hulk 2008\n        m10138 core | Iron Man 2 2010\n        m10195 core | Thor 2011\n        m1771 core | Captain America: The First Avenger 2011\n        m24428 core | The Avengers 2012\n        m68721 core | Iron Man 3 2013\n        m76338 core | Thor: The Dark World 2013\n        m100402 core | Captain America: The Winter Soldier 2014\n        m118340 core | Guardians of the Galaxy 2014\n        m99861 core | Avengers: Age of Ultron 2015\n        m102899 core | Ant-Man 2015\n        m271110 core | Captain America: Civil War 2016\n        m284052 core | Doctor Strange 2016\n        m283995 core | Guardians of the Galaxy Vol. 2 2017\n        m315635 core | Spider-Man: Homecoming 2017\n        m284053 core | Thor: Ragnarok 2017\n        m284054 core | Black Panther 2018\n        m299536 core | Avengers: Infinity War 2018\n        m363088 core | Ant-Man and the Wasp 2018\n        m299537 core | Captain Marvel 2019\n        m299534 core | Avengers: Endgame 2019\n        m429617 core | Spider-Man: Far From Home 2019\n        t85271 core | WandaVision 2021\n        t88396 core | The Falcon and the Winter Soldier 2021\n        t84958 core | Loki 2021\n        m497698 core | Black Widow 2021\n        t91363 opt r=ANIMATED_EXTENSION | What If...? 2021\n        m566525 core | Shang-Chi and the Legend of the Ten Rings 2021\n        m524434 core | Eternals 2021\n        t88329 rec | Hawkeye 2021\n        m634649 core | Spider-Man: No Way Home 2021\n        t92749 rec | Moon Knight 2022\n        m453395 core | Doctor Strange in the Multiverse of Madness 2022\n        t92782 rec | Ms. Marvel 2022\n        m616037 core | Thor: Love and Thunder 2022\n        t92783 rec | She-Hulk: Attorney at Law 2022\n        m894205 opt r=SPECIAL_EPISODE f=special | Werewolf by Night 2022\n        m505642 core | Black Panther: Wakanda Forever 2022\n        m774752 opt r=SPECIAL_EPISODE f=special | The Guardians of the Galaxy Holiday Special 2022\n        m640146 core | Ant-Man and the Wasp: Quantumania 2023\n        m447365 core | Guardians of the Galaxy Vol. 3 2023\n        t114472 rec | Secret Invasion 2023\n        m609681 core | The Marvels 2023\n        t122226 rec | Echo 2024\n        m533535 core r=CROSSOVER | Deadpool & Wolverine 2024\n        t138501 rec | Agatha All Along 2024\n        m822119 core | Captain America: Brave New World 2025\n        t202555 rec | Daredevil: Born Again 2025\n        m986056 core | Thunderbolts* 2025\n        t114471 rec | Ironheart 2025\n        m617126 core | The Fantastic Four: First Steps 2025\n        t198178 rec | Wonder Man 2026\n        m969681 core | Spider-Man: Brand New Day 2026\n        m1003596 core | Avengers: Doomsday 2026\n        t61889 rec | Daredevil 2015\n        t38472 opt | Jessica Jones 2015\n        t62126 opt | Luke Cage 2016\n        t62127 opt | Iron Fist 2017\n        t62285 opt r=CROSSOVER | The Defenders 2017\n        t67178 opt | The Punisher 2017\n        t1403 opt | Agents of S.H.I.E.L.D. 2013\n        t61550 opt | Agent Carter 2015\n        t68716 opt | Inhumans 2017\n        t67466 opt | Runaways 2017\n        t66190 opt | Cloak & Dagger 2018\n        t88987 opt | Helstrom 2020\n        t232125 opt r=SHORT_FILM f=short | I Am Groot 2022\n        t241388 opt r=ANIMATED_EXTENSION | Eyes of Wakanda 2025\n        m557 alt b=sony r=CROSSOVER | Spider-Man 2002\n        m558 alt b=sony r=CROSSOVER | Spider-Man 2 2004\n        m559 alt b=sony r=CROSSOVER | Spider-Man 3 2007\n        m1930 alt b=sony r=CROSSOVER | The Amazing Spider-Man 2012\n        m102382 alt b=sony r=CROSSOVER | The Amazing Spider-Man 2 2014\n        m293660 alt b=fox r=CROSSOVER | Deadpool 2016\n        m383498 alt b=fox r=CROSSOVER | Deadpool 2 2018\n        m263115 alt b=fox r=CROSSOVER | Logan 2017\n        m36657 alt b=fox r=CROSSOVER | X-Men 2000\n        m127585 alt b=fox r=CROSSOVER | X-Men: Days of Future Past 2014",
     order: "m1726 m1724 m10138 m10195 m1771 m24428 m68721 m76338 m100402 m118340 m99861 m102899 m271110 m284052 m283995 m315635 m284053 m284054 m299536 m363088 m299537 m299534\n        m429617 t85271 t88396 t84958 m497698 m566525 m524434 t88329 m634649 t92749 m453395 t92782 m616037 t92783 m505642 m640146 m447365 t114472 m609681 t122226 m533535 t138501 m822119 t202555 m986056 t114471 m617126 t198178 m969681 m1003596",
     chrono: "t241388 m1771 t61550 m299537 m1726 m10138 m1724 m10195 m24428 m68721 m76338 m100402 m118340 t232125 m283995 t61889:1 t38472:1 m99861 m102899 t61889:2 t62126:1 t62127:1 t62285 m271110 m497698 m284054 m315635 t67178:1 m284052 t38472:2 t62126:2 t62127:2 t61889:3 t67178:2 t38472:3 m284053 m363088 m299536 m299534\n        t84958 t91363 t85271 t88396 m566525 m524434 m429617 m634649 m453395 t88329 t92749 m505642 t122226 t92783 t92782 m616037 t114471 m894205 m774752 m640146 m447365 t114472 m609681 m533535 t138501 t202555:1 t198178 m822119 m986056",
     needs: "\n        m1726 m1771 m118340 m284052 m617126 t92749 m894205 m1724 m10195 <\n        m10138 < m1726\n        m24428 < m1726 m10195 m1771 ; m10138 m1724\n        m68721 < m1726 m24428 ; m10138\n        m76338 < m10195 m24428\n        m100402 < m1771 m24428\n        m99861 < m24428 m100402 ; m68721 m76338\n        m102899 < ; m100402 m99861\n        m271110 < m1771 m100402 m99861 ; m24428 m102899\n        m283995 < m118340\n        m315635 < m271110 ; m1726 m24428\n        m284053 < m10195 m76338 m99861 ; m24428 m284052\n        m284054 < m271110\n        m299536 < m24428 m100402 m118340 m99861 m271110 m284053 ; m1726 m1771 m284052 m283995 m315635 m284054\n        m363088 < m102899 m271110\n        m299537 < ; m24428\n        m299534 < m1726 m1771 m24428 m118340 m99861 m102899 m271110 m284053 m299536 ; m10195 m76338 m100402 m284052 m283995 m315635 m284054 m363088 m299537\n        m429617 < m315635 m299534 ; m271110 m299536\n        t85271 < m99861 m271110 m299536 m299534 ; m363088 m299537\n        t88396 < m100402 m271110 m299534 ; m1771 m299536\n        t84958 < m24428 m299534 ; m10195 m76338 m284053\n        m497698 < m271110 ; m24428 m100402 m99861\n        t91363 < ; m1771 m24428 m118340 m284052 m299534\n        m566525 < ; m68721 m284052 m299534\n        m524434 < ; m299536 m299534\n        t88329 < m24428 m299534 ; m99861 m271110 m497698\n        m634649 < m315635 m429617 m284052 ; m299536 m299534 m557 m558 m559 m1930 m102382\n        m453395 < m284052 t85271 m299536 m299534 ; m634649 ; t91363\n        t92782 < ; m299537 m299534\n        m616037 < m10195 m284053 m299534 ; m76338 m299536 m118340\n        t92783 < ; m1724 m24428 m566525 t61889\n        m505642 < m284054 ; m299534\n        m774752 < m118340 m283995 ; m299534\n        m640146 < m102899 m363088 m299534 ; m271110 t84958\n        m447365 < m118340 m283995 m299536 m299534 ; ; m774752\n        t114472 < m299537 ; m100402 m24428 m429617\n        m609681 < m299537 t92782 t85271 ; m299534 t114472\n        t122226 < t88329 ; t61889\n        m533535 < m293660 m383498 m263115 t84958 ; m36657 m127585 m299534\n        t138501 < t85271 ; m453395\n        m822119 < m271110 t88396 ; m1724 m100402 m524434\n        t202555 < t61889 ; t67178 t88329 t122226 ; t62285 t92783\n        m986056 < m497698 t88396 ; m363088 m822119\n        t114471 < m505642 ; m1726\n        t198178 < ; m68721 m566525\n        m969681 < m315635 m429617 m634649 ; m299534 t61889 t67178\n        m1003596 < m299536 m299534 t84958 m617126 m986056 m822119 ; m566525 m505642 m640146 m616037 m634649 m533535 m36657 m127585\n        t1403 < ; m24428 m100402\n        t61550 < m1771\n        t62285 < t61889 t38472 t62126 t62127\n        t67178 < t61889\n        t62126 < ; t38472\n        t241388 < ; m284054\n        t232125 < ; m118340 m283995",
     why: {
       m1003596: {
         m617126: {
           ru: 'Объявленные участники фильма: Фантастическая четвёрка',
           en: 'Announced cast: the Fantastic Four'
         },
         m986056: {
           ru: 'Объявленные участники фильма: команда «Громовержцев»',
           en: 'Announced cast: the Thunderbolts team'
         }
       }
     }
   });
   var xmen = universe({
     id: 'xmen',
     title: {
       ru: 'Люди Икс',
       en: 'X-Men'
     },
     about: {
       ru: 'Серия студии Fox о мутантах. Хронология в ней местами противоречит сама себе, поэтому смотреть лучше в порядке выхода.',
       en: 'The Fox series about mutants. Its timeline contradicts itself in places, so release order works best.'
     },
     alias: ['Дэдпул', 'Deadpool', 'Росомаха', 'Wolverine', 'Мутанты'],
     items: "\n        m36657 core | X-Men 2000\n        m36658 core | X2 2003\n        m36668 core | X-Men: The Last Stand 2006\n        m2080 rec r=PREQUEL | X-Men Origins: Wolverine 2009\n        m49538 core r=PREQUEL | X-Men: First Class 2011\n        m76170 rec r=SPIN_OFF | The Wolverine 2013\n        m127585 core r=CROSSOVER | X-Men: Days of Future Past 2014\n        m293660 rec r=SPIN_OFF | Deadpool 2016\n        m246655 core | X-Men: Apocalypse 2016\n        m263115 rec r=SPIN_OFF | Logan 2017\n        m383498 rec | Deadpool 2 2018\n        m320288 core | Dark Phoenix 2019\n        m340102 opt r=SPIN_OFF | The New Mutants 2020\n        m533535 rec r=CROSSOVER | Deadpool & Wolverine 2024\n        t84958 alt b=mcu r=CROSSOVER | Loki 2021",
     order: 'm36657 m36658 m36668 m2080 m49538 m76170 m127585 m293660 m246655 m263115 m383498 m320288 m340102 m533535',
     chrono: 'm49538 m2080 m36657 m36658 m36668 m76170 m127585 m246655 m320288 m293660 m383498 m340102 m263115 m533535',
     needs: "\n        m36657 m340102 <\n        m36658 < m36657\n        m36668 < m36657 m36658\n        m2080 < ; m36657 m36658\n        m49538 < ; m36657 m36658\n        m76170 < m36657 m36658 m36668\n        m127585 < m36657 m36658 m36668 m49538 ; m76170\n        m293660 < ; ; m2080\n        m246655 < m49538 m127585 ; m36657 m36658\n        m263115 < m36657 m36658 ; m36668 m76170 m127585\n        m383498 < m293660\n        m320288 < m49538 m127585 m246655 ; m36668\n        m533535 < m293660 m383498 m263115 t84958 ; m36657 m127585"
   });

   var dceu = universe({
     id: 'dceu',
     title: {
       ru: 'Расширенная вселенная DC',
       en: 'DC Extended Universe'
     },
     about: {
       ru: 'Фильмы DC с 2013 по 2023 год, от «Человека из стали» до второго «Аквамена». Новая вселенная DC начинается отдельно.',
       en: 'DC films from 2013 to 2023, from Man of Steel to the second Aquaman. The new DC Universe starts separately.'
     },
     alias: ['DC', 'ДиСи', 'DCEU', 'Лига справедливости', 'Justice League'],
     items: "\n        m49521 core | Man of Steel 2013\n        m209112 core | Batman v Superman: Dawn of Justice 2016\n        m297761 rec | Suicide Squad 2016\n        m297762 core | Wonder Woman 2017\n        m141052 core | Justice League 2017\n        m791373 alt b=snyder r=ALTERNATE_TIMELINE | Zack Snyder's Justice League 2021\n        m297802 core | Aquaman 2018\n        m287947 rec | Shazam! 2019\n        m495764 rec r=SPIN_OFF | Birds of Prey 2020\n        m464052 rec r=PREQUEL | Wonder Woman 1984 2020\n        m436969 rec | The Suicide Squad 2021\n        t110492 rec r=SPIN_OFF | Peacemaker 2022\n        m436270 rec r=SPIN_OFF | Black Adam 2022\n        m594767 rec | Shazam! Fury of the Gods 2023\n        m298618 core r=CROSSOVER | The Flash 2023\n        m565770 opt | Blue Beetle 2023\n        m572802 core | Aquaman and the Lost Kingdom 2023\n        m268 alt b=burton r=CROSSOVER | Batman 1989\n        m364 alt b=burton r=CROSSOVER | Batman Returns 1992",
     order: 'm49521 m209112 m297761 m297762 m141052 m297802 m287947 m495764 m464052 m436969 t110492 m436270 m594767 m298618 m565770 m572802',
     chrono: 'm297762 m464052 m49521 m209112 m297761 m141052 m297802 m287947 m495764 m436969 t110492:1 m436270 m594767 m298618 m565770 m572802',
     needs: "\n        m49521 m565770 <\n        m209112 < m49521\n        m297761 < ; m209112\n        m297762 < ; m209112\n        m141052 m791373 < m49521 m209112 ; m297762\n        m297802 < ; m141052\n        m287947 <\n        m495764 < ; m297761\n        m464052 < m297762\n        m436969 < ; m297761 m495764\n        t110492 < m436969\n        m436270 < ; m287947\n        m594767 < m287947\n        m298618 < m49521 m141052 ; m209112 m297762 m268 m364\n        m572802 < m297802 ; m141052"
   });
   var dcu = universe({
     id: 'dcu',
     title: {
       ru: 'Новая вселенная DC',
       en: 'DC Universe'
     },
     about: {
       ru: 'Вселенная Джеймса Ганна и Питера Сафрана, начатая в 2024 году. С фильмами 2013–2023 годов она почти не связана.',
       en: 'The continuity led by James Gunn and Peter Safran since 2024, mostly unconnected to the 2013–2023 films.'
     },
     alias: ['DC', 'ДиСи', 'DCU', 'Супермен', 'Superman'],
     items: "\n        t219543 rec | Creature Commandos 2024\n        m1061474 core | Superman 2025\n        t110492 core | Peacemaker 2022\n        m1081003 core | Supergirl 2026\n        t95350 rec | Lanterns 2026\n        m436969 alt b=dceu r=CROSSOVER | The Suicide Squad 2021",
     order: 't219543 m1061474 t110492 m1081003 t95350',
     chrono: 't219543 m1061474 t110492:2',
     needs: "\n        t219543 m1061474 < ; ; \n        t110492 < m436969 ; m1061474 t219543\n        m1081003 < m1061474\n        t95350 < ; m1061474",
     why: {
       t110492: {
         m1061474: {
           ru: 'Нужен перед вторым сезоном: он продолжает уже новую вселенную',
           en: 'Needed before season 2, which belongs to the new continuity'
         },
         t219543: {
           ru: 'Знакомит с героями второго сезона',
           en: 'Introduces characters of season 2'
         }
       }
     }
   });

   var starwars = universe({
     id: 'starwars',
     title: {
       ru: 'Звёздные войны',
       en: 'Star Wars'
     },
     about: {
       ru: 'Начинать лучше с эпизода IV: в хронологическом порядке приквелы заранее раскрывают главный поворот оригинальной трилогии.',
       en: 'Start with Episode IV: watched chronologically, the prequels give away the biggest twist of the original trilogy.'
     },
     alias: ['Мандалорец', 'The Mandalorian', 'Джедаи', 'Скайуокер'],
     exclude: 'm72803 m394387 t85536 m1126842 t6472',
     items: "\n        m11 core | Star Wars 1977\n        m1891 core | The Empire Strikes Back 1980\n        m1892 core | Return of the Jedi 1983\n        m1893 core r=PREQUEL | Star Wars: Episode I - The Phantom Menace 1999\n        m1894 core r=PREQUEL | Star Wars: Episode II - Attack of the Clones 2002\n        m1895 core r=PREQUEL | Star Wars: Episode III - Revenge of the Sith 2005\n        m140607 core | Star Wars: The Force Awakens 2015\n        m181808 core | Star Wars: The Last Jedi 2017\n        m181812 core | Star Wars: The Rise of Skywalker 2019\n        m330459 rec r=SPIN_OFF | Rogue One: A Star Wars Story 2016\n        m348350 opt r=SPIN_OFF | Solo: A Star Wars Story 2018\n        m12180 opt r=ANIMATED_EXTENSION | Star Wars: The Clone Wars 2008\n        t4194 rec r=ANIMATED_EXTENSION | Star Wars: The Clone Wars 2008\n        t105971 opt r=SPIN_OFF | Star Wars: The Bad Batch 2021\n        t60554 rec r=ANIMATED_EXTENSION | Star Wars Rebels 2014\n        t79093 opt r=ANIMATED_EXTENSION | Star Wars Resistance 2018\n        t203085 opt f=short r=SHORT_FILM | Star Wars: Tales of the Jedi 2022\n        t251091 opt f=short r=SHORT_FILM | Star Wars: Tales of the Empire 2024\n        t288055 opt f=short r=SHORT_FILM | Star Wars: Tales of the Underworld 2025\n        t289219 opt r=ANIMATED_EXTENSION | Star Wars: Maul - Shadow Lord 2026\n        t82856 rec r=RELATED_SERIES | The Mandalorian 2019\n        t115036 rec r=SPIN_OFF | The Book of Boba Fett 2021\n        t92830 rec r=RELATED_SERIES | Obi-Wan Kenobi 2022\n        t83867 rec r=PREQUEL | Andor 2022\n        t114461 rec r=SPIN_OFF | Ahsoka 2023\n        t114479 opt r=PREQUEL | The Acolyte 2024\n        t202879 opt r=RELATED_SERIES | Star Wars: Skeleton Crew 2024\n        m1228710 rec | The Mandalorian and Grogu 2026\n        t202998 alt b=kids r=ANIMATED_EXTENSION | Star Wars: Young Jedi Adventures 2023\n        t114478 alt b=visions r=ALTERNATE_TIMELINE | Star Wars: Visions 2021\n        t3122 alt b=legends r=ALTERNATE_TIMELINE | Star Wars: Clone Wars 2003\n        t25 alt b=legends r=ALTERNATE_TIMELINE | Star Wars: Droids 1985\n        t3478 alt b=legends r=ALTERNATE_TIMELINE | Ewoks 1985\n        m74849 alt b=legends r=ALTERNATE_TIMELINE | The Star Wars Holiday Special 1978\n        m1884 alt b=legends r=ALTERNATE_TIMELINE | The Ewok Adventure 1984\n        m10372 alt b=legends r=ALTERNATE_TIMELINE | Ewoks: The Battle for Endor 1985",
     order: 'm11 m1891 m1892 m1893 m1894 m12180 t4194 m1895 t105971 t60554 t83867 m330459 m348350 t92830 t82856 t115036 t114461 t202879 m1228710 t79093 m140607 m181808 m181812 t114479 t203085 t251091 t288055 t289219',
     chrono: 't114479 m1893 t203085 m1894 m12180 t4194 m1895 t105971 t289219 m348350 t92830 t83867 t60554 m330459 m11 m1891 m1892 t82856:1-2 t115036 t82856:3 t114461 t202879 m1228710 t79093 m140607 m181808 m181812',
     needs: "\n        m11 <\n        m1891 < m11\n        m1892 < m11 m1891\n        m1893 < ; m11 m1891 m1892\n        m1894 < m1893 ; m11 m1891 m1892\n        m1895 < m1893 m1894 ; m11 m1891 m1892 t4194\n        m140607 < m11 m1891 m1892\n        m181808 < m11 m1891 m1892 m140607\n        m181812 < m11 m1891 m1892 m140607 m181808 ; m1893 m1894 m1895\n        m330459 < ; m11 t83867\n        t83867 < ; m11\n        m348350 < ; m11 m1891\n        m12180 < m1894 ; m1893\n        t4194 < m1894 ; m1893 m12180\n        t105971 < t4194 ; m1895\n        t60554 < ; m11 m1891 m1892 t4194\n        t79093 < ; m140607\n        t92830 < m1893 m1894 m1895 ; m11\n        t82856 < ; m11 m1891 m1892\n        t115036 < t82856 ; m1891 m1892\n        t114461 < t60554 ; t4194 t82856 m1895\n        t114479 < ; m1893\n        t202879 < ; m1892 t82856\n        m1228710 < t82856 ; t115036 m1892\n        t203085 < ; m1894 t4194\n        t251091 < ; t4194 m1895\n        t288055 < ; t4194 t105971\n        t289219 < t4194 ; m1893",
     why: {
       m1893: {
         m11: {
           ru: 'Приквел снят для тех, кто знает оригинал: после него поворот эпизода V уже не сработает',
           en: 'The prequel assumes you know the original: it spoils a twist of Episode V'
         }
       }
     }
   });
   var alien = universe({
     id: 'alien',
     title: {
       ru: 'Чужой',
       en: 'Alien'
     },
     about: {
       ru: 'Четыре фильма о Рипли, приквелы «Прометей» и «Завет», отдельные истории «Ромул» и «Чужой: Земля».',
       en: 'Four films about Ripley, the prequels Prometheus and Covenant, and the standalone stories Romulus and Alien: Earth.'
     },
     alias: ['Прометей', 'Prometheus', 'Ксеноморф'],
     exclude: 'm1725821 m1783155',
     items: "\n        m348 core | Alien 1979\n        m679 core | Aliens 1986\n        m8077 core | Alien\xB3 1992\n        m8078 core | Alien Resurrection 1997\n        m70981 rec r=PREQUEL | Prometheus 2012\n        m126889 rec r=PREQUEL | Alien: Covenant 2017\n        m945961 rec r=SPIN_OFF | Alien: Romulus 2024\n        t157239 rec r=PREQUEL | Alien: Earth 2025\n        m395 alt b=avp r=CROSSOVER | AVP: Alien vs. Predator 2004\n        m440 alt b=avp r=CROSSOVER | Aliens vs Predator: Requiem 2007",
     order: 'm348 m679 m8077 m8078 m70981 m126889 m945961 t157239',
     chrono: 'm70981 m126889 t157239 m348 m945961 m679 m8077 m8078',
     needs: "\n        m348 <\n        m679 < m348\n        m8077 < m348 m679\n        m8078 < m348 m679 m8077\n        m70981 < ; m348\n        m126889 < m70981 ; m348\n        m945961 < m348 ; m679 m70981\n        t157239 < ; m348 m679"
   });
   var predator = universe({
     id: 'predator',
     title: {
       ru: 'Хищник',
       en: 'Predator'
     },
     about: {
       ru: 'Почти каждая часть — отдельная охота с новыми героями. Обязательных зависимостей мало.',
       en: 'Almost every entry is a separate hunt with new characters, so few of them depend on each other.'
     },
     alias: ['Добыча', 'Prey', 'Яутжа'],
     items: "\n        m106 core | Predator 1987\n        m169 core | Predator 2 1990\n        m34851 rec | Predators 2010\n        m346910 rec | The Predator 2018\n        m766507 rec r=PREQUEL | Prey 2022\n        m1376434 rec r=ANIMATED_EXTENSION | Predator: Killer of Killers 2025\n        m1242898 rec r=SPIN_OFF | Predator: Badlands 2025\n        m395 alt b=avp r=CROSSOVER | AVP: Alien vs. Predator 2004\n        m440 alt b=avp r=CROSSOVER | Aliens vs Predator: Requiem 2007\n        m348 alt b=alien r=CROSSOVER | Alien 1979\n        m679 alt b=alien r=CROSSOVER | Aliens 1986",
     order: 'm106 m169 m34851 m346910 m766507 m1376434 m1242898',
     chrono: 'm766507 m106 m169 m34851 m346910 m1242898',
     needs: "\n        m106 <\n        m169 < ; m106\n        m34851 < ; m106\n        m346910 < ; m106 m169\n        m766507 < ; m106\n        m1376434 < ; m106 m766507\n        m1242898 < ; m106\n        m395 < ; m348 m106\n        m440 < m395 ; m679"
   });
   var terminator = universe({
     id: 'terminator',
     title: {
       ru: 'Терминатор',
       en: 'Terminator'
     },
     about: {
       ru: 'После второго фильма история расходится: каждое следующее продолжение предлагает свою версию будущего.',
       en: 'After the second film the story splits: each later sequel offers its own version of the future.'
     },
     alias: ['Скайнет', 'Skynet', 'Сара Коннор'],
     items: "\n        m218 core | The Terminator 1984\n        m280 core | Terminator 2: Judgment Day 1991\n        m296 alt b=t3 r=ALTERNATE_TIMELINE | Terminator 3: Rise of the Machines 2003\n        m534 alt b=t3 r=ALTERNATE_TIMELINE | Terminator Salvation 2009\n        t433 alt b=chronicles r=ALTERNATE_TIMELINE | Terminator: The Sarah Connor Chronicles 2008\n        m87101 alt b=genisys r=REBOOT | Terminator Genisys 2015\n        m290859 alt b=darkfate r=ALTERNATE_TIMELINE | Terminator: Dark Fate 2019\n        t239287 alt b=zero r=ALTERNATE_TIMELINE | Terminator Zero 2024",
     order: 'm218 m280 m296 m534 t433 m87101 m290859 t239287',
     chrono: 'm218 m280 m296 m534',
     needs: "\n        m218 <\n        m280 < m218\n        m296 t433 m290859 < m218 m280\n        m534 < m218 m280 m296\n        m87101 < m218 m280\n        t239287 < ; m218 m280"
   });
   var transformers = universe({
     id: 'transformers',
     title: {
       ru: 'Трансформеры',
       en: 'Transformers'
     },
     about: {
       ru: 'Пять фильмов Майкла Бэя и мягкий перезапуск с «Бамблби». Мультсериалы и «Трансформеры: Начало» рассказывают отдельные истории.',
       en: 'Five Michael Bay films and a soft restart with Bumblebee. The cartoons and Transformers One tell separate stories.'
     },
     alias: ['Бамблби', 'Bumblebee', 'Автоботы', 'Оптимус Прайм'],
     items: "\n        m1858 core | Transformers 2007\n        m8373 core | Transformers: Revenge of the Fallen 2009\n        m38356 core | Transformers: Dark of the Moon 2011\n        m91314 core | Transformers: Age of Extinction 2014\n        m335988 core | Transformers: The Last Knight 2017\n        m424783 core r=PREQUEL | Bumblebee 2018\n        m667538 core | Transformers: Rise of the Beasts 2023\n        m698687 alt b=one r=REBOOT | Transformers One 2024\n        t4269 alt b=g1 r=ALTERNATE_TIMELINE | The Transformers 1984\n        m1857 alt b=g1 r=ALTERNATE_TIMELINE | The Transformers: The Movie 1986\n        t19237 alt b=g1 r=ALTERNATE_TIMELINE | Transformers: The Headmasters 1987\n        t19553 alt b=g1 r=ALTERNATE_TIMELINE | Transformers: Victory 1989\n        t20469 alt b=rid2000 r=ALTERNATE_TIMELINE | Transformers: Robots in Disguise 2000\n        t982 alt b=unicron r=ALTERNATE_TIMELINE | Transformers: Armada 2002\n        t10085 alt b=unicron r=ALTERNATE_TIMELINE | Transformers: Cybertron 2005\n        t10548 alt b=animated r=ALTERNATE_TIMELINE | Transformers: Animated 2007\n        t32910 alt b=prime r=ALTERNATE_TIMELINE | Transformers: Prime 2010\n        t63090 alt b=prime r=ALTERNATE_TIMELINE | Transformers: Robots in Disguise 2015\n        t85521 alt b=rescue r=ALTERNATE_TIMELINE | Transformers: Rescue Bots Academy 2018\n        t157747 alt b=earthspark r=ALTERNATE_TIMELINE | Transformers: EarthSpark 2022\n        t295480 alt b=cyberworld r=ALTERNATE_TIMELINE | Transformers: Cyberworld 2025",
     order: 'm1858 m8373 m38356 m91314 m335988 m424783 m667538',
     chrono: 'm424783 m667538 m1858 m8373 m38356 m91314 m335988',
     needs: "\n        m1858 m424783 m698687 t4269 <\n        m8373 < m1858\n        m38356 < m1858 m8373\n        m91314 < ; m1858 m38356\n        m335988 < m91314 ; m1858 m38356\n        m667538 < m424783\n        m1857 < t4269\n        t19237 < t4269 ; m1857\n        t63090 < t32910"
   });

   var fast = universe({
     id: 'fast',
     title: {
       ru: 'Форсаж',
       en: 'Fast & Furious'
     },
     about: {
       ru: '«Тройной форсаж» вышел третьим, но по сюжету идёт после шестой части. В рекомендуемом порядке он стоит там.',
       en: 'Tokyo Drift came out third but takes place after the sixth film, which is where the recommended order puts it.'
     },
     alias: ['Токийский дрифт', 'Tokyo Drift', 'Доминик Торетто'],
     items: "\n        m9799 core | The Fast and the Furious 2001\n        m584 core | 2 Fast 2 Furious 2003\n        m9615 rec r=SPIN_OFF | The Fast and the Furious: Tokyo Drift 2006\n        m13804 core | Fast & Furious 2009\n        m51497 core | Fast Five 2011\n        m82992 core | Fast & Furious 6 2013\n        m168259 core | Furious 7 2015\n        m337339 core | The Fate of the Furious 2017\n        m384018 opt r=SPIN_OFF | Fast & Furious Presents: Hobbs & Shaw 2019\n        m385128 core | F9 2021\n        m385687 core | Fast X 2023\n        t95594 opt r=ANIMATED_EXTENSION | Fast & Furious Spy Racers 2019",
     order: 'm9799 m584 m13804 m51497 m82992 m9615 m168259 m337339 m384018 m385128 m385687',
     chrono: 'm9799 m584 m13804 m51497 m82992 m9615 m168259 m337339 m384018 m385128 m385687',
     needs: "\n        m9799 m9615 t95594 <\n        m584 < m9799\n        m13804 < m9799 ; m584\n        m51497 < m9799 m13804 ; m584\n        m82992 < m9799 m13804 m51497 ; m584\n        m168259 < m13804 m51497 m82992 ; m9799 m584 m9615\n        m337339 < m51497 m82992 m168259 ; m9799 m13804\n        m384018 < ; m168259 m337339\n        m385128 < m9799 m82992 m168259 m337339 ; m13804 m51497 m9615\n        m385687 < m51497 m168259 m337339 m385128 ; m9799 m584 m13804 m82992 m9615 m384018"
   });
   var mission = universe({
     id: 'mission',
     title: {
       ru: 'Миссия невыполнима',
       en: 'Mission: Impossible'
     },
     about: {
       ru: 'Первые четыре фильма почти самостоятельны, с пятого сюжет идёт непрерывно.',
       en: 'The first four films are nearly standalone; from the fifth on the story is continuous.'
     },
     alias: ['Итан Хант', 'Ethan Hunt'],
     items: "\n        m954 core | Mission: Impossible 1996\n        m955 rec | Mission: Impossible II 2000\n        m956 core | Mission: Impossible III 2006\n        m56292 core | Mission: Impossible - Ghost Protocol 2011\n        m177677 core | Mission: Impossible - Rogue Nation 2015\n        m353081 core | Mission: Impossible - Fallout 2018\n        m575264 core | Mission: Impossible - Dead Reckoning Part One 2023\n        m575265 core | Mission: Impossible - The Final Reckoning 2025",
     order: 'm954 m955 m956 m56292 m177677 m353081 m575264 m575265',
     chrono: 'order',
     needs: "\n        m954 <\n        m955 < ; m954\n        m956 < ; m954\n        m56292 < ; m954 m956\n        m177677 < m56292 ; m954 m956\n        m353081 < m177677 ; m954 m956 m56292\n        m575264 < m177677 m353081 ; m954 m56292\n        m575265 < m954 m956 m177677 m353081 m575264 ; m56292 ; m955"
   });
   var wick = universe({
     id: 'wick',
     title: {
       ru: 'Джон Уик',
       en: 'John Wick'
     },
     about: {
       ru: 'Каждая глава начинается почти сразу после предыдущей. «Балерина» происходит между третьей и четвёртой.',
       en: 'Each chapter picks up almost right after the last. Ballerina is set between the third and the fourth.'
     },
     alias: ['Балерина', 'Ballerina', 'Континенталь'],
     items: "\n        m245891 core | John Wick 2014\n        m324552 core | John Wick: Chapter 2 2017\n        m458156 core | John Wick: Chapter 3 - Parabellum 2019\n        m603692 core | John Wick: Chapter 4 2023\n        m541671 rec r=SPIN_OFF | Ballerina 2025\n        t72710 opt r=PREQUEL | The Continental: From the World of John Wick 2023",
     order: 'm245891 m324552 m458156 m603692 m541671 t72710',
     chrono: 't72710 m245891 m324552 m458156 m541671 m603692',
     needs: "\n        m245891 <\n        m324552 < m245891\n        m458156 < m245891 m324552\n        m603692 < m245891 m324552 m458156\n        m541671 < ; m245891 m324552 m458156\n        t72710 < ; m245891"
   });
   var jurassic = universe({
     id: 'jurassic',
     title: {
       ru: 'Парк юрского периода',
       en: 'Jurassic Park'
     },
     about: {
       ru: 'Две трилогии, новый фильм 2025 года и мультсериалы, которые идут параллельно «Миру юрского периода».',
       en: 'Two trilogies, the 2025 film and the animated series that run alongside Jurassic World.'
     },
     alias: ['Мир юрского периода', 'Jurassic World', 'Динозавры'],
     items: "\n        m329 core | Jurassic Park 1993\n        m330 core | The Lost World: Jurassic Park 1997\n        m331 rec | Jurassic Park III 2001\n        m135397 core | Jurassic World 2015\n        m351286 core | Jurassic World: Fallen Kingdom 2018\n        m630322 opt r=SHORT_FILM f=short | Battle at Big Rock 2019\n        t93741 rec r=ANIMATED_EXTENSION | Jurassic World Camp Cretaceous 2020\n        m507086 core | Jurassic World Dominion 2022\n        t237512 rec r=ANIMATED_EXTENSION | Jurassic World: Chaos Theory 2024\n        m1234821 core | Jurassic World Rebirth 2025",
     order: 'm329 m330 m331 m135397 t93741 m351286 m630322 m507086 t237512 m1234821',
     chrono: 'm329 m330 m331 m135397 t93741 m351286 m630322 t237512 m507086 m1234821',
     needs: "\n        m329 <\n        m330 < m329\n        m331 < m329 ; m330\n        m135397 < ; m329\n        t93741 < ; m135397\n        m351286 < m135397 ; m329\n        m630322 < ; m351286\n        m507086 < m329 m135397 m351286 ; m331 ; m630322\n        t237512 < t93741 ; m351286\n        m1234821 < ; m329 m507086"
   });
   var conjuring = universe({
     id: 'conjuring',
     title: {
       ru: 'Заклятие',
       en: 'The Conjuring Universe'
     },
     about: {
       ru: 'Дела супругов Уоррен и истории отдельных проклятий: Аннабель, монахини, Ла Йороны.',
       en: 'The Warrens’ cases and the stories of separate curses: Annabelle, the Nun, La Llorona.'
     },
     alias: ['Аннабель', 'Annabelle', 'Монахиня', 'The Nun', 'Уоррены'],
     collections: [313086],
     exclude: 'm471501',
     items: "\n        m138843 core | The Conjuring 2013\n        m250546 rec r=PREQUEL | Annabelle 2014\n        m259693 core | The Conjuring 2 2016\n        m396422 rec r=PREQUEL | Annabelle: Creation 2017\n        m439079 rec r=PREQUEL | The Nun 2018\n        m480414 opt r=SPIN_OFF | The Curse of La Llorona 2019\n        m521029 rec r=SPIN_OFF | Annabelle Comes Home 2019\n        m423108 core | The Conjuring: The Devil Made Me Do It 2021\n        m968051 rec | The Nun II 2023\n        m1038392 core | The Conjuring: Last Rites 2025",
     order: 'm138843 m250546 m259693 m396422 m439079 m480414 m521029 m423108 m968051 m1038392',
     chrono: 'm439079 m396422 m968051 m250546 m138843 m521029 m480414 m259693 m423108 m1038392',
     needs: "\n        m138843 m396422 m480414 <\n        m250546 < ; m138843\n        m259693 < m138843\n        m439079 < ; m259693\n        m521029 < ; m138843 m250546 m396422\n        m423108 < m138843 m259693\n        m968051 < m439079\n        m1038392 < m138843 m259693 m423108 ; m521029"
   });
   var saw = universe({
     id: 'saw',
     title: {
       ru: 'Пила',
       en: 'Saw'
     },
     about: {
       ru: 'Развязка почти каждой части держится на предыдущей. «Пила X» по сюжету стоит между первой и второй.',
       en: 'Almost every ending depends on the previous film. Saw X is set between the first and the second.'
     },
     alias: ['Джон Крамер', 'Jigsaw', 'Спираль'],
     items: "\n        m176 core | Saw 2004\n        m215 core | Saw II 2005\n        m214 core | Saw III 2006\n        m663 core | Saw IV 2007\n        m11917 core | Saw V 2008\n        m22804 core | Saw VI 2009\n        m41439 core | Saw 3D 2010\n        m298250 rec | Jigsaw 2017\n        m602734 opt r=SPIN_OFF | Spiral: From the Book of Saw 2021\n        m951491 rec r=PREQUEL | Saw X 2023\n        m246355 opt r=SHORT_FILM f=short | Saw 2003",
     order: 'm176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491',
     chrono: 'm176 m951491 m215 m214 m663 m11917 m22804 m41439 m298250 m602734',
     needs: "\n        m176 m246355 <\n        m215 < m176\n        m214 < m176 m215\n        m663 < m176 m215 m214\n        m11917 < m176 m214 m663 ; m215\n        m22804 < m214 m663 m11917 ; m176 m215\n        m41439 < m176 m214 m663 m11917 m22804 ; m215\n        m298250 < m176 m214 ; m215 m41439\n        m602734 < ; m176\n        m951491 < m176 ; m215 m214"
   });

   var wizarding = universe({
     id: 'wizarding',
     title: {
       ru: 'Волшебный мир Гарри Поттера',
       en: 'Wizarding World'
     },
     about: {
       ru: 'Восемь фильмов о Гарри и приквелы о Ньюте Саламандере. Приквелы рассчитаны на тех, кто уже знает мир.',
       en: 'Eight films about Harry and the prequels about Newt Scamander, which assume you already know the world.'
     },
     alias: ['Гарри Поттер', 'Harry Potter', 'Фантастические твари', 'Fantastic Beasts', 'Хогвартс'],
     exclude: 'm1722217 m1267671 m1498602 t33279 m899082',
     items: "\n        m671 core | Harry Potter and the Philosopher's Stone 2001\n        m672 core | Harry Potter and the Chamber of Secrets 2002\n        m673 core | Harry Potter and the Prisoner of Azkaban 2004\n        m674 core | Harry Potter and the Goblet of Fire 2005\n        m675 core | Harry Potter and the Order of the Phoenix 2007\n        m767 core | Harry Potter and the Half-Blood Prince 2009\n        m12444 core | Harry Potter and the Deathly Hallows: Part 1 2010\n        m12445 core | Harry Potter and the Deathly Hallows: Part 2 2011\n        m259316 rec r=PREQUEL | Fantastic Beasts and Where to Find Them 2016\n        m338952 rec r=PREQUEL | Fantastic Beasts: The Crimes of Grindelwald 2018\n        m338953 rec r=PREQUEL | Fantastic Beasts: The Secrets of Dumbledore 2022\n        t224377 alt b=series r=REBOOT | Harry Potter 2026",
     order: 'm671 m672 m673 m674 m675 m767 m12444 m12445 m259316 m338952 m338953',
     chrono: 'm259316 m338952 m338953 m671 m672 m673 m674 m675 m767 m12444 m12445',
     needs: "\n        m671 t224377 <\n        m672 < m671\n        m673 < m671 m672\n        m674 < m671 m672 m673\n        m675 < m671 m672 m673 m674\n        m767 < m671 m672 m673 m674 m675\n        m12444 < m671 m672 m673 m674 m675 m767\n        m12445 < m671 m672 m673 m674 m675 m767 m12444\n        m259316 < ; m671\n        m338952 < m259316 ; m671 m674 m767\n        m338953 < m259316 m338952 ; m767"
   });
   var middleearth = universe({
     id: 'middleearth',
     title: {
       ru: 'Средиземье',
       en: 'Middle-earth'
     },
     about: {
       ru: '«Властелин колец» и «Хоббит» Питера Джексона. Сериал «Кольца власти» снят отдельно и с фильмами сюжетно не согласован.',
       en: 'Peter Jackson’s The Lord of the Rings and The Hobbit. The Rings of Power was made separately and does not follow the films.'
     },
     alias: ['Властелин колец', 'The Lord of the Rings', 'Хоббит', 'The Hobbit', 'Кольца власти'],
     items: "\n        m120 core | The Lord of the Rings: The Fellowship of the Ring 2001\n        m121 core | The Lord of the Rings: The Two Towers 2002\n        m122 core | The Lord of the Rings: The Return of the King 2003\n        m49051 rec r=PREQUEL | The Hobbit: An Unexpected Journey 2012\n        m57158 rec r=PREQUEL | The Hobbit: The Desolation of Smaug 2013\n        m122917 rec r=PREQUEL | The Hobbit: The Battle of the Five Armies 2014\n        m839033 opt r=PREQUEL | The Lord of the Rings: The War of the Rohirrim 2024\n        t84773 alt b=amazon r=ALTERNATE_TIMELINE | The Lord of the Rings: The Rings of Power 2022\n        m1362 alt b=rankin r=ALTERNATE_TIMELINE | The Hobbit 1977\n        m1361 alt b=rankin r=ALTERNATE_TIMELINE | The Return of the King 1980\n        m123 alt b=bakshi r=ALTERNATE_TIMELINE | The Lord of the Rings 1978",
     order: 'm120 m121 m122 m49051 m57158 m122917 m839033',
     chrono: 'm839033 m49051 m57158 m122917 m120 m121 m122',
     needs: "\n        m120 m123 m1362 <\n        m121 < m120\n        m122 < m120 m121\n        m49051 < ; m120 m121 m122\n        m57158 < m49051 ; m120 m121 m122\n        m122917 < m49051 m57158 ; m120 m121 m122\n        m839033 < ; m121\n        t84773 < ; m120 m121 m122\n        m1361 < ; m1362"
   });
   var avatar = universe({
     id: 'avatar',
     title: {
       ru: 'Аватар',
       en: 'Avatar'
     },
     about: {
       ru: 'Единая история семьи Салли на Пандоре. Каждый фильм продолжает предыдущий.',
       en: 'One continuous story of the Sully family on Pandora. Each film continues the last.'
     },
     alias: ['Пандора', 'Pandora', 'Джеймс Кэмерон'],
     items: "\n        m19995 core | Avatar 2009\n        m76600 core | Avatar: The Way of Water 2022\n        m83533 core | Avatar: Fire and Ash 2025",
     order: 'm19995 m76600 m83533',
     chrono: 'order',
     needs: "\n        m19995 <\n        m76600 < m19995\n        m83533 < m19995 m76600"
   });

   var walkingdead = universe({
     id: 'walkingdead',
     title: {
       ru: 'Ходячие мертвецы',
       en: 'The Walking Dead'
     },
     about: {
       ru: 'Основной сериал и спин-оффы. Три последних продолжают судьбы его героев, поэтому без него теряют смысл.',
       en: 'The main series and its spin-offs. The last three continue its characters’ stories and make little sense without it.'
     },
     alias: ['Бойтесь ходячих мертвецов', 'Fear the Walking Dead', 'Дэрил Диксон', 'Мёртвый город'],
     exclude: 't42021',
     items: "\n        t1402 core | The Walking Dead 2010\n        t62286 rec r=SPIN_OFF | Fear the Walking Dead 2015\n        t94305 opt r=SPIN_OFF | The Walking Dead: World Beyond 2020\n        t136248 opt r=SPIN_OFF | Tales of the Walking Dead 2022\n        t194583 rec r=SPIN_OFF | The Walking Dead: Dead City 2023\n        t211684 rec r=SPIN_OFF | The Walking Dead: Daryl Dixon 2023\n        t206586 rec r=SPIN_OFF | The Walking Dead: The Ones Who Live 2024\n        t233436 opt r=SHORT_FILM f=short | The Walking Dead: Red Machete 2017\n        t226340 opt r=SHORT_FILM f=short | Fear the Walking Dead: Dead in the Water 2022",
     order: 't1402 t62286 t94305 t136248 t194583 t211684 t206586',
     chrono: 't62286:1-3 t1402:1-8 t62286:4-8 t1402:9-11 t94305 t206586 t211684 t194583',
     needs: "\n        t1402 t136248 <\n        t62286 < ; ; t1402\n        t94305 < ; t1402\n        t194583 < t1402\n        t211684 < t1402\n        t206586 < t1402 ; t94305\n        t233436 < ; t1402\n        t226340 < ; t62286"
   });
   var westeros = universe({
     id: 'westeros',
     title: {
       ru: 'Игра престолов',
       en: 'Game of Thrones'
     },
     about: {
       ru: 'Главный сериал и два приквела. Приквелы понятны сами по себе, но написаны для тех, кто знает, чем всё закончится.',
       en: 'The main series and two prequels. The prequels stand alone but are written for viewers who know how it ends.'
     },
     alias: ['Дом дракона', 'House of the Dragon', 'Вестерос', 'Рыцарь Семи королевств', 'Песнь льда и огня'],
     exclude: 't66346 m591278',
     items: "\n        t1399 core | Game of Thrones 2011\n        t94997 rec r=PREQUEL | House of the Dragon 2022\n        t224372 rec r=PREQUEL | A Knight of the Seven Kingdoms 2026",
     order: 't1399 t94997 t224372',
     chrono: 't94997 t224372 t1399',
     needs: "\n        t1399 <\n        t94997 < ; t1399\n        t224372 < ; t1399",
     why: {
       t94997: {
         t1399: {
           ru: 'Действие на два века раньше: знать финал не обязательно, но многие отсылки станут понятнее',
           en: 'Set almost two centuries earlier: not required, but many references land better'
         }
       }
     }
   });
   var breakingbad = universe({
     id: 'breakingbad',
     title: {
       ru: 'Во все тяжкие',
       en: 'Breaking Bad'
     },
     about: {
       ru: '«Лучше звоните Солу» — приквел, но в нём есть сцены после финала «Во все тяжкие». Поэтому смотреть его лучше вторым.',
       en: 'Better Call Saul is a prequel, yet it contains scenes set after the Breaking Bad finale, so it is best watched second.'
     },
     alias: ['Лучше звоните Солу', 'Better Call Saul', 'El Camino', 'Эль Камино', 'Уолтер Уайт'],
     exclude: 't64902 t65664',
     items: "\n        t1396 core | Breaking Bad 2008\n        m559969 core | El Camino: A Breaking Bad Movie 2019\n        t60059 core r=PREQUEL | Better Call Saul 2015\n        t158704 opt r=ANIMATED_EXTENSION | Slippin' Jimmy 2022",
     order: 't1396 m559969 t60059',
     chrono: 't158704 t60059 t1396 m559969',
     needs: "\n        t1396 <\n        m559969 < t1396\n        t60059 < t1396 ; m559969\n        t158704 < ; t60059",
     why: {
       t60059: {
         t1396: {
           ru: 'Приквел, но часть сцен идёт после финала «Во все тяжкие» и раскрывает его',
           en: 'A prequel, but some scenes are set after the Breaking Bad finale and give it away'
         }
       }
     }
   });
   var strangerthings = universe({
     id: 'strangerthings',
     title: {
       ru: 'Очень странные дела',
       en: 'Stranger Things'
     },
     about: {
       ru: 'Основной сериал и анимационная история, которая происходит между вторым и третьим сезонами.',
       en: 'The main series and an animated story set between its second and third seasons.'
     },
     alias: ['Хоукинс', 'Hawkins', 'Изнанка'],
     exclude: 't74851 t341243',
     items: "\n        t66732 core | Stranger Things 2016\n        t224263 opt r=ANIMATED_EXTENSION | Stranger Things: Tales From '85 2026",
     order: 't66732 t224263',
     chrono: 't66732:1-2 t224263 t66732:3-5',
     needs: "\n        t66732 <\n        t224263 < t66732",
     why: {
       t224263: {
         t66732: {
           ru: 'Достаточно первых двух сезонов: действие происходит сразу после них',
           en: 'The first two seasons are enough: the story is set right after them'
         }
       }
     }
   });

   /**
    * Порядки просмотра, составленные пользователями TMDB: https://www.themoviedb.org/list/<id>
    * chrono — автор подписал список как хронологию событий. Собрано инструментом tools/find-lists.js, руками не правится.
    */
   var collected$1 = '2026-12-24';
   var lists = {
     "wizarding": [{
       "id": 8730333,
       "chrono": 1,
       "order": "m259316 m338952 m338953 m671 m672 m673 m674 m675 m767 m12444 m12445"
     }, {
       "id": 8683933,
       "chrono": 0,
       "order": "m671 m672 m673 m674 m12444 m767 m675 m338952 m259316 m12445 m338953"
     }, {
       "id": 8685316,
       "chrono": 0,
       "order": "m259316 m338952 m338953 t224377 m672 m12444 m12445 m674 m767 m675 m671 m673"
     }, {
       "id": 8701119,
       "chrono": 0,
       "order": "m671 m672 m673 m674 m675 m767 m12444 m12445 m259316 m338952 m338953 t224377"
     }, {
       "id": 8711886,
       "chrono": 0,
       "order": "m671 m672 m673 m674 m675 m767 m12444 m12445 m259316 m338952 m338953"
     }, {
       "id": 8727379,
       "chrono": 0,
       "order": "m259316 m338952 m338953 m671 m672 m673 m674 m675 m767 m12444 m12445"
     }, {
       "id": 8728232,
       "chrono": 0,
       "order": "m259316 m338952 m338953 m672 m12444 m12445 m674 m767 m675 m671 m673"
     }, {
       "id": 8686050,
       "chrono": 0,
       "order": "m671 m672 m673 m674 m675 m767 m12444 m12445 m259316 m338952 m899082 m338953"
     }, {
       "id": 8690130,
       "chrono": 0,
       "order": "m671 m672 m673 m674 m675 m767 m12444 m12445 m259316 m1722217 m338952 m338953"
     }, {
       "id": 8694029,
       "chrono": 0,
       "order": "m672 m673 m674 m675 m671 m767 m12445 m12444 m259316 m338953 m338952 m899082"
     }],
     "middleearth": [{
       "id": 8574099,
       "chrono": 1,
       "order": "t84773 m839033 m49051 m57158 m122917 m120 m121 m122"
     }, {
       "id": 8662239,
       "chrono": 1,
       "order": "t84773 m839033 m49051 m57158 m122917 m1090869 m120 m121 m122"
     }, {
       "id": 8730382,
       "chrono": 1,
       "order": "m49051 m57158 m122917 m120 m1090869 m121 m122"
     }, {
       "id": 8542605,
       "chrono": 0,
       "order": "m1362 m123 m1361 m120 m121 m122 m49051 m57158 m122917 t84773 m839033"
     }, {
       "id": 8574441,
       "chrono": 0,
       "order": "m123 m120 m121 m122 m49051 m57158 m122917 t84773 m839033"
     }, {
       "id": 8661467,
       "chrono": 0,
       "order": "m120 m121 m122 m123 m839033 m49051 m57158 m122917 m1362"
     }, {
       "id": 8726461,
       "chrono": 0,
       "order": "m49051 m57158 m122917 m120 m121 m122 m839033"
     }, {
       "id": 8559537,
       "chrono": 0,
       "order": "t84773 m120 m122 m121 m57158 m122917 m839033 m49051"
     }, {
       "id": 8634707,
       "chrono": 0,
       "order": "m1362 m123 m1361 m120 m121 m122 m49051 m57158 m122917 t84773 m839033 m1090869"
     }, {
       "id": 8543426,
       "chrono": 0,
       "order": "m1362 m123 m120 m121 m122 m49051 m57158 m122917 t84773 m839033 m1090869"
     }, {
       "id": 8711883,
       "chrono": 0,
       "order": "m120 m121 m122 m49051 m57158 m122917"
     }, {
       "id": 8528637,
       "chrono": 0,
       "order": "m120 m121 m122 m49051 m122917 t84773 m839033"
     }],
     "dcu": [{
       "id": 8689607,
       "chrono": 0,
       "order": "t110492 t219543 m1061474 m1081003 t95350"
     }, {
       "id": 8650599,
       "chrono": 0,
       "order": "t219543 t110492 m1061474 m1081003 t95350"
     }, {
       "id": 8643485,
       "chrono": 0,
       "order": "t110492 t219543 m1061474 m1081003 t95350 m1400940"
     }, {
       "id": 8689559,
       "chrono": 0,
       "order": "m1400940 t95350 m1081003 m1061474 t219543 m565770 t110492 m436969"
     }, {
       "id": 8238473,
       "chrono": 0,
       "order": "t110492 t95350 t219543 m1061474 m1081003 m1523140 m1081004"
     }, {
       "id": 8312333,
       "chrono": 0,
       "order": "t110492 m565770 t219543 m1061474 m1081003 t95350 m1081004"
     }, {
       "id": 8584100,
       "chrono": 0,
       "order": "m1061474 m1081003 t95350 t219543 t110492 m1523140 m1400940"
     }, {
       "id": 8641719,
       "chrono": 0,
       "order": "t110492 t219543 m1061474 m1081003 t95350 m1400940 m1523140"
     }, {
       "id": 8264792,
       "chrono": 0,
       "order": "t219543 m1061474 m1081003 t95350 m1081004"
     }],
     "fast": [{
       "id": 8685368,
       "chrono": 0,
       "order": "m9799 m9615 m385687 m584 m13804 m168259 m385128 m51497 m337339 m384018 m82992 t95594"
     }, {
       "id": 8664091,
       "chrono": 0,
       "order": "m9799 m584 m9615 m13804 m51497 m82992 m168259 m337339 m384018 m385128 m385687"
     }, {
       "id": 8669242,
       "chrono": 0,
       "order": "m9799 m584 m9615 m13804 m51497 m82992 m168259 m337339 m384018 m385128 m385687"
     }, {
       "id": 8671623,
       "chrono": 0,
       "order": "m9799 m584 m9615 m13804 m51497 m82992 m168259 m337339 m384018 m385128 m385687"
     }, {
       "id": 8665939,
       "chrono": 0,
       "order": "m9799 m584 m9615 m13804 m51497 m82992 m168259 m337339 m384018 m385128 m385687"
     }, {
       "id": 8699316,
       "chrono": 0,
       "order": "m9799 m584 m9615 m13804 m51497 m82992 m168259 m337339 m384018 m385128 m385687"
     }, {
       "id": 8702738,
       "chrono": 0,
       "order": "m9799 m584 m9615 m13804 m51497 m82992 m168259 m337339 m384018 m385128 m385687"
     }, {
       "id": 8705231,
       "chrono": 0,
       "order": "m9799 m584 m9615 m13804 m51497 m82992 m168259 m337339 m384018 m385128 m385687"
     }, {
       "id": 8665860,
       "chrono": 0,
       "order": "m9799 m584 m9615 m13804 m51497 m82992 m168259 m337339 m384018 m385128 m385687 m77959 m253835 t95594"
     }],
     "jurassic": [{
       "id": 8519286,
       "chrono": 1,
       "order": "m329 m330 m331 m135397 m351286 m507086 t93741 m630322 t237512"
     }, {
       "id": 8286609,
       "chrono": 1,
       "order": "m329 m330 m331 m135397 t93741 m351286 m630322 m507086 t237512 m1234821"
     }, {
       "id": 8533019,
       "chrono": 0,
       "order": "m329 m330 m331 m135397 m351286 m630322 t93741 m507086 t237512 m1234821"
     }, {
       "id": 8629388,
       "chrono": 0,
       "order": "m329 m330 m331 m135397 m351286 t93741 m507086 t237512 m1234821"
     }, {
       "id": 8235296,
       "chrono": 0,
       "order": "m329 m330 m331 m135397 m351286 t93741 m507086 m1234821"
     }, {
       "id": 8690269,
       "chrono": 0,
       "order": "m329 m330 m331 m135397 m419566 m351286 m630322 m507086 m1234821"
     }, {
       "id": 8728230,
       "chrono": 0,
       "order": "m630322 m329 m331 m135397 m507086 m1234821 m351286 m330 m1714034"
     }, {
       "id": 8686066,
       "chrono": 0,
       "order": "m329 m330 m331 m135397 m351286 m507086 m1234821"
     }, {
       "id": 8705367,
       "chrono": 0,
       "order": "m329 m330 m331 m135397 m351286 m507086 m1234821"
     }, {
       "id": 8711882,
       "chrono": 0,
       "order": "m329 m330 m331 m135397 m351286 m507086 m1234821"
     }, {
       "id": 8734969,
       "chrono": 0,
       "order": "m329 m330 m331 m135397 m351286 m507086 m1234821"
     }],
     "mission": [{
       "id": 8693073,
       "chrono": 0,
       "order": "m954 m955 m956 m56292 m177677 m353081 m575264 m575265"
     }, {
       "id": 8705427,
       "chrono": 0,
       "order": "m954 m955 m956 m56292 m177677 m353081 m575264 m575265"
     }, {
       "id": 8705532,
       "chrono": 0,
       "order": "m954 m955 m956 m56292 m177677 m353081 m575265 m575264"
     }, {
       "id": 8711880,
       "chrono": 0,
       "order": "m954 m955 m956 m56292 m177677 m353081 m575264 m575265"
     }, {
       "id": 8716855,
       "chrono": 0,
       "order": "m954 m955 m956 m56292 m177677 m353081 m575264 m575265"
     }, {
       "id": 8701608,
       "chrono": 0,
       "order": "m954 m955 m956 m56292 m177677 m353081 m575264 m575265"
     }, {
       "id": 8705980,
       "chrono": 0,
       "order": "m954 m955 m956 m56292 m177677 m353081 m575264 m575265"
     }],
     "avatar": [{
       "id": 8730329,
       "chrono": 0,
       "order": "m19995 m76600 m83533"
     }, {
       "id": 8729241,
       "chrono": 0,
       "order": "m76600 m83533 m19995 m299536"
     }],
     "wick": [{
       "id": 8192257,
       "chrono": 0,
       "order": "m603692 m245891 m458156 t72710 m324552 m541671"
     }, {
       "id": 8272217,
       "chrono": 0,
       "order": "m245891 m324552 m458156 m603692 t72710 m541671"
     }, {
       "id": 8530337,
       "chrono": 0,
       "order": "m541671 t72710 m603692 m458156 m324552 m245891"
     }, {
       "id": 8631431,
       "chrono": 0,
       "order": "m245891 m324552 m458156 m603692 t72710 m541671"
     }, {
       "id": 8650237,
       "chrono": 0,
       "order": "m245891 m324552 m458156 m603692 t72710 m541671"
     }, {
       "id": 8676041,
       "chrono": 0,
       "order": "m245891 m324552 m458156 m603692 m541671 t72710"
     }, {
       "id": 8686105,
       "chrono": 0,
       "order": "m245891 m541671 m603692 m324552 m458156 t72710"
     }, {
       "id": 8687511,
       "chrono": 0,
       "order": "t72710 m245891 m324552 m458156 m541671 m603692"
     }, {
       "id": 8706406,
       "chrono": 0,
       "order": "m245891 m324552 m458156 m603692 t72710 m541671"
     }],
     "terminator": [{
       "id": 8252666,
       "chrono": 0,
       "order": "m218 m280 m296 m534 m290859 m87101"
     }, {
       "id": 8728141,
       "chrono": 0,
       "order": "m280 m296 m87101 m534 m290859 m218"
     }, {
       "id": 8730392,
       "chrono": 0,
       "order": "m218 m280 m296 m534"
     }],
     "alien": [{
       "id": 8662227,
       "chrono": 1,
       "order": "m70981 m126889 t157239 m348 m945961 m679 m8077 m8078"
     }, {
       "id": 8662226,
       "chrono": 0,
       "order": "m348 m679 m8077 m8078 m70981 m126889 m945961 t157239"
     }, {
       "id": 8646083,
       "chrono": 0,
       "order": "m348 m679 m8077 m8078 m70981 m126889 m945961 t157239"
     }, {
       "id": 8686126,
       "chrono": 0,
       "order": "m348 m679 m8077 m8078 m126889 m945961 m70981 t157239 m440 m395"
     }, {
       "id": 8711533,
       "chrono": 0,
       "order": "m70981 m126889 t157239 m348 m945961 m679 m8077 m8078"
     }, {
       "id": 8542943,
       "chrono": 0,
       "order": "m348 m679 m8077 m8078 m70981 m126889 m945961 t157239 m395 m1337610"
     }, {
       "id": 8651383,
       "chrono": 0,
       "order": "m348 m679 m8077 m8078 m70981 m126889 m945961 m395 m440"
     }, {
       "id": 8705144,
       "chrono": 0,
       "order": "m348 m679 m8077 m8078 m395 m440 m70981 m126889 m945961"
     }, {
       "id": 8705223,
       "chrono": 0,
       "order": "m348 m679 m8077 m8078 m395 m440 m70981 m126889 m945961"
     }, {
       "id": 8708940,
       "chrono": 0,
       "order": "m348 m679 m8077 m8078 m70981 m126889 m945961"
     }],
     "conjuring": [{
       "id": 8658103,
       "chrono": 1,
       "order": "m439079 m396422 m968051 m250546 m138843 m521029 m480414 m259693 m423108 m1038392"
     }, {
       "id": 8223913,
       "chrono": 0,
       "order": "m138843 m250546 m259693 m396422 m439079 m480414 m521029 m423108 m968051 m1038392"
     }, {
       "id": 8228592,
       "chrono": 0,
       "order": "m1038392 m968051 m423108 m521029 m480414 m439079 m396422 m259693 m250546 m138843"
     }, {
       "id": 8543327,
       "chrono": 0,
       "order": "m138843 m250546 m259693 m396422 m439079 m480414 m521029 m423108 m968051 m1038392"
     }, {
       "id": 8576872,
       "chrono": 0,
       "order": "m138843 m259693 m423108 m1038392 m396422 m250546 m521029 m439079 m968051 m480414"
     }, {
       "id": 8636123,
       "chrono": 0,
       "order": "m138843 m250546 m259693 m396422 m439079 m480414 m521029 m423108 m968051 m1038392"
     }, {
       "id": 8647974,
       "chrono": 0,
       "order": "m138843 m259693 m1038392 m423108 m521029 m968051 m396422 m439079 m250546 m480414"
     }, {
       "id": 8642225,
       "chrono": 0,
       "order": "m138843 m250546 m259693 m396422 m439079 m480414 m521029 m423108 m968051 m1038392"
     }, {
       "id": 8651101,
       "chrono": 0,
       "order": "m439079 m968051 m396422 m250546 m138843 m521029 m480414 m259693 m423108 m1038392"
     }, {
       "id": 8683921,
       "chrono": 0,
       "order": "m138843 m1038392 m423108 m259693 m439079 m968051 m480414 m250546 m396422 m521029"
     }],
     "saw": [{
       "id": 7097439,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }, {
       "id": 8566932,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }, {
       "id": 8568330,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }, {
       "id": 8636128,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }, {
       "id": 8642218,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }, {
       "id": 8651119,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }, {
       "id": 8657703,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }, {
       "id": 8660683,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }, {
       "id": 8664472,
       "chrono": 0,
       "order": "m176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491"
     }],
     "predator": [{
       "id": 8286499,
       "chrono": 1,
       "order": "m766507 m106 m169 m395 m440 m34851 m346910 m1376434 m1242898"
     }, {
       "id": 8583232,
       "chrono": 0,
       "order": "m766507 m1376434 m106 m169 m395 m440 m34851 m346910 m1242898"
     }, {
       "id": 8647952,
       "chrono": 0,
       "order": "m766507 m1242898 m1376434 m106 m34851 m346910 m395 m440 m169"
     }, {
       "id": 8657886,
       "chrono": 0,
       "order": "m106 m169 m395 m440 m34851 m346910 m766507 m1376434 m1242898"
     }, {
       "id": 8686121,
       "chrono": 0,
       "order": "m106 m766507 m1242898 m169 m1376434 m346910 m34851"
     }, {
       "id": 8660664,
       "chrono": 0,
       "order": "m106 m169 m34851 m346910 m766507 m1242898"
     }, {
       "id": 8664468,
       "chrono": 0,
       "order": "m106 m169 m34851 m346910 m766507 m1242898"
     }, {
       "id": 8635297,
       "chrono": 0,
       "order": "m106 m346910 m34851 m169 m1376434 m440 m395"
     }],
     "breakingbad": [{
       "id": 8629386,
       "chrono": 0,
       "order": "t1396 t60059 m559969 t158704"
     }, {
       "id": 8689256,
       "chrono": 0,
       "order": "t1396 m559969 t60059 t158704"
     }, {
       "id": 8651969,
       "chrono": 0,
       "order": "t1396 t60059 m559969"
     }, {
       "id": 8660425,
       "chrono": 0,
       "order": "t1396 t60059 m559969"
     }, {
       "id": 8673009,
       "chrono": 0,
       "order": "t1396 m559969 t60059"
     }, {
       "id": 8697340,
       "chrono": 0,
       "order": "t1396 t60059 m559969"
     }, {
       "id": 8724681,
       "chrono": 0,
       "order": "t1396 t60059 m559969"
     }, {
       "id": 8730403,
       "chrono": 0,
       "order": "t1396 t60059 m559969"
     }, {
       "id": 8676527,
       "chrono": 0,
       "order": "t1396 t60059 m559969"
     }],
     "westeros": [{
       "id": 8673006,
       "chrono": 0,
       "order": "t1399 t224372 t94997"
     }, {
       "id": 8718687,
       "chrono": 0,
       "order": "t224372 t94997 t1399"
     }, {
       "id": 8285275,
       "chrono": 0,
       "order": "t1399 t94997 t224372"
     }, {
       "id": 8633594,
       "chrono": 0,
       "order": "t94997 t224372 t1399"
     }, {
       "id": 8686035,
       "chrono": 0,
       "order": "t1399 t94997 t224372"
     }, {
       "id": 8707606,
       "chrono": 0,
       "order": "t1399 t94997 t224372"
     }, {
       "id": 8708019,
       "chrono": 0,
       "order": "t1399 t94997 t224372"
     }, {
       "id": 8697342,
       "chrono": 0,
       "order": "t1399 t94997 t224372 m1380804"
     }],
     "walkingdead": [{
       "id": 8563208,
       "chrono": 0,
       "order": "t1402 t62286 t94305 t136248 t194583 t211684 t206586"
     }, {
       "id": 8566866,
       "chrono": 0,
       "order": "t206586 t194583 t211684 t136248 t94305 t1402 t62286 t129035 t226340 t233436"
     }, {
       "id": 8517831,
       "chrono": 0,
       "order": "t1402 t62286 t206586 t211684 t94305 t194583 t129035 t136248 t225863 t226340 t233436"
     }, {
       "id": 8309264,
       "chrono": 0,
       "order": "t1402 t62286 t226340 t234950 t94305 t211684 t194583 t206586 t136248"
     }, {
       "id": 8269388,
       "chrono": 0,
       "order": "t1402 t62286 t94305 t136248 t194583 t211684 t206586"
     }, {
       "id": 8285289,
       "chrono": 0,
       "order": "t1402 t62286 t94305 t136248 t194583 t211684 t206586"
     }, {
       "id": 8636136,
       "chrono": 0,
       "order": "t1402 t62286 t94305 t136248 t194583 t211684 t206586"
     }, {
       "id": 8650238,
       "chrono": 0,
       "order": "t1402 t62286 t94305 t136248 t194583 t211684 t206586"
     }, {
       "id": 8709135,
       "chrono": 0,
       "order": "t1402 t62286 t94305 t136248 t194583 t211684 t206586"
     }],
     "strangerthings": [{
       "id": 8643892,
       "chrono": 0,
       "order": "t66732 t224263"
     }],
     "onepiece": [],
     "naruto": [{
       "id": 8727094,
       "chrono": 0,
       "order": "t46260 t31910 m317442 t70881"
     }, {
       "id": 8254409,
       "chrono": 0,
       "order": "t46260 t31910 t70881"
     }, {
       "id": 8284662,
       "chrono": 0,
       "order": "t46260 t31910 t70881"
     }, {
       "id": 8198971,
       "chrono": 0,
       "order": "t7768 t46260 t70881 t31910"
     }],
     "dragonball": [{
       "id": 8704668,
       "chrono": 1,
       "order": "t12609 t12971 t61709 t236994 m38594 t62715 m503314 m610150 t12697"
     }, {
       "id": 8644839,
       "chrono": 0,
       "order": "t12609 t12697 t62715 t12971 m18095 m503314 m610150 t236994 t80020 t1719"
     }, {
       "id": 8515874,
       "chrono": 0,
       "order": "t12609 t12971 t62715 t236994 t12697"
     }, {
       "id": 8544110,
       "chrono": 0,
       "order": "t12971 t62715 t236994 t61709 t12609"
     }, {
       "id": 8716779,
       "chrono": 0,
       "order": "t12609 t12971 t12697 t61709 t62715 t236994 t312359"
     }, {
       "id": 8297360,
       "chrono": 0,
       "order": "t12971 t62715 t80020 t61709 t236994 t12609"
     }],
     "starwars": [{
       "id": 8651295,
       "chrono": 1,
       "order": "t202998 t114479 m1893 m1894 m12180 t4194 m1895 t203085 t251091 t288055 t105971 t289219 m348350 t92830 t60554 t83867 m330459 m11 m1891 m1892 t82856 t115036 m1228710 t114461 t202879 t79093 m140607 m181808 m181812"
     }, {
       "id": 8676607,
       "chrono": 1,
       "order": "t114479 m11 m1891 m1892 m1893 m1894 m1895 m140607 m181808 m181812 t4194 t105971 t288055 t289219 m348350 t92830 t60554 t83867 m330459 t82856 t115036 t114461 t202879 m1228710 t203085 t251091 m1884 m10372"
     }, {
       "id": 8533717,
       "chrono": 1,
       "order": "m11 m140607 m181812 m330459 m181808 m1893 m1895 m348350 m1894 m12180 t4194 t60554 t251091 t3122 t79093 t288055 t114478 t202879 t105971 t203085 t289219 t289324 t83867 t82856 t114461 t114479 t92830 t3478 t115036"
     }, {
       "id": 8636096,
       "chrono": 1,
       "order": "t114479 m1893 m1894 m12180 t4194 t203085 m1895 t251091 t288055 t105971 m348350 t92830 t83867 t60554 m330459 m11 m1891 m1892 t82856 t115036 t114461 m19969 t79093 m140607 m181808"
     }, {
       "id": 8654456,
       "chrono": 1,
       "order": "t202998 t256901 t114479 t203085 t288055 m1893 t71412 m1894 t4194 m12180 t251091 m1895 t105971 t289219 m348350 t92830 t83867 t60554 t85536 m330459 m11 m1891 m1892 t82856 t281383 t115036 t114461 t202879 m1228710 t79093 m140607 m181808 t136429 t197443 m181812 t300642 m1417668"
     }, {
       "id": 8556856,
       "chrono": 1,
       "order": "m1893 m1894 m1895 m348350 m330459 m11 m1891 m1892 m140607 m181808 m181812 t4194 t105971 t92830 t83867 t82856 t114461 t115036"
     }, {
       "id": 8730306,
       "chrono": 1,
       "order": "m1893 m1894 m12180 m1895 m348350 m330459 m11 m1891 m1892 m1228710 m140607 m181808 m181812"
     }, {
       "id": 8633781,
       "chrono": 1,
       "order": "m1893 m1894 m1895 m348350 m330459 m11 m1891 m1892 m140607 m181808 m181812 m1228710 m12180 m1417668"
     }, {
       "id": 8536949,
       "chrono": 1,
       "order": "t114479 t203085 t251091 m1893 m1894 t4194 t3122 t105971 m1895 m348350 t92830 t60554 t83867 m330459 t25 m11 m74849 m1891 t3478 m10372 m1892 t202879 t82856 t115036 t114461 t79093 m140607 m181808 m181812 t288055"
     }, {
       "id": 8654451,
       "chrono": 0,
       "order": "m11 m1891 m1892 m1893 m1894 m1895 m12180 t4194 t60554 m140607 m330459 t71412 m181808 m348350 t79093 t85536 t82856 m181812 t105971 t136429 t115036 t197443 t92830 t83867 t203085 t202998 t114461 t251091 t114479 t256901 t202879 t281383 t288055 t300642 t289219 m1228710 m1417668"
     }, {
       "id": 8512009,
       "chrono": 0,
       "order": "m11 m1891 m1892 m1893 m1894 m1895 m12180 t4194 t60554 m140607 m330459 m181808 m348350 t79093 t82856 m181812 t105971 t114478 t115036 t92830 t83867 t203085 t114461 t251091 t114479 t202879 t288055 t289219 m1228710"
     }, {
       "id": 8578323,
       "chrono": 0,
       "order": "m1228710 t289219 t288055 t202879 t114479 t251091 t114461 t203085 t83867 t92830 t115036 t105971 m181812 t82856 m348350 m181808 m330459 m140607 t60554 t4194 m12180 m1895 m1894 m1893 m10372 m1884 m1892 m1891 m11"
     }, {
       "id": 8580861,
       "chrono": 0,
       "order": "m11 m74849 m1891 m1892 m1884 t3478 t25 m10372 m1893 m1894 t3122 m1895 m12180 t4194 t60554 m140607 m330459 m181808 m348350 t79093 t82856 m181812 t105971 t114478 t115036 t92830 t83867 t203085 m1044343 t202998 t114461 t251091 t114479 t202879 t288055 t289219 m1228710 m1417668"
     }, {
       "id": 8501391,
       "chrono": 0,
       "order": "m1893 m1894 m1895 m11 m1891 m1892 m140607 m181808 m181812 t83867 m330459 t203085 t251091 t288055 m348350 t4194 t105971 t60554 t82856 t115036 t92830 t114461 t114479 t202879 t289219 m1228710"
     }, {
       "id": 8549014,
       "chrono": 0,
       "order": "t289219 t288055 t202879 t114479 t251091 t114461 t202998 t203085 t83867 t92830 t115036 t114478 t105971 m732670 m181812 t79093 m348350 m181808 m330459 m140607 t60554 t4194 m12180 m1895 t3122 m1894 m1893 m10372 t25 m1884 m1892 m1891 m74849 m11"
     }, {
       "id": 7076993,
       "chrono": 0,
       "order": "t114479 m1893 m1894 m12180 t4194 m1895 t105971 t60554 m348350 t92830 t83867 m330459 m11 m1891 m1892 t82856 t115036 t114461 t79093 m140607 m181808 m181812 t114478 t203085 t202879 t288055 m1228710 m1417668"
     }, {
       "id": 8248842,
       "chrono": 0,
       "order": "m11 m1891 m1892 m1893 m1894 m1895 m12180 t4194 t60554 m140607 m330459 t71412 m181808 m348350 t79093 t82856 m181812 m825647 t124734 t105971 t114478 t115036 t92830 t83867 t203085 t114461 t251091 t114479 t202879 t288055 t289219"
     }, {
       "id": 8498601,
       "chrono": 0,
       "order": "m11 m1891 m1892 m1893 m1894 m1895 m140607 m181808 m181812 m330459 m348350 t82856 t114478 t105971 t115036 t92830 t83867 t203085 t114461 t251091 t114479 t202879 m1228710 t60554 t79093 t71412"
     }],
     "xmen": [{
       "id": 8694680,
       "chrono": 1,
       "order": "m263115 m340102 m383498 m293660 m320288 m246655 m127585 m76170 m36668 m36658 m36657 m2080 m49538"
     }, {
       "id": 8735034,
       "chrono": 1,
       "order": "m49538 m2080 m36657 m36658 m36668 m76170 m127585 m246655 m320288 m263115"
     }, {
       "id": 8649960,
       "chrono": 1,
       "order": "m36657 m36658 m36668 m2080 m49538 m76170 m127585 m293660 m246655 t67195 m263115 t69629 m383498 m567604 m320288 m340102"
     }, {
       "id": 8230689,
       "chrono": 0,
       "order": "m49538 m127585 m2080 m246655 m320288 m36657 m36658 m36668 m76170 m293660 m340102 m383498 m533535 m263115"
     }, {
       "id": 8663036,
       "chrono": 0,
       "order": "m49538 m2080 m246655 m36657 m36658 m36668 m76170 m127585 m340102 m293660 m383498 m533535 m263115 m320288"
     }, {
       "id": 8683934,
       "chrono": 0,
       "order": "m36657 m2080 m36658 m36668 m76170 m127585 m49538 m293660 m246655 m320288 m263115 m383498 m533535 m340102"
     }, {
       "id": 8718077,
       "chrono": 0,
       "order": "m36657 m36658 m36668 m2080 m49538 m76170 m127585 m293660 m246655 m263115 m383498 m320288 m340102 m533535"
     }, {
       "id": 8728089,
       "chrono": 0,
       "order": "m36657 m36658 m36668 m2080 m49538 m76170 m127585 m293660 m246655 m263115 m383498 m320288 m340102 m533535"
     }, {
       "id": 8448685,
       "chrono": 0,
       "order": "m36657 m36658 m36668 m2080 m49538 m76170 m127585 m293660 m246655 m263115 m383498 m320288 m340102 m533535 m1003596"
     }, {
       "id": 8711538,
       "chrono": 0,
       "order": "m36657 m36658 m36668 m49538 m127585 m246655 m320288 m2080 m76170 m263115 m293660 m383498 m340102"
     }, {
       "id": 8711878,
       "chrono": 0,
       "order": "m36657 m36658 m36668 m2080 m49538 m76170 m127585 m293660 m246655 m263115 m383498 m320288 m533535"
     }, {
       "id": 8658545,
       "chrono": 0,
       "order": "m36657 m36658 m36668 m49538 m127585 m246655 m320288 m340102 m263115 m293660 m533535 m383498 m2080 m76170 t138502 t4574"
     }],
     "mcu": [{
       "id": 8683012,
       "chrono": 1,
       "order": "t241388 m1771 m211387 t61550 m299537 m1726 m10138 m76535 m10195 m1724 m76122 m24428 m119569 t1403 m76338 m68721 m253980 m100402 m118340 t232125 m283995 t38472 m99861 t69069 m102899 t62126 t62127 t62285 m271110 m497698 m284054 t68716 m315635 t67178 m284052 t66190 t69088 t67466 m284053 m363088 m299536 t88987 m299534 t84958 t91363 t138505 t85271 m566525 t88396 m758025 m429617 m524434 m634649 m453395 t88329 t92783 t92749 m505642 t122226 t92782 t114471 m616037 m894205 m774752 m640146 m447365 t114472 m609681 m533535 t138501 m822119 t198178 m986056 m1439930 m969681 m617126 m1003596"
     }, {
       "id": 8716213,
       "chrono": 1,
       "order": "t241388 m1771 t61550 m211387 m299537 m1726 m10138 m76535 m10195 m1724 m76122 m24428 m119569 t1403 m76338 m68721 m253980 m100402 m118340 m283995 t232125 t61889 t38472 m99861 t69069 m102899 t62126 t62127 t62285 m271110 m413279 m441829 m497698 m284054 t68716 m315635 t67178 m284052 t66190 t69088 t67466 m284053 m505945 m363088 m299536 m299534 t88987 t84958 t91363 t138505 t85271 m566525 t88396 m429617 t92783 m524434 m634649 m453395 t88329 t92749 m505642 t122226 t92782 m616037 t114471 m894205 m774752 m640146 m447365 t114472 m609681 m533535 t138501 m822119 t202555 m986056 m617126 t198178 m1439930 m969681 m1003596 t213375 m1003598"
     }, {
       "id": 8694621,
       "chrono": 1,
       "order": "m1003596 t213375 m969681 m1439930 t198178 m617126 m986056 m822119 t202555 t138501 m533535 m609681 t114472 m447365 m640146 m774752 m894205 t114471 m616037 t92782 t92783 t122226 m505642 t92749 t88329 m453395 m634649 m524434 m429617 t88396 m566525 t85271 t138505 t91363 t84958 m299534 m299536 m363088 m284053 m284052 t67178 m315635 m284054 m497698 m271110 t62285 t62127 t62126 m102899 m99861 t38472 t61889 t232125 m283995 m118340 m100402 m253980 m68721 m76338 m119569 m24428 m76122 m10195 m76535 m1724 m10138 m1726 m299537 t61550 m211387 m1771 t241388"
     }, {
       "id": 8649958,
       "chrono": 1,
       "order": "m1726 m1724 m10138 m10195 m76122 m1771 m24428 m119569 m68721 m211387 t1403 m76338 m253980 m100402 m118340 t61550 t61889 m99861 m102899 t38472 m271110 m413279 t62126 m284052 t69088 m441829 t62127 m283995 m315635 t62285 t68716 m284053 t67178 t67466 m284054 m505945 m299536 t66190 m363088 m299537 m299534 m429617 t88396 t84958 m497698 t91363 m566525 m524434 t88329 m634649 m453395 t92782 m616037 t232125 t92783 m894205 m505642 m774752 m640146 m447365 t114472 m609681 t122226 m533535 t138501 m822119 t202555 m986056 t114471 m617126 t241388 t138505 t198178 m1439930 m969681"
     }, {
       "id": 8635296,
       "chrono": 1,
       "order": "m1771 t61550 m299537 m1726 m10138 m76535 m1724 m10195 m76122 m24428 m119569 m76338 m68721 m100402 m118340 m283995 t232125 t61889 t38472 m99861 m102899 t62126 t62127 t62285 m271110 m497698 m284054 m315635 t67178 m284052 m284053 m363088 m299536 m299534 t84958 m429617 m634649 t91363 t85271 m566525 t88396 m524434 m453395 t88329 t92749 m505642 t122226 t92783 t92782 m616037 m894205 m774752 m640146 m447365 t114472 m609681 m533535 t138501 m822119 t202555 m986056"
     }, {
       "id": 8717947,
       "chrono": 1,
       "order": "t241388 m1771 m299537 m211387 m10138 m1726 m1724 m76535 m10195 m76122 m24428 m119569 m76338 m68721 m253980 m100402 m118340 m283995 t232125 t61889 t38472 m102899 m99861 t62126 t62127 t62285 m271110 m497698 m315635 m284054 t67178 m284052 m284053 m299536 m363088 m299534 t84958 t91363 t138505 t85271 m566525 m429617 t88396 m524434 m634649 m453395 t88329 t92749 m505642 t92783 t122226 t92782 m616037 t114471 m774752 m894205 m640146 m447365 t114472 m609681 m533535 t138501 t202555 m822119 m986056 m617126 t198178 m1439930 t213375"
     }, {
       "id": 8722676,
       "chrono": 1,
       "order": "t241388 m1771 m211387 m299537 m1726 m10138 m1724 m76535 m76122 m24428 m119569 m76338 m68721 m253980 m100402 m118340 m283995 t232125 t61889 t38472 m99861 m102899 t62126 t62127 t62285 m271110 m497698 m284054 m315635 t67178 m284052 m284053 m363088 m299536 m299534 t84958 t91363 t138505 t85271 m566525 t88396 m429617 m524434 m634649 m453395 t88329 t92749 m505642 t122226 t92783 t92782 m616037 t114471 m894205 m774752 m640146 m447365 t114472 m609681 m533535 t138501 t202555 m822119 m986056 m617126 t198178 m1439930 t213375"
     }, {
       "id": 8729543,
       "chrono": 1,
       "order": "m1771 m617126 m299537 m1726 m10138 m1724 m10195 m24428 m76338 m68721 m100402 m118340 m283995 m99861 m102899 m271110 m497698 m315635 m284054 m284052 m284053 m363088 m299536 m299534 m429617 m566525 m524434 m634649 m453395 m616037 m505642 m640146 m447365 m609681 m533535 m822119 m986056 m969681 m1003596"
     }, {
       "id": 8727375,
       "chrono": 1,
       "order": "m1771 m617126 m299537 m1726 m10138 m1724 m10195 m24428 m76338 m68721 m100402 m118340 m283995 m99861 m102899 m271110 m497698 m284054 m315635 m284052 m284053 m363088 m299536 m299534 m566525 m429617 m524434 m634649 m453395 m505642 m616037 m640146 m447365 m609681 m533535 m822119 m986056 m969681 m1003596 m1003598 m1293690 m1738010 m1386618"
     }, {
       "id": 8716216,
       "chrono": 0,
       "order": "m1726 m1724 m10138 m10195 m1771 m76122 m76535 m24428 m119569 m68721 m211387 t1403 m76338 m253980 m100402 m118340 t61550 t61889 m99861 t69069 m102899 t38472 m271110 m413279 t62126 m284052 t69088 m441829 t62127 m283995 m315635 t62285 t68716 m284053 t67178 t67466 m284054 m505945 m299536 t66190 m363088 m299537 m299534 m429617 t88987 t85271 t88396 t84958 m497698 t91363 m566525 m524434 t88329 m634649 t92749 m453395 t92782 m616037 t232125 t92783 m894205 m505642 m774752 m640146 m447365 t114472 m609681 t122226 m533535 t138501 m822119 t202555 m986056 t114471 m617126 t241388 t138505 t198178 m1439930 m969681 t213375 m1003598 m1003596"
     }, {
       "id": 8669736,
       "chrono": 0,
       "order": "m1726 m1724 m10138 m10195 m1771 m24428 m68721 m76338 m100402 m118340 m99861 m102899 m271110 m284052 m283995 m315635 m284053 m284054 m299536 m363088 m299537 m299534 m429617 t85271 t88396 t84958 m497698 t91363 m566525 m524434 t88329 m634649 t92749 m453395 t92782 m616037 t232125 t92783 m894205 m505642 m774752 m640146 m447365 t114472 m609681 t122226 m533535 t138501 m822119 t202555 m986056 m617126 t114471 t241388 t138505 t198178 m969681 m1003596 m1003598"
     }, {
       "id": 8650046,
       "chrono": 0,
       "order": "m1726 m1724 m10138 m10195 m1771 m76122 m76535 m24428 m119569 m68721 m211387 m76338 m253980 m100402 m118340 t61889 m99861 m102899 t69069 t38472 m271110 t62126 m284052 t62127 m283995 m315635 t62285 m284053 t67178 m284054 m299536 m363088 m299537 m299534 m429617 t85271 t88396 t84958 m497698 t91363 m566525 m524434 t88329 m634649 t92749 m453395 t92782 m616037 t232125 t92783 m894205 m505642 m774752 m640146 m447365 m609681 t122226 m533535 t138501 t138503 m822119 t202555 m986056 t114471 m617126 t241388 t138505 t198178 m1439930 m969681 t213375"
     }, {
       "id": 8719851,
       "chrono": 0,
       "order": "m1726 m1724 m10138 m10195 m1771 m24428 m68721 t1403 m76338 m100402 m118340 t61550 t61889 m99861 m102899 m293660 m271110 m284052 m283995 m315635 m284053 t67178 m284054 m299536 m383498 m363088 m299537 m299534 m429617 t85271 t88396 t84958 m497698 m566525 m524434 t88329 m634649 t92749 m453395 t92782 m616037 t92783 m505642 m774752 m640146 m447365 t114472 m609681 t122226 m533535 t138501 m822119 t202555 m986056 t114471 m617126 t198178 m1439930 m969681 t213375 m1003596 m1003598 m1293690 m1738010 m1386618"
     }, {
       "id": 8735048,
       "chrono": 0,
       "order": "m1771 m1726 m1724 m10138 m10195 m24428 m76338 m118340 m100402 m68721 m283995 m99861 m284052 m102899 m271110 m497698 m284054 m315635 m363088 m284053 m299536 m299537 m299534 t85271 t88396 m429617 m634649 t88329 m774752 t84958 m640146 m533535 m616037 m447365 m505642 t92749 t114471 m566525 m453395 t138501 m524434 t92783 t92782 m609681 t114472 t122226 t202555 t198178 m822119 m986056 m617126 m1439930 m969681 t213375 m1003596 m1003598"
     }, {
       "id": 8729049,
       "chrono": 0,
       "order": "m1771 m211387 t61550 m299537 m49538 m2080 m36657 m36658 m36668 m76170 m127585 m246655 m320288 m36647 m36586 m36648 t4619 m557 m558 m559 m1930 m102382 m9480 m9947 m9738 m1979 m324857 m1726 m10138 m1724 m76122 m76535 m10195 m24428 m119569 m68721 m76338 t1403 m253980 m100402 m118340 m283995 t61889 t38472 m99861 m102899 m271110 m413279 m441829 t62126 t62127 t62285 m497698 t241388 m284054 m315635 t67178 m284052 t66190 t69088 t68716 m293660 m263115 m383498 t67466 m284053 m505945 m335983 m363088 m299536 t88987 m299534 t85271 t88396 t84958 t91363 m429617 t88329 m524434 m566525 m580489 m634649 m569094 m526896 m453395 t92749 t92782 m616037 m505642 t92783 t122226 t114471 m894205 m774752 t232125 m640146 m447365 m912649 t114472 m609681 t138505 m533535 t138501 t202555 m822119 m986056 t198178 m1439930 m969681 t213375 m617126 m1003596"
     }, {
       "id": 7087129,
       "chrono": 0,
       "order": "m1726 m1724 m10138 m10195 m1771 m24428 m68721 t1403 m76338 m100402 m118340 t61550 t61889 m99861 m102899 t38472 m271110 t62126 m284052 t62127 m283995 m315635 t62285 t68716 m284053 t67178 t67466 m284054 m299536 t66190 m363088 m299537 m299534 m429617 t88987 t85271 t88396 t84958"
     }, {
       "id": 7097923,
       "chrono": 0,
       "order": "m1386618 m1293690 m1003598 m1003596 t213375 m969681 t198178 t138505 t241388 m617126 t114471 m986056 t202555 m822119 t138503 t138501 m533535 t122226 m609681 t114472 m447365 m640146 m774752 m505642 m894205 t92783 m616037 t92782 m453395 t92749 m634649 t88329 m524434 m566525 t91363 m497698 t84958 t88396 t85271 t88987 m429617 m299534 m299537 m363088 t66190 m299536 m284054 t67466 t67178 m284053 t68716 t62285 m315635 m283995 t62127 m284052 t62126 m271110 t38472 m102899 m99861 t61889 t61550 m118340 m100402 m76338 t1403 m68721 m24428 m1771 m10195 m10138 m1724 m1726"
     }, {
       "id": 141496,
       "chrono": 0,
       "order": "m1726 m1724 m10138 m10195 m1771 m24428 m68721 t1403 m76338 m100402 m118340 t61550 t61889 m99861 m102899 t38472 m271110 t62126 m284052 t62127 m283995 m315635 t62285 t68716 m284053 t67178 t67466 m284054 m299536 t66190 m363088 m299537 m299534 m429617 t114695 t85271 t88396 t84958 m497698 t91363 m566525 m524434 t88329 m634649 t92749 m453395 t92782 m616037 t92783 m505642 m774752 m640146 m447365 t114472 m609681 t122226 t114471 m617126"
     }],
     "dceu": [{
       "id": 8671057,
       "chrono": 1,
       "order": "m297762 m464052 m49521 m209112 m297761 m141052 m791373 m297802 m287947 m495764 m436969 m436270 m414906 m594767 m298618 m572802"
     }, {
       "id": 8703611,
       "chrono": 0,
       "order": "m49521 m209112 m297761 m297762 m141052 m287947 m495764 m464052 m791373 m436969 m436270 m594767 m298618 m565770 m572802"
     }, {
       "id": 8650595,
       "chrono": 0,
       "order": "m49521 m209112 m297761 m297762 m141052 m791373 m297802 m287947 m495764 m464052 m436969 m436270 m594767 m298618 m565770 m572802 t110492"
     }, {
       "id": 8676888,
       "chrono": 0,
       "order": "m49521 m209112 m297761 m297762 m141052 m297802 m287947 m495764 m464052 m791373 m436969 t110492 m436270 m594767 m298618 m565770 m572802"
     }, {
       "id": 8687492,
       "chrono": 0,
       "order": "m297762 m464052 m49521 m209112 m297761 m141052 m791373 m297802 m287947 m495764 m436969 t110492 m436270 m594767 m298618 m565770 m572802"
     }, {
       "id": 8689558,
       "chrono": 0,
       "order": "m49521 m209112 m297761 m297762 m141052 m297802 m287947 m495764 m464052 m791373 m436969 t110492 m436270 m594767 m298618 m565770 m572802"
     }, {
       "id": 8668162,
       "chrono": 0,
       "order": "t110492 m791373 m436969 m297762 m287947 m297802 m495764 m1255345 m436270 m49521 m565770 m298618 m572802 m594767 m464052 m141052 m209112 m297761"
     }, {
       "id": 8643483,
       "chrono": 0,
       "order": "m49521 m209112 m297761 m297762 m141052 m297802 m287947 m495764 m464052 m791373 m436969 m436270 m594767 m298618 m565770 m572802"
     }, {
       "id": 8644513,
       "chrono": 0,
       "order": "m49521 m209112 m297761 m297762 m141052 m297802 m287947 m495764 m464052 m436969 m436270 m594767 m298618 m565770 m572802"
     }, {
       "id": 8647942,
       "chrono": 0,
       "order": "m436969 m297762 m287947 m495764 m297802 m298618 m464052 m297761 m791373 m436270 m49521 m594767 m141052 m209112 m572802 m565770"
     }],
     "transformers": [{
       "id": 8735014,
       "chrono": 1,
       "order": "m424783 m667538 m1858 m8373 m38356 m91314 m335988"
     }, {
       "id": 8495585,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m91314 m335988 m424783 m667538 m698687"
     }, {
       "id": 8525957,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m91314 m335988 m424783 m667538"
     }, {
       "id": 8662981,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m91314 m335988 m424783 m667538"
     }, {
       "id": 8664093,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m91314 m335988 m424783 m667538 m698687"
     }, {
       "id": 8664478,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m91314 m335988 m424783 m667538"
     }, {
       "id": 8669247,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m91314 m335988 m424783 m667538"
     }, {
       "id": 8683932,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m335988 m91314 m424783 m698687 m667538"
     }, {
       "id": 8693186,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m91314 m335988 m424783 m667538 m698687"
     }, {
       "id": 8705458,
       "chrono": 0,
       "order": "m1858 m8373 m38356 m91314 m335988 m424783 m667538"
     }]
   };

   var onepiece = universe({
     id: 'onepiece',
     title: {
       ru: 'One Piece',
       en: 'One Piece'
     },
     about: {
       ru: 'Главная история — сериал 1999 года. Полнометражные фильмы рассказывают отдельные приключения и сюжет сериала не двигают.',
       en: 'The 1999 series is the main story. The films are side adventures and do not move its plot.'
     },
     alias: ['Ван-Пис', 'Ван Пис', 'Луффи', 'Luffy', 'Большой куш'],
     items: "\n        t37854 core | One Piece 1999\n        t111110 alt b=live r=REMAKE | One Piece 2023\n        m41498 opt | One Piece Film: Strong World 2009\n        m900667 opt | One Piece Film Red 2022",
     order: 't37854',
     chrono: 't37854',
     needs: "\n        t37854 t111110 <\n        m41498 m900667 < ; t37854",
     why: {
       m900667: {
         t37854: {
           ru: 'Фильм рассчитан на знакомых с командой; весь сериал перед ним не обязателен',
           en: 'The film assumes you know the crew; you do not need the whole series first'
         }
       }
     }
   });
   var naruto = universe({
     id: 'naruto',
     title: {
       ru: 'Наруто',
       en: 'Naruto'
     },
     about: {
       ru: 'Три сериала подряд: «Наруто», «Ураганные хроники», «Боруто». Из фильмов для сюжета важен только «Последний фильм».',
       en: 'Three series in a row: Naruto, Shippuden, Boruto. Of the films only The Last matters to the plot.'
     },
     alias: ['Боруто', 'Boruto', 'Ураганные хроники', 'Shippuden', 'Naruto'],
     exclude: 'm698940',
     items: "\n        t46260 core | Naruto 2002\n        t31910 core | Naruto Shipp\u016Bden 2007\n        m317442 rec | The Last: Naruto the Movie 2014\n        m347201 opt | Boruto: Naruto the Movie 2015\n        t70881 core | Boruto: Naruto Next Generations 2017",
     order: 't46260 t31910 m317442 m347201 t70881',
     chrono: 't46260 t31910 m317442 m347201 t70881',
     needs: "\n        t46260 <\n        t31910 < t46260\n        m317442 < t46260 t31910\n        m347201 < t46260 t31910 ; m317442\n        t70881 < t46260 t31910 ; m317442 ; m347201",
     why: {
       t70881: {
         m347201: {
           ru: 'Сериал позже пересказывает этот фильм',
           en: 'The series later retells this film'
         }
       }
     }
   });
   var dragonball = universe({
     id: 'dragonball',
     title: {
       ru: 'Драконий жемчуг',
       en: 'Dragon Ball'
     },
     about: {
       ru: 'Основная линия: Dragon Ball, Z и Super. GT — отдельное продолжение, Kai — сокращённая версия Z.',
       en: 'The main line is Dragon Ball, Z and Super. GT is a separate continuation, Kai is a shorter cut of Z.'
     },
     alias: ['Dragon Ball', 'Жемчуг дракона', 'Драгонболл', 'Гоку', 'Goku'],
     items: "\n        t12609 core | Dragon Ball 1986\n        t12971 core | Dragon Ball Z 1989\n        t62715 core | Dragon Ball Super 2015\n        t236994 rec | Dragon Ball DAIMA 2024\n        m126963 rec | Dragon Ball Z: Battle of Gods 2013\n        m303857 opt | Dragon Ball Z: Resurrection 'F' 2015\n        m503314 core | Dragon Ball Super: Broly 2018\n        m610150 core | Dragon Ball Super: Super Hero 2022\n        t61709 alt b=kai r=REMAKE | Dragon Ball Z Kai 2009\n        t12697 alt b=gt r=ALTERNATE_TIMELINE | Dragon Ball GT 1996\n        m18095 alt b=gt r=ALTERNATE_TIMELINE | Dragon Ball GT: A Hero's Legacy 1997\n        m14164 alt b=live r=ALTERNATE_TIMELINE | Dragonball Evolution 2009",
     order: 't12609 t12971 m126963 m303857 t62715 m503314 m610150 t236994',
     chrono: 't12609 t12971 t236994 m126963 m303857 t62715 m503314 m610150',
     needs: "\n        t12609 m14164 <\n        t12971 < t12609\n        t61709 < ; t12609\n        t12697 < t12609 t12971\n        m18095 < t12697\n        m126963 < t12971 ; t12609\n        m303857 < t12971 m126963\n        t62715 < t12971 ; t12609 ; m126963 m303857\n        m503314 < t62715 ; t12971\n        m610150 < t62715 ; t12971 m503314\n        t236994 < t12971 ; t12609",
     why: {
       t62715: {
         m126963: {
           ru: 'Первые серии Super пересказывают этот фильм',
           en: 'The first episodes of Super retell this film'
         },
         m303857: {
           ru: 'Super пересказывает и этот фильм',
           en: 'Super retells this film as well'
         }
       }
     }
   });

   /** База связей WatchOrder. version — дата правки, по ней плагин сравнивает встроенную и внешнюю базу. */
   var base = {
     version: 20261225,
     universes: [mcu, starwars, wizarding, middleearth, xmen, dceu, dcu, fast, jurassic, avatar, mission, wick, transformers, terminator, alien, predator, conjuring, saw, breakingbad, westeros, walkingdead, strangerthings, onepiece, naruto, dragonball]
   };

   // Порядки зрителей лежат рядом с базой и обновляются вместе с ней
   base.universes.forEach(function (universe) {
     universe.lists = lists[universe.id] || [];
   });

   /**
    * Собственная база связей WatchOrder.
    * Хранит состав вселенных, ветки, необходимость и порядки, собранные из списков зрителей.
    * Названия, постеры, даты и длительность всегда приходят из TMDB.
    */
   var universes = base.universes;
   var version = base.version;
   var date = collected$1;
   var loading = null;
   function valid(data) {
     return Boolean(data && data.format === 1 && data.version && Array.isArray(data.universes) && data.universes.every(function (u) {
       return u.id && u.title && u.items && Array.isArray(u.order) && Array.isArray(u.chrono) && u.needs;
     }));
   }

   /** Подключить более свежую базу по адресу из настроек. Ошибка не мешает работать со встроенной. */
   function ready() {
     if (loading) return loading;
     var url = get('catalog_url');
     loading = !/^https?:\/\//.test(url) ? Promise.resolve() : getJSON(url, {
       source: 'other',
       key: 'catalog:' + url,
       ttl: 1440
     }).then(function (data) {
       if (!valid(data)) throw new Error('catalog format');
       if (data.version >= base.version) {
         universes = data.universes;
         version = data.version;
         date = data.collected || date;
       }
     }).catch(function (error) {
       return report('catalog', error);
     });
     return loading;
   }
   function reload() {
     loading = null;
     universes = base.universes;
     version = base.version;
     date = collected$1;
     return ready();
   }
   var all = function all() {
     return universes;
   };
   var info = function info() {
     return version;
   };
   var collected = function collected() {
     return date;
   };
   var byId = function byId(id) {
     return universes.filter(function (universe) {
       return universe.id === id;
     })[0] || null;
   };
   var title = function title(universe) {
     return local(universe.title);
   };
   var about = function about(universe) {
     return local(universe.about);
   };

   /** Вселенные каталога, в которых записано произведение. */
   function find(target) {
     if (!target) return [];
     var direct = universes.filter(function (universe) {
       return universe.items[target.ref];
     });

     // Сначала те, где произведение в основной линии, а не гость из другой вселенной
     var guest = function guest(universe) {
       return universe.items[target.ref].b ? 1 : 0;
     };
     return direct.sort(function (a, b) {
       return guest(a) - guest(b);
     });
   }
   function searchLocal(query) {
     var text = query.toLowerCase().trim();
     if (text.length < 2) return [];
     return universes.filter(function (universe) {
       return [universe.title.ru, universe.title.en].concat(universe.alias || []).some(function (name) {
         return name.toLowerCase().indexOf(text) >= 0;
       });
     });
   }

   /**
    * Progress Manager: отметки пользователя, избранные и недавние вселенные, экспорт и импорт.
    * Данные лежат в Lampa.Storage; закладки и таймкоды самой Lampa только читаются.
    */
   var STATUSES = ['none', 'watching', 'watched', 'skipped', 'want'];
   var ITEMS = 'watchorder_progress';
   var RECENT = 'watchorder_recent';
   var FAVORITE = 'watchorder_favorite';
   var object = function object(value) {
     return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
   };
   var array = function array(value) {
     return Array.isArray(value) ? value : [];
   };
   var items = function items() {
     return object(Lampa.Storage.get(ITEMS, '{}'));
   };
   function set(ref, status) {
     var all = items();
     if (STATUSES.indexOf(status) < 0) return;
     // «Не смотрел» храним явно: иначе автоматическая отметка тут же вернулась бы
     all[ref] = {
       s: status,
       t: Date.now()
     };
     Lampa.Storage.set(ITEMS, all);
   }

   /** Карта «ссылка → отметка» из закладок Lampa. Строится один раз на показ экрана. */
   function lampaMarks() {
     var map = {};
     if (!get('auto') || !Lampa.Favorite || !Lampa.Favorite.get) return map;
     var put = function put(type, status) {
       var cards = [];
       try {
         cards = Lampa.Favorite.get({
           type: type
         }) || [];
       } catch (e) {
         cards = [];
       }
       cards.forEach(function (card) {
         if (card && card.id && (!card.source || card.source === 'tmdb' || card.source === 'cub')) map[(card.original_name || card.name ? 't' : 'm') + card.id] = status;
       });
     };

     // От слабого признака к сильному: последний побеждает
     put('scheduled', 'want');
     put('wath', 'want');
     put('continued', 'watching');
     put('look', 'watching');
     put('thrown', 'skipped');
     put('viewed', 'watched');
     return map;
   }
   function fromTimeline(work) {
     if (!Lampa.Timeline || !Lampa.Timeline.view || !Lampa.Utils.hash) return '';
     var link = function link(season, episode) {
       return Lampa.Timeline.link ? Lampa.Timeline.link(work.type === 'tv' ? {
         id: work.id,
         original_name: work.original
       } : {
         id: work.id
       }, season, episode) : undefined;
     };
     if (work.type === 'movie') {
       var percent = Lampa.Timeline.view(Lampa.Utils.hash(work.original), link()).percent;
       return percent >= 85 ? 'watched' : percent >= 3 ? 'watching' : '';
     }
     var total = 0;
     var done = 0;
     var touched = false;
     work.seasons.forEach(function (season) {
       for (var i = 1; i <= season.eps; i++) {
         var _percent = Lampa.Timeline.view(Lampa.Utils.hash([season.n, season.n > 10 ? ':' : '', i, work.original].join('')), link(season.n, i)).percent;
         total++;
         if (_percent >= 85) done++;
         if (_percent >= 3) touched = true;
       }
     });
     return total && done === total ? 'watched' : touched ? 'watching' : '';
   }

   /** @returns {{status:string, auto:boolean}} */
   function status(work, marks) {
     var own = items()[work.ref];
     if (own) return {
       status: own.s,
       auto: false
     };
     if (!get('auto')) return {
       status: 'none',
       auto: false
     };
     var played = fromTimeline(work);
     var found = played === 'watched' ? played : (marks || {})[work.ref] || played;
     return {
       status: found || 'none',
       auto: Boolean(found)
     };
   }

   /** Сводка по последовательности. Пропущенное не мешает дойти до 100 %. */
   function summary(sequence, states) {
     var seen = {};
     var out = {
       all: 0,
       done: 0,
       percent: 0,
       movies: 0,
       tv: 0,
       runtime: 0,
       next: null
     };
     sequence.forEach(function (item) {
       var state = states[item.ref].status;
       if (!out.next && item.released && state !== 'watched' && state !== 'skipped') out.next = item;
       if (seen[item.ref] || state === 'skipped' || !item.released) return;
       seen[item.ref] = true;
       out.all++;
       if (state === 'watched') out.done++;else {
         out[item.work.type === 'tv' ? 'tv' : 'movies']++;
         out.runtime += item.work.runtime;
       }
     });
     out.percent = out.all ? Math.round(out.done / out.all * 100) : 0;
     return out;
   }
   var recent = function recent() {
     return array(Lampa.Storage.get(RECENT, '[]'));
   };
   var favorites = function favorites() {
     return array(Lampa.Storage.get(FAVORITE, '[]'));
   };

   /** Запомнить открытую вселенную. entry: {scope, ref, title, backdrop, before, target, done, all} */
   function visit(entry) {
     if (!entry.scope) return;
     var list = recent().filter(function (item) {
       return item.scope !== entry.scope;
     });
     entry.t = Date.now();
     list.unshift(entry);
     Lampa.Storage.set(RECENT, list.slice(0, 20));
   }
   var isFavorite = function isFavorite(scope) {
     return favorites().some(function (item) {
       return item.scope === scope;
     });
   };
   function toggleFavorite(entry) {
     var list = favorites();
     var rest = list.filter(function (item) {
       return item.scope !== entry.scope;
     });
     var added = rest.length === list.length;
     if (added) rest.unshift({
       scope: entry.scope,
       ref: entry.ref,
       title: entry.title,
       backdrop: entry.backdrop,
       t: Date.now()
     });
     Lampa.Storage.set(FAVORITE, rest);
     return added;
   }
   function exportData() {
     return JSON.stringify({
       app: 'watchorder',
       format: 1,
       date: new Date().toISOString(),
       items: items(),
       favorites: favorites(),
       recent: recent()
     });
   }
   var validScope = function validScope(scope) {
     return /^[a-z]:[\w-]{1,40}$/i.test(scope || '');
   };
   function cleanEntries(list) {
     return array(list).filter(function (item) {
       return item && validScope(item.scope) && typeof item.title === 'string';
     }).map(function (item) {
       return {
         scope: item.scope,
         ref: /^[mt]\d+$/.test(item.ref || '') ? item.ref : '',
         title: item.title.slice(0, 200),
         backdrop: /^\/[\w.-]+$/.test(item.backdrop || '') ? item.backdrop : '',
         before: item.before === true,
         target: typeof item.target === 'string' ? item.target.slice(0, 200) : '',
         done: Number(item.done) || 0,
         all: Number(item.all) || 0,
         t: Number(item.t) || 0
       };
     });
   }

   /** Слить чужие данные со своими: побеждает более поздняя отметка. Возвращает число принятых или -1. */
   function importData(source) {
     var data = source;
     if (typeof source === 'string') {
       try {
         data = JSON.parse(source);
       } catch (e) {
         return -1;
       }
     }
     if (!data || data.app !== 'watchorder' || data.format !== 1) return -1;
     var mine = items();
     var incoming = object(data.items);
     var count = 0;
     for (var ref in incoming) {
       var item = incoming[ref];
       if (!/^[mt]\d+$/.test(ref) || !item || STATUSES.indexOf(item.s) < 0) continue;
       var time = Number(item.t) || 0;
       if (mine[ref] && mine[ref].t >= time) continue;
       mine[ref] = {
         s: item.s,
         t: time
       };
       count++;
     }
     Lampa.Storage.set(ITEMS, mine);
     var merge = function merge(name, current, extra, limit) {
       var known = current.map(function (item) {
         return item.scope;
       });
       Lampa.Storage.set(name, current.concat(cleanEntries(extra).filter(function (item) {
         return known.indexOf(item.scope) < 0;
       })).slice(0, limit));
     };
     merge(FAVORITE, favorites(), data.favorites, 100);
     merge(RECENT, recent(), data.recent, 20);
     return count;
   }

   /** Кадр вселенной из каталога: берём у первого произведения основной линии. */
   function coverOf(universe) {
     var first = universe.order.map(function (item) {
       return item.split(':')[0];
     }).filter(function (ref) {
       return universe.items[ref].k === 'core';
     })[0] || Object.keys(universe.items)[0];
     var id = parseRef(first);
     return work(id.type, id.id).then(function (work) {
       return work.backdrop;
     });
   }

   /** Широкая карточка вселенной. data: {title, note, backdrop | cover(), percent} */
   function wideCard(screen, data, options) {
     var image = el('div', 'wo-wide__image');
     var card = el('div', 'wo-wide', [image, el('div', 'wo-wide__title', data.title), el('div', 'wo-wide__note', data.note || '')]);
     if (data.percent !== undefined) {
       var fill = el('div', 'wo-progress__fill');
       fill.style.width = data.percent + '%';
       image.appendChild(el('div', 'wo-progress__bar', fill));
     }
     var plain = function plain() {
       return image.classList.add('is-empty');
     };
     if (data.backdrop) whenVisible(image, function () {
       return load(image, data.backdrop, 'w500');
     });else if (data.cover) whenVisible(image, function () {
       return data.cover().then(function (path) {
         return path ? load(image, path, 'w500') : plain();
       }, function (e) {
         report('cover', e);
         plain();
       });
     });else plain();
     return screen.selectable(card, options);
   }
   var Home = /*#__PURE__*/function (_Screen) {
     function Home() {
       return _Screen.apply(this, arguments) || this;
     }
     _inheritsLoose(Home, _Screen);
     var _proto = Home.prototype;
     _proto.build = function build() {
       var _this = this;
       this.search = this.selectable(el('div', 'wo-search', [icon('search'), el('span', '', t('home_search'))]), {
         key: 'search',
         top: true,
         enter: function enter() {
           return ask(t('search_title'), '', function (text) {
             if (text) openSearch(text);
           });
         }
       });
       this.personal = el('div');
       this.catalog = el('div');
       this.popular = el('div');
       this.series = el('div');
       put(this.body, [this.search, this.personal, this.catalog, this.popular, this.series]);
       ready().then(function () {
         if (_this.gone) return;
         put(_this.catalog, _this.rail(t('home_catalog'), all(), function (universe, rail, block) {
           return wideCard(_this, {
             title: title(universe),
             note: plural('n_works', Object.keys(universe.items).length),
             cover: function cover() {
               return coverOf(universe);
             }
           }, {
             key: 'c:' + universe.id,
             rail: rail,
             anchor: block,
             enter: function enter() {
               return openGuide({
                 scope: 'c:' + universe.id
               });
             }
           });
         }));
         _this.refocus();
         _this.lazy(_this.popular, t('home_popular'), function () {
           return _this.franchises();
         }, function (item, rail, block) {
           return wideCard(_this, item, {
             key: 'k:' + item.id,
             rail: rail,
             anchor: block,
             enter: function enter() {
               return openGuide({
                 ref: item.ref,
                 before: false
               });
             }
           });
         });
         _this.lazy(_this.series, t('home_tv'), function () {
           return popular('tv');
         }, function (work, rail, block) {
           return _this.posterCard(work, {
             key: 's:' + work.ref,
             rail: rail,
             anchor: block,
             enter: function enter() {
               return openGuide({
                 ref: work.ref,
                 before: true
               });
             },
             long: function long() {
               return openCard(work);
             }
           });
         });
       });
     }

     /** Строка из сети: место под неё есть сразу, запрос уходит при приближении. */;
     _proto.lazy = function lazy(place, title, request, draw) {
       var _this2 = this;
       var wait = el('div', 'wo-rail wo-rail--wait', [el('div', 'wo-rail__title', title), el('div', 'wo-rail__blank')]);
       var fail = function fail(error) {
         report('home', error);
         if (_this2.gone) return;
         place.removeChild(wait);
         put(place, el('div', 'wo-rail', [el('div', 'wo-rail__title', title), _this2.button('retry', t('act_retry'), {
           key: 'retry:' + title,
           enter: function enter() {
             while (place.firstChild) place.removeChild(place.firstChild);
             _this2.lazy(place, title, request, draw);
             _this2.refocus();
           }
         })]));
         _this2.refocus();
       };
       put(place, wait);
       whenVisible(wait, function () {
         return request().then(function (items) {
           if (_this2.gone) return;
           place.removeChild(wait);
           if (items.length) put(place, _this2.rail(title, items, draw));
           _this2.refocus();
         }).catch(fail);
       });
     }

     /** Франшизы, к которым относятся самые популярные сейчас фильмы. */;
     _proto.franchises = function franchises() {
       var known = all().reduce(function (list, universe) {
         return list.concat(Object.keys(universe.items));
       }, []);
       return Promise.all([popularFranchiseSeeds(1), popularFranchiseSeeds(2)]).then(function (pages) {
         var seeds = pages[0].concat(pages[1]).filter(function (item) {
           return known.indexOf(item.ref) < 0;
         });
         return pool(seeds, 6, function (item) {
           return work('movie', item.id);
         });
       }).then(function (works) {
         var ids = uniq(works.filter(function (work) {
           return work && work.collection;
         }).map(function (work) {
           return work.collection.id;
         }));
         return pool(ids, 4, function (id) {
           return collection(id);
         });
       }).then(function (collections) {
         return collections.filter(function (collection) {
           return collection && collection.parts.length > 1;
         }).map(function (collection) {
           var parts = collection.parts.filter(function (part) {
             return part.date;
           }).sort(function (a, b) {
             return a.date < b.date ? -1 : 1;
           });
           return {
             id: collection.id,
             title: collection.title,
             note: plural('n_movies', parts.length),
             backdrop: collection.backdrop,
             ref: parts.length ? parts[0].ref : ''
           };
         }).filter(function (item) {
           return item.ref;
         });
       });
     }

     /** Личные строки перечитываем при каждом возвращении: прогресс мог измениться. */;
     _proto.wake = function wake() {
       var _this3 = this;
       var recent$1 = recent();
       var favorites$1 = favorites();
       var stamp = JSON.stringify([recent$1, favorites$1]);
       if (stamp === this.stamp) return;
       this.stamp = stamp;
       while (this.personal.firstChild) this.personal.removeChild(this.personal.firstChild);
       var going = recent$1.filter(function (item) {
         return item.done && item.done < item.all;
       });
       var add = function add(title, list, prefix) {
         if (list.length) put(_this3.personal, _this3.rail(title, list, function (item, rail, block) {
           return _this3.saved(item, prefix, rail, block);
         }));
       };
       add(t('home_continue'), going, 'go:');
       add(t('home_recent'), recent$1.filter(function (item) {
         return going.indexOf(item) < 0;
       }), 'recent:');
       add(t('home_favorite'), favorites$1, 'fav:');
     };
     _proto.saved = function saved(item, prefix, rail, block) {
       var _this4 = this;
       var data = {
         title: item.before && item.target ? t('before_title', {
           title: item.target
         }) : item.title,
         note: item.all ? t('progress', {
           done: item.done,
           all: item.all
         }) : item.title,
         backdrop: item.backdrop
       };
       if (item.all) data.percent = Math.round(item.done / item.all * 100);
       return wideCard(this, data, {
         key: prefix + item.scope,
         rail: rail,
         anchor: block,
         enter: function enter() {
           return openGuide({
             ref: item.ref,
             scope: item.scope,
             before: item.before
           });
         },
         long: function long() {
           return choose(item.title, [{
             title: t(isFavorite(item.scope) ? 'act_unfavorite' : 'act_favorite')
           }], function () {
             notify(t(toggleFavorite(item) ? 'fav_added' : 'fav_removed'));
             _this4.wake();
             _this4.refocus();
           });
         }
       });
     };
     return Home;
   }(Screen);

   /** Окно «Откуда эти данные». */
   function showSources(guide) {
     var curated = Boolean(guide.data.universe.curated);
     var lines = [t('src_note'), t('src_people') + (curated ? ' ' + t('src_people_date', {
       date: collected()
     }) : ''), curated ? t('src_catalog', {
       v: info()
     }) : t('src_auto'), t('src_tmdb')].concat(guide.own ? t('people_link', {
       id: guide.own.id
     }) : [], guide.warnings());
     Lampa.Modal.open({
       title: t('src_title'),
       size: 'medium',
       html: $(el('div', 'wo-sources', lines.map(function (line) {
         return el('p', '', line);
       }))),
       onBack: function onBack() {
         Lampa.Modal.close();
         Lampa.Controller.toggle('content');
       }
     });
   }

   /** Подписи к произведению: сезоны, факты, причина, источник и уверенность. */
   function seasons(item) {
     if (!item.from) return '';
     return item.from === item.to ? t('season', {
       a: item.from
     }) : t('seasons', {
       a: item.from,
       b: item.to
     });
   }
   function facts(item) {
     var work = item.work;
     var own = item.from ? work.seasons.filter(function (s) {
       return s.n >= item.from && s.n <= item.to;
     }) : [];
     var episodes = own.reduce(function (sum, s) {
       return sum + s.eps;
     }, 0);
     var runtime = item.from && work.episodes ? work.runtime / work.episodes * episodes : work.runtime;
     var year = yearOf(own.length && own[0].date || work.date);
     return [year, t(work.type), runtime && duration(runtime), item.relation && t('rel_' + item.relation), !item.released && t('unreleased')].filter(Boolean).join(' · ');
   }
   function reason(item) {
     return item.reasons.map(function (r) {
       if (r.names) return t('why_characters', {
         names: r.names.join(', ')
       });
       if (r.text) return local(r.text);
       return t('why_' + r.code);
     }).filter(Boolean).join('. ');
   }
   function evidence(item) {
     var list = item.sources.map(function (name) {
       return name === 'people' ? plural('source_people', item.votes) : t('source_' + name);
     }).join(', ');
     var quality = t('quality_' + item.quality);
     var text = quality.charAt(0).toUpperCase() + quality.slice(1);
     return list ? t('evidence', {
       quality: text,
       sources: list
     }) : text;
   }

   /** Timeline Renderer: лента событий. На широком экране горизонтальная, на узком вертикальная. */
   var isWide = function isWide() {
     return window.innerWidth > window.innerHeight;
   };
   function buildTimeline(guide) {
     var wide = isWide();
     var box = el('div', 'wo-timeline ' + (wide ? 'wo-timeline--wide' : 'wo-timeline--tall'));
     var line = el('div', 'wo-timeline__line');
     var scroll = wide ? new Lampa.Scroll({
       horizontal: true,
       over: true,
       step: 300
     }) : null;
     var release = guide.order() === 'release';
     var lastYear = 0;
     guide.list.sequence.forEach(function (item, index) {
       var own = item.from ? item.work.seasons.filter(function (s) {
         return s.n === item.from;
       })[0] : null;
       var year = yearOf(own && own.date || item.work.date);
       var mark = el('div', 'wo-stop__mark');
       // В порядке выхода опора — год, в остальных — место в последовательности
       var point = release ? year !== lastYear ? year || '' : '' : index + 1;
       var stop = el('div', 'wo-stop wo-level-' + item.level, [el('div', 'wo-stop__point', point), el('div', 'wo-stop__axis', el('div', 'wo-stop__node')), el('div', 'wo-stop__card', [picture(item.work.poster, 'w300', 'wo-stop__poster', item.work.title), el('div', 'wo-stop__text', [el('div', 'wo-stop__title', item.work.title + (seasons(item) ? ', ' + seasons(item) : '')), el('div', 'wo-stop__meta', [release ? '№ ' + (index + 1) : year, t(item.work.type)].filter(Boolean).join(' · ')), el('div', 'wo-level', t('level_' + item.level))])])]);
       lastYear = year;
       stop.querySelector('.wo-stop__poster').appendChild(mark);
       guide.selectable(stop, {
         key: 'stop:' + item.ref + ':' + item.from,
         rail: scroll,
         anchor: wide ? box : stop,
         enter: function enter() {
           return openCard(item.work);
         },
         long: function long() {
           return guide.menu(item);
         }
       });
       guide.watchMark(stop, mark, item);
       put(line, stop);
     });
     if (guide.before) {
       var target = guide.data.target;
       var stop = el('div', 'wo-stop wo-stop--final', [el('div', 'wo-stop__point', icon('play')), el('div', 'wo-stop__axis', el('div', 'wo-stop__node')), el('div', 'wo-stop__card', [picture(target.poster, 'w300', 'wo-stop__poster', target.title), el('div', 'wo-stop__text', [el('div', 'wo-stop__title', target.title), el('div', 'wo-stop__meta', t('now_target'))])])]);
       guide.selectable(stop, {
         key: 'final',
         rail: scroll,
         anchor: wide ? box : stop,
         enter: function enter() {
           return openCard(target);
         }
       });
       put(line, stop);
     }
     if (scroll) {
       scroll.append(line);
       guide.rails.push(scroll);
       put(box, $(scroll.render())[0]);
     } else put(box, line);
     return box;
   }

   /**
    * Порядки просмотра от людей: списки, которые составляют пользователи TMDB.
    * Для вселенных из базы списки собраны заранее (catalog/lists.js), для остальных ищем на ходу.
    */
   var CHRONO = /chrono|crono|timeline|story order|in.universe|хронолог/i;
   var ORDER = /order|viewing|marathon|machete|watch ?(guide|through)|порядок/i;
   // Списки, которые ведёт программа, и рейтинги порядком просмотра не считаются
   var ROBOT = /script|speedmonster|agregarr|copied from|copy of|imported|kometa|official tmdb|rank|\bbest\b|\btop\b/i;
   var LONGEST = 60;
   var SEEDS = 4;
   // Сколько страниц читать у самой редкой части, у второй и у остальных
   var DEPTH = [12, 4, 1];
   var TAKE = 14;

   /** Подготовленные списки вселенной из базы. */
   function prepared(universe) {
     return (universe.lists || []).map(function (list) {
       return {
         id: list.id,
         chrono: Boolean(list.chrono),
         order: list.order.split(' ')
       };
     });
   }

   /** Название без номера части и подзаголовка: по нему узнаём списки о той же франшизе. */
   function stem(title) {
     return (title || '').toLowerCase().replace(/\s*[(（].*$/, '').split(/\s*[:–—]\s*|\s+-\s+/)[0].replace(/\b(collection|part|chapter|vol\.?|volume)\b.*$/, '').replace(/[\s,]+(\d{1,2}|[ivx]{2,4})$/, '').trim();
   }
   var words = function words(text) {
     return ' ' + (text || '').toLowerCase().replace(/[\s:;,.!?'"«»()\[\]&\/|+_*#-]+/g, ' ').replace(/[–—’“”]/g, ' ').trim() + ' ';
   };
   var EMPTY = /^( (the|a|an|of|and|in|to|for|part|\d+|[ivx]+|и|в|на|из))* $/;

   /** Встречается ли название франшизы отдельными словами: «Oscars 2020» — не о «Тачках» (Cars). */
   function mentions(text, stem) {
     var key = words(stem).replace(/^ the /, ' ');
     return key.length > 4 && words(text).indexOf(key) >= 0;
   }
   var trimName = function trimName(piece) {
     return piece.trim().replace(/^((the|a|an|of|and|in|to|for) )+/, '').replace(/( (the|a|an|of|and|in|to|for|part))+$/, '');
   };

   /** Общая часть названий: из «Восстание…», «Рассвет…» и «Война планеты обезьян» получаем «планеты обезьян». */
   function commonName(titles) {
     var all = titles.map(words);
     var need = Math.max(2, Math.ceil(all.length * 0.6));
     var parts = (all[0] || '').trim().split(' ');
     for (var size = parts.length; size > 0; size--) {
       var _loop = function _loop() {
           var piece = ' ' + parts.slice(from, from + size).join(' ') + ' ';
           if (!EMPTY.test(piece) && all.filter(function (title) {
             return title.indexOf(piece) >= 0;
           }).length >= need) return {
             v: trimName(piece)
           };
         },
         _ret;
       for (var from = 0; from + size <= parts.length; from++) {
         _ret = _loop();
         if (_ret) return _ret.v;
       }
     }
     return '';
   }

   /** Насколько список похож на порядок просмотра именно этой франшизы. */
   function rate(list, stems) {
     var text = list.name + ' ' + list.about;
     if (list.size < 2 || list.size > LONGEST || ROBOT.test(text)) return -1;
     var own = stems.some(function (stem) {
       return mentions(list.name, stem);
     });
     return (own ? 4 : 0) + (CHRONO.test(text) ? 2 : ORDER.test(text) ? 1 : 0) + (list.size <= 15 ? 1 : 0);
   }

   /**
    * Найти списки, в которых люди ставят эти произведения рядом с другими.
    * Известный фильм лежит в тысячах общих подборок, редкая часть франшизы — почти только в нужных,
    * и все части ведут к одним и тем же спискам. Поэтому глубоко читаем только самую редкую.
    */
   function gather(refs, stems) {
     var seen = {};
     var keep = function keep(pages) {
       return pages.filter(Boolean).forEach(function (page) {
         return page.lists.forEach(function (list) {
           seen[list.id] = list;
         });
       });
     };
     return pool(refs.slice(0, SEEDS), 6, function (ref) {
       return listsWith(ref, 1).then(function (page) {
         return {
           ref: ref,
           page: page
         };
       });
     }).then(function (all) {
       var known = all.filter(Boolean);
       if (!known.length && refs.length) throw new Error('lists');
       known.sort(function (a, b) {
         return a.page.total - b.page.total;
       });
       keep(known.map(function (item) {
         return item.page;
       }));
       var more = [];
       known.forEach(function (item, index) {
         for (var i = 2; i <= Math.min(item.page.pages, DEPTH[Math.min(index, 2)]); i++) more.push([item.ref, i]);
       });
       return pool(more, 6, function (job) {
         return listsWith(job[0], job[1]);
       });
     }).then(function (pages) {
       keep(pages);
       var best = Object.keys(seen).map(function (id) {
         return {
           list: seen[id],
           rate: rate(seen[id], stems)
         };
       }).filter(function (item) {
         return item.rate > 0;
       }).sort(function (a, b) {
         return b.rate - a.rate || a.list.size - b.list.size;
       }).slice(0, TAKE);
       return pool(best, 6, function (item) {
         return list(item.list.id).then(function (list) {
           return {
             id: list.id,
             by: list.by,
             order: list.order,
             named: item.rate > 3,
             chrono: CHRONO.test(list.name + ' ' + list.about)
           };
         });
       });
     }).then(function (lists) {
       var voted = {};
       return lists.filter(Boolean).filter(function (list) {
         // Один человек — один голос в каждом виде порядка
         var key = list.by + (list.chrono ? ':chrono' : '');
         if (voted[key]) return false;
         return voted[key] = true;
       }).map(function (list) {
         return {
           id: list.id,
           named: list.named,
           chrono: list.chrono,
           order: list.order
         };
       });
     });
   }

   /** Сколько человек поставили произведение в свои списки. */
   function votes(lists) {
     var out = {};
     lists.forEach(function (list) {
       return uniq(list.order).forEach(function (ref) {
         out[ref] = (out[ref] || 0) + 1;
       });
     });
     return out;
   }

   /** Словарь движка. */

   var RELATION = {
     DIRECT_SEQUEL: 'DIRECT_SEQUEL',
     PREQUEL: 'PREQUEL',
     SPIN_OFF: 'SPIN_OFF',
     REBOOT: 'REBOOT',
     REMAKE: 'REMAKE',
     CROSSOVER: 'CROSSOVER',
     SHARED_UNIVERSE: 'SHARED_UNIVERSE',
     RELATED_SERIES: 'RELATED_SERIES',
     SPECIAL_EPISODE: 'SPECIAL_EPISODE',
     ANIMATED_EXTENSION: 'ANIMATED_EXTENSION',
     SHORT_FILM: 'SHORT_FILM',
     ALTERNATE_TIMELINE: 'ALTERNATE_TIMELINE'
   };

   /** Чем меньше число, тем важнее. */
   var LEVEL = {
     REQUIRED: 0,
     RECOMMENDED: 1,
     OPTIONAL: 2,
     ALTERNATE: 3,
     NONE: 9
   };
   var QUALITY = {
     HIGH: 'HIGH',
     MEDIUM: 'MEDIUM',
     LOW: 'LOW'
   };

   /**
    * Проверка сюжетной связи по персонажам.
    * Один и тот же актёр сам по себе ничего не значит. Связью считается только
    * «тот же актёр в роли того же персонажа», и только внутри уже подтверждённой вселенной.
    */

   var COMMON = {};
   'the and von van der del dr mr mrs ms miss sir lord lady king queen prince princess captain agent officer detective doctor professor general colonel major sergeant lieutenant commander president director young old older younger voice man woman boy girl guard soldier nurse mother father brother sister uncle aunt baby child kid reporter driver bartender student teacher police cop jr sr ii iii'.split(' ').forEach(function (word) {
     COMMON[word] = true;
   });
   function normalize(name) {
     return name.toLowerCase().replace(/[.'’`-]/g, '').trim();
   }
   function tokens(name) {
     return normalize(name).split(/\s+/).filter(function (word) {
       return word.length > 2 && !COMMON[word];
     });
   }
   function sameCharacter(a, b) {
     return a.some(function (x) {
       return b.some(function (y) {
         if (normalize(x) === normalize(y)) return tokens(x).length > 0;
         var other = tokens(y);
         return tokens(x).some(function (word) {
           return other.indexOf(word) >= 0;
         });
       });
     });
   }

   /** Общие персонажи с тем же актёром. a — место в титрах раннего произведения, b — целевого. */
   function sharedCharacters(first, second) {
     var people = {};
     second.cast.forEach(function (person) {
       people[person.p] = person;
     });
     return first.cast.filter(function (person) {
       return people[person.p] && sameCharacter(person.c, people[person.p].c);
     }).map(function (person) {
       return {
         // Из нескольких имён роли берём то, под которым герой известен в обоих произведениях
         name: person.c.filter(function (name) {
           return sameCharacter([name], people[person.p].c);
         })[0],
         a: person.o,
         b: people[person.p].o
       };
     }).sort(function (x, y) {
       return x.a + x.b - (y.a + y.b);
     });
   }

   /** Главные герои те же, а играют другие люди: признак отдельной версии истории. */
   function recastLeads(first, second) {
     var top = function top(work) {
       return work.cast.filter(function (person) {
         return person.o < 4;
       });
     };
     var full = function full(person) {
       return person.c.map(normalize).filter(function (name) {
         return name.length > 3 && tokens(name).length;
       });
     };
     return top(first).some(function (x) {
       return top(second).some(function (y) {
         return x.p !== y.p && full(x).some(function (name) {
           return full(y).indexOf(name) >= 0;
         });
       });
     });
   }

   /**
    * Relationship Engine.
    * Решает, чем произведение приходится целевому, насколько оно нужно и откуда это известно.
    */
   var LINE_MAX = 25;
   var has = function has(work, words) {
     return work.keywords.some(function (word) {
       return words.indexOf(word) >= 0;
     });
   };
   var isPrequel = function isPrequel(work) {
     return has(work, ['prequel']);
   };
   var isRestart = function isRestart(work) {
     return has(work, ['reboot', 'remake']);
   };

   /** Отсев по TMDB: документальные, новости, ток-шоу, реалити и почти никому не известные записи. */
   function isJunkWork(work) {
     if (work.genres.some(function (id) {
       return id === 99 || id === 10763 || id === 10767 || id === 10764;
     })) return true;
     if (/^lego\b/i.test(work.original) || /^lego\b/i.test(work.title)) return true;
     if (has(work, ['fan film', 'making of', 'behind the scenes'])) return true;
     // Пародия на чужую франшизу — лишняя, а «Шрек» и «Очень страшное кино» пародийны сами по себе
     if (!work.collection && has(work, ['parody', 'spoof'])) return true;
     return Boolean(work.date) && work.votes < 5 && work.runtime > 0 && work.runtime < 45 && work.type === 'movie';
   }

   /** Форма произведения: полноценная часть, короткометражка или специальный выпуск. */
   function formOf(work) {
     var special = has(work, ['tv special', 'christmas special', 'holiday special', 'special']) || work.type === 'movie' && /\bspecial\b/i.test(work.original);
     if (special && work.runtime < 75) return 'special';
     return work.type === 'movie' && work.runtime > 0 && work.runtime < 40 ? 'short' : 'full';
   }
   var Universe = /*#__PURE__*/function () {
     /**
      * @param {{id,title,works,lists,curated}} data
      *   works — карточки TMDB по ссылке, lists — порядки зрителей
      */
     function Universe(data) {
       this.id = data.id;
       this.title = data.title;
       this.works = data.works;
       this.lists = data.lists || [];
       this.votes = votes(this.lists);
       this.curated = data.curated || null;
       this.items = this.curated ? this.curated.items : {};
       this.lines = this.collectLines();
       this.shared = {};
     }
     var _proto = Universe.prototype;
     _proto.refs = function refs() {
       return Object.keys(this.works);
     }

     /** Линии повествования: коллекции TMDB разумного размера. */;
     _proto.collectLines = function collectLines() {
       var _this = this;
       var sizes = {};
       var lines = {};
       this.refs().forEach(function (ref) {
         var work = _this.works[ref];
         var own = work.collection ? ['c' + work.collection.id] : [];
         lines[ref] = own;
         own.forEach(function (line) {
           sizes[line] = (sizes[line] || 0) + 1;
         });
       });
       for (var ref in lines) lines[ref] = lines[ref].filter(function (line) {
         return sizes[line] > 1 && sizes[line] <= LINE_MAX;
       });
       this.sizes = sizes;
       return lines;
     };
     _proto.sameLine = function sameLine(a, b) {
       return intersects(this.lines[a], this.lines[b]);
     };
     _proto.sameCollection = function sameCollection(a, b) {
       var x = this.works[a].collection;
       var y = this.works[b].collection;
       return Boolean(x && y && x.id === y.id);
     };
     _proto.characters = function characters(first, second) {
       var key = first + '>' + second;
       return this.shared[key] || (this.shared[key] = sharedCharacters(this.works[first], this.works[second]));
     };
     _proto.form = function form(ref) {
       var item = this.items[ref];
       return item && item.f || formOf(this.works[ref]);
     };
     _proto.prequel = function prequel(ref) {
       var item = this.items[ref];
       if (item && item.r) return item.r === RELATION.PREQUEL;
       return isPrequel(this.works[ref]);
     }

     /** Тип связи для подписи. Без target — роль внутри вселенной. */;
     _proto.relation = function relation(ref, target) {
       var work = this.works[ref];
       var item = this.items[ref];
       var form = this.form(ref);
       if (item && item.r) return item.r;
       if (form === 'short') return RELATION.SHORT_FILM;
       if (form === 'special') return RELATION.SPECIAL_EPISODE;
       if (has(work, ['remake'])) return RELATION.REMAKE;
       if (has(work, ['reboot'])) return RELATION.REBOOT;
       if (has(work, ['spin off', 'spin-off', 'spinoff'])) return RELATION.SPIN_OFF;
       if (this.prequel(ref)) return RELATION.PREQUEL;
       var base = target ? this.works[target] : this.main();
       if (base && work.animation && !base.animation) return RELATION.ANIMATED_EXTENSION;
       if (this.lines[ref].length && !this.firstInLine(ref)) {
         // «Первый мститель» стоит в общей линии Marvel, но продолжением чужого фильма от этого не становится
         return work.collection && this.firstInCollection(ref) ? RELATION.SHARED_UNIVERSE : RELATION.DIRECT_SEQUEL;
       }
       if (this.lines[ref].length) return null;
       if (has(work, ['crossover'])) return RELATION.CROSSOVER;
       if (base && base.ref === ref) return null;
       if (work.type === 'tv') return RELATION.RELATED_SERIES;
       return this.refs().length > 1 ? RELATION.SHARED_UNIVERSE : null;
     };
     _proto.firstInLine = function firstInLine(ref) {
       var _this2 = this;
       var date = this.works[ref].date || '9999';
       return !this.refs().some(function (other) {
         return other !== ref && _this2.sameLine(ref, other) && (_this2.works[other].date || '9999') < date;
       });
     };
     _proto.firstInCollection = function firstInCollection(ref) {
       var _this3 = this;
       var date = this.works[ref].date || '9999';
       return !this.refs().some(function (other) {
         return other !== ref && _this3.sameCollection(ref, other) && (_this3.works[other].date || '9999') < date;
       });
     }

     /** Представитель главной линии: самое известное произведение самой длинной линии. */;
     _proto.main = function main() {
       var _this4 = this;
       if (this.anchor) return this.anchor;
       var rank = function rank(ref) {
         return Math.max.apply(null, [0].concat(_this4.lines[ref].map(function (line) {
           return _this4.sizes[line];
         })));
       };
       var refs = this.refs().filter(function (ref) {
         return _this4.form(ref) === 'full';
       });
       refs.sort(function (a, b) {
         return rank(b) - rank(a) || _this4.works[b].votes - _this4.works[a].votes;
       });
       return this.anchor = this.works[refs[0] || this.refs()[0]];
     }

     /** Кто подтверждает, что произведение относится к этой вселенной. */;
     _proto.evidence = function evidence(ref, target) {
       var sources = [];
       var work = this.works[ref];
       var people = this.votes[ref] || 0;
       if (people) sources.push('people');
       if (this.items[ref]) sources.push('watchorder');
       if (work.collection && (target ? this.sameCollection(ref, target) : this.sizes['c' + work.collection.id] > 1)) sources.push('tmdb');
       var chars = target ? this.characters(ref, target).length > 0 : false;
       var quality = QUALITY.LOW;
       if (this.items[ref] || sources.indexOf('tmdb') >= 0 || people > 2 && chars) quality = QUALITY.HIGH;else if (chars || people > 1) quality = QUALITY.MEDIUM;
       if (chars && sources.indexOf('tmdb') < 0) sources.push('tmdb');
       return {
         sources: sources,
         quality: quality
       };
     }

     /**
      * Насколько ref нужен перед просмотром target.
      * @returns {{level:number, reasons:Array, quality:string, sources:Array, relation:string}}
      */;
     _proto.need = function need(ref, target) {
       var result = this.judge(ref, target);
       var proof = this.evidence(ref, target);
       result.quality = result.editorial ? QUALITY.HIGH : proof.quality;
       result.sources = proof.sources;
       result.relation = result.relation || this.relation(ref, target);

       // Непроверенная связь никогда не становится обязательной
       if (result.level === LEVEL.REQUIRED && result.quality === QUALITY.LOW) result.level = LEVEL.OPTIONAL;
       return result;
     };
     _proto.judge = function judge(ref, target) {
       var y = this.works[ref];
       var x = this.works[target];
       var item = this.items[ref];
       var own = this.items[target];
       var needs = this.curated && this.curated.needs[target];
       if (needs) {
         var note = needs.why && needs.why[ref];
         var _reasons = note ? [{
           code: 'text',
           text: note
         }] : this.characterReason(ref, target);
         if ((needs.req || []).indexOf(ref) >= 0) return {
           level: LEVEL.REQUIRED,
           editorial: true,
           reasons: _reasons.length ? _reasons : [{
             code: 'story'
           }]
         };
         if ((needs.rec || []).indexOf(ref) >= 0) return {
           level: LEVEL.RECOMMENDED,
           editorial: true,
           reasons: _reasons.length ? _reasons : [{
             code: 'context'
           }]
         };
         if ((needs.opt || []).indexOf(ref) >= 0) return {
           level: LEVEL.OPTIONAL,
           editorial: true,
           reasons: _reasons.length ? _reasons : [{
             code: 'extra'
           }]
         };
       }
       if (item && (item.b || '') !== (own && own.b || '') && item.b) return {
         level: LEVEL.ALTERNATE,
         editorial: true,
         relation: item.r || RELATION.ALTERNATE_TIMELINE,
         reasons: [{
           code: 'branch',
           text: item.n
         }]
       };
       // Список редакции исчерпывающий: остальное для этого произведения не нужно
       if (needs) return {
         level: LEVEL.NONE,
         editorial: true,
         reasons: [{
           code: 'not_needed'
         }]
       };

       // В проверенном порядке ref стоит позже target: смотреть его заранее нельзя
       if (this.place(ref) >= 0 && this.place(target) >= 0 && this.place(ref) > this.place(target)) return {
         level: LEVEL.NONE,
         editorial: true,
         reasons: [{
           code: 'not_needed'
         }]
       };
       var line = this.sameLine(ref, target);
       var chars = this.characters(ref, target);
       var form = this.form(ref);
       var strong = chars.filter(function (c) {
         return c.a < 5 && c.b < 15 || c.a < 15 && c.b < 5;
       });
       var reasons = this.characterReason(ref, target);
       if (form === 'short') return {
         level: chars.length || line ? LEVEL.OPTIONAL : LEVEL.NONE,
         reasons: reasons.length ? reasons : [{
           code: 'short'
         }]
       };
       if (form === 'special') return {
         level: chars.length || line ? LEVEL.OPTIONAL : LEVEL.NONE,
         reasons: reasons.length ? reasons : [{
           code: 'special'
         }]
       };
       if (item && item.k === 'opt') return {
         level: LEVEL.OPTIONAL,
         editorial: true,
         reasons: reasons.length ? reasons : [{
           code: 'extra'
         }]
       };

       // Перезапуск: всё, что вышло раньше и без общих героев, — прежняя версия
       if (!chars.length && (isRestart(x) && line || recastLeads(y, x))) {
         return {
           level: LEVEL.ALTERNATE,
           relation: isRestart(x) && line ? RELATION.REBOOT : RELATION.ALTERNATE_TIMELINE,
           reasons: [{
             code: 'recast'
           }]
         };
       }

       // Приквел можно понять без фильмов, которые идут после него по сюжету
       var soft = this.prequel(target) && !this.prequel(ref);

       // Полнометражные фильмы по аниме-сериалу — отдельные приключения, друг от друга они почти не зависят
       var filler = x.animation && y.animation && x.type === 'movie' && this.longestLine(target) > 4 && this.hasParentSeries(target);
       if (filler && y.type === 'movie') return {
         level: LEVEL.OPTIONAL,
         reasons: reasons.length ? reasons : [{
           code: 'same_series'
         }]
       };
       if (line) {
         if (strong.length) return {
           level: soft ? LEVEL.RECOMMENDED : LEVEL.REQUIRED,
           reasons: soft ? [{
             code: 'prequel_of'
           }] : reasons
         };
         if (this.lineDistance(ref, target) === 1) return {
           level: LEVEL.RECOMMENDED,
           reasons: reasons.length ? reasons : [{
             code: 'previous'
           }]
         };
         if (this.firstInLine(ref)) return {
           level: LEVEL.RECOMMENDED,
           reasons: [{
             code: 'origin'
           }]
         };
         return {
           level: this.lineDistance(ref, target) <= 4 ? LEVEL.RECOMMENDED : LEVEL.OPTIONAL,
           reasons: reasons.length ? reasons : [{
             code: 'same_series'
           }]
         };
       }

       // Анимационные фильмы и сериалы по одной франшизе чаще дополняют друг друга, чем продолжают
       var cartoons = y.animation && x.animation && y.type !== x.type;
       if (strong.length) {
         var lead = strong.some(function (c) {
           return c.a < 3 && c.b < 3;
         });
         if (cartoons && x.type === 'tv') return {
           level: LEVEL.OPTIONAL,
           reasons: reasons
         };
         // Общий голос у мультсериала и игрового фильма ещё не делает их одной историей
         if (filler || y.animation !== x.animation) return {
           level: LEVEL.RECOMMENDED,
           reasons: reasons
         };
         if (lead && y.type === 'tv' && !soft) return {
           level: LEVEL.REQUIRED,
           reasons: reasons
         };
         return {
           level: LEVEL.RECOMMENDED,
           reasons: reasons
         };
       }

       // Пропуск в середине серии, которая нужна почти вся, запутает сильнее лишнего фильма
       if (!this.curated && this.gap(ref, target)) return {
         level: LEVEL.RECOMMENDED,
         reasons: [{
           code: 'gap'
         }]
       };
       return {
         level: LEVEL.NONE,
         reasons: [{
           code: 'universe'
         }]
       };
     };
     _proto.gap = function gap(ref, target) {
       var _this5 = this;
       var until = this.works[target].date || '9999';
       var kin = this.refs().filter(function (other) {
         return other !== ref && other !== target && _this5.sameLine(other, ref) && _this5.form(other) === 'full' && (_this5.works[other].date || '9999') < until;
       });
       var tied = kin.filter(function (other) {
         return _this5.characters(other, target).some(function (c) {
           return c.a < 5 && c.b < 15 || c.a < 15 && c.b < 5;
         });
       });
       return tied.length > 1 && tied.length >= kin.length * 0.6;
     };
     _proto.place = function place(ref) {
       var _this6 = this;
       if (!this.curated) return -1;
       if (!this.places) {
         this.places = {};
         this.curated.order.forEach(function (item, index) {
           _this6.places[item.split(':')[0]] = index;
         });
       }
       return this.places[ref] === undefined ? -1 : this.places[ref];
     };
     _proto.longestLine = function longestLine(ref) {
       var _this7 = this;
       return Math.max.apply(null, [0].concat(this.lines[ref].map(function (line) {
         return _this7.sizes[line];
       })));
     };
     _proto.hasParentSeries = function hasParentSeries(ref) {
       var _this8 = this;
       return this.refs().some(function (other) {
         var work = _this8.works[other];
         return work.type === 'tv' && work.animation && (work.date || '9999') < (_this8.works[ref].date || '') && _this8.characters(other, ref).some(function (c) {
           return c.a < 5 && c.b < 5;
         });
       });
     };
     _proto.characterReason = function characterReason(ref, target) {
       var names = this.characters(ref, target).slice(0, 3).map(function (c) {
         return c.name;
       });
       return names.length ? [{
         code: 'characters',
         names: names
       }] : [];
     }

     /** Сколько частей той же линии вышло между ref и target (1 — соседние). */;
     _proto.lineDistance = function lineDistance(ref, target) {
       var _this9 = this;
       var from = this.works[ref].date || '';
       var to = this.works[target].date || '9999';
       return 1 + this.refs().filter(function (other) {
         return other !== ref && other !== target && _this9.sameLine(other, target) && _this9.form(other) === 'full' && (_this9.works[other].date || '9999') > from && (_this9.works[other].date || '9999') < to;
       }).length;
     }

     /** Роль произведения во вселенной целиком, без привязки к конкретному фильму. */;
     _proto.standing = function standing(ref) {
       var _this0 = this;
       var item = this.items[ref];
       var form = this.form(ref);
       var work = this.works[ref];
       var proof = this.evidence(ref);
       var main = this.main();
       var out = function out(level, code) {
         return {
           level: level,
           reasons: [{
             code: code,
             text: item && item.n
           }],
           quality: proof.quality,
           sources: proof.sources,
           relation: _this0.relation(ref)
         };
       };
       if (item) {
         if (item.b) return out(LEVEL.ALTERNATE, 'branch');
         if (item.k === 'core') return out(LEVEL.REQUIRED, 'core');
         if (item.k === 'rec') return out(LEVEL.RECOMMENDED, 'context');
         if (item.k === 'opt') return out(LEVEL.OPTIONAL, 'extra');
       }
       if (form === 'short') return out(LEVEL.OPTIONAL, 'short');
       if (form === 'special') return out(LEVEL.OPTIONAL, 'special');
       if (ref !== main.ref && !this.sameLine(ref, main.ref) && !this.characters(ref, main.ref).length && !this.characters(main.ref, ref).length && recastLeads(work, main)) {
         var result = out(LEVEL.ALTERNATE, 'recast');
         result.relation = RELATION.ALTERNATE_TIMELINE;
         return result;
       }

       // Найдено автоматически поверх проверенного списка — не навязываем
       if (this.curated) return out(LEVEL.OPTIONAL, 'found');
       if (ref === main.ref || this.sameLine(ref, main.ref)) return out(LEVEL.REQUIRED, 'core');
       if (proof.quality === QUALITY.LOW) return out(LEVEL.OPTIONAL, 'universe');
       if (work.animation && !main.animation) return out(LEVEL.OPTIONAL, 'animated');
       return out(this.lines[ref].length || this.characters(ref, main.ref).length || work.type === 'tv' ? LEVEL.RECOMMENDED : LEVEL.OPTIONAL, 'universe');
     };
     return Universe;
   }();

   /**
    * Сборка вселенной вокруг произведения: кто участвует, откуда это известно, какие есть варианты.
    * Недоступный источник не ломает ответ, а превращается в предупреждение.
    */
   var HARD_LIMIT = 120;
   // Дольше списки зрителей не ждём: порядок покажем и без них, а ответ пригодится в следующий раз
   var PATIENCE = 9000;

   /** Сбой источника отмечаем, отсутствие записи (404) — нет: такого произведения просто больше не существует. */
   function note(error, warnings) {
     if (error.status !== 404 && warnings.indexOf('partial') < 0) warnings.push('partial');
     throw error;
   }
   var within = function within(promise, ms) {
     return Promise.race([promise, new Promise(function (done, fail) {
       return setTimeout(function () {
         return fail(new Error('slow'));
       }, ms);
     })]);
   };

   /** Какие круги произведений предложить зрителю. Первый используется по умолчанию. */
   function buildScopes(target, curated) {
     var scopes = [];

     // Кроссовер вроде «Чужого против Хищника» везде гость — тогда на равных все вселенные, где он записан
     var home = curated.filter(function (universe) {
       return !universe.items[target.ref].b;
     });
     var equal = home.length ? home : curated;
     curated.forEach(function (universe) {
       return scopes.push({
         id: 'c:' + universe.id,
         main: equal.indexOf(universe) >= 0,
         title: title(universe),
         size: Object.keys(universe.items).length
       });
     });
     if (target.collection) {
       if (!curated.length) scopes.push({
         id: 'r:' + target.ref,
         title: target.collection.name
       });
       scopes.push({
         id: 'k:' + target.collection.id,
         title: target.collection.name,
         collections: [target.collection.id]
       });
     }
     return scopes;
   }
   var sameDirector = function sameDirector(a, b) {
     return intersects(a.directors, b.directors);
   };

   /** Произведения с тем же названием: так находятся сериалы, приквелы и продолжения вне коллекций. */
   function byTitle(target) {
     var base = stem(target.original);
     if (base.length < 3) return Promise.resolve([]);
     return Promise.all([searchTyped('movie', base), searchTyped('tv', base)]).then(function (found) {
       var near = found[0].concat(found[1]).filter(function (item) {
         return item.ref !== target.ref && item.votes >= 10 && item.original.toLowerCase().indexOf(base) === 0;
       }).slice(0, 8);
       return pool(near, 4, function (item) {
         return work(item.type, item.id);
       });
     }).then(function (works) {
       return works.filter(function (work) {
         return work && (sharedCharacters(work, target).length || sameDirector(work, target));
       });
     });
   }

   /**
    * @param {{ref?:string, scope?:string}} request
    * @param {{onStep?:function(number, number), choose?:function(Array):Promise<string>}} hooks
    *   choose спрашивает зрителя, если произведение на равных входит в несколько вселенных
    */
   function resolve(request, hooks) {
     var onStep = hooks && hooks.onStep;
     var choose = hooks && hooks.choose;
     var warnings = [];
     var start = request.ref ? parseRef(request.ref) : null;
     // Группы Wikidata из старых версий плагина больше не открываются: собираем вселенную заново от произведения
     var wanted = /^q:/.test(request.scope || '') ? '' : request.scope;
     return ready().then(function () {
       return start ? work(start.type, start.id) : null;
     }).then(function (target) {
       var scopes = target ? buildScopes(target, find(target)) : [];
       var equal = scopes.filter(function (scope) {
         return scope.main;
       });
       var asked = !wanted && equal.length > 1 && choose ? choose(equal) : Promise.resolve(wanted);
       return asked.then(function (id) {
         var scope = id ? scopes.filter(function (item) {
           return item.id === id;
         })[0] || {
           id: id,
           title: ''
         } : scopes[0];
         if (!scope && !target) throw new Error('nothing to resolve');
         return expand(scope, target, warnings, onStep).then(function (universe) {
           return {
             target: target,
             scopes: scopes,
             scope: scope || null,
             universe: universe,
             warnings: warnings
           };
         });
       });
     });
   }
   function expand(scope, target, warnings, onStep) {
     var kind = scope ? scope.id.charAt(0) : '';
     var value = scope ? scope.id.slice(2) : '';
     var curated = kind === 'c' ? byId(value) : null;
     if (kind === 'c' && !curated) return Promise.reject(new Error('unknown universe ' + value));
     var collections = curated ? (curated.collections || []).slice() : kind === 'k' ? [value] : [];
     if (target && target.collection && !curated && kind !== 'k') collections.push(target.collection.id);
     var skip = curated ? curated.exclude || [] : [];
     var works = {};
     var info = {
       title: curated ? title(curated) : scope ? scope.title : '',
       overview: curated ? about(curated) : '',
       backdrop: ''
     };

     // Без списка серии нельзя обещать, что смотреть заранее нечего, поэтому сбой здесь виден зрителю
     var collectionOf = function collectionOf(id) {
       return collection(id).catch(function (error) {
         return note(error, warnings);
       });
     };
     var load = function load(refs) {
       var from = Object.keys(works).length;
       return pool(uniq(refs).filter(function (ref) {
         return !works[ref] && skip.indexOf(ref) < 0;
       }).slice(0, HARD_LIMIT), 6, function (ref) {
         var id = parseRef(ref);
         return work(id.type, id.id).catch(function (error) {
           return note(error, warnings);
         });
       }, function (done, all) {
         return onStep && onStep(from + done, from + all);
       }).then(function (list) {
         return list.filter(Boolean);
       });
     };
     var add = function add(list) {
       return list.forEach(function (work) {
         works[work.ref] = work;
       });
     };
     if (target) works[target.ref] = target;
     var lists = curated ? prepared(curated) : [];
     return pool(uniq(collections), 3, collectionOf).then(function (found) {
       var refs = curated ? Object.keys(curated.items).concat(newcomers(curated, lists)) : [];
       found.filter(Boolean).forEach(function (collection) {
         // Анонсы без даты в порядок просмотра не ставим
         refs = refs.concat(collection.parts.filter(function (part) {
           return part.date;
         }).map(function (part) {
           return part.ref;
         }));
         if (!info.title) info.title = collection.title;
         if (!info.overview) info.overview = collection.overview;
         if (!info.backdrop) info.backdrop = collection.backdrop;
       });
       return load(refs);
     }).then(add).then(function () {
       if (curated) return addCollections();
       var title = target && kind !== 'k' ? byTitle(target).catch(function (error) {
         report('resolve.title', error);
         return [];
       }) : Promise.resolve([]);
       return title.then(add).then(complete).then(askPeople).then(complete);
     }).then(function () {
       Object.keys(works).forEach(function (ref) {
         var listed = curated && curated.items[ref];
         var lost = !works[ref].date && !listed;
         if (!listed && !(target && target.ref === ref) && (lost || isJunkWork(works[ref]))) delete works[ref];
       });
       var universe = new Universe({
         id: scope ? scope.id : '',
         title: info.title,
         works: works,
         lists: lists,
         curated: curated
       });
       universe.overview = info.overview;
       universe.backdrop = info.backdrop || cover(works, target);
       return universe;
     });

     /** Части, вышедшие после правки базы, добираем из коллекций TMDB, где уже есть двое участников. */
     function addCollections() {
       var seen = {};
       Object.keys(works).forEach(function (ref) {
         var collection = works[ref].collection;
         // Гость из соседней вселенной не должен приводить за собой всю свою серию
         var guest = curated.items[ref] && curated.items[ref].b;
         if (collection && !guest) seen[collection.id] = (seen[collection.id] || 0) + 1;
       });
       var extra = Object.keys(seen).filter(function (id) {
         return seen[id] > 1 && collections.map(String).indexOf(id) < 0;
       }).slice(0, 8);
       return pool(extra, 4, collectionOf).then(function (found) {
         return load(found.filter(Boolean).reduce(function (refs, collection) {
           return refs.concat(collection.parts.filter(function (part) {
             return part.date;
           }).map(function (part) {
             return part.ref;
           }));
         }, []));
       }).then(add);
     }

     /** Если нашлась одна часть серии, нужна вся серия: порядок с пропусками хуже, чем никакого. */
     function complete() {
       var found = uniq(Object.keys(works).filter(function (ref) {
         return works[ref].collection && works[ref] !== target;
       }).map(function (ref) {
         return String(works[ref].collection.id);
       }));
       var extra = found.filter(function (id) {
         return collections.map(String).indexOf(id) < 0;
       }).slice(0, 6);
       extra.forEach(function (id) {
         return collections.push(id);
       });
       return pool(extra, 3, collectionOf).then(function (list) {
         return load(list.filter(Boolean).reduce(function (refs, collection) {
           return refs.concat(collection.parts.filter(function (part) {
             return part.date;
           }).map(function (part) {
             return part.ref;
           }));
         }, []));
       }).then(add);
     }

     /** Кого зрители ставят рядом с этими произведениями и в каком порядке. */
     function askPeople() {
       var family = Object.keys(works).map(function (ref) {
         return works[ref];
       });
       var name = commonName(family.map(function (work) {
         return work.original;
       }));
       var stems = uniq([info.title, name].concat(target ? [target.original, target.title] : []).map(stem)).filter(Boolean);

       // Короткометражки и анонсы лежат в случайных подборках. Из остальных к нужным спискам быстрее ведут редкие
       var full = family.filter(function (work) {
         return work.date && work.date <= today() && !(work.type === 'movie' && work.runtime < 60);
       });
       var seeds = (full.length ? full : family).sort(function (a, b) {
         return a.votes - b.votes;
       }).map(function (work) {
         return work.ref;
       });
       return within(gather(uniq((target ? [target.ref] : []).concat(seeds)), stems), PATIENCE).catch(function (error) {
         report('resolve.people', error);
         warnings.push('people');
         return [];
       }).then(function (found) {
         // Список о чём-то своём, где наши фильмы попались случайно, голоса не имеет
         lists = found.filter(function (list) {
           var own = list.order.filter(function (ref) {
             return works[ref];
           }).length;
           return own > 1 && own / list.order.length >= 0.5 || list.named && own >= Math.max(2, seeds.length / 2);
         });
         var votes$1 = votes(lists);
         var often = Object.keys(votes$1).filter(function (ref) {
           return !works[ref] && votes$1[ref] > 1;
         }).sort(function (a, b) {
           return votes$1[b] - votes$1[a];
         }).slice(0, 14);
         return load(often).then(function (candidates) {
           return candidates.forEach(function (work) {
             // Соседство — лишь повод проверить: нужны общие герои, общее название или согласие заметной доли зрителей
             var near = family.some(function (own) {
               return sharedCharacters(own, work).length;
             }) || name && mentions(work.original, name);
             if (near || votes$1[work.ref] > 2 && votes$1[work.ref] >= lists.length * 0.4) works[work.ref] = work;
           });
         });
       });
     }
   }

   /** Новинки, которых ещё нет в базе, но которые зрители уже внесли в свои списки. */
   function newcomers(curated, lists) {
     var votes$1 = votes(lists);
     var need = Math.max(3, lists.length * 0.3);
     return Object.keys(votes$1).filter(function (ref) {
       return !curated.items[ref] && votes$1[ref] >= need;
     });
   }

   /** Фон вселенной — кадр самого известного произведения. */
   function cover(works, target) {
     if (target && target.backdrop) return target.backdrop;
     var list = Object.keys(works).map(function (ref) {
       return works[ref];
     }).filter(function (work) {
       return work.backdrop;
     });
     list.sort(function (a, b) {
       return b.votes - a.votes || byDate(a.date, b.date);
     });
     return list.length ? list[0].backdrop : '';
   }

   /** Общий порядок из многих: в каждой паре произведений побеждает тот, кого большинство ставит раньше. */

   // Голос базы чуть слабее человеческого: один несогласный зритель её перевешивает, при равенстве она решает спор
   var BASE = 0.9;
   var RELEASE = 0.05;
   function places(order) {
     var out = {};
     order.forEach(function (ref, index) {
       if (out[ref] === undefined) out[ref] = index;
     });
     return out;
   }

   /** Доля пар, стоящих не в порядке выхода: 0 — порядок выхода, около половины — как попало, 1 — задом наперёд. */
   function disorder(order, dateOf) {
     var pairs = 0;
     var wrong = 0;
     for (var i = 0; i < order.length; i++) for (var j = i + 1; j < order.length; j++) {
       var side = byDate(dateOf(order[i]), dateOf(order[j]));
       if (!side) continue;
       pairs++;
       if (side > 0) wrong++;
     }
     return pairs ? wrong / pairs : 0;
   }

   /** Доля пар, которые оба порядка ставят одинаково. null — слишком мало общего, чтобы судить. */
   function agreement(first, second) {
     var map = places(second);
     var common = uniq(first.filter(function (ref) {
       return map[ref] !== undefined;
     }));
     if (common.length < 3) return null;
     var same = 0;
     var all = 0;
     for (var i = 0; i < common.length; i++) for (var j = i + 1; j < common.length; j++) {
       all++;
       if (map[common[i]] < map[common[j]]) same++;
     }
     return same / all;
   }

   /** Убрать небрежные списки: те, что заметно чаще прочих спорят с остальными. */
   function trusted(lists, base) {
     if (lists.length < 2) return lists;
     var others = lists.map(function (list) {
       return list.order;
     }).concat(base.length > 2 ? [base] : []);
     var marks = lists.map(function (list) {
       var all = others.filter(function (order) {
         return order !== list.order;
       }).map(function (order) {
         return agreement(list.order, order);
       }).filter(function (value) {
         return value !== null;
       });
       return all.length ? all.reduce(function (sum, value) {
         return sum + value;
       }, 0) / all.length : 1;
     });
     var best = Math.max.apply(null, marks);
     return lists.filter(function (list, index) {
       return marks[index] >= best - 0.08;
     });
   }

   /** Какие списки годятся для этого вида порядка. */
   function suitable(lists, refs, dateOf, chrono, base) {
     var own = lists.map(function (list) {
       return {
         id: list.id,
         chrono: list.chrono,
         order: list.order.filter(function (ref) {
           return refs.indexOf(ref) >= 0;
         })
       };
     }).filter(function (list) {
       return list.order.length > 1;
     });

     // Неподписанный список, далёкий от порядка выхода, — просто набор, а не порядок
     if (!chrono) return trusted(own.filter(function (list) {
       return !list.chrono && disorder(list.order, dateOf) <= 0.25;
     }), base || []);

     // Почти зеркальный порядок — это список «от новых к старым», а не хронология
     var labelled = own.filter(function (list) {
       return list.chrono && !(list.order.length > 2 && disorder(list.order, dateOf) > 0.8);
     });
     // «Хронологией» нередко подписывают порядок выхода. Если кто-то расставил события иначе, слушаем их
     var real = labelled.filter(function (list) {
       return disorder(list.order, dateOf) > 0;
     });
     return trusted(real.length ? real : labelled, base || []);
   }

   /**
    * Ищем расстановку, которая спорит с наименьшим числом голосов: начинаем с порядка базы или выхода
    * и переставляем по одному произведению, пока это уменьшает число недовольных.
    * @param {string[]} refs что расставить
    * @param {Array<{order:string[]}>} lists порядки людей
    * @param {string[]} base порядок из базы, может быть пустым
    */
   function consensus(refs, lists, base, dateOf) {
     var maps = lists.map(function (list) {
       return places(list.order);
     });
     var own = places(base || []);
     var size = refs.length;
     // Сколько голосов за то, чтобы i стояло раньше j, минус голоса против
     var lead = refs.map(function () {
       return new Array(size);
     });
     for (var i = 0; i < size; i++) {
       var _loop = function _loop() {
         var a = refs[i];
         var b = refs[j];
         var sum = 0;
         maps.forEach(function (map) {
           if (map[a] !== undefined && map[b] !== undefined) sum += map[a] < map[b] ? 1 : -1;
         });
         if (own[a] !== undefined && own[b] !== undefined) sum += own[a] < own[b] ? BASE : -BASE;
         sum -= byDate(dateOf(a), dateOf(b)) * RELEASE;
         lead[i][j] = sum;
         lead[j][i] = -sum;
       };
       for (var j = i + 1; j < size; j++) {
         _loop();
       }
     }
     var order = refs.map(function (ref, index) {
       return index;
     }).sort(function (x, y) {
       var a = own[refs[x]];
       var b = own[refs[y]];
       if (a !== undefined && b !== undefined) return a - b;
       return byDate(dateOf(refs[x]), dateOf(refs[y])) || x - y;
     });
     for (var pass = 0, moved = true; moved && pass < 30; pass++) {
       moved = false;
       for (var from = 0; from < size; from++) {
         var item = order[from];
         var gain = 0;
         var best = 0.0001;
         var to = from;
         for (var _i = from - 1; _i >= 0; _i--) {
           gain += lead[item][order[_i]];
           if (gain > best) {
             best = gain;
             to = _i;
           }
         }
         gain = 0;
         for (var _i2 = from + 1; _i2 < size; _i2++) {
           gain += lead[order[_i2]][item];
           if (gain > best) {
             best = gain;
             to = _i2;
           }
         }
         if (to !== from) {
           order.splice(from, 1);
           order.splice(to, 0, item);
           moved = true;
         }
       }
     }
     return order.map(function (index) {
       return refs[index];
     });
   }

   /** Watch Order Generator: три порядка просмотра и подбор «что посмотреть до». */
   var byRelease = function byRelease(universe, refs) {
     return refs.slice().sort(function (a, b) {
       return byDate(universe.works[a].date, universe.works[b].date) || (a < b ? -1 : 1);
     });
   };
   var entry = function entry(ref, from, to) {
     return {
       ref: ref,
       from: from || 0,
       to: to || 0
     };
   };

   /** Порядок выхода. Сериал делится на сезоны там, где между ними вышло что-то ещё. */
   function releaseOrder(universe, refs) {
     var flat = [];
     refs.forEach(function (ref) {
       var work = universe.works[ref];
       var seasons = work.type === 'tv' ? work.seasons.filter(function (s) {
         return s.date;
       }) : [];
       if (seasons.length < 2) flat.push({
         ref: ref,
         from: 0,
         to: 0,
         date: work.date
       });else seasons.forEach(function (season) {
         return flat.push({
           ref: ref,
           from: season.n,
           to: season.n,
           date: season.date
         });
       });
     });
     flat.sort(function (a, b) {
       return byDate(a.date, b.date) || (a.ref < b.ref ? -1 : a.ref > b.ref ? 1 : a.from - b.from);
     });
     var merged = [];
     var pieces = {};
     flat.forEach(function (item) {
       var last = merged[merged.length - 1];
       if (last && last.ref === item.ref && item.from) last.to = item.to;else {
         merged.push(entry(item.ref, item.from, item.to));
         pieces[item.ref] = (pieces[item.ref] || 0) + 1;
       }
     });

     // Сериал одним куском показываем без номеров сезонов
     merged.forEach(function (item) {
       if (pieces[item.ref] === 1) item.from = item.to = 0;
     });
     return merged;
   }

   /** Вставить произведения, которых нет в готовом порядке, на место по дате выхода. */
   function insertByRelease(universe, ordered, rest) {
     var out = ordered.slice();
     var date = function date(ref) {
       return universe.works[ref].date || '9999-99-99';
     };
     byRelease(universe, rest).forEach(function (ref) {
       var place = -1;
       out.forEach(function (item, index) {
         if (date(item.ref) <= date(ref)) place = index;
       });
       // Найденное сверх проверенного списка не должно становиться первым шагом
       out.splice(place < 0 ? out.length : place + 1, 0, entry(ref));
     });
     return out;
   }

   /** Вернуть сериалам деление на сезоны, если оно записано в базе: зрители ставят сериал в список целиком. */
   function withSeasons(refs, entries) {
     var out = refs.map(function (ref) {
       return entry(ref);
     });
     var last = {};
     entries.forEach(function (item, index) {
       if (!item.from || refs.indexOf(item.ref) < 0) return;
       var spot = function spot(ref, from) {
         return out.map(function (other) {
           return other.ref === ref && (from === undefined || other.from === from);
         }).lastIndexOf(true);
       };
       if (!last[item.ref]) {
         last[item.ref] = item.from;
         var first = out[spot(item.ref)];
         first.from = item.from;
         first.to = item.to;
         return;
       }

       // Следующий кусок ставим после того, что стоит перед ним в базе, но не раньше предыдущего куска
       var before = index - 1;
       while (before >= 0 && (entries[before].ref === item.ref || spot(entries[before].ref) < 0)) before--;
       var place = Math.max(spot(item.ref, last[item.ref]), before < 0 ? -1 : spot(entries[before].ref));
       out.splice(place + 1, 0, entry(item.ref, item.from, item.to));
       last[item.ref] = item.from;
     });
     return out;
   }

   /** Порядок большинства зрителей. Возвращает null, если подходящих списков нет. */
   function byPeople(universe, refs, entries, chrono) {
     var dateOf = function dateOf(ref) {
       return universe.works[ref].date;
     };
     var base = uniq(entries.map(function (item) {
       return item.ref;
     })).filter(function (ref) {
       return refs.indexOf(ref) >= 0;
     });
     var lists = suitable(universe.lists, refs, dateOf, chrono, base);
     if (!lists.length) return null;

     // Место в хронологии есть лишь у того, что туда поставил человек или база
     var known = chrono ? refs.filter(function (ref) {
       return base.indexOf(ref) >= 0 || lists.some(function (list) {
         return list.order.indexOf(ref) >= 0;
       });
     }) : refs;
     // Хронология пары фильмов из большой серии ничего не говорит о серии
     if (known.length < refs.length / 2) return null;
     return {
       list: withSeasons(consensus(known, lists, base, dateOf), entries),
       exact: true,
       people: lists.length,
       unplaced: refs.filter(function (ref) {
         return known.indexOf(ref) < 0;
       })
     };
   }
   var entriesOf = function entriesOf(universe, name) {
     return universe.curated ? universe.curated[name].map(parseEntry) : [];
   };

   /** @returns {{list:Array, exact:boolean, unplaced:Array, people:number}} */
   function recommendedOrder(universe, refs) {
     var entries = entriesOf(universe, 'order');
     var people = byPeople(universe, refs, entries, false);
     if (people) return people;
     var known = entries.filter(function (item) {
       return refs.indexOf(item.ref) >= 0;
     });
     var names = known.map(function (item) {
       return item.ref;
     });
     // Порядок выхода не раскрывает будущих событий: приквелы сняты для тех, кто видел оригинал
     var list = known.length ? insertByRelease(universe, known, refs.filter(function (ref) {
       return names.indexOf(ref) < 0;
     })) : byRelease(universe, refs).map(function (ref) {
       return entry(ref);
     });
     return {
       list: list,
       exact: true,
       people: 0,
       unplaced: []
     };
   }

   /** @returns {{list:Array, exact:boolean, unplaced:Array, people:number}} */
   function chronologicalOrder(universe, refs) {
     var entries = entriesOf(universe, 'chrono');
     var people = byPeople(universe, refs, entries, true);
     if (people) return people;
     if (universe.curated) {
       var known = entries.filter(function (item) {
         return refs.indexOf(item.ref) >= 0;
       });
       var names = known.map(function (item) {
         return item.ref;
       });
       return {
         list: known,
         exact: true,
         people: 0,
         unplaced: refs.filter(function (ref) {
           return names.indexOf(ref) < 0;
         })
       };
     }

     // Никто не составил хронологию. Известно лишь, что приквелы идут раньше своей линии.
     var out = [];
     var moved = false;
     recommendedOrder(universe, refs).list.forEach(function (item) {
       if (!universe.prequel(item.ref)) return out.push(item);
       var place = -1;
       out.forEach(function (other, index) {
         if (place < 0 && !universe.prequel(other.ref) && (universe.sameLine(other.ref, item.ref) || universe.characters(other.ref, item.ref).length)) place = index;
       });
       if (place < 0) return out.push(item);
       moved = true;
       out.splice(place, 0, item);
     });
     return {
       list: out,
       exact: false,
       moved: moved,
       people: 0,
       unplaced: []
     };
   }
   function orderBy(universe, refs, mode) {
     if (mode === 'release') return {
       list: releaseOrder(universe, refs),
       exact: true,
       people: 0,
       unplaced: []
     };
     if (mode === 'chrono') return chronologicalOrder(universe, refs);
     return recommendedOrder(universe, refs);
   }
   function allowed(universe, ref, level, filters) {
     var form = universe.form(ref);
     var work = universe.works[ref];
     var main = universe.main();
     if (form === 'short' && !filters.shorts) return false;
     if (form === 'special' && !filters.specials) return false;
     if (level === LEVEL.OPTIONAL && !filters.optional) return false;
     if (work.animation && !main.animation && !filters.animation) return false;
     return true;
   }

   /** Вышло ли произведение раньше целевого. Сериалы, начавшиеся раньше, тоже подходят. */
   function earlier(universe, ref, target) {
     var needs = universe.curated && universe.curated.needs[target];
     if (needs && ['req', 'rec', 'opt'].some(function (k) {
       return (needs[k] || []).indexOf(ref) >= 0;
     })) return true;
     if (universe.place(ref) >= 0 && universe.place(target) >= 0) return universe.place(ref) < universe.place(target);
     var a = universe.works[ref].date;
     return Boolean(a) && byDate(a, universe.works[target].date) < 0;
   }

   /**
    * Собрать готовый список.
    * @param {Universe} universe
    * @param {{target:string, before:boolean, mode:string, filters:object, onlyRequired:boolean, own:string[]}} options
    *   own — порядок одного зрителя: показываем его как есть, без своих правок
    */
   function compose(universe, options) {
     var target = options.target;
     var before = Boolean(options.before && target);
     var filters = options.filters;
     var verdict = {};
     var main = [];
     var alternate = [];
     var now = today();
     var filtered = 0;
     if (options.own) return single(universe, options, before);
     universe.refs().forEach(function (ref) {
       if (before && ref === target) return;
       var info = before ? universe.need(ref, target) : universe.standing(ref);
       verdict[ref] = info;
       if (before && info.level !== LEVEL.ALTERNATE && (info.level === LEVEL.NONE || !earlier(universe, ref, target))) return;
       // Для ответа «что до» альтернативные версии нужны, только если они уже вышли
       if (before && info.level === LEVEL.ALTERNATE && !earlier(universe, ref, target)) return;
       // Гость из соседней вселенной — не другая версия этой истории
       if (before && info.level === LEVEL.ALTERNATE && info.relation === RELATION.CROSSOVER) return;
       if (ref !== target && !allowed(universe, ref, info.level, filters)) return filtered++;
       if (info.level === LEVEL.ALTERNATE) return alternate.push(ref);
       if (options.onlyRequired && info.level !== LEVEL.REQUIRED && ref !== target) return filtered++;
       main.push(ref);
     });
     var ordered = orderBy(universe, main, options.mode);
     var dress = function dress(item) {
       return dressed(universe, item, verdict[item.ref], now);
     };
     var sequence = ordered.list.map(dress);
     return {
       sequence: sequence,
       alternate: byRelease(universe, alternate).map(function (ref) {
         return dress(entry(ref));
       }),
       unplaced: byRelease(universe, ordered.unplaced).map(function (ref) {
         return dress(entry(ref));
       }),
       chronoExact: ordered.exact,
       chronoMoved: Boolean(ordered.moved),
       people: ordered.people,
       filtered: filtered,
       counts: count(sequence)
     };
   }
   function dressed(universe, item, info, now) {
     var work = universe.works[item.ref];
     return {
       ref: item.ref,
       from: item.from,
       to: item.to,
       work: work,
       level: info.level,
       relation: info.relation,
       reasons: info.reasons,
       quality: info.quality,
       sources: info.sources,
       votes: universe.votes[item.ref] || 0,
       released: Boolean(work.date) && work.date <= now
     };
   }

   /** Список одного зрителя. Перед фильмом — всё, что автор поставил раньше него. */
   function single(universe, options, before) {
     var now = today();
     var stop = before ? options.own.indexOf(options.target) : -1;
     var refs = (stop < 0 ? options.own : options.own.slice(0, stop)).filter(function (ref) {
       return universe.works[ref] && !(before && ref === options.target);
     });
     var filtered = 0;
     var sequence = refs.map(function (ref) {
       var info = before ? universe.need(ref, options.target) : universe.standing(ref);
       // Автор списка счёл это нужным, даже если база думает иначе
       if (info.level === LEVEL.NONE || info.level === LEVEL.ALTERNATE) info.level = LEVEL.OPTIONAL;
       return dressed(universe, entry(ref), info, now);
     }).filter(function (item) {
       if (allowed(universe, item.ref, item.level, options.filters) && !(options.onlyRequired && item.level !== LEVEL.REQUIRED)) return true;
       filtered++;
       return false;
     });
     return {
       sequence: sequence,
       alternate: [],
       unplaced: [],
       chronoExact: true,
       chronoMoved: false,
       people: 1,
       filtered: filtered,
       counts: count(sequence)
     };
   }
   function count(sequence) {
     var seen = {};
     var out = {
       required: 0,
       recommended: 0,
       optional: 0,
       movies: 0,
       tv: 0,
       total: 0,
       runtime: 0,
       lowQuality: 0
     };
     sequence.forEach(function (item) {
       if (seen[item.ref]) return;
       seen[item.ref] = true;
       out.total++;
       out[item.work.type === 'tv' ? 'tv' : 'movies']++;
       out.runtime += item.work.runtime;
       if (item.level === LEVEL.REQUIRED) out.required++;else if (item.level === LEVEL.RECOMMENDED) out.recommended++;else out.optional++;
       if (item.quality === QUALITY.LOW) out.lowQuality++;
     });
     return out;
   }

   var MODES = ['recommended', 'release', 'chrono'];
   var Guide = /*#__PURE__*/function (_Screen) {
     function Guide() {
       return _Screen.apply(this, arguments) || this;
     }
     _inheritsLoose(Guide, _Screen);
     var _proto = Guide.prototype;
     _proto.build = function build() {
       this.before = Boolean(this.object.before && this.object.ref);
       this.mode = '';
       this.onlyRequired = false;
       this.view = 'list';
       // Порядок одного зрителя, если его выбрали вместо общего
       this.own = null;
       this.load();
     };
     _proto.load = function load() {
       var _this = this;
       var step = this.loading();
       this.data = null;
       resolve({
         ref: this.object.ref,
         scope: this.object.scope
       }, {
         onStep: step,
         choose: function choose(scopes) {
           return _this.askScope(scopes);
         }
       }).then(function (data) {
         if (_this.gone) return;
         _this.data = data;
         _this.object.scope = data.scope ? data.scope.id : '';
         _this.draw();
       }).catch(function (error) {
         return _this.failed(error, function () {
           return _this.load();
         });
       });
     }

     /** Произведение на равных входит в несколько вселенных: решает зритель. */;
     _proto.askScope = function askScope(scopes) {
       var _this2 = this;
       return new Promise(function (done) {
         var active = Lampa.Activity.active();
         if (_this2.gone || !active || active.activity !== _this2.activity) return done(scopes[0].id);
         choose(t('choose_scope'), scopes.map(function (scope) {
           return {
             title: scope.title,
             subtitle: plural('n_works', scope.size),
             id: scope.id
           };
         }), function (item) {
           return done(item.id);
         }, function () {
           return done(scopes[0].id);
         });
       });
     }

     /* ---------- данные ---------- */

     /** Всё, от чего зависит состав списка. Меняется в настройках, пока экран открыт. */;
     _proto.stamp = function stamp() {
       return JSON.stringify([filters(), get('mode'), get('spoilers'), get('auto')]);
     };
     _proto.wake = function wake() {
       if (!this.data) return;
       if (this.stamped !== this.stamp()) this.draw();else this.refresh();
     };
     _proto.order = function order() {
       return this.mode || (MODES.indexOf(get('mode')) >= 0 ? get('mode') : MODES[0]);
     };
     _proto.count = function count() {
       var _this3 = this;
       this.marks = lampaMarks();
       this.states = {};
       var works = this.data.universe.works;
       this.list.sequence.concat(this.list.alternate, this.list.unplaced).forEach(function (item) {
         _this3.states[item.ref] = status(works[item.ref], _this3.marks);
       });
       if (this.data.target) this.states[this.data.target.ref] = status(this.data.target, this.marks);
       this.total = summary(this.list.sequence, this.states);
     }

     /* ---------- отрисовка ---------- */;
     _proto.draw = function draw() {
       var _this4 = this;
       var data = this.data;
       var target = data.target;
       this.stamped = this.stamp();
       this.list = compose(data.universe, {
         target: target ? target.ref : '',
         before: this.before,
         mode: this.order(),
         filters: filters(),
         onlyRequired: this.onlyRequired,
         own: this.own && this.own.order
       });
       this.rows = [];
       this.count();
       this.clearRails();
       this.last = null;
       empty$1(this.body);
       this.hero = el('div', 'wo-hero');
       put(this.body, this.hero);
       this.drawHero();
       var listed = this.list.sequence.length > 0;
       if (listed || this.onlyRequired || this.own) put(this.body, this.drawModes());
       if (listed) put(this.body, el('div', 'wo-origin', this.origin()));
       this.warnings().forEach(function (text) {
         return put(_this4.body, el('div', 'wo-warning', text));
       });
       if (listed) {
         put(this.body, this.view === 'timeline' ? buildTimeline(this) : this.drawList());
         this.drawExtra('section_unplaced', this.list.unplaced);
       }
       this.drawExtra('section_other', this.list.alternate);
       this.visit();
       this.refocus();
       this.background();
     };
     _proto.background = function background() {
       var work = this.data.target || this.data.universe.main();
       var active = Lampa.Activity.active();
       if (work && work.poster && active && active.activity === this.activity && Lampa.Background) Lampa.Background.immediately(Lampa.TMDB.image('t/p/w200' + work.poster));
     };
     _proto.title = function title() {
       return this.before ? this.data.target.title : this.data.universe.title || this.data.target && this.data.target.title || t('button');
     };
     _proto.lead = function lead() {
       var list = this.list;
       var c = list.counts;
       var time = c.runtime ? t('about_time', {
         time: duration(c.runtime)
       }) : '';
       if (!list.sequence.length) {
         if (list.filtered) return t('lead_filtered');
         var lonely = this.data.universe.refs().length < 2;
         // Неполные данные не дают права обещать, что смотреть ничего не нужно
         if (this.data.warnings.indexOf('partial') >= 0 || lonely && this.data.warnings.length) return t('lead_unknown');
         return t(lonely && !this.data.scopes.length ? 'lead_standalone' : 'lead_start');
       }
       if (!this.before) return t('lead_universe', {
         list: [c.movies && plural('n_movies', c.movies), c.tv && plural('n_tv', c.tv)].filter(Boolean).join(', '),
         time: time
       });
       if (this.total.all && this.total.done === this.total.all) return t('lead_done');
       var parts = [c.required && plural('n_required', c.required), c.recommended && plural('n_recommended', c.recommended), c.optional && plural('n_optional', c.optional)].filter(Boolean);
       return t(c.required ? 'lead_before' : 'lead_before_only', {
         list: parts.join(', '),
         time: time
       });
     };
     _proto.drawHero = function drawHero() {
       var data = this.data;
       var target = data.target;
       var universe = data.universe;
       var total = this.total;
       var hero = empty$1(this.hero);
       var backdrop = this.before && target.backdrop || universe.backdrop;
       var about = !this.before && universe.overview;

       // Кадр не перегружаем при каждой смене режима, иначе он мигает
       if (!this.art || this.artPath !== backdrop) {
         this.art = el('div', 'wo-hero__art');
         this.artPath = backdrop;
         if (backdrop) load(this.art, backdrop, 'w1280');
       }
       var facts = this.before ? [t(target.type), yearOf(target.date), universe.refs().length > 1 && universe.title !== target.title && universe.title] : [plural('n_works', this.list.counts.total), this.list.alternate.length > 0 && t('more_branches', {
         n: this.list.alternate.length
       })];
       put(hero, [this.art, el('div', 'wo-hero__title', this.title()), el('div', 'wo-hero__facts', facts.filter(Boolean).join(' · ')), el('div', 'wo-hero__lead', this.lead()), about && el('div', 'wo-hero__about', about)]);
       if (total.all) {
         var left = [total.movies && plural('n_movies', total.movies), total.tv && plural('n_tv', total.tv)].filter(Boolean).join(', ');
         var bar = el('div', 'wo-progress__fill');
         bar.style.width = total.percent + '%';
         put(hero, el('div', 'wo-progress', [el('div', 'wo-progress__bar', bar), el('div', 'wo-progress__text', total.percent + ' % · ' + t('progress', {
           done: total.done,
           all: total.all
         }) + (left ? ', ' + t('progress_left', {
           list: left,
           time: duration(total.runtime)
         }) : ''))]));
       }
       put(hero, el('div', 'wo-actions', this.actions()));
     };
     _proto.actions = function actions() {
       var _this5 = this;
       var data = this.data;
       var target = data.target;
       var next = this.total.next;
       var many = data.universe.refs().length > 1;
       var top = {
         anchor: this.hero};
       var make = function make(name, text, key, enter, primary) {
         return _this5.button(name, text, {
           key: key,
           enter: enter,
           primary: primary,
           anchor: top.anchor,
           top: true
         });
       };
       var buttons = [];
       if (next) buttons.push(make('play', t('act_next', {
         title: next.work.title
       }), 'next', function () {
         return openCard(next.work);
       }, true));else if (target) buttons.push(make('play', t('act_watch', {
         title: target.title
       }), 'next', function () {
         return openCard(target);
       }, true));
       if (data.warnings.length) buttons.push(make('retry', t('act_retry'), 'retry', function () {
         return _this5.load();
       }));
       if (target && many) buttons.push(this.before ? make('all', t('act_whole'), 'scope', function () {
         return _this5.turn({
           before: false
         });
       }) : make('before', t('before_title', {
         title: target.title
       }), 'scope', function () {
         return _this5.turn({
           before: true
         });
       }));
       if (this.list.sequence.length > 1) buttons.push(this.view === 'timeline' ? make('list', t('act_list'), 'view', function () {
         return _this5.turn({
           view: 'list'
         });
       }) : make('timeline', t('act_timeline'), 'view', function () {
         return _this5.turn({
           view: 'timeline'
         });
       }));
       if (data.universe.lists.length) buttons.push(make('people', t('act_people'), 'people', function () {
         return _this5.choosePeople();
       }));
       buttons.push(make('more', t('act_more'), 'more', function () {
         return _this5.more();
       }));
       return buttons;
     };
     _proto.turn = function turn(change) {
       for (var name in change) this[name] = change[name];
       this.object.before = this.before;
       this.draw();
     };
     _proto.drawModes = function drawModes() {
       var _this6 = this;
       var row = el('div', 'wo-modes');
       var group = el('div', 'wo-segment');
       MODES.forEach(function (mode) {
         return put(group, _this6.selectable(el('div', 'wo-segment__item' + (mode === _this6.order() && !_this6.own ? ' is-active' : ''), t('mode_' + mode)), {
           key: 'mode:' + mode,
           anchor: _this6.hero,
           top: true,
           enter: function enter() {
             if (mode !== _this6.order() || _this6.own) _this6.turn({
               mode: mode,
               own: null
             });
           }
         }));
       });
       put(row, group);
       put(row, this.selectable(el('div', 'wo-toggle' + (this.onlyRequired ? ' is-active' : ''), [el('span', 'wo-toggle__box'), t('act_required')]), {
         key: 'required',
         anchor: this.hero,
         top: true,
         enter: function enter() {
           return _this6.turn({
             onlyRequired: !_this6.onlyRequired
           });
         }
       }));
       return row;
     };
     _proto.warnings = function warnings() {
       var names = this.data.warnings;
       var out = [];
       if (names.indexOf('people') >= 0) out.push(t('warn_people'));
       if (names.indexOf('partial') >= 0) out.push(t('warn_partial'));
       if (!this.own && this.order() === 'chrono' && !this.list.chronoExact && this.list.sequence.length > 1) out.push(t(this.list.chronoMoved ? 'warn_chrono' : 'warn_chrono_none'));
       return out;
     }

     /** Одна строка о том, кто составил этот порядок. */;
     _proto.origin = function origin() {
       if (this.own) return t('by_one', {
         title: this.own.title
       });
       if (this.order() === 'release') return '';
       if (this.list.people) return plural('by_people', this.list.people);
       if (this.data.universe.curated) return t('by_base');
       return this.order() === 'chrono' ? '' : t('by_release');
     }

     /** Показать порядок конкретного человека или вернуться к общему. */;
     _proto.choosePeople = function choosePeople() {
       var _this7 = this;
       var lists = this.data.universe.lists;
       pool(lists, 6, function (list) {
         return listName(list.id);
       }).then(function (found) {
         if (_this7.gone) return;
         var items = [{
           title: t('people_common'),
           selected: !_this7.own,
           run: function run() {
             return _this7.turn({
               own: null
             });
           }
         }];
         lists.forEach(function (list, index) {
           var known = found[index];
           if (!known || !known.name) return;
           items.push({
             title: known.name,
             subtitle: [plural('n_works', known.size), list.chrono && t('people_chrono')].filter(Boolean).join(' · '),
             selected: Boolean(_this7.own && _this7.own.id === list.id),
             run: function run() {
               return _this7.turn({
                 own: {
                   id: list.id,
                   title: known.name,
                   order: list.order
                 }
               });
             }
           });
         });
         if (items.length < 2) return notify(t('warn_people'));
         choose(t('act_people'), items, function (item) {
           return item.run();
         });
       });
     };
     _proto.drawList = function drawList() {
       var _this8 = this;
       var box = el('div', 'wo-list');
       this.list.sequence.forEach(function (item, index) {
         return put(box, _this8.row(item, index + 1));
       });
       if (this.before) put(box, this.finale());
       return box;
     };
     _proto.row = function row(item, number) {
       var _this9 = this;
       var work = item.work;
       var key = item.ref + ':' + item.from;
       var here = !this.before && this.data.target && this.data.target.ref === item.ref;
       var row = el('div', 'wo-row wo-level-' + item.level);
       var status = el('div', 'wo-row__status');
       var text = get('spoilers') && work.overview;
       var main = el('div', 'wo-row__main', [picture(work.poster, 'w200', 'wo-row__poster', work.title), el('div', 'wo-row__text', [el('div', 'wo-row__title', [work.title, seasons(item) && el('span', 'wo-row__seasons', seasons(item)), here && el('span', 'wo-row__here', t('here'))]), el('div', 'wo-row__meta', [el('span', 'wo-level', t('level_' + item.level)), facts(item)]), el('div', 'wo-row__why', reason(item)), text && el('div', 'wo-row__about', text), el('div', 'wo-row__proof', evidence(item))])]);
       this.selectable(main, {
         key: 'row:' + key,
         anchor: row,
         enter: function enter() {
           return openCard(work);
         },
         long: function long() {
           return _this9.menu(item);
         }
       });
       this.selectable(status, {
         key: 'status:' + key,
         anchor: row,
         enter: function enter() {
           return _this9.askStatus(work);
         },
         long: function long() {
           return _this9.menu(item);
         }
       });
       put(row, [el('div', 'wo-row__number', number), el('div', 'wo-row__thread', el('div', 'wo-row__node')), main, status]);
       this.watchMark(row, status, item, true);
       return row;
     }

     /** Связать элемент с отметкой, чтобы менять её на месте, не перерисовывая экран. */;
     _proto.watchMark = function watchMark(element, box, item, full) {
       var _this0 = this;
       var update = function update() {
         var state = _this0.states[item.ref];
         STATUS_CLASSES.forEach(function (name) {
           return element.classList.remove(name);
         });
         element.classList.add('is-' + state.status);
         empty$1(box);
         put(box, icon(state.status));
         if (full) put(box, el('span', 'wo-row__label', t('status_' + state.status)));
       };
       this.rows.push(update);
       update();
     };
     _proto.finale = function finale() {
       var target = this.data.target;
       var main = el('div', 'wo-row__main', [picture(target.poster, 'w200', 'wo-row__poster', target.title), el('div', 'wo-row__text', [el('div', 'wo-row__why', t('now_target')), el('div', 'wo-row__title', target.title), el('div', 'wo-row__meta', [t(target.type), yearOf(target.date)].filter(Boolean).join(' · '))])]);
       var row = el('div', 'wo-row wo-row--final', [el('div', 'wo-row__number', icon('play')), el('div', 'wo-row__thread', el('div', 'wo-row__node')), main]);
       this.selectable(main, {
         key: 'final',
         anchor: row,
         enter: function enter() {
           return openCard(target);
         }
       });
       return row;
     };
     _proto.drawExtra = function drawExtra(title, items) {
       var _this1 = this;
       if (!items.length) return;
       put(this.body, this.rail(t(title), items, function (item, rail, block) {
         var card = _this1.posterCard(item.work, {
           key: title + ':' + item.ref,
           rail: rail,
           anchor: block,
           note: [t(item.work.type), yearOf(item.work.date), item.relation && t('rel_' + item.relation)].filter(Boolean).join(' · '),
           enter: function enter() {
             return openCard(item.work);
           },
           long: function long() {
             return _this1.menu(item);
           }
         });
         var mark = el('div', 'wo-poster__mark');
         card.firstChild.appendChild(mark);
         _this1.watchMark(card, mark, item);
         return card;
       }));
     }

     /* ---------- отметки ---------- */;
     _proto.refresh = function refresh() {
       var before = JSON.stringify(this.states);
       this.count();
       if (JSON.stringify(this.states) === before) return;
       this.rows.forEach(function (update) {
         return update();
       });
       this.drawHero();
       this.visit();
     };
     _proto.mark = function mark(refs, status) {
       refs.forEach(function (ref) {
         return set(ref, status);
       });
       this.refresh();
       this.refocus();
     };
     _proto.statusItems = function statusItems(ref) {
       var _this10 = this;
       return STATUSES.map(function (status) {
         return {
           title: t('status_' + status),
           subtitle: _this10.states[ref].status === status && _this10.states[ref].auto ? t('status_auto') : '',
           status: status,
           selected: _this10.states[ref].status === status,
           picked: _this10.states[ref].status === status
         };
       });
     };
     _proto.askStatus = function askStatus(work) {
       var _this11 = this;
       choose(work.title, this.statusItems(work.ref), function (item) {
         return _this11.mark([work.ref], item.status);
       });
     };
     _proto.menu = function menu(item) {
       var _this12 = this;
       var work = item.work;
       var index = this.list.sequence.indexOf(item);
       var earlier = this.list.sequence.slice(0, Math.max(index, 0)).map(function (other) {
         return other.ref;
       }).filter(function (ref) {
         return ref !== item.ref && _this12.states[ref].status !== 'watched';
       });
       var items = [{
         title: t('act_open'),
         run: function run() {
           return openCard(work);
         }
       }, {
         title: t('act_order'),
         run: function run() {
           return openGuide({
             ref: item.ref,
             scope: _this12.data.scope && _this12.data.scope.id.charAt(0) !== 'r' ? _this12.data.scope.id : '',
             before: true
           });
         }
       }];
       if (earlier.length) items.push({
         title: t('act_mark_before'),
         run: function run() {
           var refs = earlier.filter(function (ref, i) {
             return earlier.indexOf(ref) === i;
           });
           _this12.mark(refs, 'watched');
           notify(t('updated', {
             n: refs.length
           }));
         }
       });
       items.push({
         title: t('act_status'),
         separator: true
       });
       choose(work.title, items.concat(this.statusItems(item.ref)), function (picked) {
         return picked.status ? _this12.mark([item.ref], picked.status) : picked.run();
       });
     }

     /* ---------- прочее ---------- */;
     _proto.entry = function entry() {
       var data = this.data;
       return {
         scope: data.scope ? data.scope.id : '',
         ref: data.target ? data.target.ref : '',
         title: data.universe.title || this.title(),
         backdrop: data.universe.backdrop,
         before: this.before,
         target: this.before ? data.target.title : '',
         done: this.total.done,
         all: this.total.all
       };
     };
     _proto.visit = function visit$1() {
       visit(this.entry());
     };
     _proto.more = function more() {
       var _this13 = this;
       var data = this.data;
       var items = [];
       if (data.scope) items.push({
         title: t(isFavorite(data.scope.id) ? 'act_unfavorite' : 'act_favorite'),
         checkbox: false,
         run: function run() {
           notify(t(toggleFavorite(_this13.entry()) ? 'fav_added' : 'fav_removed'));
         }
       });
       if (data.scopes.length > 1) items.push({
         title: t('act_scope'),
         run: function run() {
           return _this13.changeScope();
         }
       });
       if (data.target) items.push({
         title: t('act_open'),
         subtitle: data.target.title,
         run: function run() {
           return openCard(data.target);
         }
       });
       items.push({
         title: t('act_sources'),
         run: function run() {
           return showSources(_this13);
         }
       });
       choose(this.title(), items, function (item) {
         return item.run();
       });
     };
     _proto.changeScope = function changeScope() {
       var _this14 = this;
       choose(t('choose_scope'), this.data.scopes.map(function (scope) {
         return {
           title: scope.title,
           subtitle: scope.size ? plural('n_works', scope.size) : '',
           id: scope.id,
           selected: _this14.data.scope && scope.id === _this14.data.scope.id
         };
       }), function (item) {
         if (_this14.data.scope && item.id === _this14.data.scope.id) return;
         _this14.object.scope = item.id;
         _this14.load();
       });
     };
     return Guide;
   }(Screen);
   var STATUS_CLASSES = STATUSES.map(function (status) {
     return 'is-' + status;
   });

   /** Search Engine: названия, франшизы, персонажи, люди, год и внешние идентификаторы. */

   /** Разобрать запрос. Чистая функция: проверяется тестами. */
   function parseQuery(text) {
     var query = (text || '').trim().replace(/\s+/g, ' ');
     var match;
     if (match = /(?:^|\/)(tt\d{6,10})(?:\/|\?|$)/.exec(query)) return {
       kind: 'imdb',
       id: match[1]
     };
     if (match = /themoviedb\.org\/(movie|tv)\/(\d+)/.exec(query)) return {
       kind: 'tmdb',
       type: match[1],
       id: match[2]
     };
     if (match = /^(movie|tv|фильм|сериал)\s*[:#\/ ]\s*(\d+)$/i.exec(query)) return {
       kind: 'tmdb',
       type: /^(tv|сериал)$/i.test(match[1]) ? 'tv' : 'movie',
       id: match[2]
     };
     if (match = /^tmdb\s*[:#\/ ]\s*(\d+)$/i.exec(query)) return {
       kind: 'tmdb',
       type: '',
       id: match[1]
     };
     if (match = /^tvdb\s*[:#\/ ]\s*(\d+)$/i.exec(query)) return {
       kind: 'tvdb',
       id: match[1]
     };
     if (match = /^((?:19|20)\d{2})$/.exec(query)) return {
       kind: 'year',
       year: parseInt(match[1], 10),
       text: query
     };
     if (match = /^(.+?)[\s(]+((?:19|20)\d{2})\)?$/.exec(query)) return {
       kind: 'text',
       text: match[1].trim(),
       year: parseInt(match[2], 10),
       full: query
     };
     return {
       kind: 'text',
       text: query
     };
   }
   var empty = function empty() {
     return {
       groups: [],
       movies: [],
       tv: [],
       characters: [],
       people: []
     };
   };
   var quiet = function quiet(promise, value) {
     return promise.catch(function (error) {
       report('search', error);
       return value;
     });
   };
   function split(works, out) {
     works.forEach(function (work) {
       return out[work.type === 'tv' ? 'tv' : 'movies'].push(work);
     });
     return out;
   }
   var asBrief = function asBrief(work) {
     return {
       ref: work.ref,
       type: work.type,
       id: work.id,
       title: work.title,
       original: work.original,
       date: work.date,
       poster: work.poster,
       backdrop: work.backdrop,
       votes: work.votes,
       popularity: 0
     };
   };

   /** Играл ли человек героя с таким именем. Сравниваем целиком: «Batman» — не «Batman Fan». */
   var plays = function plays(roles, name) {
     return (roles || []).some(function (role) {
       return role.toLowerCase() === name.toLowerCase();
     });
   };

   /**
    * Поиска по персонажам у TMDB нет, зато есть роли. Смотрим, кто играет героя в найденных фильмах,
    * а список персонажа собираем из фильмографий этих актёров.
    */
   function heroes(text, works, collections) {
     var query = text.toLowerCase();
     // Роли в TMDB записаны латиницей: «Бэтмен» узнаём по оригинальному названию
     var names = /[a-z]/i.test(text) ? [text] : works.filter(function (work) {
       return stem(work.title) === query;
     }).map(function (work) {
       return stem(work.original);
     }).concat(collections.filter(function (item) {
       return stem(item.title) === query;
     }).map(function (item) {
       return stem(item.original);
     }));
     var wanted = uniq(names).filter(function (name) {
       return /[a-z]/i.test(name);
     }).slice(0, 3);
     if (!wanted.length || !works.length) return Promise.resolve([]);

     // В серии о герое его играли разные люди: берём фильмы равномерно по всей её длине
     var saga = collections.filter(function (item) {
       return stem(item.title) === query || stem(item.original) === query;
     })[0];
     var parts = saga ? collection(saga.id).then(function (collection) {
       var refs = collection.parts.filter(function (part) {
         return part.date;
       }).map(function (part) {
         return part.ref;
       });
       var step = Math.max(1, refs.length / 8);
       return refs.filter(function (ref, index) {
         return Math.floor(index / step) !== Math.floor((index - 1) / step);
       });
     }).catch(function () {
       return [];
     }) : Promise.resolve([]);
     return parts.then(function (refs) {
       return pool(uniq(refs.concat(works.slice(0, 8).map(function (work) {
         return work.ref;
       }))), 6, function (ref) {
         var id = parseRef(ref);
         return work(id.type, id.id);
       });
     }).then(function (full) {
       return wanted.map(function (name) {
         var actors = [];
         full.filter(Boolean).forEach(function (work) {
           return work.cast.forEach(function (person) {
             if (person.o < 12 && plays(person.c, name) && actors.indexOf(person.p) < 0) actors.push(person.p);
           });
         });
         var role = name.replace(/(^|[\s-])[a-z]/g, function (letter) {
           return letter.toUpperCase();
         });
         return {
           id: actors.slice(0, 8).join(','),
           actors: Math.min(actors.length, 8),
           role: role,
           title: text
         };
       }).filter(function (item) {
         return item.actors;
       }).slice(0, 1);
     });
   }

   /** Все произведения, где эти актёры играют героя. */
   function worksOfHero(ids, role) {
     return pool(ids.split(','), 4, function (id) {
       return person(id);
     }).then(function (lists) {
       var seen = {};
       var known = lists.filter(Boolean);
       if (!known.length) throw new Error('credits');
       return known.reduce(function (all, list) {
         return all.concat(list);
       }, []).filter(function (work) {
         if (seen[work.ref] || !plays(work.roles, role)) return false;
         return seen[work.ref] = true;
       });
     });
   }
   function search(text) {
     var query = parseQuery(text);
     var out = empty();
     if (query.kind === 'imdb' || query.kind === 'tvdb') return findExternal(query.id, query.kind + '_id').then(function (works) {
       return split(works, out);
     });
     if (query.kind === 'tmdb') {
       var types = query.type ? [query.type] : ['movie', 'tv'];
       return Promise.all(types.map(function (type) {
         return quiet(work(type, query.id), null);
       })).then(function (works) {
         return split(works.filter(Boolean).map(asBrief), out);
       });
     }
     if (query.kind === 'text' && query.text.length < 2) return Promise.resolve(out);
     var jobs = [quiet(search$1(query.full || query.text), {
       works: [],
       people: []
     }), query.kind === 'year' ? Promise.resolve([]) : quiet(searchCollections(query.text), []), query.kind === 'year' ? quiet(byYear('movie', query.year), []) : query.year ? quiet(searchTyped('movie', query.text, query.year), []) : Promise.resolve([]), query.kind === 'year' ? quiet(byYear('tv', query.year), []) : query.year ? quiet(searchTyped('tv', query.text, query.year), []) : Promise.resolve([])];
     return ready().then(function () {
       return Promise.all(jobs);
     }).then(function (found) {
       var seen = {};
       var works = found[2].concat(found[3], found[0].works).filter(function (work) {
         if (seen[work.ref] || query.kind === 'text' && query.year && Math.abs(yearOf(work.date) - query.year) > 1) return false;
         return seen[work.ref] = true;
       });
       split(works, out);
       var local = query.kind === 'text' ? searchLocal(query.text) : [];
       out.groups = local.map(function (universe) {
         return {
           scope: 'c:' + universe.id,
           title: title(universe),
           size: Object.keys(universe.items).length
         };
       });
       var names = local.reduce(function (list, universe) {
         return list.concat([universe.title.ru, universe.title.en], universe.alias || []);
       }, []).map(function (name) {
         return name.toLowerCase();
       });
       found[1].slice(0, 12).forEach(function (item) {
         // Коллекция «Гарри Поттер» рядом с готовым порядком по Гарри Поттеру только запутает
         var twin = names.some(function (name) {
           return item.title.toLowerCase().indexOf(name) >= 0;
         });
         if (!twin) out.groups.push({
           scope: 'k:' + item.id,
           title: item.title,
           backdrop: item.backdrop
         });
       });
       out.people = found[0].people.filter(function (person) {
         return person.popularity > 0.5;
       }).slice(0, 12);
       if (query.kind !== 'text') return out;
       return quiet(heroes(query.text, works, found[1]), []).then(function (list) {
         out.characters = list;
         return out;
       });
     });
   }

   var Search = /*#__PURE__*/function (_Screen) {
     function Search() {
       return _Screen.apply(this, arguments) || this;
     }
     _inheritsLoose(Search, _Screen);
     var _proto = Search.prototype;
     _proto.build = function build() {
       this.query = this.object.query || '';
       this.load();
     };
     _proto.field = function field() {
       var _this = this;
       return this.selectable(el('div', 'wo-search', [icon('search'), el('span', 'wo-search__query', this.query || t('home_search'))]), {
         key: 'search',
         top: true,
         enter: function enter() {
           return ask(t('search_title'), _this.query, function (text) {
             if (!text || text === _this.query) return;
             _this.query = _this.object.query = text;
             _this.load();
           });
         }
       });
     };
     _proto.load = function load() {
       var _this2 = this;
       this.loading();
       var query = this.query;
       search(query).then(function (found) {
         if (!_this2.gone && query === _this2.query) _this2.draw(found);
       }).catch(function (error) {
         return _this2.failed(error, function () {
           return _this2.load();
         });
       });
     };
     _proto.draw = function draw(found) {
       var _this3 = this;
       var total = found.groups.length + found.movies.length + found.tv.length + found.characters.length + found.people.length;
       if (!total) return this.message(t('search_empty'), t('search_empty_d'), [this.button('search', t('act_find'), {
         key: 'search',
         enter: function enter() {
           return ask(t('search_title'), _this3.query, function (text) {
             if (!text) return;
             _this3.query = _this3.object.query = text;
             _this3.load();
           });
         }
       })]);
       this.clearRails();
       this.last = null;
       empty$1(this.body);
       put(this.body, this.field());
       var add = function add(title, items, draw) {
         if (items.length) put(_this3.body, _this3.rail(t(title), items, draw));
       };
       var work = function work(item, rail, block) {
         return _this3.posterCard(item, {
           key: item.ref,
           rail: rail,
           anchor: block,
           enter: function enter() {
             return openGuide({
               ref: item.ref,
               before: true
             });
           },
           long: function long() {
             return openCard(item);
           }
         });
       };
       add('search_groups', found.groups, function (group, rail, block) {
         var universe = group.scope.charAt(0) === 'c' ? byId(group.scope.slice(2)) : null;
         return wideCard(_this3, {
           title: group.title,
           note: [group.size && plural('n_works', group.size)].filter(Boolean).join(' · '),
           backdrop: group.backdrop,
           cover: universe ? function () {
             return coverOf(universe);
           } : null
         }, {
           key: group.scope,
           rail: rail,
           anchor: block,
           enter: function enter() {
             return openGuide({
               scope: group.scope
             });
           }
         });
       });
       add('search_movies', found.movies, work);
       add('search_tv', found.tv, work);
       add('search_characters', found.characters, function (item, rail, block) {
         return _this3.selectable(el('div', 'wo-tile', [el('div', 'wo-tile__title', item.title), el('div', 'wo-tile__note', plural('n_actors', item.actors))]), {
           key: 'char:' + item.id,
           rail: rail,
           anchor: block,
           enter: function enter() {
             return openList('character', item.id, item.title, item.role);
           }
         });
       });
       add('search_people', found.people, function (item, rail, block) {
         return _this3.selectable(el('div', 'wo-poster', [picture(item.photo, 'w300', 'wo-poster__image', item.name), el('div', 'wo-poster__title', item.name)]), {
           key: 'person:' + item.id,
           rail: rail,
           anchor: block,
           enter: function enter() {
             return openList('person', item.id, item.name);
           }
         });
       });
       this.refocus();
     };
     return Search;
   }(Screen);
   var List = /*#__PURE__*/function (_Screen2) {
     function List() {
       return _Screen2.apply(this, arguments) || this;
     }
     _inheritsLoose(List, _Screen2);
     var _proto2 = List.prototype;
     _proto2.build = function build() {
       this.load();
     };
     _proto2.load = function load() {
       var _this4 = this;
       this.loading();
       this.request().then(function (works) {
         if (_this4.gone) return;
         if (!works.length) return _this4.message(t('search_empty'), '', null);
         empty$1(_this4.body);
         put(_this4.body, el('div', 'wo-heading', _this4.object.name));
         put(_this4.body, el('div', 'wo-grid', works.map(function (work) {
           return _this4.posterCard(work, {
             key: work.ref,
             enter: function enter() {
               return openGuide({
                 ref: work.ref,
                 before: true
               });
             },
             long: function long() {
               return openCard(work);
             }
           });
         })));
         _this4.refocus();
       }).catch(function (error) {
         return _this4.failed(error, function () {
           return _this4.load();
         });
       });
     };
     _proto2.request = function request() {
       var sort = function sort(works) {
         return works.filter(function (work) {
           return work && work.date;
         }).sort(function (a, b) {
           return byDate(a.date, b.date);
         });
       };
       if (this.object.kind === 'person') return person(this.object.id).then(sort);
       return worksOfHero(this.object.id, this.object.role).then(sort);
     };
     return List;
   }(Screen);

   /** Кнопка «Порядок просмотра» в карточке Lampa и пункт в контекстном меню карточек. */
   var isTv = function isTv(movie, method) {
     return method === 'tv' || Boolean(movie.original_name || movie.first_air_date || movie.number_of_seasons);
   };

   /** Ссылка WatchOrder для карточки. У чужих источников id свой, поэтому ищем по IMDb. */
   function refOf(movie, method) {
     var source = movie.source || 'tmdb';
     if ((source === 'tmdb' || source === 'cub') && /^\d+$/.test(movie.id + '')) return Promise.resolve(makeRef(isTv(movie, method) ? 'tv' : 'movie', movie.id));
     if (!/^tt\d+$/.test(movie.imdb_id || '')) return Promise.resolve('');
     return findExternal(movie.imdb_id, 'imdb_id').then(function (works) {
       return works.length ? works[0].ref : '';
     });
   }
   var open = function open(movie, method) {
     return refOf(movie, method).then(function (ref) {
       if (ref) openGuide({
         ref: ref,
         before: true
       });else notify(t('no_id'));
     }, function (error) {
       report('card', error);
       notify(t('error_descr'));
     });
   };
   function watchCards() {
     Lampa.Listener.follow('full', guard('full', function (event) {
       if (event.type !== 'complite' || !event.data || !event.data.movie || !event.object || !event.object.activity) return;
       var movie = event.data.movie;
       var page = event.object.activity.render();
       var place = page.find('.full-start-new__buttons');
       if (!place.length) place = page.find('.full-start__buttons');
       if (!place.length || place.find('.watchorder-button').length) return;
       var button = $('<div class="full-start__button selector watchorder-button">' + LOGO + '<span></span></div>');
       button.find('span').text(t('button'));
       button.on('hover:enter', function () {
         return open(movie, event.object.method);
       });
       var after = place.find('.button--book');
       if (after.length) after.first().after(button);else place.append(button);

       // Навигация по кнопкам уже собрана — добавляем в неё новую
       if (Lampa.Activity.active() && Lampa.Activity.active().activity === event.object.activity && Lampa.Controller.enabled().name === 'full_start') Lampa.Controller.toggle('full_start');
     }));
   }

   /** Описание плагина в формате Lampa: по нему в меню карточек появляется пункт. */
   var manifest = {
     type: 'video',
     version: WATCHORDER_VERSION,
     name: 'WatchOrder',
     description: '',
     component: 'watchorder_guide',
     onContextMenu: function onContextMenu() {
       return {
         name: t('button'),
         description: ''
       };
     },
     onContextLauch: function onContextLauch(movie) {
       return open(movie);
     }
   };

   /** Экспорт, импорт прогресса и очистка кэша — вызываются из настроек. */

   // На телевизорах нет ни файлов, ни буфера обмена: там остаётся перенос по ссылке
   var canSaveFile = function canSaveFile() {
     return typeof Blob !== 'undefined' && window.URL && window.URL.createObjectURL && 'download' in document.createElement('a') && !(Lampa.Platform && Lampa.Platform.is && (Lampa.Platform.is('tizen') || Lampa.Platform.is('webos') || Lampa.Platform.is('orsay')));
   };
   var canOpenFile = function canOpenFile() {
     return typeof FileReader !== 'undefined' && canSaveFile();
   };
   function copy(text) {
     if (!Lampa.Utils.copyTextToClipboard) return notify(t('fail_copy'));
     Lampa.Utils.copyTextToClipboard(text, function () {
       return notify(t('done_copy'));
     }, function () {
       return notify(t('fail_copy'));
     });
   }
   function save(text) {
     var link = document.createElement('a');
     var url = window.URL.createObjectURL(new Blob([text], {
       type: 'application/json'
     }));
     link.href = url;
     link.download = 'watchorder-' + new Date().toISOString().slice(0, 10) + '.json';
     document.body.appendChild(link);
     link.click();
     document.body.removeChild(link);
     setTimeout(function () {
       return window.URL.revokeObjectURL(url);
     }, 10000);
   }
   function exportProgress() {
     var items = [{
       title: t('copy'),
       run: copy
     }];
     if (canSaveFile()) items.push({
       title: t('save_file'),
       run: save
     });
     choose(t('set_export'), items, function (item) {
       return item.run(exportData());
     });
   }
   function accept(data) {
     var count = importData(data);
     notify(count < 0 ? t('fail_import') : t('done_import', {
       n: count
     }));
   }
   function pickFile() {
     var input = document.createElement('input');
     input.type = 'file';
     input.accept = '.json,application/json';
     input.onchange = function () {
       if (!input.files[0]) return;
       var reader = new FileReader();
       reader.onload = function () {
         return accept(reader.result);
       };
       reader.onerror = function () {
         return notify(t('fail_import'));
       };
       reader.readAsText(input.files[0]);
     };
     input.click();
   }
   function importProgress() {
     var items = [{
       title: t('paste'),
       run: function run() {
         return ask(t('paste'), '', function (text) {
           if (text) accept(text);
         });
       }
     }, {
       title: t('open_url'),
       run: function run() {
         return ask(t('open_url'), 'https://', function (url) {
           if (!/^https?:\/\/.+/.test(url)) return;
           // ttl 0: файл по ссылке мог обновиться
           getJSON(url, {
             source: 'other',
             key: 'import:' + url,
             ttl: 0
           }).then(accept, function (error) {
             report('import', error);
             notify(t('fail_load'));
           });
         });
       }
     }];
     if (canOpenFile()) items.splice(1, 0, {
       title: t('open_file'),
       run: pickFile
     });
     choose(t('set_import'), items, function (item) {
       return item.run();
     });
   }
   var clearCache = function clearCache() {
     return clear().then(function () {
       return notify(t('done_clear'));
     });
   };
   var reloadCatalog = function reloadCatalog() {
     return reload().then(function () {
       return notify(t('done_catalog', {
         v: info()
       }));
     });
   };

   var transfer = /*#__PURE__*/Object.freeze({
      __proto__: null,
      clearCache: clearCache,
      exportProgress: exportProgress,
      importProgress: importProgress,
      reloadCatalog: reloadCatalog
   });

   /** Lampa Integration: точка входа. Подключает экраны, меню, настройки и кнопку в карточке. */
   function addStyles() {
     var tag = document.createElement('style');
     tag.appendChild(document.createTextNode(styles));
     document.head.appendChild(tag);
   }
   function addMenu() {
     if (Lampa.Menu && Lampa.Menu.addButton) return Lampa.Menu.addButton(LOGO, t('menu'), openHome);
     var item = $('<li class="menu__item selector" data-action="watchorder"><div class="menu__ico">' + LOGO + '</div><div class="menu__text"></div></li>');
     item.find('.menu__text').text(t('menu'));
     item.on('hover:enter', openHome);
     $('.menu .menu__list').eq(0).append(item);
   }
   var start = guard('start', function () {
     init$1();
     addStyles();
     Lampa.Component.add(SCREEN.home, Home);
     Lampa.Component.add(SCREEN.guide, Guide);
     Lampa.Component.add(SCREEN.search, Search);
     Lampa.Component.add(SCREEN.list, List);

     // Части независимы: сбой одной на старой версии Lampa не отключает остальные
     guard('settings', function () {
       return init(LOGO, transfer);
     })();
     guard('card', watchCards)();
     guard('menu', addMenu)();
     guard('manifest', function () {
       if (!Lampa.Manifest) return;
       // Lampa показывает в меню карточки название плагина, а описание — подписью под ним
       manifest.description = t('button');
       Lampa.Manifest.plugins = manifest;
     })();
   });

   // Плагин могли добавить дважды: из разных адресов или вместе со сборкой
   if (!window.LampaWatchOrder) {
     window.LampaWatchOrder = {
       version: WATCHORDER_VERSION,
       open: openGuide,
       resolve: resolve,
       compose: compose,
       search: search,
       errors: errorLog
     };
     if (window.appready) start();else if (window.Lampa) Lampa.Listener.follow('app', function (event) {
       if (event.type === 'ready') start();
     });else report('start', 'Lampa not found');
   }

})();
