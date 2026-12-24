import { rollup } from 'rollup'
import { babel } from '@rollup/plugin-babel'
import { minify } from 'terser'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))

const css = {
    name: 'css',
    transform(code, id){
        if(!id.endsWith('.css')) return null
        return { code: 'export default ' + JSON.stringify(code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').trim()), map: null }
    }
}

const bundle = await rollup({
    input: 'src/index.js',
    onwarn: (warning) => { throw new Error(warning.message) },
    plugins: [css, babel({
        babelHelpers: 'bundled',
        extensions: ['.js'],
        // Старые телевизоры (Tizen 2.3, webOS 3) понимают только ES5
        presets: [['@babel/preset-env', { targets: { chrome: '38', safari: '9' }, loose: true, modules: false }]]
    })]
})

const banner = '/* Lampa WatchOrder ' + pkg.version + ' */\n'
const { output } = await bundle.generate({ format: 'iife', intro: 'var WATCHORDER_VERSION = "' + pkg.version + '";' })

mkdirSync('dist', { recursive: true })
writeFileSync('dist/watchorder.js', banner + output[0].code)

const min = await minify(output[0].code, { ecma: 5, compress: true, mangle: true, format: { ascii_only: false } })
writeFileSync('dist/watchorder.min.js', banner + min.code)

const catalog = (await import('../src/data/catalog/index.js')).default
writeFileSync('dist/catalog.json', JSON.stringify(catalog))

console.log('dist/watchorder.js', (output[0].code.length / 1024).toFixed(1) + ' KB;', 'min', (min.code.length / 1024).toFixed(1) + ' KB')
