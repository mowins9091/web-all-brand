// Lapisan data. Kalau VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY diisi, semua baca/tulis ke Supabase.
// Kalau belum, website tetap jalan memakai penyimpanan lokal browser (mode demo) supaya tampilan bisa dicoba.
import { createClient } from '@supabase/supabase-js'
import * as seed from '../data/seed.js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && key ? createClient(url, key) : null
export const isDemo = !supabase

const TABLES = ['brands', 'cars', 'articles', 'leads', 'consultants', 'keywords', 'article_scores', 'agent_tasks', 'social_posts']
const LS = 'paviliun-demo-v1'

function loadLocal() {
  try {
    const raw = localStorage.getItem(LS)
    if (raw) return JSON.parse(raw)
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
