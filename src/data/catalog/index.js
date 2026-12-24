/** База связей WatchOrder. version — дата правки, по ней плагин сравнивает встроенную и внешнюю базу. */
import { mcu, xmen } from './marvel.js'
import { dceu, dcu } from './dc.js'
import { starwars, alien, predator, terminator, transformers } from './space.js'
import { fast, mission, wick, jurassic, conjuring, saw } from './action.js'
import { wizarding, middleearth, avatar } from './fantasy.js'
import { walkingdead, westeros, breakingbad, strangerthings } from './series.js'
import lists, { collected } from './lists.js'
import { onepiece, naruto, dragonball } from './anime.js'

const base = {
    format: 1,
    version: 20261225,
    collected: collected,
    universes: [
        mcu, starwars, wizarding, middleearth, xmen, dceu, dcu, fast, jurassic, avatar, mission, wick, transformers,
        terminator, alien, predator, conjuring, saw, breakingbad, westeros, walkingdead, strangerthings, onepiece, naruto, dragonball
    ]
}

// Порядки зрителей лежат рядом с базой и обновляются вместе с ней
base.universes.forEach((universe) => { universe.lists = lists[universe.id] || [] })

export default base
