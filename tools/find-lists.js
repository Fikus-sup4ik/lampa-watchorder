/**
 * Сбор порядков просмотра, составленных пользователями TMDB, для вселенных из базы.
 * Запускается в консоли Lampa и берёт у неё доступ к TMDB, поэтому ключ нигде не хранится:
 *   $.getScript('/tools/find-lists.js')
 * Через несколько минут WatchOrderLists.save() скачает готовый файл src/data/catalog/lists.js.
 * В файл попадают только номера списков и порядок произведений: имён авторов в нём нет.
 */
(function(){
    var PAGES = 12, PER_KIND = 9
    var CHRONO = /chrono|crono|timeline|story order|in.universe|хронолог/i
    var ORDER = /order|viewing|marathon|machete|watch ?(guide|through)|порядок/i
    // Списки, которые ведёт программа, и рейтинги порядком просмотра не считаются
    var ROBOT = /script|speedmonster|agregarr|copied from|copy of|imported|kometa|official tmdb|rank|\bbest\b|\btop\b/i
    var state = window.WatchOrderLists = { asked: 0, failed: 0, done: 0, all: 0, picked: {}, log: {} }
    var queue = [], busy = 0

    function pump(){
        while(busy < 12 && queue.length) run(queue.shift())
    }

    function run(job){
        busy++
        $.ajax({ url: Lampa.TMDB.api(job.path + '&api_key=' + Lampa.TMDB.key()), timeout: 15000, dataType: 'json' }).then(job.done, function(e){
            if(job.tries++ < 3 && e.status !== 404) return setTimeout(function(){ queue.push(job); pump() }, 1500 * job.tries)
            state.failed++
            job.done(null)
        }).always(function(){ busy--; state.asked++; pump() })
    }

    function get(path){
        return new Promise(function(done){ queue.push({ path: path, done: done, tries: 0 }); pump() })
    }

    function flat(lists){ return lists.reduce(function(a, b){ return a.concat(b) }, []) }
    function range(from, to){ var out = []; for(var i = from; i <= to; i++) out.push(i); return out }
    function pathOf(ref){ return (ref[0] === 't' ? 'tv/' : 'movie/') + ref.slice(1) + '/lists?page=' }

    /** Известный фильм лежит в тысячах общих подборок, редкая часть франшизы — почти только в списках по порядку. */
    function listsOf(refs){
        return Promise.all(refs.map(function(ref){ return get(pathOf(ref) + 1).then(function(page){ return page && { ref: ref, page: page } }) })).then(function(all){
            all = all.filter(function(x){ return x && x.page.total_results > 3 }).sort(function(x, y){ return x.page.total_results - y.page.total_results })
            var seeds = all.slice(0, 3).concat(all.slice(3).slice(-1))
            return Promise.all(flat(seeds.map(function(x){ return range(2, Math.min(x.page.total_pages, PAGES)).map(function(i){ return get(pathOf(x.ref) + i) }) }))).then(function(pages){
                return flat(all.map(function(x){ return x.page }).concat(pages).map(function(page){ return page ? page.results : [] }))
            })
        })
    }

    function whole(id){
        return get('list/' + id + '?page=1').then(function(first){
            if(!first || !first.items) return null
            return Promise.all(range(2, Math.min(first.total_pages || Math.ceil(first.item_count / 20), 8)).map(function(i){ return get('list/' + id + '?page=' + i) })).then(function(rest){
                if(rest.some(function(page){ return !page })) return null
                first.order = flat([first].concat(rest).map(function(page){ return page.items })).map(function(x){ return (x.media_type === 'tv' ? 't' : 'm') + x.id }).filter(function(ref, i, all){ return all.indexOf(ref) === i })
                return first
            })
        })
    }

    function universe(item){
        var refs = Object.keys(item.items)
        var main = refs.filter(function(ref){ return item.items[ref].k !== 'alt' })
        var step = Math.max(1, Math.ceil(main.length / 8))
        var names = [item.title.ru, item.title.en].concat(item.alias).map(function(name){ return name.toLowerCase() })
        var label = function(list){ return list.name + ' ' + (list.description || '') }

        return listsOf(main.filter(function(ref, i){ return i % step === 0 })).then(function(all){
            var seen = {}
            all.forEach(function(list){
                if(list.item_count >= Math.min(3, main.length) && list.item_count <= Math.max(12, refs.length * 1.6) && !ROBOT.test(label(list))) seen[list.id] = list
            })
            var rank = function(list){
                return (CHRONO.test(label(list)) ? 4 : ORDER.test(label(list)) ? 3 : 0) + (names.some(function(name){ return list.name.toLowerCase().indexOf(name) >= 0 }) ? 2 : 0) + (list.item_count >= main.length * 0.6 ? 1 : 0)
            }
            var sorted = Object.keys(seen).map(function(id){ return seen[id] }).sort(function(a, b){ return rank(b) - rank(a) })
            var isChrono = function(list){ return CHRONO.test(label(list)) }
            var best = sorted.filter(isChrono).slice(0, 18).concat(sorted.filter(function(list){ return !isChrono(list) }).slice(0, 28))
            return Promise.all(best.map(function(list){ return whole(list.id) }))
        }).then(function(lists){
            var authors = {}
            var good = lists.filter(Boolean).map(function(list){
                var known = list.order.filter(function(ref){ return item.items[ref] })
                var own = known.filter(function(ref){ return main.indexOf(ref) >= 0 }).length
                return { id: Number(list.id), name: list.name, by: list.created_by, chrono: CHRONO.test(label(list)), named: ORDER.test(label(list)), order: list.order, known: known.length, share: known.length / list.order.length, main: own / main.length }
            }).filter(function(list){ return list.known >= 2 && list.share >= 0.7 && list.main >= 0.3 }).sort(function(a, b){
                return (b.chrono * 2 + b.named + b.share * b.main * 2) - (a.chrono * 2 + a.named + a.share * a.main * 2)
            }).filter(function(list){
                // Один человек — один голос в каждом виде порядка
                var key = list.by + (list.chrono ? ':chrono' : '')
                return authors[key] ? false : authors[key] = true
            })
            good = good.filter(function(list){ return list.chrono }).slice(0, PER_KIND).concat(good.filter(function(list){ return !list.chrono }).slice(0, PER_KIND))

            state.picked[item.id] = good.map(function(list){ return { id: list.id, chrono: list.chrono ? 1 : 0, order: list.order.join(' ') } })
            state.log[item.id] = good.map(function(list){ return list.id + (list.chrono ? ' chrono ' : list.named ? ' order ' : ' ') + list.name.slice(0, 50) + ' ' + list.known + '/' + list.order.length + ' ' + Math.round(list.main * 100) + '%' })
            state.done++
        })
    }

    state.text = function(){
        return '/**\n * Порядки просмотра, составленные пользователями TMDB: https://www.themoviedb.org/list/<id>\n * chrono — автор подписал список как хронологию событий. Собрано инструментом tools/find-lists.js, руками не правится.\n */\nexport const collected = \'' + new Date().toISOString().slice(0, 10) + '\'\n\nexport default ' + JSON.stringify(state.picked, null, 1).replace(/\{\n\s+"id": (\d+),\n\s+"chrono": (\d),\n\s+"order": ("[^"]*")\n\s+\}/g, '{ "id": $1, "chrono": $2, "order": $3 }') + '\n'
    }

    state.save = function(){
        var link = document.createElement('a')
        link.href = URL.createObjectURL(new Blob([state.text()], { type: 'text/javascript' }))
        link.download = 'lists.js'
        link.click()
    }

    $.getJSON('/plugin/catalog.json').then(function(catalog){
        state.all = catalog.universes.length
        catalog.universes.forEach(universe)
    })
})()
