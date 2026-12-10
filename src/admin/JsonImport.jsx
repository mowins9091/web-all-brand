import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { upsert } from '../lib/db.js'
import { slugify } from '../lib/hooks.js'

// Impor spesifikasi / data model sekaligus lewat JSON.
// Bentuk yang diterima:
//  1. Array model: [{ "slug": "byd-seal", "specs": [...], "price_from": 639000000, ... }]
//     Model baru dibuat bila slug belum ada dan "brand" (slug/nama brand) + "name" diisi.
//  2. Peta slug → spesifikasi: { "byd-seal": [{ "group": "Performa", "label": "Tenaga", "value": "308 hp" }] }
const FIELDS = ['name', 'body_type', 'powertrain', 'price_from', 'price_note', 'tagline', 'variants', 'colors', 'interior', 'exterior', 'specs', 'brochure_url', 'published', 'sort']

// Ekspor memakai format yang sama dengan impor, jadi file hasil ekspor bisa diedit lalu diimpor lagi.
export const exportCars = (cars, brands, full = true) => {
  const B = Object.fromEntries(brands.map((b) => [b.id, b.slug]))
  return JSON.stringify(
    cars.map((c) =>
      full
        ? { slug: c.slug, brand: B[c.brand_id], ...Object.fromEntries(FIELDS.map((k) => [k, c[k] ?? (['colors', 'interior', 'exterior', 'specs', 'variants'].includes(k) ? [] : null)])) }
        : { slug: c.slug, brand: B[c.brand_id], name: c.name, price_from: c.price_from, specs: c.specs }
    ),
    null,
    2
  )
}

export function downloadJson(text, name) {
  const blob = new Blob([text], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

export function JsonExport({ cars, brands }) {
  const [open, setOpen] = useState(false)
  const [brand, setBrand] = useState('')
  const [full, setFull] = useState(true)
  const pick = brand ? cars.filter((c) => c.brand_id === brand) : cars
  const go = () => {
    const tag = brand ? brands.find((b) => b.id === brand)?.slug : 'semua'
    downloadJson(exportCars(pick, brands, full), `mobil-${tag}-${new Date().toISOString().slice(0, 10)}.json`)
    setOpen(false)
  }
  return (
    <span className="export">
      <button className="btn btn--ghost" onClick={() => setOpen((v) => !v)} aria-expanded={open}>Ekspor JSON</button>
      <AnimatePresence>
        {open && (
          <motion.div className="export__pop" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
            <label>Brand
              <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                <option value="">Semua brand</option>
                {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </label>
            <label className="export__opt"><input type="radio" checked={full} onChange={() => setFull(true)} /> Data lengkap (warna, foto, eksterior, spesifikasi)</label>
            <label className="export__opt"><input type="radio" checked={!full} onChange={() => setFull(false)} /> Spesifikasi & harga saja</label>
            <button className="btn btn--solid btn--sm" onClick={go} disabled={!pick.length}>Unduh {pick.length} model</button>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  )
}

function normalise(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.models)) return data.models
  if (data && typeof data === 'object') return Object.entries(data).map(([slug, specs]) => (Array.isArray(specs) ? { slug, specs } : { slug, ...specs }))
  throw new Error('Isi JSON harus berupa array model atau objek slug → spesifikasi.')
}

function checkSpecs(specs, where) {
  if (specs === undefined) return
  if (!Array.isArray(specs)) throw new Error(`${where}: "specs" harus array.`)
  specs.forEach((s, i) => {
    if (!s || typeof s.label !== 'string' || s.value === undefined) throw new Error(`${where}: spesifikasi ke-${i + 1} perlu "label" dan "value".`)
  })
}

export default function JsonImport({ cars, brands }) {
  const [open, setOpen] = useState(false)
  const [txt, setTxt] = useState('')
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)

  const run = async () => {
    setBusy(true)
    setMsg(null)
    try {
      const items = normalise(JSON.parse(txt))
      const findBrand = (v) => v && brands.find((b) => b.id === v || b.slug === v || b.name.toLowerCase() === String(v).toLowerCase())
      const plan = items.map((it, i) => {
        const where = it.slug || it.name || `baris ${i + 1}`
        checkSpecs(it.specs, where)
        const cur = cars.find((c) => (it.id && c.id === it.id) || (it.slug && c.slug === it.slug))
        const patch = Object.fromEntries(FIELDS.filter((k) => it[k] !== undefined).map((k) => [k, it[k]]))
        if (cur) return { ...cur, ...patch, updated_at: new Date().toISOString(), _new: false }
        const brand = findBrand(it.brand || it.brand_id)
        if (!brand || !it.name) throw new Error(`${where}: model belum ada. Untuk model baru isi "brand" dan "name".`)
        return { brand_id: brand.id, slug: it.slug || slugify(`${brand.slug} ${it.name}`), body_type: 'suv', powertrain: 'BEV', colors: [], interior: [], exterior: [], specs: [], published: true, sort: 99, ...patch, _new: true }
      })
      let added = 0
      for (const { _new, ...row } of plan) {
        await upsert('cars', row)
        if (_new) added++
      }
      setMsg({ ok: true, text: `${plan.length} model diproses: ${plan.length - added} diperbarui, ${added} baru.` })
      setTxt('')
    } catch (x) {
      setMsg({ ok: false, text: x.message })
    }
    setBusy(false)
  }

  const download = () => downloadJson(exportCars(cars, brands, false), 'contoh-format-spesifikasi.json')

  return (
    <>
      <button className="btn btn--ghost" onClick={() => setOpen(true)}>Impor JSON</button>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
            <motion.div className="drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 32 }}>
              <header>
                <h2>Impor spesifikasi lewat JSON</h2>
                <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Tutup">✕</button>
              </header>
              <div className="drawer__body">
                <p className="muted small">
                  Satu file untuk semua model. Model dicocokkan lewat <b>slug</b>; hanya kolom yang ada di file yang diubah. Model baru dibuat bila slug belum ada dan kolom <b>brand</b> + <b>name</b> diisi.
                  Kolom yang bisa diisi: {FIELDS.join(', ')}.
                </p>
                <div className="json-ops">
                  <label className="btn btn--ghost btn--sm">
                    Pilih file .json
                    <input type="file" accept="application/json,.json" hidden onChange={async (e) => { const f = e.target.files?.[0]; if (f) setTxt(await f.text()) }} />
                  </label>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={download}>Unduh data sekarang (contoh format)</button>
                </div>
                <textarea className="mono" rows={20} value={txt} onChange={(e) => setTxt(e.target.value)} placeholder={'[\n  {\n    "slug": "byd-seal",\n    "specs": [\n      { "group": "Performa", "label": "Tenaga maks.", "value": "308 hp" }\n    ]\n  }\n]'} />
                {msg && <p className={msg.ok ? 'ok-msg' : 'err'}>{msg.text}</p>}
              </div>
              <footer>
                <button type="button" className="btn btn--ghost" onClick={() => setOpen(false)}>Tutup</button>
                <button type="button" className="btn btn--solid" disabled={busy || !txt.trim()} onClick={run}>{busy ? 'Memproses…' : 'Impor'}</button>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
