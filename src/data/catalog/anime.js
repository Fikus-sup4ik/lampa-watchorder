import { universe } from './parse.js'

export const onepiece = universe({
    id: 'onepiece',
    title: { ru: 'One Piece', en: 'One Piece' },
    about: { ru: 'Главная история — сериал 1999 года. Полнометражные фильмы рассказывают отдельные приключения и сюжет сериала не двигают.', en: 'The 1999 series is the main story. The films are side adventures and do not move its plot.' },
    alias: ['Ван-Пис', 'Ван Пис', 'Луффи', 'Luffy', 'Большой куш'],
    wd: ['Q673'],
    items: `
        t37854 core | One Piece 1999
        t111110 alt b=live r=REMAKE | One Piece 2023
        m41498 opt | One Piece Film: Strong World 2009
        m900667 opt | One Piece Film Red 2022`,
    order: 't37854',
    chrono: 't37854',
    needs: `
        t37854 t111110 <
        m41498 m900667 < ; t37854`,
    why: { m900667: { t37854: { ru: 'Фильм рассчитан на знакомых с командой; весь сериал перед ним не обязателен', en: 'The film assumes you know the crew; you do not need the whole series first' } } }
})

export const naruto = universe({
    id: 'naruto',
    title: { ru: 'Наруто', en: 'Naruto' },
    about: { ru: 'Три сериала подряд: «Наруто», «Ураганные хроники», «Боруто». Из фильмов для сюжета важен только «Последний фильм».', en: 'Three series in a row: Naruto, Shippuden, Boruto. Of the films only The Last matters to the plot.' },
    alias: ['Боруто', 'Boruto', 'Ураганные хроники', 'Shippuden', 'Naruto'],
    wd: ['Q642'],
    exclude: 'm698940',
    items: `
        t46260 core | Naruto 2002
        t31910 core | Naruto Shippūden 2007
        m317442 rec | The Last: Naruto the Movie 2014
        m347201 opt | Boruto: Naruto the Movie 2015
        t70881 core | Boruto: Naruto Next Generations 2017`,
    order: 't46260 t31910 m317442 m347201 t70881',
    chrono: 't46260 t31910 m317442 m347201 t70881',
    needs: `
        t46260 <
        t31910 < t46260
        m317442 < t46260 t31910
        m347201 < t46260 t31910 ; m317442
        t70881 < t46260 t31910 ; m317442 ; m347201`,
    why: { t70881: { m347201: { ru: 'Сериал позже пересказывает этот фильм', en: 'The series later retells this film' } } }
})

export const dragonball = universe({
    id: 'dragonball',
    title: { ru: 'Драконий жемчуг', en: 'Dragon Ball' },
    about: { ru: 'Основная линия: Dragon Ball, Z и Super. GT — отдельное продолжение, Kai — сокращённая версия Z.', en: 'The main line is Dragon Ball, Z and Super. GT is a separate continuation, Kai is a shorter cut of Z.' },
    alias: ['Dragon Ball', 'Жемчуг дракона', 'Драгонболл', 'Гоку', 'Goku'],
    wd: ['Q2020'],
    items: `
        t12609 core | Dragon Ball 1986
        t12971 core | Dragon Ball Z 1989
        t62715 core | Dragon Ball Super 2015
        t236994 rec | Dragon Ball DAIMA 2024
        m126963 rec | Dragon Ball Z: Battle of Gods 2013
        m303857 opt | Dragon Ball Z: Resurrection 'F' 2015
        m503314 core | Dragon Ball Super: Broly 2018
        m610150 core | Dragon Ball Super: Super Hero 2022
        t61709 alt b=kai r=REMAKE | Dragon Ball Z Kai 2009
        t12697 alt b=gt r=ALTERNATE_TIMELINE | Dragon Ball GT 1996
        m18095 alt b=gt r=ALTERNATE_TIMELINE | Dragon Ball GT: A Hero's Legacy 1997
        m14164 alt b=live r=ALTERNATE_TIMELINE | Dragonball Evolution 2009`,
    order: 't12609 t12971 m126963 m303857 t62715 m503314 m610150 t236994',
    chrono: 't12609 t12971 t236994 m126963 m303857 t62715 m503314 m610150',
    needs: `
        t12609 m14164 <
        t12971 < t12609
        t61709 < ; t12609
        t12697 < t12609 t12971
        m18095 < t12697
        m126963 < t12971 ; t12609
        m303857 < t12971 m126963
        t62715 < t12971 ; t12609 ; m126963 m303857
        m503314 < t62715 ; t12971
        m610150 < t62715 ; t12971 m503314
        t236994 < t12971 ; t12609`,
    why: { t62715: { m126963: { ru: 'Первые серии Super пересказывают этот фильм', en: 'The first episodes of Super retell this film' }, m303857: { ru: 'Super пересказывает и этот фильм', en: 'Super retells this film as well' } } }
})
