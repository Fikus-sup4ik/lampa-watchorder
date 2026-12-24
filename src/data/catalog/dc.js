import { universe } from './parse.js'

export const dceu = universe({
    id: 'dceu',
    title: { ru: 'Расширенная вселенная DC', en: 'DC Extended Universe' },
    about: { ru: 'Фильмы DC с 2013 по 2023 год, от «Человека из стали» до второго «Аквамена». Новая вселенная DC начинается отдельно.', en: 'DC films from 2013 to 2023, from Man of Steel to the second Aquaman. The new DC Universe starts separately.' },
    alias: ['DC', 'ДиСи', 'DCEU', 'Лига справедливости', 'Justice League'],
    wd: ['Q18281265'],
    items: `
        m49521 core | Man of Steel 2013
        m209112 core | Batman v Superman: Dawn of Justice 2016
        m297761 rec | Suicide Squad 2016
        m297762 core | Wonder Woman 2017
        m141052 core | Justice League 2017
        m791373 alt b=snyder r=ALTERNATE_TIMELINE | Zack Snyder's Justice League 2021
        m297802 core | Aquaman 2018
        m287947 rec | Shazam! 2019
        m495764 rec r=SPIN_OFF | Birds of Prey 2020
        m464052 rec r=PREQUEL | Wonder Woman 1984 2020
        m436969 rec | The Suicide Squad 2021
        t110492 rec r=SPIN_OFF | Peacemaker 2022
        m436270 rec r=SPIN_OFF | Black Adam 2022
        m594767 rec | Shazam! Fury of the Gods 2023
        m298618 core r=CROSSOVER | The Flash 2023
        m565770 opt | Blue Beetle 2023
        m572802 core | Aquaman and the Lost Kingdom 2023
        m268 alt b=burton r=CROSSOVER | Batman 1989
        m364 alt b=burton r=CROSSOVER | Batman Returns 1992`,
    order: 'm49521 m209112 m297761 m297762 m141052 m297802 m287947 m495764 m464052 m436969 t110492 m436270 m594767 m298618 m565770 m572802',
    chrono: 'm297762 m464052 m49521 m209112 m297761 m141052 m297802 m287947 m495764 m436969 t110492:1 m436270 m594767 m298618 m565770 m572802',
    needs: `
        m49521 m565770 <
        m209112 < m49521
        m297761 < ; m209112
        m297762 < ; m209112
        m141052 m791373 < m49521 m209112 ; m297762
        m297802 < ; m141052
        m287947 <
        m495764 < ; m297761
        m464052 < m297762
        m436969 < ; m297761 m495764
        t110492 < m436969
        m436270 < ; m287947
        m594767 < m287947
        m298618 < m49521 m141052 ; m209112 m297762 m268 m364
        m572802 < m297802 ; m141052`
})

export const dcu = universe({
    id: 'dcu',
    title: { ru: 'Новая вселенная DC', en: 'DC Universe' },
    about: { ru: 'Вселенная Джеймса Ганна и Питера Сафрана, начатая в 2024 году. С фильмами 2013–2023 годов она почти не связана.', en: 'The continuity led by James Gunn and Peter Safran since 2024, mostly unconnected to the 2013–2023 films.' },
    alias: ['DC', 'ДиСи', 'DCU', 'Супермен', 'Superman'],
    wd: [],
    items: `
        t219543 rec | Creature Commandos 2024
        m1061474 core | Superman 2025
        t110492 core | Peacemaker 2022
        m1081003 core | Supergirl 2026
        t95350 rec | Lanterns 2026
        m436969 alt b=dceu r=CROSSOVER | The Suicide Squad 2021`,
    order: 't219543 m1061474 t110492 m1081003 t95350',
    chrono: 't219543 m1061474 t110492:2',
    needs: `
        t219543 m1061474 < ; ; 
        t110492 < m436969 ; m1061474 t219543
        m1081003 < m1061474
        t95350 < ; m1061474`,
    why: { t110492: { m1061474: { ru: 'Нужен перед вторым сезоном: он продолжает уже новую вселенную', en: 'Needed before season 2, which belongs to the new continuity' }, t219543: { ru: 'Знакомит с героями второго сезона', en: 'Introduces characters of season 2' } } }
})
