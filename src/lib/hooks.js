import { useEffect, useState, useCallback } from 'react'
import { list, onChange } from './db.js'

export function useTable(table, opts) {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState(null)
  const key = JSON.stringify(opts || {})
  const load = useCallback(() => {
    list(table, opts).then(setRows).catch(setError)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, key])
  useEffect(() => {
    load()
    return onChange((t) => t === table && load())
  }, [load, table])
  return { rows: rows || [], loading: rows === null, error, reload: load }
}

export const rupiah = (n) =>
  !n ? 'Hubungi dealer' : n >= 1e9 ? 'Rp ' + (Math.round(n / 1e8) / 10).toLocaleString('id-ID') + ' miliar' : 'Rp ' + Math.round(n / 1e6).toLocaleString('id-ID') + ' juta'

export const rupiahFull = (n) => (n ? 'Rp ' + Number(n).toLocaleString('id-ID') : 'Hubungi dealer')

const SITE = 'AutoverseCar'
export function useSeo({ title, description, jsonLd, canonical }) {
  useEffect(() => {
    document.title = title ? `${title}` : `${SITE} — Showroom Semua Merek Mobil`
    const set = (sel, attr, val) => {
      if (!val) return
      let el = document.head.querySelector(sel)
      if (!el) {
        el = document.createElement(sel.startsWith('link') ? 'link' : 'meta')
        const m = sel.match(/\[(\w+)="([^"]+)"\]/)
        el.setAttribute(m[1], m[2])
        document.head.appendChild(el)
      }
      el.setAttribute(attr, val)
    }
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('link[rel="canonical"]', 'href', canonical || location.origin + location.pathname)
    let script = document.getElementById('ld-json')
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script')
        script.type = 'application/ld+json'
        script.id = 'ld-json'
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(jsonLd)
    } else if (script) script.remove()
  }, [title, description, canonical, JSON.stringify(jsonLd)])
}

export const fmtDate = (iso) =>
  iso
    ? new Date(iso).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' WIB'
    : '-'

export const slugify = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// Slot tayang artikel: 08.00 dan 20.00 WIB.
export function nextSlots(taken, count) {
  const takenSet = new Set(taken.map((t) => new Date(t).getTime()))
  const out = []
  const d = new Date()
  for (let i = 0; out.length < count && i < 400; i++) {
    for (const h of [8, 20]) {
      const s = new Date(d)
      s.setDate(d.getDate() + Math.floor(i))
      s.setUTCHours(h - 7, 0, 0, 0)
      if (s > new Date() && !takenSet.has(s.getTime()) && out.length < count) {
        out.push(s.toISOString())
        takenSet.add(s.getTime())
      }
    }
  }
  return out
}

// Skor SEO sederhana di sisi editor (bukan skor dari Google).
export function seoScore(a) {
  const checks = []
  const kw = (a.keywords?.[0] || '').toLowerCase()
  const text = (a.content || '').toLowerCase()
  const words = text.split(/\s+/).filter(Boolean).length
  const mt = a.meta_title || a.title || ''
  const md = a.meta_description || ''
  checks.push({ ok: !!kw, label: 'Punya kata kunci utama' })
  checks.push({ ok: kw && (a.title || '').toLowerCase().includes(kw), label: 'Kata kunci ada di judul' })
  checks.push({ ok: mt.length >= 30 && mt.length <= 60, label: `Meta title 30–60 karakter (${mt.length})` })
  checks.push({ ok: md.length >= 110 && md.length <= 160, label: `Meta description 110–160 karakter (${md.length})` })
  checks.push({ ok: words >= 800, label: `Minimal 800 kata (${words})` })
  checks.push({ ok: (text.match(/^## /gm) || []).length >= 3, label: 'Minimal 3 subjudul H2' })
  checks.push({ ok: kw && text.slice(0, 600).includes(kw), label: 'Kata kunci muncul di paragraf awal' })
  checks.push({ ok: /\]\(\//.test(a.content || ''), label: 'Ada link internal' })
  checks.push({ ok: !!a.cover_url, label: 'Ada gambar sampul' })
  checks.push({ ok: /\?/.test(text) && /^## .*\?/m.test(a.content || ''), label: 'Ada subjudul berbentuk pertanyaan (bagus untuk AEO)' })
  const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100)
  return { score, checks }
}
