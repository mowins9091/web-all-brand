import { motion, Reorder } from 'framer-motion'
import { useEffect, useState } from 'react'
import { upsert, remove } from '../lib/db.js'
import { useContent } from '../lib/content.js'
import { CONTENT, DEFAULTS, SECTIONS } from '../data/content.js'

// Admin > Isi Website: ubah semua tulisan website dan atur urutan bagian beranda.
export default function SiteContent() {
  const { raw, layout } = useContent()
  const [draft, setDraft] = useState({})
  const [order, setOrder] = useState(layout)
  const [open, setOpen] = useState(CONTENT[0].group)
  const [msg, setMsg] = useState('')
  const [q, setQ] = useState('')
  useEffect(() => setOrder(layout), [JSON.stringify(layout)])

  const val = (k) => (k in draft ? draft[k] : raw[k] ?? DEFAULTS[k])
  const dirty = Object.keys(draft).filter((k) => draft[k] !== (raw[k] ?? DEFAULTS[k]))
  const layoutDirty = JSON.stringify(order) !== JSON.stringify(layout)

  const save = async () => {
    for (const k of dirty) {
      if (draft[k] === DEFAULTS[k] || draft[k] === '') await remove('site_content', k).catch(() => {})
      else await upsert('site_content', { id: k, value: draft[k], updated_at: new Date().toISOString() })
    }
    if (layoutDirty) await upsert('site_content', { id: 'layout.home', value: JSON.stringify(order), updated_at: new Date().toISOString() })
    setDraft({})
    setMsg('Tersimpan. Perubahan langsung tampil di website.')
    setTimeout(() => setMsg(''), 3500)
  }
  const move = (i, d) => {
    const a = [...order]
    ;[a[i], a[i + d]] = [a[i + d], a[i]]
    setOrder(a)
  }
  const groups = CONTENT.map((g) => ({ ...g, items: g.items.filter(([k, label, def]) => !q || (label + ' ' + val(k) + ' ' + def).toLowerCase().includes(q.toLowerCase())) })).filter((g) => g.items.length)

  return (
    <div className="sitecontent">
      <div className="crud__bar">
        <h1>Isi Website</h1>
        <input className="search" placeholder="Cari tulisan…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn btn--solid" disabled={!dirty.length && !layoutDirty} onClick={save}>
          Simpan{dirty.length + (layoutDirty ? 1 : 0) ? ` (${dirty.length + (layoutDirty ? 1 : 0)})` : ''}
        </button>
      </div>
      {msg && <p className="ok-msg">{msg}</p>}

      <section className="sc-card">
        <h2>Urutan bagian beranda</h2>
        <p className="muted small">Seret atau pakai panah untuk mengubah urutan di bawah cincin logo. Matikan sakelar untuk menyembunyikan bagian.</p>
        <Reorder.Group axis="y" values={order} onReorder={setOrder} className="sc-order">
          {order.map((s, i) => (
            <Reorder.Item key={s.key} value={s} className={'sc-order__row' + (s.visible === false ? ' is-off' : '')}>
              <span className="sc-order__grip" aria-hidden="true">⋮⋮</span>
              <b>{i + 1}</b>
              <span className="sc-order__name">{SECTIONS.find((x) => x.key === s.key)?.label}</span>
              <button type="button" className="icon-btn" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Naik">↑</button>
              <button type="button" className="icon-btn" disabled={i === order.length - 1} onClick={() => move(i, 1)} aria-label="Turun">↓</button>
              <span className="toggle">
                <input type="checkbox" checked={s.visible !== false} onChange={(e) => setOrder(order.map((x) => (x.key === s.key ? { ...x, visible: e.target.checked } : x)))} aria-label={`Tampilkan ${s.key}`} />
                <i />
              </span>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </section>

      {groups.map((g) => {
        const isOpen = q || open === g.group
        return (
          <section key={g.group} className="sc-card">
            <button type="button" className="sc-card__head" onClick={() => setOpen(isOpen && !q ? '' : g.group)} aria-expanded={!!isOpen}>
              <h2>{g.group}</h2>
              <span className="muted small">{g.items.length} tulisan {isOpen ? '▴' : '▾'}</span>
            </button>
            {isOpen && (
              <motion.div className="sc-fields" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
                {g.items.map(([k, label, def, multi]) => {
                  const v = val(k)
                  const changed = v !== DEFAULTS[k]
                  return (
                    <label key={k} className="fld">
                      <span>
                        {label}
                        {changed && <button type="button" className="linklike" onClick={() => setDraft({ ...draft, [k]: def })}>kembalikan ke bawaan</button>}
                      </span>
                      {multi ? (
                        <textarea rows={2} value={v} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />
                      ) : (
                        <input value={v} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />
                      )}
                    </label>
                  )
                })}
              </motion.div>
            )}
          </section>
        )
      })}
    </div>
  )
}
