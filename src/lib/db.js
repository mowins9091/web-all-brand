// Lapisan data. Kalau VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY diisi, semua baca/tulis ke Supabase.
// Kalau belum, website tetap jalan memakai penyimpanan lokal browser (mode demo) supaya tampilan bisa dicoba.
import { createClient } from '@supabase/supabase-js'
import * as seed from '../data/seed.js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && key ? createClient(url, key) : null
export const isDemo = !supabase

const TABLES = ['brands', 'cars', 'articles', 'leads', 'consultants', 'keywords', 'article_scores', 'agent_tasks', 'social_posts', 'contacts', 'promos', 'site_content']
const LS = 'paviliun-demo-v3'

function loadLocal() {
  try {
    const raw = localStorage.getItem(LS)
    if (raw) {
      const d = JSON.parse(raw)
      TABLES.forEach((t) => (d[t] ||= structuredClone(seed[t] || [])))
      return d
    }
  } catch {}
  const fresh = {}
  TABLES.forEach((t) => (fresh[t] = structuredClone(seed[t] || [])))
  return fresh
}
let mem = loadLocal()
const persist = () => {
  try {
    localStorage.setItem(LS, JSON.stringify(mem))
  } catch {}
}

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()))

const listeners = new Set()
export const onChange = (fn) => (listeners.add(fn), () => listeners.delete(fn))
const emit = (table) => listeners.forEach((fn) => fn(table))

export async function list(table, { order = 'sort', ascending = true } = {}) {
  if (supabase) {
    let q = supabase.from(table).select('*')
    if (order) q = q.order(order, { ascending, nullsFirst: false })
    const { data, error } = await q
    if (error) throw error
    return data
  }
  const rows = [...(mem[table] || [])]
  if (order) rows.sort((a, b) => ((a[order] ?? 0) > (b[order] ?? 0) ? 1 : -1) * (ascending ? 1 : -1))
  return rows
}

export async function upsert(table, row) {
  const r = { ...row }
  if (!r.id) r.id = uid()
  if (!r.created_at && !mem[table]?.some((x) => x.id === r.id)) r.created_at = new Date().toISOString()
  if (supabase) {
    const { data, error } = await supabase.from(table).upsert(r).select().single()
    if (error) throw error
    emit(table)
    return data
  }
  const arr = mem[table] || (mem[table] = [])
  const i = arr.findIndex((x) => x.id === r.id)
  if (i >= 0) arr[i] = { ...arr[i], ...r }
  else arr.push(r)
  persist()
  emit(table)
  return r
}

export async function remove(table, id) {
  if (supabase) {
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) throw error
  } else {
    mem[table] = (mem[table] || []).filter((x) => x.id !== id)
    persist()
  }
  emit(table)
}

export function resetDemo() {
  try { localStorage.removeItem(LS) } catch {}
  mem = loadLocal()
  TABLES.forEach(emit)
}

// Artikel hanya tampil kalau statusnya bukan draf dan jam tayangnya sudah lewat.
export const isLive = (a) => (a.status === 'siap' || a.status === 'published') && new Date(a.publish_at) <= new Date()

// Auth admin. Supabase: email + password. Mode demo: kode "demo".
let demoSession = false
export async function signIn(email, password) {
  if (supabase) {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return true
  }
  if (password === 'demo') {
    try { sessionStorage.setItem('paviliun-admin', '1') } catch {}
    demoSession = true
    return true
  }
  throw new Error('Mode demo: pakai kata sandi "demo".')
}
export async function isSignedIn() {
  if (supabase) return !!(await supabase.auth.getSession()).data.session
  try { if (sessionStorage.getItem('paviliun-admin') === '1') return true } catch {}
  return demoSession
}
export async function signOut() {
  if (supabase) await supabase.auth.signOut()
  try { sessionStorage.removeItem('paviliun-admin') } catch {}
  demoSession = false
}

// Unggah gambar. Supabase: masuk ke bucket Storage "media" (publik) lalu kembalikan URL-nya.
// Mode demo: gambar diperkecil lalu disimpan sebagai data URL di browser.
// trim = potong ruang kosong (putih/transparan) di sekeliling foto mobil supaya mobil tampil sebesar mungkin.
function trimBox(ctx, w, h) {
  const d = ctx.getImageData(0, 0, w, h).data
  let x0 = w, y0 = h, x1 = -1, y1 = -1
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const a = d[i + 3]
      if (a > 16 && !(d[i] > 244 && d[i + 1] > 244 && d[i + 2] > 244)) {
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
    }
  if (x1 < 0) return null
  const m = Math.round(Math.max(x1 - x0, y1 - y0) * 0.02)
  return { x: Math.max(0, x0 - m), y: Math.max(0, y0 - m), w: Math.min(w, x1 + m + 1) - Math.max(0, x0 - m), h: Math.min(h, y1 + m + 1) - Math.max(0, y0 - m) }
}

// Latar putih polos yang menyambung ke tepi foto dibuat transparan (flood fill dari tepi),
// jadi bodi mobil putih di tengah tetap utuh.
function clearWhiteBg(ctx, w, h) {
  const img = ctx.getImageData(0, 0, w, h)
  const d = img.data
  const seen = new Uint8Array(w * h)
  const stack = []
  const white = (p) => d[p * 4 + 3] < 16 || (d[p * 4] > 236 && d[p * 4 + 1] > 236 && d[p * 4 + 2] > 236)
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x)
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1)
  let cleared = 0
  while (stack.length) {
    const p = stack.pop()
    if (seen[p] || !white(p)) continue
    seen[p] = 1
    d[p * 4 + 3] = 0
    cleared++
    const x = p % w
    if (x > 0) stack.push(p - 1)
    if (x < w - 1) stack.push(p + 1)
    if (p >= w) stack.push(p - w)
    if (p < w * (h - 1)) stack.push(p + w)
  }
  // Hanya dipakai bila latarnya memang putih (lebih dari 15% gambar).
  if (cleared > w * h * 0.15) ctx.putImageData(img, 0, 0)
}

const shrink = (file, max = 1600, trim = false) =>
  new Promise((res, rej) => {
    if (file.type === 'image/svg+xml') {
      const r = new FileReader()
      r.onload = () => res(r.result)
      r.onerror = rej
      return r.readAsDataURL(file)
    }
    const img = new Image()
    img.onload = () => {
      let sx = 0, sy = 0, sw = img.width, sh = img.height
      if (trim) {
        const t = document.createElement('canvas')
        const tk = Math.min(1, 800 / Math.max(sw, sh))
        t.width = Math.round(sw * tk)
        t.height = Math.round(sh * tk)
        const tc = t.getContext('2d', { willReadFrequently: true })
        tc.drawImage(img, 0, 0, t.width, t.height)
        const b = trimBox(tc, t.width, t.height)
        if (b) (sx = b.x / tk), (sy = b.y / tk), (sw = b.w / tk), (sh = b.h / tk)
      }
      const k = Math.min(1, max / Math.max(sw, sh))
      const c = document.createElement('canvas')
      c.width = Math.round(sw * k)
      c.height = Math.round(sh * k)
      const cx = c.getContext('2d', { willReadFrequently: trim })
      cx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height)
      if (trim) clearWhiteBg(cx, c.width, c.height)
      res(c.toDataURL('image/webp', 0.85))
      URL.revokeObjectURL(img.src)
    }
    img.onerror = rej
    img.src = URL.createObjectURL(file)
  })

// Foto mobil (folder mobil/eksterior) otomatis dipangkas ruang kosongnya.
const TRIM = ['mobil', 'eksterior']

export async function uploadFile(file, folder = 'umum') {
  if (!file) return null
  const trim = TRIM.includes(folder) && file.type !== 'image/svg+xml'
  if (supabase) {
    if (trim) {
      const blob = await (await fetch(await shrink(file, 2000, true))).blob()
      file = new File([blob], file.name.replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp' })
    }
    const ext = (file.name.split('.').pop() || 'bin').toLowerCase()
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const { error } = await supabase.storage.from('media').upload(path, file, { upsert: false, contentType: file.type })
    if (error) throw error
    return supabase.storage.from('media').getPublicUrl(path).data.publicUrl
  }
  return shrink(file, 1600, trim)
}
