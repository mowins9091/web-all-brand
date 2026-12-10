// Setelah build: buat salinan index.html untuk setiap rute supaya GitHub Pages menjawab 200 (bukan 404),
// buat 404.html sebagai cadangan rute baru, dan buat sitemap.xml.
import fs from 'node:fs'
import path from 'node:path'

const dist = 'dist'
const site = (process.env.SITE_URL || '').replace(/\/$/, '')
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const read = (f) => fs.readFileSync(f, 'utf8')

const brands = [...read('src/data/seed.js').matchAll(/slug: '([a-z0-9-]+)', name:/g)].map((m) => m[1])
const cars = [...read('src/data/seed.js').matchAll(/^\s*car\('b-[a-z-]+', '([a-z0-9-]+)'/gm)].map((m) => m[1])
const lineup = read('src/data/lineup.js')
cars.push(...[...lineup.matchAll(/^\s*t\('([a-z0-9-]+)'/gm)].map((m) => `toyota-${m[1]}`), ...[...lineup.matchAll(/^\s*ch\('b-[a-z-]+', '([a-z0-9-]+)'/gm)].map((m) => `chery-${m[1]}`))
for (const f of ['byd', 'xpeng']) cars.push(...JSON.parse(read(`src/data/katalog/${f}.json`)).map((c) => c.slug))
brands.push('hyundai-ev', 'chery-bensin') // slug lama, dialihkan ke brand gabungan di Home.jsx
const allArticles = JSON.parse(read('src/data/artikel.json'))
const articles = allArticles.map((a) => a.slug)
const liveArticles = allArticles.filter((a) => ['siap', 'published'].includes(a.status) && new Date(a.jadwal_terbit) <= new Date()).map((a) => `artikel/${a.slug}`)

const routes = ['showroom/premium', 'showroom/energi-baru', 'showroom/ice', 'artikel',
  ...brands.map((b) => `brand/${b}`), ...[...new Set(cars)].map((c) => `mobil/${c}`), ...articles.map((a) => `artikel/${a}`)]

for (const r of routes) {
  fs.mkdirSync(path.join(dist, r), { recursive: true })
  fs.writeFileSync(path.join(dist, r, 'index.html'), html)
}
fs.writeFileSync(path.join(dist, '404.html'), html)

// Admin = aplikasi terpisah di dist/admin/. Sub-halamannya diberi salinan HTML admin.
const adminHtml = read(path.join(dist, 'admin', 'index.html'))
const adminRoutes = ['mobil', 'brand', 'artikel', 'leads', 'sales', 'kontak', 'promo', 'isi', 'seo', 'agen']
for (const r of adminRoutes) {
  fs.mkdirSync(path.join(dist, 'admin', r), { recursive: true })
  fs.writeFileSync(path.join(dist, 'admin', r, 'index.html'), adminHtml)
}

if (site) {
  const pub = ['', ...routes.filter((r) => !r.startsWith('artikel/')), ...liveArticles]
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pub.map((r) => `  <url><loc>${site}/${r}</loc></url>`).join('\n')}\n</urlset>\n`
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), xml)
  fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${site}/sitemap.xml\n`)
}
console.log(`postbuild: ${routes.length} rute, sitemap ${site ? 'dibuat' : 'dilewati (SITE_URL kosong)'}`)
