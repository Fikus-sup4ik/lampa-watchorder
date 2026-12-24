/**
 * Локальная раздача плагина: node scripts/serve.mjs [порт] [папка со сборкой Lampa]
 * По /plugin/ отдаёт dist/, по /tests/ и /tools/ — проверки и инструменты для консоли Lampa.
 * Второй параметр добавляет саму Lampa с уже включённым плагином, чтобы попробовать в браузере.
 */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize, resolve, sep } from 'node:path'
import { networkInterfaces } from 'node:os'

const port = parseInt(process.argv[2] || '8099', 10)
const lampa = process.argv[3] ? resolve(process.argv[3]) : ''
const folders = { '/plugin/': resolve('dist'), '/tests/': resolve('tests/live'), '/tools/': resolve('tools') }
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' }

// Для пробы плагин заранее вписан в список расширений Lampa — туда же, куда его добавляет «Настройки → Расширения»
const install = `<script>(function(){
    var list = []
    try{ list = JSON.parse(localStorage.getItem('plugins')) || [] }catch(e){}
    if(!list.some(function(item){ return /watchorder/.test(item.url || item) })) localStorage.setItem('plugins', JSON.stringify(list.concat({ url: location.origin + '/plugin/watchorder.min.js', status: 1, name: 'WatchOrder', author: 'local' })))
})()</script>`

createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    const own = Object.keys(folders).find((prefix) => path.startsWith(prefix))
    const root = own ? folders[own] : lampa
    const file = root && join(root, normalize(own ? path.slice(own.length) : path === '/' ? 'index.html' : path))

    response.setHeader('Access-Control-Allow-Origin', '*')
    response.setHeader('Cache-Control', 'no-store')

    if(!file || !file.startsWith(root + sep)) return response.writeHead(404).end()

    try{
        let body = await readFile(file)
        if(path === '/') body = body.toString().replace('<head>', () => '<head>' + install)
        response.writeHead(200, { 'Content-Type': (types[extname(file)] || 'application/octet-stream') + '; charset=utf-8' }).end(body)
    }
    catch(e){
        response.writeHead(404).end()
    }
}).listen(port, () => {
    const hosts = Object.values(networkInterfaces()).flat().filter((i) => i.family === 'IPv4' && !i.internal).map((i) => i.address)
    console.log('Плагин: http://localhost:' + port + '/plugin/watchorder.js')
    hosts.forEach((host) => console.log('  из локальной сети: http://' + host + ':' + port + '/plugin/watchorder.js'))
    if(lampa) ['localhost', ...hosts].forEach((host) => console.log('Lampa с плагином: http://' + host + ':' + port + '/'))
})
