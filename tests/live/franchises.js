/**
 * Живая проверка 26 франшиз внутри настоящей Lampa. Ожидания записаны руками по известным фактам, а не выведены из базы плагина.
 * Запуск: см. docs/TESTING.md. Результат — window.WatchOrderLive.
 *
 * must — обязательны перед целью; list — есть в списке перед целью; soft — могут быть, но не обязательны;
 * no — не должны попасть в список перед целью; foreign — вообще не из этой вселенной;
 * unplaced — место в хронологии неизвестно, и это показано отдельно; tv — сериалы, которые обязаны быть; rec/chrono — верный относительный порядок; parts — деление сериала на сезоны.
 */
(function(){
    var LOTR = ['m120', 'm121', 'm122'], HOBBIT = ['m49051', 'm57158', 'm122917']

    var CASES = [
        { name: 'Marvel', ask: 'Marvel', scope: 'c:mcu', target: 'm299534', must: ['m1726', 'm24428', 'm1771', 'm271110', 'm118340', 'm299536'], no: ['m429617', 't85271', 'm557', 'm36657', 't38472'], tv: ['t84958', 't85271', 't61889'], rec: ['m1726', 'm24428', 'm99861', 'm271110', 'm299536', 'm299534', 't85271'], chrono: ['m1771', 'm299537', 'm1726', 'm24428', 'm271110', 'm299536', 'm299534', 't85271'] },
        { name: 'DC', ask: 'DC', scope: 'c:dceu', target: 'm141052', must: ['m49521', 'm209112'], no: ['m268', 'm1061474', 'm791373'], tv: ['t110492'], rec: ['m49521', 'm209112', 'm141052'], chrono: ['m297762', 'm49521', 'm209112', 'm141052'] },
        { name: 'Harry Potter', ask: 'Гарри Поттер', scope: 'c:wizarding', target: 'm12445', must: ['m671', 'm672', 'm673', 'm674', 'm675', 'm767', 'm12444'], no: ['m259316', 't224377'], tv: ['t224377'], rec: ['m671', 'm12445', 'm259316'], chrono: ['m259316', 'm338953', 'm671', 'm12445'] },
        { name: 'Star Wars', ask: 'Star Wars', scope: 'c:starwars', target: 'm181812', must: ['m11', 'm1891', 'm1892', 'm140607', 'm181808'], no: ['t3122', 'm74849'], tv: ['t82856', 't4194', 't83867'], rec: ['m11', 'm1891', 'm1893', 'm140607', 'm181812'], chrono: ['m1893', 'm1894', 'm1895', 'm330459', 'm11', 'm1891', 'm1892', 't82856', 'm140607', 'm181812'] },
        { name: 'Fast & Furious', ask: 'Форсаж', scope: 'c:fast', target: 'm385687', must: ['m51497', 'm385128'], list: ['m9799'], no: ['t95594'], tv: ['t95594'], rec: ['m9799', 'm51497', 'm168259', 'm385687'], chrono: ['m9799', 'm584', 'm13804', 'm51497', 'm82992', 'm9615', 'm168259', 'm385687'] },
        { name: 'X-Men', ask: 'Люди Икс', scope: 'c:xmen', target: 'm127585', must: ['m36657', 'm36658', 'm36668', 'm49538'], no: ['m293660', 'm320288', 't84958'], tv: ['t84958'], rec: ['m36657', 'm36658', 'm49538', 'm127585', 'm263115'], chrono: ['m49538', 'm36657', 'm36658', 'm36668', 'm263115'] },
        { name: 'The Lord of the Rings', ask: 'Властелин колец', scope: 'c:middleearth', target: 'm122', must: ['m120', 'm121'], soft: HOBBIT, no: ['t84773', 'm123', 'm839033'], tv: ['t84773'], rec: LOTR.concat(HOBBIT), chrono: HOBBIT.concat(LOTR) },
        { name: 'The Hobbit', ask: 'Хоббит', scope: 'c:middleearth', target: 'm122917', must: ['m49051', 'm57158'], soft: LOTR, no: ['m1362', 't84773'], tv: ['t84773'], rec: HOBBIT, chrono: ['m49051', 'm57158', 'm122917', 'm120'] },
        { name: 'The Conjuring', ask: 'Заклятие', scope: 'c:conjuring', target: 'm1038392', must: ['m138843', 'm259693', 'm423108'], tv: [], rec: ['m138843', 'm259693', 'm423108', 'm1038392'], chrono: ['m439079', 'm968051', 'm250546', 'm138843', 'm521029', 'm259693', 'm423108', 'm1038392'] },
        { name: 'Saw', ask: 'Пила', scope: 'c:saw', target: 'm951491', must: ['m176'], soft: ['m298250', 'm602734'], tv: [], rec: ['m176', 'm215', 'm41439', 'm951491'], chrono: ['m176', 'm951491', 'm215', 'm214', 'm41439', 'm602734'] },
        { name: 'Terminator', ask: 'Терминатор', scope: 'c:terminator', target: 'm290859', must: ['m218', 'm280'], no: ['m296', 'm534', 'm87101', 't433'], tv: ['t433', 't239287'], rec: ['m218', 'm280'], chrono: ['m218', 'm280'] },
        { name: 'Alien', ask: 'Чужой', scope: 'c:alien', target: 'm126889', must: ['m70981'], no: ['m395', 'm945961', 't157239'], tv: ['t157239'], rec: ['m348', 'm679', 'm8077', 'm8078'], chrono: ['m70981', 'm126889', 'm348', 'm945961', 'm679', 'm8077', 'm8078'] },
        { name: 'Predator', ask: 'Хищник', scope: 'c:predator', target: 'm169', must: [], list: ['m106'], no: ['m766507', 'm395', 'm34851'], tv: [], rec: ['m106', 'm169', 'm766507'], chrono: ['m766507', 'm106', 'm169', 'm34851', 'm1242898'] },
        { name: 'Mission: Impossible', ask: 'Миссия невыполнима', scope: 'c:mission', target: 'm575265', must: ['m954', 'm353081', 'm575264'], tv: [], rec: ['m954', 'm955', 'm956', 'm56292', 'm177677', 'm353081', 'm575264', 'm575265'], chrono: ['m954', 'm956', 'm353081', 'm575265'] },
        { name: 'John Wick', ask: 'Джон Уик', scope: 'c:wick', target: 'm603692', must: ['m245891', 'm324552', 'm458156'], no: ['m541671'], soft: ['t72710'], tv: ['t72710'], rec: ['m245891', 'm324552', 'm458156', 'm603692', 'm541671'], chrono: ['t72710', 'm245891', 'm324552', 'm458156', 'm541671', 'm603692'] },
        { name: 'Jurassic Park', ask: 'Парк юрского периода', scope: 'c:jurassic', target: 'm507086', must: ['m329', 'm135397', 'm351286'], no: ['m1234821'], tv: ['t93741', 't237512'], rec: ['m329', 'm330', 'm331', 'm135397', 'm351286', 'm507086', 'm1234821'], chrono: ['m329', 'm330', 'm331', 'm135397', 'm351286', 'm507086', 'm1234821'] },
        { name: 'Transformers', ask: 'Трансформеры', scope: 'c:transformers', target: 'm667538', must: ['m424783'], no: ['m1857', 't4269', 'm698687'], tv: ['t4269', 't32910'], rec: ['m1858', 'm8373', 'm38356', 'm91314', 'm335988'], chrono: ['m424783', 'm667538', 'm1858', 'm8373', 'm38356', 'm91314', 'm335988'] },
        { name: 'Avatar', ask: 'Аватар', scope: 'c:avatar', target: 'm83533', must: ['m19995', 'm76600'], foreign: ['m10196', 't246', 't82452'], tv: [], rec: ['m19995', 'm76600', 'm83533'], chrono: ['m19995', 'm76600', 'm83533'] },
        { name: 'The Walking Dead', ask: 'Ходячие мертвецы', scope: 'c:walkingdead', target: 't211684', must: ['t1402'], no: ['t206586', 't94305'], tv: ['t1402', 't62286', 't94305', 't194583', 't206586'], rec: ['t1402', 't211684', 't206586'], chrono: ['t62286', 't1402', 't206586'] },
        { name: 'Game of Thrones', ask: 'Игра престолов', scope: 'c:westeros', target: 't94997', must: [], list: ['t1399'], no: ['t224372'], tv: ['t1399', 't94997', 't224372'], rec: ['t1399', 't94997'], chrono: ['t94997', 't224372', 't1399'] },
        { name: 'Breaking Bad', ask: 'Во все тяжкие', scope: 'c:breakingbad', target: 'm559969', must: ['t1396'], soft: ['t60059'], no: ['t158704'], tv: ['t1396', 't60059'], rec: ['t1396', 'm559969'], chrono: ['t60059', 't1396', 'm559969'] },
        { name: 'Better Call Saul', ask: 'Better Call Saul', scope: 'c:breakingbad', target: 't60059', must: ['t1396'], no: ['t158704'], tv: ['t60059', 't1396'], rec: ['t1396', 't60059'], chrono: ['t60059', 't1396'] },
        { name: 'Stranger Things', ask: 'Очень странные дела', scope: 'c:strangerthings', target: 't66732', must: [], no: ['t224263'], tv: ['t66732', 't224263'], rec: [], chrono: [], parts: ['t66732:1-2', 't224263', 't66732:3-5'] },
        { name: 'One Piece', ask: 'One Piece', scope: 'c:onepiece', target: 'm900667', must: [], list: ['t37854'], no: ['t111110'], tv: ['t37854', 't111110'], rec: ['t37854', 'm900667'], chrono: ['t37854'], unplaced: ['m900667'] },
        { name: 'Naruto', ask: 'Наруто', scope: 'c:naruto', target: 't70881', must: ['t46260', 't31910'], tv: ['t46260', 't31910', 't70881'], rec: ['t46260', 't31910', 'm317442', 't70881'], chrono: ['t46260', 't31910', 'm317442', 't70881'] },
        { name: 'Dragon Ball', ask: 'Драконий жемчуг', scope: 'c:dragonball', target: 't62715', must: ['t12971'], list: ['t12609'], no: ['t12697', 'm14164', 't61709'], tv: ['t12609', 't12971', 't62715'], rec: ['t12609', 't12971', 't62715'], chrono: ['t12609', 't12971', 't62715'] }
    ]

    var ALL = { optional: true, shorts: true, specials: true, animation: true }
    var wait = function(ms){ return new Promise(function(done){ setTimeout(done, ms) }) }
    var refs = function(list){ return list.map(function(item){ return item.ref }) }
    var missing = function(need, have){ return (need || []).filter(function(ref){ return have.indexOf(ref) < 0 }) }
    var present = function(bad, have){ return (bad || []).filter(function(ref){ return have.indexOf(ref) >= 0 }) }

    /** Идут ли ссылки в списке в заданном порядке. Сериал из нескольких кусков меряем по первому. */
    function ordered(want, have){
        var places = want.map(function(ref){ return have.indexOf(ref) })
        for(var i = 0; i < places.length; i++){
            if(places[i] < 0) return want[i] + ' нет'
            if(i && places[i] < places[i - 1]) return want[i] + ' раньше ' + want[i - 1]
        }
        return ''
    }

    function check(test){
        var out = { name: test.name, problems: [], ms: 0 }
        var fail = function(area, text){ out.problems.push(area + ': ' + text) }
        var started = Date.now()
        var api = window.LampaWatchOrder

        return Promise.all([
            api.search(test.ask),
            api.resolve({ ref: test.target }),
            api.resolve({ scope: test.scope })
        ]).then(function(found){
            var search = found[0], one = found[1], all = found[2]
            out.ms = Date.now() - started
            out.title = one.target.title
            out.warnings = one.warnings.concat(all.warnings)

            // 1. Определение франшизы
            if(!one.scope || one.scope.id !== test.scope) fail('франшиза', 'определена как ' + (one.scope && one.scope.id))
            var inGroups = search.groups.some(function(group){ return group.scope === test.scope })
            var inWorks = refs(search.movies.concat(search.tv)).some(function(ref){ return all.universe.works[ref] })
            if(!inGroups && !inWorks) fail('поиск', 'по запросу «' + test.ask + '» не нашлась')

            // 2. Связанные произведения и посторонние
            var members = all.universe.refs()
            out.size = members.length
            if(missing((test.must || []).concat(test.tv || [], test.rec || [], test.chrono || []), members).length) fail('состав', 'не хватает ' + missing((test.must || []).concat(test.tv, test.rec, test.chrono), members))
            if(present(test.foreign, members).length) fail('состав', 'чужие ' + present(test.foreign, members))

            // 3. Что посмотреть до
            var before = api.compose(one.universe, { target: test.target, before: true, mode: 'recommended', filters: ALL })
            var list = refs(before.sequence)
            var required = refs(before.sequence.filter(function(item){ return item.level === 0 }))
            // Сериал ещё шёл — вышедшее до его финала смотреть заранее можно
            var date = one.target.end || one.target.date
            out.required = required.length
            out.before = list.length
            out.list = before.sequence.map(function(item){ return ['!', '+', '·'][item.level] + ' ' + item.work.title })
            if(missing(test.must, required).length) fail('обязательное', 'не хватает ' + missing(test.must, required))
            if(missing(test.list, list).length) fail('список', 'не хватает ' + missing(test.list, list))
            if(present(test.no, list).length) fail('лишнее', present(test.no, list))
            if(present(test.soft, required).length) fail('лишнее обязательное', present(test.soft, required))
            if(!test.must.length && !test.list && list.length) fail('лишнее', list)
            before.sequence.forEach(function(item, index){
                if(!item.reasons.length || !item.quality) fail('обоснование', 'нет у ' + item.ref)
                if(item.level === 0 && item.quality === 'LOW') fail('уверенность', item.ref + ' обязателен при LOW')
                if(item.work.date > date) fail('спойлер', item.ref + ' вышел позже цели')
                if(list.indexOf(item.ref) !== index) fail('повтор', item.ref)
            })

            // 4. Порядки всей вселенной
            var modes = {}
            ;['recommended', 'release', 'chrono'].forEach(function(mode){ modes[mode] = api.compose(all.universe, { mode: mode, filters: ALL }) })
            out.people = modes.recommended.people + '/' + modes.chrono.people
            var bad = ordered(test.rec, refs(modes.recommended.sequence))
            if(bad) fail('рекомендуемый', bad)
            bad = ordered(test.chrono, refs(modes.chrono.sequence))
            if(bad) fail('хронология', bad)
            if(missing(test.unplaced, refs(modes.chrono.unplaced)).length) fail('хронология', 'неизвестное место не показано отдельно')
            var last = ''
            modes.release.sequence.forEach(function(item){
                var season = item.from && item.work.seasons.filter(function(s){ return s.n === item.from })[0]
                var day = season ? season.date : item.work.date
                if(day && day < last) fail('дата выхода', item.ref + ' не на месте')
                last = day || last
            })
            if(test.parts){
                var pieces = modes.chrono.sequence.map(function(item){ return item.ref + (item.from ? ':' + item.from + '-' + item.to : '') })
                bad = ordered(test.parts, pieces)
                if(bad) fail('сезоны', bad)
            }

            // 5. Сериалы
            test.tv.forEach(function(ref){
                var work = all.universe.works[ref]
                if(!work || work.type !== 'tv' || !work.seasons.length) fail('сериал', ref)
            })

            return screen(test, before, fail)
        }).catch(function(error){ fail('сбой', error && (error.stack || error.message) || error) }).then(function(){ return out })
    }

    /** 6–7. Настоящий экран: строки, отметка через меню, отсутствие описаний. */
    function screen(test, before, fail){
        var keep = localStorage.getItem('watchorder_progress')
        var page = function(){ return document.querySelector('.activity--active .wo') }
        var tries = 0

        Lampa.Storage.set('watchorder_progress', {})
        window.LampaWatchOrder.open({ ref: test.target, scope: test.scope, before: true })

        var ready = function(){
            return wait(200).then(function(){
                var node = page()
                if(node && node.querySelector('.wo-hero')) return node
                if(++tries > 100) throw new Error('экран не открылся')
                return ready()
            })
        }

        return ready().then(function(node){
            var rows = node.querySelectorAll('.wo-row')
            var expected = before.sequence.length ? before.sequence.length + 1 : 0
            if(rows.length !== expected) fail('экран', 'строк ' + rows.length + ' вместо ' + expected)
            if(node.querySelector('.wo-row__about')) fail('спойлер', 'видно описание')
            before.sequence.forEach(function(item){
                if(item.work.overview && node.textContent.indexOf(item.work.overview.slice(0, 60)) >= 0) fail('спойлер', 'описание ' + item.ref)
            })
            if(!rows.length) return

            $(rows[0].querySelector('.wo-row__status')).trigger('hover:enter')
            return wait(300).then(function(){
                var option = [].slice.call(document.querySelectorAll('.selectbox .selector')).filter(function(item){ return item.innerText.indexOf('Просмотрено') === 0 })[0]
                if(!option) return fail('статус', 'нет меню')
                $(option).trigger('hover:enter')
                return wait(300)
            }).then(function(){
                if(!rows[0].classList.contains('is-watched')) fail('статус', 'строка не отметилась')
                if(!/Просмотрено 1 из/.test(node.textContent) && before.sequence.length > 1) fail('прогресс', 'не пересчитан')
            })
        }).then(function(){
            if(keep === null) Lampa.Storage.set('watchorder_progress', {})
            else Lampa.Storage.set('watchorder_progress', JSON.parse(keep))
            Lampa.Activity.backward()
            return wait(350)
        })
    }

    var report = window.WatchOrderLive = { done: 0, all: CASES.length, results: [] }

    CASES.reduce(function(chain, test){
        return chain.then(function(){ return check(test) }).then(function(result){
            report.results.push(result)
            report.done++
        })
    }, Promise.resolve()).then(function(){ report.finished = true })
})()
