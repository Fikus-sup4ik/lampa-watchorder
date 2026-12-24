import { universe } from './parse.js'

export const wizarding = universe({
    id: 'wizarding',
    title: { ru: 'Волшебный мир Гарри Поттера', en: 'Wizarding World' },
    about: { ru: 'Восемь фильмов о Гарри и приквелы о Ньюте Саламандере. Приквелы рассчитаны на тех, кто уже знает мир.', en: 'Eight films about Harry and the prequels about Newt Scamander, which assume you already know the world.' },
    alias: ['Гарри Поттер', 'Harry Potter', 'Фантастические твари', 'Fantastic Beasts', 'Хогвартс'],
    wd: ['Q30739117', 'Q216930'],
    exclude: 'm1722217 m1267671 m1498602 t33279 m899082',
    items: `
        m671 core | Harry Potter and the Philosopher's Stone 2001
        m672 core | Harry Potter and the Chamber of Secrets 2002
        m673 core | Harry Potter and the Prisoner of Azkaban 2004
        m674 core | Harry Potter and the Goblet of Fire 2005
        m675 core | Harry Potter and the Order of the Phoenix 2007
        m767 core | Harry Potter and the Half-Blood Prince 2009
        m12444 core | Harry Potter and the Deathly Hallows: Part 1 2010
        m12445 core | Harry Potter and the Deathly Hallows: Part 2 2011
        m259316 rec r=PREQUEL | Fantastic Beasts and Where to Find Them 2016
        m338952 rec r=PREQUEL | Fantastic Beasts: The Crimes of Grindelwald 2018
        m338953 rec r=PREQUEL | Fantastic Beasts: The Secrets of Dumbledore 2022
        t224377 alt b=series r=REBOOT | Harry Potter 2026`,
    order: 'm671 m672 m673 m674 m675 m767 m12444 m12445 m259316 m338952 m338953',
    chrono: 'm259316 m338952 m338953 m671 m672 m673 m674 m675 m767 m12444 m12445',
    needs: `
        m671 t224377 <
        m672 < m671
        m673 < m671 m672
        m674 < m671 m672 m673
        m675 < m671 m672 m673 m674
        m767 < m671 m672 m673 m674 m675
        m12444 < m671 m672 m673 m674 m675 m767
        m12445 < m671 m672 m673 m674 m675 m767 m12444
        m259316 < ; m671
        m338952 < m259316 ; m671 m674 m767
        m338953 < m259316 m338952 ; m767`
})

export const middleearth = universe({
    id: 'middleearth',
    title: { ru: 'Средиземье', en: 'Middle-earth' },
    about: { ru: '«Властелин колец» и «Хоббит» Питера Джексона. Сериал «Кольца власти» снят отдельно и с фильмами сюжетно не согласован.', en: 'Peter Jackson’s The Lord of the Rings and The Hobbit. The Rings of Power was made separately and does not follow the films.' },
    alias: ['Властелин колец', 'The Lord of the Rings', 'Хоббит', 'The Hobbit', 'Кольца власти'],
    wd: ['Q26214973', 'Q190214', 'Q142330074'],
    items: `
        m120 core | The Lord of the Rings: The Fellowship of the Ring 2001
        m121 core | The Lord of the Rings: The Two Towers 2002
        m122 core | The Lord of the Rings: The Return of the King 2003
        m49051 rec r=PREQUEL | The Hobbit: An Unexpected Journey 2012
        m57158 rec r=PREQUEL | The Hobbit: The Desolation of Smaug 2013
        m122917 rec r=PREQUEL | The Hobbit: The Battle of the Five Armies 2014
        m839033 opt r=PREQUEL | The Lord of the Rings: The War of the Rohirrim 2024
        t84773 alt b=amazon r=ALTERNATE_TIMELINE | The Lord of the Rings: The Rings of Power 2022
        m1362 alt b=rankin r=ALTERNATE_TIMELINE | The Hobbit 1977
        m1361 alt b=rankin r=ALTERNATE_TIMELINE | The Return of the King 1980
        m123 alt b=bakshi r=ALTERNATE_TIMELINE | The Lord of the Rings 1978`,
    order: 'm120 m121 m122 m49051 m57158 m122917 m839033',
    chrono: 'm839033 m49051 m57158 m122917 m120 m121 m122',
    needs: `
        m120 m123 m1362 <
        m121 < m120
        m122 < m120 m121
        m49051 < ; m120 m121 m122
        m57158 < m49051 ; m120 m121 m122
        m122917 < m49051 m57158 ; m120 m121 m122
        m839033 < ; m121
        t84773 < ; m120 m121 m122
        m1361 < ; m1362`
})

export const avatar = universe({
    id: 'avatar',
    title: { ru: 'Аватар', en: 'Avatar' },
    about: { ru: 'Единая история семьи Салли на Пандоре. Каждый фильм продолжает предыдущий.', en: 'One continuous story of the Sully family on Pandora. Each film continues the last.' },
    alias: ['Пандора', 'Pandora', 'Джеймс Кэмерон'],
    wd: ['Q29387886'],
    items: `
        m19995 core | Avatar 2009
        m76600 core | Avatar: The Way of Water 2022
        m83533 core | Avatar: Fire and Ash 2025`,
    order: 'm19995 m76600 m83533',
    chrono: 'order',
    needs: `
        m19995 <
        m76600 < m19995
        m83533 < m19995 m76600`
})
