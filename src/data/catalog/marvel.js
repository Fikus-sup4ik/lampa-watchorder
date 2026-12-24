import { universe } from './parse.js'

export const mcu = universe({
    id: 'mcu',
    title: { ru: 'Кинематографическая вселенная Marvel', en: 'Marvel Cinematic Universe' },
    about: { ru: 'Фильмы и сериалы Marvel Studios с общим сюжетом. Начать можно с «Железного человека»: порядок выхода лучше всего бережёт сюрпризы.', en: 'Films and series by Marvel Studios sharing one continuity. Start with Iron Man: release order keeps the surprises intact.' },
    alias: ['MCU', 'КВМ', 'Марвел', 'Мстители', 'Avengers'],
    wd: ['Q642878'],
    items: `
        m1726 core | Iron Man 2008
        m1724 core | The Incredible Hulk 2008
        m10138 core | Iron Man 2 2010
        m10195 core | Thor 2011
        m1771 core | Captain America: The First Avenger 2011
        m24428 core | The Avengers 2012
        m68721 core | Iron Man 3 2013
        m76338 core | Thor: The Dark World 2013
        m100402 core | Captain America: The Winter Soldier 2014
        m118340 core | Guardians of the Galaxy 2014
        m99861 core | Avengers: Age of Ultron 2015
        m102899 core | Ant-Man 2015
        m271110 core | Captain America: Civil War 2016
        m284052 core | Doctor Strange 2016
        m283995 core | Guardians of the Galaxy Vol. 2 2017
        m315635 core | Spider-Man: Homecoming 2017
        m284053 core | Thor: Ragnarok 2017
        m284054 core | Black Panther 2018
        m299536 core | Avengers: Infinity War 2018
        m363088 core | Ant-Man and the Wasp 2018
        m299537 core | Captain Marvel 2019
        m299534 core | Avengers: Endgame 2019
        m429617 core | Spider-Man: Far From Home 2019
        t85271 core | WandaVision 2021
        t88396 core | The Falcon and the Winter Soldier 2021
        t84958 core | Loki 2021
        m497698 core | Black Widow 2021
        t91363 opt r=ANIMATED_EXTENSION | What If...? 2021
        m566525 core | Shang-Chi and the Legend of the Ten Rings 2021
        m524434 core | Eternals 2021
        t88329 rec | Hawkeye 2021
        m634649 core | Spider-Man: No Way Home 2021
        t92749 rec | Moon Knight 2022
        m453395 core | Doctor Strange in the Multiverse of Madness 2022
        t92782 rec | Ms. Marvel 2022
        m616037 core | Thor: Love and Thunder 2022
        t92783 rec | She-Hulk: Attorney at Law 2022
        m894205 opt r=SPECIAL_EPISODE f=special | Werewolf by Night 2022
        m505642 core | Black Panther: Wakanda Forever 2022
        m774752 opt r=SPECIAL_EPISODE f=special | The Guardians of the Galaxy Holiday Special 2022
        m640146 core | Ant-Man and the Wasp: Quantumania 2023
        m447365 core | Guardians of the Galaxy Vol. 3 2023
        t114472 rec | Secret Invasion 2023
        m609681 core | The Marvels 2023
        t122226 rec | Echo 2024
        m533535 core r=CROSSOVER | Deadpool & Wolverine 2024
        t138501 rec | Agatha All Along 2024
        m822119 core | Captain America: Brave New World 2025
        t202555 rec | Daredevil: Born Again 2025
        m986056 core | Thunderbolts* 2025
        t114471 rec | Ironheart 2025
        m617126 core | The Fantastic Four: First Steps 2025
        t198178 rec | Wonder Man 2026
        m969681 core | Spider-Man: Brand New Day 2026
        m1003596 core | Avengers: Doomsday 2026
        t61889 rec | Daredevil 2015
        t38472 opt | Jessica Jones 2015
        t62126 opt | Luke Cage 2016
        t62127 opt | Iron Fist 2017
        t62285 opt r=CROSSOVER | The Defenders 2017
        t67178 opt | The Punisher 2017
        t1403 opt | Agents of S.H.I.E.L.D. 2013
        t61550 opt | Agent Carter 2015
        t68716 opt | Inhumans 2017
        t67466 opt | Runaways 2017
        t66190 opt | Cloak & Dagger 2018
        t88987 opt | Helstrom 2020
        t232125 opt r=SHORT_FILM f=short | I Am Groot 2022
        t241388 opt r=ANIMATED_EXTENSION | Eyes of Wakanda 2025
        m557 alt b=sony r=CROSSOVER | Spider-Man 2002
        m558 alt b=sony r=CROSSOVER | Spider-Man 2 2004
        m559 alt b=sony r=CROSSOVER | Spider-Man 3 2007
        m1930 alt b=sony r=CROSSOVER | The Amazing Spider-Man 2012
        m102382 alt b=sony r=CROSSOVER | The Amazing Spider-Man 2 2014
        m293660 alt b=fox r=CROSSOVER | Deadpool 2016
        m383498 alt b=fox r=CROSSOVER | Deadpool 2 2018
        m263115 alt b=fox r=CROSSOVER | Logan 2017
        m36657 alt b=fox r=CROSSOVER | X-Men 2000
        m127585 alt b=fox r=CROSSOVER | X-Men: Days of Future Past 2014`,
    order: `m1726 m1724 m10138 m10195 m1771 m24428 m68721 m76338 m100402 m118340 m99861 m102899 m271110 m284052 m283995 m315635 m284053 m284054 m299536 m363088 m299537 m299534
        m429617 t85271 t88396 t84958 m497698 m566525 m524434 t88329 m634649 t92749 m453395 t92782 m616037 t92783 m505642 m640146 m447365 t114472 m609681 t122226 m533535 t138501 m822119 t202555 m986056 t114471 m617126 t198178 m969681 m1003596`,
    chrono: `t241388 m1771 t61550 m299537 m1726 m10138 m1724 m10195 m24428 m68721 m76338 m100402 m118340 t232125 m283995 t61889:1 t38472:1 m99861 m102899 t61889:2 t62126:1 t62127:1 t62285 m271110 m497698 m284054 m315635 t67178:1 m284052 t38472:2 t62126:2 t62127:2 t61889:3 t67178:2 t38472:3 m284053 m363088 m299536 m299534
        t84958 t91363 t85271 t88396 m566525 m524434 m429617 m634649 m453395 t88329 t92749 m505642 t122226 t92783 t92782 m616037 t114471 m894205 m774752 m640146 m447365 t114472 m609681 m533535 t138501 t202555:1 t198178 m822119 m986056`,
    needs: `
        m1726 m1771 m118340 m284052 m617126 t92749 m894205 m1724 m10195 <
        m10138 < m1726
        m24428 < m1726 m10195 m1771 ; m10138 m1724
        m68721 < m1726 m24428 ; m10138
        m76338 < m10195 m24428
        m100402 < m1771 m24428
        m99861 < m24428 m100402 ; m68721 m76338
        m102899 < ; m100402 m99861
        m271110 < m1771 m100402 m99861 ; m24428 m102899
        m283995 < m118340
        m315635 < m271110 ; m1726 m24428
        m284053 < m10195 m76338 m99861 ; m24428 m284052
        m284054 < m271110
        m299536 < m24428 m100402 m118340 m99861 m271110 m284053 ; m1726 m1771 m284052 m283995 m315635 m284054
        m363088 < m102899 m271110
        m299537 < ; m24428
        m299534 < m1726 m1771 m24428 m118340 m99861 m102899 m271110 m284053 m299536 ; m10195 m76338 m100402 m284052 m283995 m315635 m284054 m363088 m299537
        m429617 < m315635 m299534 ; m271110 m299536
        t85271 < m99861 m271110 m299536 m299534 ; m363088 m299537
        t88396 < m100402 m271110 m299534 ; m1771 m299536
        t84958 < m24428 m299534 ; m10195 m76338 m284053
        m497698 < m271110 ; m24428 m100402 m99861
        t91363 < ; m1771 m24428 m118340 m284052 m299534
        m566525 < ; m68721 m284052 m299534
        m524434 < ; m299536 m299534
        t88329 < m24428 m299534 ; m99861 m271110 m497698
        m634649 < m315635 m429617 m284052 ; m299536 m299534 m557 m558 m559 m1930 m102382
        m453395 < m284052 t85271 m299536 m299534 ; m634649 ; t91363
        t92782 < ; m299537 m299534
        m616037 < m10195 m284053 m299534 ; m76338 m299536 m118340
        t92783 < ; m1724 m24428 m566525 t61889
        m505642 < m284054 ; m299534
        m774752 < m118340 m283995 ; m299534
        m640146 < m102899 m363088 m299534 ; m271110 t84958
        m447365 < m118340 m283995 m299536 m299534 ; ; m774752
        t114472 < m299537 ; m100402 m24428 m429617
        m609681 < m299537 t92782 t85271 ; m299534 t114472
        t122226 < t88329 ; t61889
        m533535 < m293660 m383498 m263115 t84958 ; m36657 m127585 m299534
        t138501 < t85271 ; m453395
        m822119 < m271110 t88396 ; m1724 m100402 m524434
        t202555 < t61889 ; t67178 t88329 t122226 ; t62285 t92783
        m986056 < m497698 t88396 ; m363088 m822119
        t114471 < m505642 ; m1726
        t198178 < ; m68721 m566525
        m969681 < m315635 m429617 m634649 ; m299534 t61889 t67178
        m1003596 < m299536 m299534 t84958 m617126 m986056 m822119 ; m566525 m505642 m640146 m616037 m634649 m533535 m36657 m127585
        t1403 < ; m24428 m100402
        t61550 < m1771
        t62285 < t61889 t38472 t62126 t62127
        t67178 < t61889
        t62126 < ; t38472
        t241388 < ; m284054
        t232125 < ; m118340 m283995`,
    why: {
        m1003596: { m617126: { ru: 'Объявленные участники фильма: Фантастическая четвёрка', en: 'Announced cast: the Fantastic Four' }, m986056: { ru: 'Объявленные участники фильма: команда «Громовержцев»', en: 'Announced cast: the Thunderbolts team' } }
    }
})

export const xmen = universe({
    id: 'xmen',
    title: { ru: 'Люди Икс', en: 'X-Men' },
    about: { ru: 'Серия студии Fox о мутантах. Хронология в ней местами противоречит сама себе, поэтому смотреть лучше в порядке выхода.', en: 'The Fox series about mutants. Its timeline contradicts itself in places, so release order works best.' },
    alias: ['Дэдпул', 'Deadpool', 'Росомаха', 'Wolverine', 'Мутанты'],
    wd: ['Q2006869'],
    items: `
        m36657 core | X-Men 2000
        m36658 core | X2 2003
        m36668 core | X-Men: The Last Stand 2006
        m2080 rec r=PREQUEL | X-Men Origins: Wolverine 2009
        m49538 core r=PREQUEL | X-Men: First Class 2011
        m76170 rec r=SPIN_OFF | The Wolverine 2013
        m127585 core r=CROSSOVER | X-Men: Days of Future Past 2014
        m293660 rec r=SPIN_OFF | Deadpool 2016
        m246655 core | X-Men: Apocalypse 2016
        m263115 rec r=SPIN_OFF | Logan 2017
        m383498 rec | Deadpool 2 2018
        m320288 core | Dark Phoenix 2019
        m340102 opt r=SPIN_OFF | The New Mutants 2020
        m533535 rec r=CROSSOVER | Deadpool & Wolverine 2024
        t84958 alt b=mcu r=CROSSOVER | Loki 2021`,
    order: 'm36657 m36658 m36668 m2080 m49538 m76170 m127585 m293660 m246655 m263115 m383498 m320288 m340102 m533535',
    chrono: 'm49538 m2080 m36657 m36658 m36668 m76170 m127585 m246655 m320288 m293660 m383498 m340102 m263115 m533535',
    needs: `
        m36657 m340102 <
        m36658 < m36657
        m36668 < m36657 m36658
        m2080 < ; m36657 m36658
        m49538 < ; m36657 m36658
        m76170 < m36657 m36658 m36668
        m127585 < m36657 m36658 m36668 m49538 ; m76170
        m293660 < ; ; m2080
        m246655 < m49538 m127585 ; m36657 m36658
        m263115 < m36657 m36658 ; m36668 m76170 m127585
        m383498 < m293660
        m320288 < m49538 m127585 m246655 ; m36668
        m533535 < m293660 m383498 m263115 t84958 ; m36657 m127585`
})
