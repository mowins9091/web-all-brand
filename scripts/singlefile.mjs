// Membuat pratinjau satu file HTML (untuk dibagikan sebagai link) dari hasil build.
// Pakai: VITE_PREVIEW_SINGLEFILE=1 npx vite build --outDir dist-preview && node scripts/singlefile.mjs
import fs from 'node:fs'
const dir = 'dist-preview'
let html = fs.readFileSync(`${dir}/index.html`, 'utf8')
html = html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, (_, src) => {
  const js = fs.readFileSync(dir + src.replace(/^\./, ''), 'utf8').replace(/<\/script/gi, '<\\/script')
  return `<script type="module">${js}</script>`
})
html = html.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/, (_, href) => `<style>${fs.readFileSync(dir + href.replace(/^\./, ''), 'utf8')}</style>`)
const title = html.match(/<title>.*?<\/title>/)[0]
const head = html.match(/<head>([\s\S]*?)<\/head>/)[1]
  .replace(/<meta charset[^>]*>|<meta name="viewport"[^>]*>|<link rel="icon"[^>]*>/g, '')
  .replace(title, '')
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1]
const out = `<title>AutoverseCar Showroom</title>\n${head}\n${body}`
fs.writeFileSync('/tmp/claude-0/paviliun-preview.html', out)
console.log('ok', (out.length / 1024).toFixed(0), 'KB')
