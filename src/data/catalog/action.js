import { universe } from './parse.js'

export const fast = universe({
    id: 'fast',
    title: { ru: 'Форсаж', en: 'Fast & Furious' },
    about: { ru: '«Тройной форсаж» вышел третьим, но по сюжету идёт после шестой части. В рекомендуемом порядке он стоит там.', en: 'Tokyo Drift came out third but takes place after the sixth film, which is where the recommended order puts it.' },
    alias: ['Токийский дрифт', 'Tokyo Drift', 'Доминик Торетто'],
    wd: ['Q1576873'],
    items: `
        m9799 core | The Fast and the Furious 2001
        m584 core | 2 Fast 2 Furious 2003
        m9615 rec r=SPIN_OFF | The Fast and the Furious: Tokyo Drift 2006
        m13804 core | Fast & Furious 2009
        m51497 core | Fast Five 2011
        m82992 core | Fast & Furious 6 2013
        m168259 core | Furious 7 2015
        m337339 core | The Fate of the Furious 2017
        m384018 opt r=SPIN_OFF | Fast & Furious Presents: Hobbs & Shaw 2019
        m385128 core | F9 2021
        m385687 core | Fast X 2023
        t95594 opt r=ANIMATED_EXTENSION | Fast & Furious Spy Racers 2019`,
    order: 'm9799 m584 m13804 m51497 m82992 m9615 m168259 m337339 m384018 m385128 m385687',
    chrono: 'm9799 m584 m13804 m51497 m82992 m9615 m168259 m337339 m384018 m385128 m385687',
    needs: `
        m9799 m9615 t95594 <
        m584 < m9799
        m13804 < m9799 ; m584
        m51497 < m9799 m13804 ; m584
        m82992 < m9799 m13804 m51497 ; m584
        m168259 < m13804 m51497 m82992 ; m9799 m584 m9615
        m337339 < m51497 m82992 m168259 ; m9799 m13804
        m384018 < ; m168259 m337339
        m385128 < m9799 m82992 m168259 m337339 ; m13804 m51497 m9615
        m385687 < m51497 m168259 m337339 m385128 ; m9799 m584 m13804 m82992 m9615 m384018`
})

export const mission = universe({
    id: 'mission',
    title: { ru: 'Миссия невыполнима', en: 'Mission: Impossible' },
    about: { ru: 'Первые четыре фильма почти самостоятельны, с пятого сюжет идёт непрерывно.', en: 'The first four films are nearly standalone; from the fifth on the story is continuous.' },
    alias: ['Итан Хант', 'Ethan Hunt'],
    wd: ['Q1356213'],
    items: `
        m954 core | Mission: Impossible 1996
        m955 rec | Mission: Impossible II 2000
        m956 core | Mission: Impossible III 2006
        m56292 core | Mission: Impossible - Ghost Protocol 2011
        m177677 core | Mission: Impossible - Rogue Nation 2015
        m353081 core | Mission: Impossible - Fallout 2018
        m575264 core | Mission: Impossible - Dead Reckoning Part One 2023
        m575265 core | Mission: Impossible - The Final Reckoning 2025`,
    order: 'm954 m955 m956 m56292 m177677 m353081 m575264 m575265',
    chrono: 'order',
    needs: `
        m954 <
        m955 < ; m954
        m956 < ; m954
        m56292 < ; m954 m956
        m177677 < m56292 ; m954 m956
        m353081 < m177677 ; m954 m956 m56292
        m575264 < m177677 m353081 ; m954 m56292
        m575265 < m954 m956 m177677 m353081 m575264 ; m56292 ; m955`
})

export const wick = universe({
    id: 'wick',
    title: { ru: 'Джон Уик', en: 'John Wick' },
    about: { ru: 'Каждая глава начинается почти сразу после предыдущей. «Балерина» происходит между третьей и четвёртой.', en: 'Each chapter picks up almost right after the last. Ballerina is set between the third and the fourth.' },
    alias: ['Балерина', 'Ballerina', 'Континенталь'],
    wd: ['Q106544377', 'Q29554576'],
    items: `
        m245891 core | John Wick 2014
        m324552 core | John Wick: Chapter 2 2017
        m458156 core | John Wick: Chapter 3 - Parabellum 2019
        m603692 core | John Wick: Chapter 4 2023
        m541671 rec r=SPIN_OFF | Ballerina 2025
        t72710 opt r=PREQUEL | The Continental: From the World of John Wick 2023`,
    order: 'm245891 m324552 m458156 m603692 m541671 t72710',
    chrono: 't72710 m245891 m324552 m458156 m541671 m603692',
    needs: `
        m245891 <
        m324552 < m245891
        m458156 < m245891 m324552
        m603692 < m245891 m324552 m458156
        m541671 < ; m245891 m324552 m458156
        t72710 < ; m245891`
})

export const jurassic = universe({
    id: 'jurassic',
    title: { ru: 'Парк юрского периода', en: 'Jurassic Park' },
    about: { ru: 'Две трилогии, новый фильм 2025 года и мультсериалы, которые идут параллельно «Миру юрского периода».', en: 'Two trilogies, the 2025 film and the animated series that run alongside Jurassic World.' },
    alias: ['Мир юрского периода', 'Jurassic World', 'Динозавры'],
    wd: ['Q2336369'],
    items: `
        m329 core | Jurassic Park 1993
        m330 core | The Lost World: Jurassic Park 1997
        m331 rec | Jurassic Park III 2001
        m135397 core | Jurassic World 2015
        m351286 core | Jurassic World: Fallen Kingdom 2018
        m630322 opt r=SHORT_FILM f=short | Battle at Big Rock 2019
        t93741 rec r=ANIMATED_EXTENSION | Jurassic World Camp Cretaceous 2020
        m507086 core | Jurassic World Dominion 2022
        t237512 rec r=ANIMATED_EXTENSION | Jurassic World: Chaos Theory 2024
        m1234821 core | Jurassic World Rebirth 2025`,
    order: 'm329 m330 m331 m135397 t93741 m351286 m630322 m507086 t237512 m1234821',
    chrono: 'm329 m330 m331 m135397 t93741 m351286 m630322 t237512 m507086 m1234821',
    needs: `
        m329 <
        m330 < m329
        m331 < m329 ; m330
        m135397 < ; m329
        t93741 < ; m135397
        m351286 < m135397 ; m329
        m630322 < ; m351286
        m507086 < m329 m135397 m351286 ; m331 ; m630322
        t237512 < t93741 ; m351286
        m1234821 < ; m329 m507086`
})

export const conjuring = universe({
    id: 'conjuring',
    title: { ru: 'Заклятие', en: 'The Conjuring Universe' },
    about: { ru: 'Дела супругов Уоррен и истории отдельных проклятий: Аннабель, монахини, Ла Йороны.', en: 'The Warrens’ cases and the stories of separate curses: Annabelle, the Nun, La Llorona.' },
    alias: ['Аннабель', 'Annabelle', 'Монахиня', 'The Nun', 'Уоррены'],
    wd: ['Q25339704'],
    collections: [313086],
    exclude: 'm471501',
    items: `
        m138843 core | The Conjuring 2013
        m250546 rec r=PREQUEL | Annabelle 2014
        m259693 core | The Conjuring 2 2016
        m396422 rec r=PREQUEL | Annabelle: Creation 2017
        m439079 rec r=PREQUEL | The Nun 2018
        m480414 opt r=SPIN_OFF | The Curse of La Llorona 2019
        m521029 rec r=SPIN_OFF | Annabelle Comes Home 2019
        m423108 core | The Conjuring: The Devil Made Me Do It 2021
        m968051 rec | The Nun II 2023
        m1038392 core | The Conjuring: Last Rites 2025`,
    order: 'm138843 m250546 m259693 m396422 m439079 m480414 m521029 m423108 m968051 m1038392',
    chrono: 'm439079 m396422 m968051 m250546 m138843 m521029 m480414 m259693 m423108 m1038392',
    needs: `
        m138843 m396422 m480414 <
        m250546 < ; m138843
        m259693 < m138843
        m439079 < ; m259693
        m521029 < ; m138843 m250546 m396422
        m423108 < m138843 m259693
        m968051 < m439079
        m1038392 < m138843 m259693 m423108 ; m521029`
})

export const saw = universe({
    id: 'saw',
    title: { ru: 'Пила', en: 'Saw' },
    about: { ru: 'Развязка почти каждой части держится на предыдущей. «Пила X» по сюжету стоит между первой и второй.', en: 'Almost every ending depends on the previous film. Saw X is set between the first and the second.' },
    alias: ['Джон Крамер', 'Jigsaw', 'Спираль'],
    wd: ['Q1145690'],
    items: `
        m176 core | Saw 2004
        m215 core | Saw II 2005
        m214 core | Saw III 2006
        m663 core | Saw IV 2007
        m11917 core | Saw V 2008
        m22804 core | Saw VI 2009
        m41439 core | Saw 3D 2010
        m298250 rec | Jigsaw 2017
        m602734 opt r=SPIN_OFF | Spiral: From the Book of Saw 2021
        m951491 rec r=PREQUEL | Saw X 2023
        m246355 opt r=SHORT_FILM f=short | Saw 2003`,
    order: 'm176 m215 m214 m663 m11917 m22804 m41439 m298250 m602734 m951491',
    chrono: 'm176 m951491 m215 m214 m663 m11917 m22804 m41439 m298250 m602734',
    needs: `
        m176 m246355 <
        m215 < m176
        m214 < m176 m215
        m663 < m176 m215 m214
        m11917 < m176 m214 m663 ; m215
        m22804 < m214 m663 m11917 ; m176 m215
        m41439 < m176 m214 m663 m11917 m22804 ; m215
        m298250 < m176 m214 ; m215 m41439
        m602734 < ; m176
        m951491 < m176 ; m215 m214`
})
