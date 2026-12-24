import { universe } from './parse.js'

export const walkingdead = universe({
    id: 'walkingdead',
    title: { ru: 'Ходячие мертвецы', en: 'The Walking Dead' },
    about: { ru: 'Основной сериал и спин-оффы. Три последних продолжают судьбы его героев, поэтому без него теряют смысл.', en: 'The main series and its spin-offs. The last three continue its characters’ stories and make little sense without it.' },
    alias: ['Бойтесь ходячих мертвецов', 'Fear the Walking Dead', 'Дэрил Диксон', 'Мёртвый город'],
    wd: ['Q3177580'],
    exclude: 't42021',
    items: `
        t1402 core | The Walking Dead 2010
        t62286 rec r=SPIN_OFF | Fear the Walking Dead 2015
        t94305 opt r=SPIN_OFF | The Walking Dead: World Beyond 2020
        t136248 opt r=SPIN_OFF | Tales of the Walking Dead 2022
        t194583 rec r=SPIN_OFF | The Walking Dead: Dead City 2023
        t211684 rec r=SPIN_OFF | The Walking Dead: Daryl Dixon 2023
        t206586 rec r=SPIN_OFF | The Walking Dead: The Ones Who Live 2024
        t233436 opt r=SHORT_FILM f=short | The Walking Dead: Red Machete 2017
        t226340 opt r=SHORT_FILM f=short | Fear the Walking Dead: Dead in the Water 2022`,
    order: 't1402 t62286 t94305 t136248 t194583 t211684 t206586',
    chrono: 't62286:1-3 t1402:1-8 t62286:4-8 t1402:9-11 t94305 t206586 t211684 t194583',
    needs: `
        t1402 t136248 <
        t62286 < ; ; t1402
        t94305 < ; t1402
        t194583 < t1402
        t211684 < t1402
        t206586 < t1402 ; t94305
        t233436 < ; t1402
        t226340 < ; t62286`
})

export const westeros = universe({
    id: 'westeros',
    title: { ru: 'Игра престолов', en: 'Game of Thrones' },
    about: { ru: 'Главный сериал и два приквела. Приквелы понятны сами по себе, но написаны для тех, кто знает, чем всё закончится.', en: 'The main series and two prequels. The prequels stand alone but are written for viewers who know how it ends.' },
    alias: ['Дом дракона', 'House of the Dragon', 'Вестерос', 'Рыцарь Семи королевств', 'Песнь льда и огня'],
    wd: ['Q17164884', 'Q2461698'],
    exclude: 't66346 m591278',
    items: `
        t1399 core | Game of Thrones 2011
        t94997 rec r=PREQUEL | House of the Dragon 2022
        t224372 rec r=PREQUEL | A Knight of the Seven Kingdoms 2026`,
    order: 't1399 t94997 t224372',
    chrono: 't94997 t224372 t1399',
    needs: `
        t1399 <
        t94997 < ; t1399
        t224372 < ; t1399`,
    why: { t94997: { t1399: { ru: 'Действие на два века раньше: знать финал не обязательно, но многие отсылки станут понятнее', en: 'Set almost two centuries earlier: not required, but many references land better' } } }
})

export const breakingbad = universe({
    id: 'breakingbad',
    title: { ru: 'Во все тяжкие', en: 'Breaking Bad' },
    about: { ru: '«Лучше звоните Солу» — приквел, но в нём есть сцены после финала «Во все тяжкие». Поэтому смотреть его лучше вторым.', en: 'Better Call Saul is a prequel, yet it contains scenes set after the Breaking Bad finale, so it is best watched second.' },
    alias: ['Лучше звоните Солу', 'Better Call Saul', 'El Camino', 'Эль Камино', 'Уолтер Уайт'],
    wd: ['Q113461786', 'Q113650881'],
    exclude: 't64902 t65664',
    items: `
        t1396 core | Breaking Bad 2008
        m559969 core | El Camino: A Breaking Bad Movie 2019
        t60059 core r=PREQUEL | Better Call Saul 2015
        t158704 opt r=ANIMATED_EXTENSION | Slippin' Jimmy 2022`,
    order: 't1396 m559969 t60059',
    chrono: 't158704 t60059 t1396 m559969',
    needs: `
        t1396 <
        m559969 < t1396
        t60059 < t1396 ; m559969
        t158704 < ; t60059`,
    why: { t60059: { t1396: { ru: 'Приквел, но часть сцен идёт после финала «Во все тяжкие» и раскрывает его', en: 'A prequel, but some scenes are set after the Breaking Bad finale and give it away' } } }
})

export const strangerthings = universe({
    id: 'strangerthings',
    title: { ru: 'Очень странные дела', en: 'Stranger Things' },
    about: { ru: 'Основной сериал и анимационная история, которая происходит между вторым и третьим сезонами.', en: 'The main series and an animated story set between its second and third seasons.' },
    alias: ['Хоукинс', 'Hawkins', 'Изнанка'],
    wd: ['Q123728481', 'Q101208105'],
    exclude: 't74851 t341243',
    items: `
        t66732 core | Stranger Things 2016
        t224263 opt r=ANIMATED_EXTENSION | Stranger Things: Tales From '85 2026`,
    order: 't66732 t224263',
    chrono: 't66732:1-2 t224263 t66732:3-5',
    needs: `
        t66732 <
        t224263 < t66732`,
    why: { t224263: { t66732: { ru: 'Достаточно первых двух сезонов: действие происходит сразу после них', en: 'The first two seasons are enough: the story is set right after them' } } }
})
