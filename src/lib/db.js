// Lapisan data. Kalau VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY diisi, semua baca/tulis ke Supabase.
// Kalau belum, website tetap jalan memakai penyimpanan lokal browser (mode demo) supaya tampilan bisa dicoba.
import { createClient } from '@supabase/supabase-js'
import * as seed from '../data/seed.js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && key ? createClient(url, key) : null
export const isDemo = !supabase

const TABLES = ['brands', 'cars', 'articles', 'leads', 'consultants', 'keywords', 'article_scores', 'agent_tasks', 'social_posts', 'contacts']
const LS = 'paviliun-demo-v2'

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
const shrink = (file, max = 1600) =>
  new Promise((res, rej) => {
    if (file.type === 'image/svg+xml') {
      const r = new FileReader()
      r.onload = () => res(r.result)
      r.onerror = rej
      return r.readAsDataURL(file)
    }
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      res(c.toDataURL('image/webp', 0.82))
      URL.revokeObjectURL(img.src)
    }
    img.onerror = rej
    img.src = URL.createObjectURL(file)
  })

export async function uploadFile(file, folder = 'umum') {
  if (!file) return null
  if (supabase) {
    const ext = (file.name.split('.').pop() || 'bin').toLowerCase()
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const { error } = await supabase.storage.from('media').upload(path, file, { upsert: false, contentType: file.type })
    if (error) throw error
    return supabase.storage.from('media').getPublicUrl(path).data.publicUrl
  }
  return shrink(file)
}
