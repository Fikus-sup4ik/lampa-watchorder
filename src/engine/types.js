/** Словарь движка. */

export const RELATION = {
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
}

/** Чем меньше число, тем важнее. */
export const LEVEL = { REQUIRED: 0, RECOMMENDED: 1, OPTIONAL: 2, ALTERNATE: 3, NONE: 9 }

export const QUALITY = { HIGH: 'HIGH', MEDIUM: 'MEDIUM', LOW: 'LOW' }

/** Типы Wikidata (P31/P136), по которым узнаём форму произведения. */
export const WD = {
    // Не произведения вселенной: фан-фильмы, отдельные серии, реклама, расширенные версии, отменённое
    junk: ['Q2301591', 'Q21191270', 'Q21664088', 'Q1869909', 'Q914242', 'Q113629797', 'Q2412459'],
    // Ток-шоу, документальное, пародии
    junkGenres: ['Q622812', 'Q93204', 'Q7603925', 'Q170238'],
    short: ['Q24862', 'Q17517379'],
    special: ['Q1261214', 'Q104775758', 'Q123126551', 'Q220898'],
    webShort: ['Q526877', 'Q117467240', 'Q17145545'],
    prequel: ['Q678345'],
    spinoff: ['Q1186399']
}
