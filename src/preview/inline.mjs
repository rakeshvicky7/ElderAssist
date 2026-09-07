/* Folds the demo build into one self-contained HTML fragment suitable for
   publishing as an Artifact: no doctype/html/head/body wrapper, all CSS and
   JS inline, only Google Fonts fetched from outside. */
import fs from 'node:fs'
import path from 'node:path'

const dir = 'dist-demo'
const assets = path.join(dir, 'assets')
const files = fs.readdirSync(assets)

const css = files.find((f) => f.endsWith('.css'))
const js = files.find((f) => f.endsWith('.js'))

const cssText = fs.readFileSync(path.join(assets, css), 'utf8')
const jsText = fs.readFileSync(path.join(assets, js), 'utf8')

const out = `<title>ElderAssist</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
${cssText}
</style>
<div id="root"></div>
<script type="module">
${jsText}
</script>
`

fs.writeFileSync('elderassist-demo.html', out)
console.log(
  'elderassist-demo.html',
  (Buffer.byteLength(out) / 1024 / 1024).toFixed(2),
  'MB'
)
