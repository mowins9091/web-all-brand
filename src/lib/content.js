import { useMemo } from 'react'
import { useTable } from './hooks.js'
import { DEFAULTS, DEFAULT_LAYOUT, SECTIONS } from '../data/content.js'

// t('home.title1') mengambil tulisan dari admin, atau tulisan bawaan kalau belum diubah.
export function useContent() {
  const { rows } = useTable('site_content', { order: null })
  return useMemo(() => {
    const map = Object.fromEntries(rows.map((r) => [r.id, r.value]))
    const t = (k) => (map[k] != null && map[k] !== '' ? map[k] : DEFAULTS[k] ?? '')
    let layout = DEFAULT_LAYOUT
    try {
      const saved = map['layout.home'] ? JSON.parse(map['layout.home']) : null
      if (Array.isArray(saved)) {
        const known = saved.filter((s) => SECTIONS.some((x) => x.key === s.key))
        layout = [...known, ...DEFAULT_LAYOUT.filter((d) => !known.some((s) => s.key === d.key))]
      }
    } catch {}
    return { t, layout, raw: map }
  }, [rows])
}
