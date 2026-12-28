import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import { AGENTS } from '../data/seed.js'
import { upsert, supabase } from '../lib/db.js'
import { useTable, nextSlots, slugify, rupiah, fmtDate } from '../lib/hooks.js'

const FLOW = ['research', 'analysis', 'seo', 'article', 'content', 'social', 'marketing']
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const year = new Date().getFullYear()

// Kalau Edge Function "agent-run" sudah di-deploy dan mode AI dinyalakan, tiap agen memanggil Claude.
// Kalau belum, agen memakai template berbasis data di database (mode simulasi).
async function askAI(agent, input) {
  if (!supabase) return null
  try {
    const { data, error } = await supabase.functions.invoke('agent-run', { body: { agent, input } })
    if (error || !data?.text) return null
    return data.text
  } catch {
    return null
  }
}

function Avatar({ a, busy }) {
  return (
    <span className={'avatar' + (busy ? ' is-busy' : '')} style={{ '--c': a.color }}>
      <motion.span className="avatar__core" animate={busy ? { scale: [1, 1.18, 1] } : { scale: 1 }} transition={busy ? { repeat: Infinity, duration: 0.9 } : {}} />
      {busy && <motion.span className="avatar__orbit" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }} />}
      <b>{a.name.slice(0, 2)}</b>
    </span>
  )
}

export default function Agents() {
  const { rows: tasks } = useTable('agent_tasks', { order: 'created_at', ascending: false })
  const { rows: brands } = useTable('brands')
  const { rows: cars } = useTable('cars')
  const { rows: articles } = useTable('articles', { order: 'publish_at' })
  const { rows: leads } = useTable('leads', { order: 'created_at' })
  const { rows: keywords } = useTable('keywords', { order: 'keyword' })
  const { rows: posts } = useTable('social_posts', { order: 'scheduled_at' })
  const [busy, setBusy] = useState(null)
  const [running, setRunning] = useState(false)
  const [useAI, setUseAI] = useState(false)
  const [filter, setFilter] = useState('')
  const [open, setOpen] = useState(null)
  const cycle = useRef(0)

  const stats = useMemo(() => {
    const m = {}
    AGENTS.forEach((a) => (m[a.key] = { done: 0, last: null }))
    tasks.forEach((t) => {
      if (!m[t.agent_key]) return
      m[t.agent_key].done++
      if (!m[t.agent_key].last) m[t.agent_key].last = t
    })
    return m
  }, [tasks])

  const log = async (agent_key, title, output, extra = {}) => {
    setBusy(agent_key)
    await wait(900 + Math.random() * 700)
    await upsert('agent_tasks', { agent_key, title, output, status: 'selesai', cycle: cycle.current, created_at: new Date().toISOString(), ...extra })
  }

  const run = async () => {
    setRunning(true)
    cycle.current = Date.now()
    try {
      // 1. Manajer: pilih brand yang paling sedikit dibahas.
      const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]))
      const coverage = brands.map((b) => ({ b, n: articles.filter((a) => a.brands?.includes(b.logo_key || b.slug)).length }))
      coverage.sort((x, y) => x.n - y.n)
      const target = coverage[0]?.b
      const targetCars = cars.filter((c) => c.brand_id === target?.id)
      const car = targetCars[Math.floor(Math.random() * targetCars.length)] || cars[0]
      const carBrand = brands.find((b) => b.id === car.brand_id) || target
      const slot = nextSlots(articles.map((a) => a.publish_at), 1)[0]
      await log('manager', 'Rencana harian', `Fokus hari ini: ${carBrand.name} ${car.name} (brand dengan artikel paling sedikit: ${coverage.slice(0, 3).map((c) => `${c.b.name} ${c.n}`).join(', ')}). Slot tayang berikutnya: ${fmtDate(slot)}.`)

      // 2. Riset
      const topic = `Harga ${carBrand.name} ${car.name} ${year}: Pilihan Warna, Spesifikasi, dan Siapa yang Cocok Membelinya`
      const research = (useAI && (await askAI('research', { car, brand: carBrand.name }))) ||
        `Topik usulan: "${topic}". Alasan: pencarian "harga + model + tahun" biasanya punya niat beli tinggi. Data yang tersedia di database: ${car.colors.length} warna, ${car.specs.length} baris spesifikasi, harga mulai ${rupiah(car.price_from)}. Catatan: harga dan spesifikasi perlu dicek ulang ke dealer sebelum tayang.`
      await log('research', `Topik: ${carBrand.name} ${car.name}`, research)

      // 3. Analisis
      const perBrand = {}
      leads.forEach((l) => (perBrand[l.brand_id] = (perBrand[l.brand_id] || 0) + 1))
      const hot = Object.entries(perBrand).sort((a, b) => b[1] - a[1])[0]
      const hotName = hot ? brands.find((b) => b.id === hot[0])?.name : null
      await log('analysis', 'Prioritas brand', hot ? `Leads terbanyak: ${hotName} (${hot[1]} leads dari total ${leads.length}). Sarankan 1 artikel pendukung untuk ${hotName} minggu ini.` : `Belum ada leads masuk. Prioritas tetap ke brand yang belum punya artikel. Saran: pasang Google Search Console supaya data trafik bisa dibaca.`)

      // 4. SEO
      const kwText = `harga ${carBrand.name} ${car.name}`.toLowerCase()
      const kw = keywords.find((k) => k.keyword === kwText) || (await upsert('keywords', { keyword: kwText, intent: 'transaksional', volume: 0, difficulty: 0, cluster: 'Harga mobil', target_url: `/artikel/${slugify(topic)}` }))
      const metaTitle = `Harga ${carBrand.name} ${car.name} ${year} & Pilihan Warna`.slice(0, 60)
      const metaDesc = `Cek harga ${carBrand.name} ${car.name} ${year} mulai ${rupiah(car.price_from)}, ${car.colors.length} pilihan warna, spesifikasi ${car.powertrain}, dan tips sebelum beli.`.slice(0, 160)
      await log('seo', `Brief: ${kw.keyword}`, `Kata kunci utama: ${kw.keyword}\nTurunan: ${car.name.toLowerCase()} ${year}, warna ${car.name.toLowerCase()}, spesifikasi ${car.name.toLowerCase()}\nMeta title: ${metaTitle}\nMeta description: ${metaDesc}\nH2: Berapa harga ${car.name} sekarang? / Pilihan warna / Spesifikasi singkat / Cocok untuk siapa? / Tanya jawab`)

      // 5. Artikel (draf, perlu review manusia)
      const specLines = car.specs.map((s) => `- **${s.label}:** ${s.value}`).join('\n')
      const template = `Kata kunci **${kw.keyword}** termasuk yang paling sering diketik orang yang sudah serius mau beli. Jadi langsung saja ke angkanya.\n\n## Berapa harga ${carBrand.name} ${car.name} sekarang?\n\nDi data kami, ${car.name} dibuka mulai ${rupiah(car.price_from)}. Angka ini perkiraan on the road Jakarta, jadi pastikan lagi ke sales consultant karena harga bisa beda per kota dan per program dealer.\n\n## Pilihan warna ${car.name}\n\nAda ${car.colors.length} warna: ${car.colors.map((c) => c.name).join(', ')}. Kalau bingung, lihat langsung di [halaman ${car.name}](/mobil/${car.slug}) dan klik palet warnanya.\n\n## Spesifikasi singkat\n\n${specLines}\n\n## Cocok untuk siapa?\n\n${car.tagline} [Catatan editor: tambahkan pengalaman nyata, misalnya test drive atau cerita pemilik.]\n\n## Tanya jawab\n\n[Catatan editor: isi 3 pertanyaan yang paling sering ditanyakan calon pembeli ${car.name}.]`
      const body = (useAI && (await askAI('article', { keyword: kw.keyword, car, brand: carBrand.name, meta: { metaTitle, metaDesc } }))) || template
      const art = await upsert('articles', {
        slug: slugify(topic),
        title: topic,
        excerpt: `${car.tagline} Ini rangkuman harga, warna, dan spesifikasinya.`,
        content: body,
        brands: [carBrand.logo_key || carBrand.slug],
        keywords: [kw.keyword],
        meta_title: metaTitle,
        meta_description: metaDesc,
        status: 'draft',
        publish_at: slot,
        author: useAI ? 'Agen Artikel (AI) · perlu review' : 'Agen Artikel · draf template',
      })
      await log('article', `Draf: ${art.title}`, `Draf disimpan (status draf) untuk slot ${fmtDate(slot)}. Buka menu Artikel, rapikan, lalu ubah status ke "siap" supaya tayang otomatis.`, { ref: art.id })

      // 6. Content creator
      const script = `Reels 30 detik\n0–3s: "${car.name} mulai ${rupiah(car.price_from)}, worth it?"\n3–15s: putar warna ${car.colors.slice(0, 3).map((c) => c.name).join(' → ')}\n15–25s: 3 angka penting: ${car.specs.slice(0, 3).map((s) => s.value).join(', ')}\n25–30s: "Detail lengkap di link bio."`
      await log('content', `Naskah video ${car.name}`, script)

      // 7. Media sosial
      const base = new Date(slot)
      const plan = [
        ['Instagram', 'Reels', 4],
        ['TikTok', 'Video', 10],
        ['Facebook', 'Post', 22],
      ]
      for (const [platform, format, h] of plan) {
        await upsert('social_posts', {
          platform,
          format,
          caption: `${carBrand.name} ${car.name}, mulai ${rupiah(car.price_from)}. Warna favoritmu yang mana? Cek detailnya di Autoverse ID. #${carBrand.name.replace(/\s/g, '')} #${car.name.replace(/\s/g, '')} #mobilbaru #${car.powertrain === 'BEV' ? 'mobillistrik' : 'mobilindonesia'}`,
          scheduled_at: new Date(base.getTime() + h * 3600e3).toISOString(),
          status: 'draf',
          article_id: art.id,
        })
      }
      await log('social', 'Kalender posting', `3 posting dijadwalkan (IG, TikTok, Facebook) mengikuti artikel ${car.name}. Semua berstatus draf sampai disetujui.`)

      // 8. Marketing
      const unassigned = leads.filter((l) => !l.consultant_id).length
      await log('marketing', `Promo ${carBrand.name}`, `Ide promo: "Test drive ${car.name} akhir pekan ini, gratis cek warna langsung di showroom." ${unassigned ? `Ada ${unassigned} leads belum punya sales consultant. Tambahkan consultant untuk brand terkait di menu Sales.` : 'Semua leads sudah punya sales consultant.'}`)

      // 9. Manajer review
      await log('manager', 'Review akhir', `Siklus selesai. Menunggu persetujuan kamu: 1 draf artikel, 3 draf posting. Tidak ada yang tayang otomatis sebelum status artikel diubah ke "siap".`, { status: 'menunggu review' })
    } finally {
      setBusy(null)
      setRunning(false)
    }
  }

  const shown = tasks.filter((t) => !filter || t.agent_key === filter)
  const A = Object.fromEntries(AGENTS.map((a) => [a.key, a]))

  return (
    <div className="agents">
      <div className="crud__bar">
        <h1>Tim Agen <small>{tasks.length} tugas</small></h1>
        <label className="ai-toggle" title={supabase ? 'Memanggil Edge Function agent-run (Claude)' : 'Butuh Supabase + Edge Function agent-run'}>
          <span className="toggle">
            <input type="checkbox" checked={useAI} disabled={!supabase} onChange={(e) => setUseAI(e.target.checked)} />
            <i />
          </span>
          Mode AI {supabase ? '' : '(belum tersambung)'}
        </label>
        <button className="btn btn--solid" disabled={running} onClick={run}>
          {running ? 'Agen sedang bekerja…' : 'Jalankan siklus harian'}
        </button>
      </div>

      <div className="flow">
        <div className={'flow__node flow__node--mgr' + (busy === 'manager' ? ' is-busy' : '')}>
          <Avatar a={A.manager} busy={busy === 'manager'} />
          <span>Manajer</span>
        </div>
        <div className="flow__line">
          {FLOW.map((k, idx) => (
            <div key={k} className={'flow__node' + (busy === k ? ' is-busy' : '')}>
              <Avatar a={A[k]} busy={busy === k} />
              <span>{A[k].name}</span>
              {idx < FLOW.length - 1 && <i className={'flow__arrow' + (running ? ' is-live' : '')} />}
            </div>
          ))}
        </div>
      </div>

      <div className="agent-grid">
        {AGENTS.map((a, k) => (
          <motion.button
            key={a.key}
            className={'agent-card' + (filter === a.key ? ' is-on' : '') + (busy === a.key ? ' is-busy' : '')}
            onClick={() => setFilter(filter === a.key ? '' : a.key)}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: k * 0.04 }}
            whileHover={{ y: -3 }}
          >
            <header>
              <Avatar a={a} busy={busy === a.key} />
              <div>
                <strong>{a.name}</strong>
                <small>{busy === a.key ? 'Sedang bekerja' : stats[a.key].done ? `${stats[a.key].done} tugas selesai` : 'Menunggu tugas'}</small>
              </div>
            </header>
            <p>{a.role}</p>
            {stats[a.key].last && <em>Terakhir: {stats[a.key].last.title}</em>}
          </motion.button>
        ))}
      </div>

      <div className="agents__cols">
        <section>
          <h2>Aktivitas {filter && `· ${A[filter].name}`}</h2>
          <ol className="feed">
            <AnimatePresence initial={false}>
              {shown.slice(0, 60).map((t) => (
                <motion.li key={t.id} layout initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }}>
                  <span className="feed__dot" style={{ background: A[t.agent_key]?.color }} />
                  <button className="feed__head" onClick={() => setOpen(open === t.id ? null : t.id)}>
                    <b>{A[t.agent_key]?.name}</b> {t.title}
                    <time>{fmtDate(t.created_at)}</time>
                    {t.status !== 'selesai' && <span className="chip chip--warn">{t.status}</span>}
                  </button>
                  <AnimatePresence>
                    {open === t.id && (
                      <motion.pre initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                        {t.output}
                      </motion.pre>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
            </AnimatePresence>
            {shown.length === 0 && <li className="muted">Belum ada aktivitas. Tekan “Jalankan siklus harian”.</li>}
          </ol>
        </section>
        <section>
          <h2>Antrian media sosial</h2>
          <ul className="posts">
            {posts.map((p) => (
              <li key={p.id}>
                <span className={`plat plat--${p.platform.toLowerCase()}`}>{p.platform}</span>
                <div>
                  <small>{p.format} · {fmtDate(p.scheduled_at)} · {p.status}</small>
                  <p>{p.caption}</p>
                </div>
                {p.status === 'draf' && <button className="btn btn--ghost btn--sm" onClick={() => upsert('social_posts', { ...p, status: 'disetujui' })}>Setujui</button>}
              </li>
            ))}
            {posts.length === 0 && <li className="muted">Belum ada posting.</li>}
          </ul>
          <p className="muted small">Posting yang disetujui belum otomatis terkirim ke Instagram/TikTok. Untuk itu perlu akses API Meta & TikTok (tahap berikutnya).</p>
        </section>
      </div>
    </div>
  )
}
