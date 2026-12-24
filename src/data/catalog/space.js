import { universe } from './parse.js'

export const starwars = universe({
    id: 'starwars',
    title: { ru: 'Звёздные войны', en: 'Star Wars' },
    about: { ru: 'Начинать лучше с эпизода IV: в хронологическом порядке приквелы заранее раскрывают главный поворот оригинальной трилогии.', en: 'Start with Episode IV: watched chronologically, the prequels give away the biggest twist of the original trilogy.' },
    alias: ['Мандалорец', 'The Mandalorian', 'Джедаи', 'Скайуокер'],
    wd: ['Q462'],
    exclude: 'm72803 m394387 t85536 m1126842 t6472',
    items: `
        m11 core | Star Wars 1977
        m1891 core | The Empire Strikes Back 1980
        m1892 core | Return of the Jedi 1983
        m1893 core r=PREQUEL | Star Wars: Episode I - The Phantom Menace 1999
        m1894 core r=PREQUEL | Star Wars: Episode II - Attack of the Clones 2002
        m1895 core r=PREQUEL | Star Wars: Episode III - Revenge of the Sith 2005
        m140607 core | Star Wars: The Force Awakens 2015
        m181808 core | Star Wars: The Last Jedi 2017
        m181812 core | Star Wars: The Rise of Skywalker 2019
        m330459 rec r=SPIN_OFF | Rogue One: A Star Wars Story 2016
        m348350 opt r=SPIN_OFF | Solo: A Star Wars Story 2018
        m12180 opt r=ANIMATED_EXTENSION | Star Wars: The Clone Wars 2008
        t4194 rec r=ANIMATED_EXTENSION | Star Wars: The Clone Wars 2008
        t105971 opt r=SPIN_OFF | Star Wars: The Bad Batch 2021
        t60554 rec r=ANIMATED_EXTENSION | Star Wars Rebels 2014
        t79093 opt r=ANIMATED_EXTENSION | Star Wars Resistance 2018
        t203085 opt f=short r=SHORT_FILM | Star Wars: Tales of the Jedi 2022
        t251091 opt f=short r=SHORT_FILM | Star Wars: Tales of the Empire 2024
        t288055 opt f=short r=SHORT_FILM | Star Wars: Tales of the Underworld 2025
        t289219 opt r=ANIMATED_EXTENSION | Star Wars: Maul - Shadow Lord 2026
        t82856 rec r=RELATED_SERIES | The Mandalorian 2019
        t115036 rec r=SPIN_OFF | The Book of Boba Fett 2021
        t92830 rec r=RELATED_SERIES | Obi-Wan Kenobi 2022
        t83867 rec r=PREQUEL | Andor 2022
        t114461 rec r=SPIN_OFF | Ahsoka 2023
        t114479 opt r=PREQUEL | The Acolyte 2024
        t202879 opt r=RELATED_SERIES | Star Wars: Skeleton Crew 2024
        m1228710 rec | The Mandalorian and Grogu 2026
        t202998 alt b=kids r=ANIMATED_EXTENSION | Star Wars: Young Jedi Adventures 2023
        t114478 alt b=visions r=ALTERNATE_TIMELINE | Star Wars: Visions 2021
        t3122 alt b=legends r=ALTERNATE_TIMELINE | Star Wars: Clone Wars 2003
        t25 alt b=legends r=ALTERNATE_TIMELINE | Star Wars: Droids 1985
        t3478 alt b=legends r=ALTERNATE_TIMELINE | Ewoks 1985
        m74849 alt b=legends r=ALTERNATE_TIMELINE | The Star Wars Holiday Special 1978
        m1884 alt b=legends r=ALTERNATE_TIMELINE | The Ewok Adventure 1984
        m10372 alt b=legends r=ALTERNATE_TIMELINE | Ewoks: The Battle for Endor 1985`,
    order: 'm11 m1891 m1892 m1893 m1894 m12180 t4194 m1895 t105971 t60554 t83867 m330459 m348350 t92830 t82856 t115036 t114461 t202879 m1228710 t79093 m140607 m181808 m181812 t114479 t203085 t251091 t288055 t289219',
    chrono: 't114479 m1893 t203085 m1894 m12180 t4194 m1895 t105971 t289219 m348350 t92830 t83867 t60554 m330459 m11 m1891 m1892 t82856:1-2 t115036 t82856:3 t114461 t202879 m1228710 t79093 m140607 m181808 m181812',
    needs: `
        m11 <
        m1891 < m11
        m1892 < m11 m1891
        m1893 < ; m11 m1891 m1892
        m1894 < m1893 ; m11 m1891 m1892
        m1895 < m1893 m1894 ; m11 m1891 m1892 t4194
        m140607 < m11 m1891 m1892
        m181808 < m11 m1891 m1892 m140607
        m181812 < m11 m1891 m1892 m140607 m181808 ; m1893 m1894 m1895
        m330459 < ; m11 t83867
        t83867 < ; m11
        m348350 < ; m11 m1891
        m12180 < m1894 ; m1893
        t4194 < m1894 ; m1893 m12180
        t105971 < t4194 ; m1895
        t60554 < ; m11 m1891 m1892 t4194
        t79093 < ; m140607
        t92830 < m1893 m1894 m1895 ; m11
        t82856 < ; m11 m1891 m1892
        t115036 < t82856 ; m1891 m1892
        t114461 < t60554 ; t4194 t82856 m1895
        t114479 < ; m1893
        t202879 < ; m1892 t82856
        m1228710 < t82856 ; t115036 m1892
        t203085 < ; m1894 t4194
        t251091 < ; t4194 m1895
        t288055 < ; t4194 t105971
        t289219 < t4194 ; m1893`,
    why: {
        m1893: { m11: { ru: 'Приквел снят для тех, кто знает оригинал: после него поворот эпизода V уже не сработает', en: 'The prequel assumes you know the original: it spoils a twist of Episode V' } }
    }
})

export const alien = universe({
    id: 'alien',
    title: { ru: 'Чужой', en: 'Alien' },
    about: { ru: 'Четыре фильма о Рипли, приквелы «Прометей» и «Завет», отдельные истории «Ромул» и «Чужой: Земля».', en: 'Four films about Ripley, the prequels Prometheus and Covenant, and the standalone stories Romulus and Alien: Earth.' },
    alias: ['Прометей', 'Prometheus', 'Ксеноморф'],
    wd: ['Q1990792'],
    exclude: 'm1725821 m1783155',
    items: `
        m348 core | Alien 1979
        m679 core | Aliens 1986
        m8077 core | Alien³ 1992
        m8078 core | Alien Resurrection 1997
        m70981 rec r=PREQUEL | Prometheus 2012
        m126889 rec r=PREQUEL | Alien: Covenant 2017
        m945961 rec r=SPIN_OFF | Alien: Romulus 2024
        t157239 rec r=PREQUEL | Alien: Earth 2025
        m395 alt b=avp r=CROSSOVER | AVP: Alien vs. Predator 2004
        m440 alt b=avp r=CROSSOVER | Aliens vs Predator: Requiem 2007`,
    order: 'm348 m679 m8077 m8078 m70981 m126889 m945961 t157239',
    chrono: 'm70981 m126889 t157239 m348 m945961 m679 m8077 m8078',
    needs: `
        m348 <
        m679 < m348
        m8077 < m348 m679
        m8078 < m348 m679 m8077
        m70981 < ; m348
        m126889 < m70981 ; m348
        m945961 < m348 ; m679 m70981
        t157239 < ; m348 m679`
})

export const predator = universe({
    id: 'predator',
    title: { ru: 'Хищник', en: 'Predator' },
    about: { ru: 'Почти каждая часть — отдельная охота с новыми героями. Обязательных зависимостей мало.', en: 'Almost every entry is a separate hunt with new characters, so few of them depend on each other.' },
    alias: ['Добыча', 'Prey', 'Яутжа'],
    wd: ['Q2138108'],
    items: `
        m106 core | Predator 1987
        m169 core | Predator 2 1990
        m34851 rec | Predators 2010
        m346910 rec | The Predator 2018
        m766507 rec r=PREQUEL | Prey 2022
        m1376434 rec r=ANIMATED_EXTENSION | Predator: Killer of Killers 2025
        m1242898 rec r=SPIN_OFF | Predator: Badlands 2025
        m395 alt b=avp r=CROSSOVER | AVP: Alien vs. Predator 2004
        m440 alt b=avp r=CROSSOVER | Aliens vs Predator: Requiem 2007
        m348 alt b=alien r=CROSSOVER | Alien 1979
        m679 alt b=alien r=CROSSOVER | Aliens 1986`,
    order: 'm106 m169 m34851 m346910 m766507 m1376434 m1242898',
    chrono: 'm766507 m106 m169 m34851 m346910 m1242898',
    needs: `
        m106 <
        m169 < ; m106
        m34851 < ; m106
        m346910 < ; m106 m169
        m766507 < ; m106
        m1376434 < ; m106 m766507
        m1242898 < ; m106
        m395 < ; m348 m106
        m440 < m395 ; m679`
})

export const terminator = universe({
    id: 'terminator',
    title: { ru: 'Терминатор', en: 'Terminator' },
    about: { ru: 'После второго фильма история расходится: каждое следующее продолжение предлагает свою версию будущего.', en: 'After the second film the story splits: each later sequel offers its own version of the future.' },
    alias: ['Скайнет', 'Skynet', 'Сара Коннор'],
    wd: ['Q620588'],
    items: `
        m218 core | The Terminator 1984
        m280 core | Terminator 2: Judgment Day 1991
        m296 alt b=t3 r=ALTERNATE_TIMELINE | Terminator 3: Rise of the Machines 2003
        m534 alt b=t3 r=ALTERNATE_TIMELINE | Terminator Salvation 2009
        t433 alt b=chronicles r=ALTERNATE_TIMELINE | Terminator: The Sarah Connor Chronicles 2008
        m87101 alt b=genisys r=REBOOT | Terminator Genisys 2015
        m290859 alt b=darkfate r=ALTERNATE_TIMELINE | Terminator: Dark Fate 2019
        t239287 alt b=zero r=ALTERNATE_TIMELINE | Terminator Zero 2024`,
    order: 'm218 m280 m296 m534 t433 m87101 m290859 t239287',
    chrono: 'm218 m280 m296 m534',
    needs: `
        m218 <
        m280 < m218
        m296 t433 m290859 < m218 m280
        m534 < m218 m280 m296
        m87101 < m218 m280
        t239287 < ; m218 m280`
})

export const transformers = universe({
    id: 'transformers',
    title: { ru: 'Трансформеры', en: 'Transformers' },
    about: { ru: 'Пять фильмов Майкла Бэя и мягкий перезапуск с «Бамблби». Мультсериалы и «Трансформеры: Начало» рассказывают отдельные истории.', en: 'Five Michael Bay films and a soft restart with Bumblebee. The cartoons and Transformers One tell separate stories.' },
    alias: ['Бамблби', 'Bumblebee', 'Автоботы', 'Оптимус Прайм'],
    wd: ['Q2073466', 'Q1323565'],
    items: `
        m1858 core | Transformers 2007
        m8373 core | Transformers: Revenge of the Fallen 2009
        m38356 core | Transformers: Dark of the Moon 2011
        m91314 core | Transformers: Age of Extinction 2014
        m335988 core | Transformers: The Last Knight 2017
        m424783 core r=PREQUEL | Bumblebee 2018
        m667538 core | Transformers: Rise of the Beasts 2023
        m698687 alt b=one r=REBOOT | Transformers One 2024
        t4269 alt b=g1 r=ALTERNATE_TIMELINE | The Transformers 1984
        m1857 alt b=g1 r=ALTERNATE_TIMELINE | The Transformers: The Movie 1986
        t19237 alt b=g1 r=ALTERNATE_TIMELINE | Transformers: The Headmasters 1987
        t19553 alt b=g1 r=ALTERNATE_TIMELINE | Transformers: Victory 1989
        t20469 alt b=rid2000 r=ALTERNATE_TIMELINE | Transformers: Robots in Disguise 2000
        t982 alt b=unicron r=ALTERNATE_TIMELINE | Transformers: Armada 2002
        t10085 alt b=unicron r=ALTERNATE_TIMELINE | Transformers: Cybertron 2005
        t10548 alt b=animated r=ALTERNATE_TIMELINE | Transformers: Animated 2007
        t32910 alt b=prime r=ALTERNATE_TIMELINE | Transformers: Prime 2010
        t63090 alt b=prime r=ALTERNATE_TIMELINE | Transformers: Robots in Disguise 2015
        t85521 alt b=rescue r=ALTERNATE_TIMELINE | Transformers: Rescue Bots Academy 2018
        t157747 alt b=earthspark r=ALTERNATE_TIMELINE | Transformers: EarthSpark 2022
        t295480 alt b=cyberworld r=ALTERNATE_TIMELINE | Transformers: Cyberworld 2025`,
    order: 'm1858 m8373 m38356 m91314 m335988 m424783 m667538',
    chrono: 'm424783 m667538 m1858 m8373 m38356 m91314 m335988',
    needs: `
        m1858 m424783 m698687 t4269 <
        m8373 < m1858
        m38356 < m1858 m8373
        m91314 < ; m1858 m38356
        m335988 < m91314 ; m1858 m38356
        m667538 < m424783
        m1857 < t4269
        t19237 < t4269 ; m1857
        t63090 < t32910`
})
