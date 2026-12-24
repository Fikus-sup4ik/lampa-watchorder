/**
 * Проверка сюжетной связи по персонажам.
 * Один и тот же актёр сам по себе ничего не значит. Связью считается только
 * «тот же актёр в роли того же персонажа», и только внутри уже подтверждённой вселенной.
 */

const COMMON = {}
'the and von van der del dr mr mrs ms miss sir lord lady king queen prince princess captain agent officer detective doctor professor general colonel major sergeant lieutenant commander president director young old older younger voice man woman boy girl guard soldier nurse mother father brother sister uncle aunt baby child kid reporter driver bartender student teacher police cop jr sr ii iii'
    .split(' ').forEach((word) => { COMMON[word] = true })

function normalize(name){
    return name.toLowerCase().replace(/[.'’`-]/g, '').trim()
}

function tokens(name){
    return normalize(name).split(/\s+/).filter((word) => word.length > 2 && !COMMON[word])
}

export function sameCharacter(a, b){
    return a.some((x) => b.some((y) => {
        if(normalize(x) === normalize(y)) return tokens(x).length > 0
        const other = tokens(y)
        return tokens(x).some((word) => other.indexOf(word) >= 0)
    }))
}

/** Общие персонажи с тем же актёром. a — место в титрах раннего произведения, b — целевого. */
export function sharedCharacters(first, second){
    const people = {}
    second.cast.forEach((person) => { people[person.p] = person })

    return first.cast.filter((person) => people[person.p] && sameCharacter(person.c, people[person.p].c)).map((person) => ({
        // Из нескольких имён роли берём то, под которым герой известен в обоих произведениях
        name: person.c.filter((name) => sameCharacter([name], people[person.p].c))[0],
        a: person.o,
        b: people[person.p].o
    })).sort((x, y) => (x.a + x.b) - (y.a + y.b))
}

/** Главные герои те же, а играют другие люди: признак отдельной версии истории. */
export function recastLeads(first, second){
    const top = (work) => work.cast.filter((person) => person.o < 4)
    const full = (person) => person.c.map(normalize).filter((name) => name.length > 3 && tokens(name).length)

    return top(first).some((x) => top(second).some((y) =>
        x.p !== y.p && full(x).some((name) => full(y).indexOf(name) >= 0)))
}
