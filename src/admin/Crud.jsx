import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { upsert, remove, uploadFile } from '../lib/db.js'
import { useTable, slugify } from '../lib/hooks.js'

const toLocal = (iso) => {
  if (!iso) return ''
  const d = new Date(new Date(iso).getTime() + 7 * 3600e3)
  return d.toISOString().slice(0, 16)
}
const fromLocal = (v) => (v ? new Date(v + ':00+07:00').toISOString() : null)

function ImageField({ value, onChange, folder }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const pick = async (file) => {
    if (!file) return
    setBusy(true)
    setErr('')
    try {
      onChange(await uploadFile(file, folder))
    } catch (x) {
      setErr(x.message)
    }
    setBusy(false)
  }
  return (
    <span
      className="imgfield"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files?.[0]) }}
    >
      <span className="imgfield__thumb">{value ? <img src={value} alt="" /> : <i>Belum ada gambar</i>}</span>
      <span className="imgfield__ops">
        <label className="btn btn--ghost btn--sm">
          {busy ? 'Mengunggah…' : value ? 'Ganti gambar' : 'Unggah gambar'}
          <input type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
        </label>
        {value && <button type="button" className="btn btn--ghost btn--sm btn--danger" onClick={() => onChange(null)}>Hapus</button>}
        <input value={value?.startsWith('data:') ? '(gambar tersimpan di browser)' : value || ''} readOnly={value?.startsWith('data:')} onChange={(e) => onChange(e.target.value || null)} placeholder="atau tempel URL gambar" />
        {err && <small className="err">{err}</small>}
      </span>
    </span>
  )
}

function Field({ f, value, onChange, row }) {
  const v = value ?? ''
  switch (f.type) {
    case 'image':
      return <ImageField value={value} onChange={onChange} folder={f.folder} />
    case 'json':
      return <JsonField value={value} onChange={onChange} rows={f.rows} />
    case 'textarea':
      return <textarea rows={f.rows || 4} value={v} onChange={(e) => onChange(e.target.value)} />
    case 'number':
      return <input type="number" value={v} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />
    case 'checkbox':
      return (
        <span className="toggle">
          <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <i />
        </span>
      )
    case 'select': {
      const opts = typeof f.options === 'function' ? f.options(row) : f.options
      return (
        <select value={v} onChange={(e) => onChange(e.target.value || null)}>
          <option value="">—</option>
          {opts.map((o) => (
            <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
          ))}
        </select>
      )
    }
    case 'datetime':
      return <input type="datetime-local" value={toLocal(value)} onChange={(e) => onChange(fromLocal(e.target.value))} />
    case 'tags':
      return <input value={(value || []).join(', ')} onChange={(e) => onChange(e.target.value.split(',').map((s) => s.trim()).filter(Boolean))} placeholder="pisahkan dengan koma" />
    case 'color':
      return (
        <span className="colorfield">
          <input type="color" value={v || '#888888'} onChange={(e) => onChange(e.target.value)} />
          <input value={v} onChange={(e) => onChange(e.target.value)} />
        </span>
      )
    case 'list': {
      const arr = value || []
      const set = (i, k, val) => onChange(arr.map((x, j) => (j === i ? { ...x, [k]: val } : x)))
      return (
        <div className="repeater">
          {arr.map((item, i) => (
            <div key={i} className="repeater__row">
              {f.fields.map((sf) => (
                <label key={sf.key} className={sf.wide ? 'wide' : ''}>
                  <span>{sf.label}</span>
                  <Field f={sf} value={item[sf.key]} onChange={(val) => set(i, sf.key, val)} />
                </label>
              ))}
              <div className="repeater__ops">
                <button type="button" disabled={i === 0} onClick={() => { const a = [...arr]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; onChange(a) }} aria-label="Naik">↑</button>
                <button type="button" onClick={() => onChange(arr.filter((_, j) => j !== i))} aria-label="Hapus">✕</button>
              </div>
            </div>
          ))}
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onChange([...arr, {}])}>+ Tambah {f.itemLabel || 'baris'}</button>
        </div>
      )
    }
    default:
      return <input value={v} onChange={(e) => onChange(e.target.value)} placeholder={f.placeholder} />
  }
}

function JsonField({ value, onChange, rows = 8 }) {
  const [txt, setTxt] = useState(() => JSON.stringify(value ?? [], null, 2))
  const [err, setErr] = useState('')
  return (
    <>
      <textarea
        className="mono"
        rows={rows}
        value={txt}
        onChange={(e) => {
          setTxt(e.target.value)
          try {
            onChange(JSON.parse(e.target.value))
            setErr('')
          } catch {
            setErr('JSON belum valid')
          }
        }}
      />
      {err && <small className="err">{err}</small>}
    </>
  )
}

export function Editor({ title, fields, row, onClose, onSave, extra }) {
  const [d, setD] = useState(row)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k, v) =>
    setD((p) => {
      const n = { ...p, [k]: v }
      const slugField = fields.find((x) => x.slugFrom === k)
      if (slugField && (!p[slugField.key] || p[slugField.key] === slugify(p[k] || ''))) n[slugField.key] = slugify(v || '')
      return n
    })
  const save = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      await onSave(d)
      onClose()
    } catch (x) {
      setErr(x.message)
    }
    setBusy(false)
  }
  return (
    <motion.div className="drawer-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.form className="drawer" onSubmit={save} initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 32 }}>
        <header>
          <h2>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Tutup">✕</button>
        </header>
        <div className="drawer__body">
          {fields.filter((f) => !f.hidden?.(d)).map((f) => (
            <label key={f.key} className={'fld' + (f.type === 'list' ? ' fld--list' : '')}>
              <span>{f.label}{f.hint && <em>{f.hint}</em>}</span>
              <Field f={f} value={d[f.key]} onChange={(v) => set(f.key, v)} row={d} />
            </label>
          ))}
          {extra?.(d)}
        </div>
        <footer>
          {err && <p className="err">{err}</p>}
          <button type="button" className="btn btn--ghost" onClick={onClose}>Batal</button>
          <button className="btn btn--solid" disabled={busy}>{busy ? 'Menyimpan…' : 'Simpan'}</button>
        </footer>
      </motion.form>
    </motion.div>
  )
}

export default function Crud({ table, title, singular, columns, fields, defaults = {}, order, ascending, filter, actions, extra, toolbar }) {
  const { rows, loading } = useTable(table, { order, ascending })
  const [edit, setEdit] = useState(null)
  const [q, setQ] = useState('')
  const [confirm, setConfirm] = useState(null)
  const shown = rows.filter((r) => (!filter || filter(r)) && (!q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase())))
  return (
    <div className="crud">
      <div className="crud__bar">
        <h1>{title} <small>{rows.length}</small></h1>
        <input className="search" placeholder="Cari…" value={q} onChange={(e) => setQ(e.target.value)} />
        {toolbar}
        <button className="btn btn--solid" onClick={() => setEdit({ ...structuredClone(defaults) })}>+ {singular}</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((c) => <th key={c.label}>{c.label}</th>)}
              <th />
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {shown.map((r) => (
                <motion.tr key={r.id} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}>
                  {columns.map((c) => <td key={c.label}>{c.render ? c.render(r) : r[c.key]}</td>)}
                  <td className="row-actions">
                    {actions?.(r)}
                    <button className="btn btn--ghost btn--sm" onClick={() => setEdit({ ...structuredClone(defaults), ...structuredClone(r) })}>Ubah</button>
                    <button className="btn btn--ghost btn--sm btn--danger" onClick={() => setConfirm(r)}>Hapus</button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
            {!loading && shown.length === 0 && (
              <tr><td colSpan={columns.length + 1} className="muted">Belum ada data.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <AnimatePresence>
        {edit && (
          <Editor
            title={edit.id ? `Ubah ${singular.toLowerCase()}` : `${singular} baru`}
            fields={fields}
            row={edit}
            extra={extra}
            onClose={() => setEdit(null)}
            onSave={(d) => upsert(table, { ...d, updated_at: new Date().toISOString() })}
          />
        )}
        {confirm && (
          <motion.div className="drawer-wrap center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="confirm" initial={{ scale: 0.94, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }}>
              <p>Hapus <strong>{confirm.name || confirm.title || confirm.keyword || confirm.url || 'data ini'}</strong>? Tindakan ini tidak bisa dibatalkan.</p>
              <div>
                <button className="btn btn--ghost" onClick={() => setConfirm(null)}>Batal</button>
                <button className="btn btn--solid btn--danger" onClick={async () => { await remove(table, confirm.id); setConfirm(null) }}>Hapus</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
