import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { SITE_LOGO } from '../data/logos.js'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Crud from './Crud.jsx'
import Agents from './Agents.jsx'
import JsonImport, { JsonExport } from './JsonImport.jsx'
import SiteContent from './SiteContent.jsx'
import { isPromoLive } from '../components/Promos.jsx'
import { SEGMENTS } from '../data/seed.js'
import { isDemo, isSignedIn, signIn, signOut, resetDemo, upsert, isLive } from '../lib/db.js'
import { useTable, rupiah, fmtDate, seoScore, nextSlots } from '../lib/hooks.js'
import { scoreArticle } from '../lib/score.js'
import { LogoMark } from '../components/BrandLogo.jsx'

const BODY = ['sedan', 'fastback', 'suv', 'mpv', 'hatch']
const POWER = ['BEV', 'PHEV', 'HEV', 'ICE']
const STATUS_ART = [
  { value: 'draft', label: 'Draf (belum boleh tayang)' },
  { value: 'siap', label: 'Siap (tayang otomatis sesuai jadwal)' },
  { value: 'published', label: 'Tayang' },
]
const STATUS_LEAD = ['baru', 'dihubungi', 'test drive', 'SPK', 'batal']

function Login({ onOk }) {
  const [err, setErr] = useState('')
  return (
    <div className="login">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={async (e) => {
          e.preventDefault()
          const f = new FormData(e.currentTarget)
          try {
            await signIn(f.get('email'), f.get('password'))
            onOk()
          } catch (x) {
            setErr(x.message)
          }
        }}
      >
        <h1>Ruang Admin</h1>
        {isDemo && <p className="muted small">Mode demo: Supabase belum disambungkan. Kata sandi: <b>demo</b></p>}
        <label>Email<input name="email" type="email" required={!isDemo} autoComplete="username" /></label>
        <label>Kata sandi<input name="password" type="password" required autoComplete="current-password" /></label>
        {err && <p className="err">{err}</p>}
        <button className="btn btn--solid btn--block">Masuk</button>
        <a href={import.meta.env.BASE_URL} className="muted small">← Kembali ke website</a>
      </motion.form>
    </div>
  )
}

const Tile = ({ label, value, sub, i }) => (
  <motion.div className="tile" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
    <small>{label}</small>
    <strong>{value}</strong>
    {sub && <span>{sub}</span>}
  </motion.div>
)

function Overview() {
  const { rows: cars } = useTable('cars')
  const { rows: brands } = useTable('brands')
  const { rows: leads } = useTable('leads', { order: 'created_at', ascending: false })
  const { rows: arts } = useTable('articles', { order: 'publish_at' })
  const upcoming = arts.filter((a) => new Date(a.publish_at) > new Date()).slice(0, 8)
  return (
    <div className="overview">
      <div className="crud__bar"><h1>Ringkasan</h1></div>
      <div className="tiles">
        <Tile i={0} label="Brand" value={brands.length} sub={`${SEGMENTS.length} showroom`} />
        <Tile i={1} label="Model mobil" value={cars.length} sub={`${cars.filter((c) => c.published !== false).length} tampil`} />
        <Tile i={2} label="Leads baru" value={leads.filter((l) => l.status === 'baru').length} sub={`${leads.length} total`} />
        <Tile i={3} label="Artikel" value={arts.filter(isLive).length} sub={`${arts.filter((a) => a.status === 'draft').length} draf · ${arts.filter((a) => a.status === 'siap').length} siap`} />
      </div>
      <div className="agents__cols">
        <section>
          <h2>Jadwal tayang</h2>
          <ol className="sched">
            {upcoming.map((a) => (
              <li key={a.id}>
                <time>{fmtDate(a.publish_at)}</time>
                <span>{a.title}</span>
                <em className={`chip chip--${a.status === 'draft' ? 'warn' : 'ok'}`}>{a.status}</em>
              </li>
            ))}
            {!upcoming.length && <li className="muted">Tidak ada artikel terjadwal.</li>}
          </ol>
          <p className="muted small">Artikel berstatus <b>draf</b> tidak akan tayang walau jamnya sudah lewat. Ubah ke <b>siap</b> setelah harga dan isinya dicek.</p>
        </section>
        <section>
          <h2>Leads terbaru</h2>
          <ol className="sched">
            {leads.slice(0, 8).map((l) => (
              <li key={l.id}>
                <time>{fmtDate(l.created_at)}</time>
                <span>{l.name} · {l.car_name} · {l.city}</span>
                <em className="chip">{l.status}</em>
              </li>
            ))}
            {!leads.length && <li className="muted">Belum ada leads. Coba isi form di halaman mobil.</li>}
          </ol>
        </section>
      </div>
      {isDemo && (
        <p className="muted small">
          Mode demo menyimpan data di browser ini saja.{' '}
          <button className="linklike" onClick={() => confirm('Kembalikan semua data ke contoh awal?') && resetDemo()}>Reset data demo</button>
        </p>
      )}
    </div>
  )
}

function Brands() {
  return (
    <Crud
      table="brands"
      title="Brand"
      singular="Brand"
      defaults={{ segment: 'premium', sort: 99, visible: true }}
      columns={[
        { label: 'Logo', render: (r) => <span className="mini-logo"><LogoMark brand={r} /></span> },
        { label: 'Nama', key: 'name' },
        { label: 'Showroom', render: (r) => SEGMENTS.find((s) => s.key === r.segment)?.name },
        { label: 'Urutan', key: 'sort' },
        {
          label: 'Tampil di website',
          render: (r) => (
            <span className="toggle" title={r.visible !== false ? 'Klik untuk sembunyikan' : 'Klik untuk tampilkan'}>
              <input type="checkbox" checked={r.visible !== false} onChange={(e) => upsert('brands', { ...r, visible: e.target.checked, updated_at: new Date().toISOString() })} aria-label={`Tampilkan ${r.name}`} />
              <i />
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'name', label: 'Nama brand' },
        { key: 'slug', label: 'Slug URL', slugFrom: 'name' },
        { key: 'segment', label: 'Showroom', type: 'select', options: SEGMENTS.map((s) => ({ value: s.key, label: s.name })) },
        { key: 'segments', label: 'Juga tampil di showroom', type: 'tags', hint: 'isi premium, newenergy, atau ice (pisahkan koma)' },
        { key: 'logo_url', label: 'Logo', type: 'image', folder: 'logo', hint: 'SVG atau PNG transparan. Logo Toyota, Honda, Hyundai, BYD, Denza, Geely, XPENG, ZEEKR dan Chery dikunci di kode, jadi kolom ini hanya berlaku untuk brand lain.' },
        { key: 'visible', label: 'Tampil di website', type: 'checkbox' },
        { key: 'tagline', label: 'Tagline' },
        { key: 'accent', label: 'Warna aksen', type: 'color' },
        { key: 'sort', label: 'Urutan', type: 'number' },
      ]}
      order="sort"
    />
  )
}

function Cars() {
  const { rows: brands } = useTable('brands')
  const { rows: cars } = useTable('cars')
  const B = Object.fromEntries(brands.map((b) => [b.id, b]))
  return (
    <Crud
      table="cars"
      title="Mobil"
      singular="Mobil"
      defaults={{ body_type: 'suv', powertrain: 'BEV', published: true, colors: [], interior: [], exterior: [], specs: [], sort: 99 }}
      toolbar={<><JsonExport cars={cars} brands={brands} /><JsonImport cars={cars} brands={brands} /></>}
      columns={[
        { label: 'Model', render: (r) => <><b>{B[r.brand_id]?.name}</b> {r.name}</> },
        { label: 'Tipe', render: (r) => <span className={`chip chip--${r.powertrain?.toLowerCase()}`}>{r.powertrain}</span> },
        { label: 'Harga mulai', render: (r) => rupiah(r.price_from) },
        { label: 'Warna', render: (r) => <span className="dots">{r.colors?.map((c, k) => <i key={k} style={{ background: c.hex }} title={c.name} />)}</span> },
        { label: 'Tampil', render: (r) => (r.published !== false ? 'Ya' : 'Tidak') },
      ]}
      fields={[
        { key: 'brand_id', label: 'Brand', type: 'select', options: brands.map((b) => ({ value: b.id, label: `${b.name} (${SEGMENTS.find((s) => s.key === b.segment)?.short})` })) },
        { key: 'name', label: 'Nama model' },
        { key: 'slug', label: 'Slug URL', slugFrom: 'name', hint: 'sebaiknya diawali nama brand, mis. byd-seal' },
        { key: 'body_type', label: 'Bentuk bodi (untuk siluet)', type: 'select', options: BODY },
        { key: 'powertrain', label: 'Penggerak', type: 'select', options: POWER },
        { key: 'price_from', label: 'Harga mulai (Rp)', type: 'number' },
        { key: 'price_note', label: 'Catatan harga' },
        { key: 'tagline', label: 'Kalimat singkat', type: 'textarea', rows: 2 },
        { key: 'variants', label: 'Tipe & harga', type: 'list', itemLabel: 'tipe', fields: [{ key: 'name', label: 'Nama tipe' }, { key: 'price', label: 'Harga OTR (Rp)', type: 'number' }] },
        { key: 'brochure_url', label: 'Link brosur PDF', hint: 'mis. dari Google Drive atau Supabase Storage' },
        { key: 'published', label: 'Tampil di website', type: 'checkbox' },
        { key: 'sort', label: 'Urutan di podium', type: 'number' },
        { key: 'colors', label: 'Palet warna', type: 'list', itemLabel: 'warna', fields: [{ key: 'name', label: 'Nama warna' }, { key: 'hex', label: 'Warna', type: 'color' }, { key: 'image_url', label: 'Foto mobil warna ini (PNG transparan, tampak samping)', type: 'image', folder: 'mobil', wide: true }] },
        { key: 'interior', label: 'Interior', type: 'list', itemLabel: 'foto interior', fields: [{ key: 'title', label: 'Judul' }, { key: 'image_url', label: 'Foto', type: 'image', folder: 'interior', wide: true }, { key: 'desc', label: 'Keterangan', type: 'textarea', rows: 2, wide: true }] },
        { key: 'exterior', label: 'Galeri eksterior', type: 'list', itemLabel: 'foto eksterior', fields: [{ key: 'title', label: 'Judul (mis. tampak depan)' }, { key: 'image_url', label: 'Foto', type: 'image', folder: 'eksterior', wide: true }] },
        { key: 'specs', label: 'Spesifikasi', type: 'list', itemLabel: 'spesifikasi', fields: [{ key: 'group', label: 'Grup' }, { key: 'label', label: 'Nama' }, { key: 'value', label: 'Nilai' }] },
      ]}
      order="sort"
    />
  )
}

function Articles() {
  const { rows } = useTable('articles', { order: 'publish_at' })
  const { rows: gsc } = useTable('article_scores', { order: 'checked_at', ascending: false })
  const { rows: leads } = useTable('leads', { order: 'created_at' })
  const urlScore = (a) => scoreArticle(a, gsc.find((g) => g.article_id === a.id), rows, leads).total
  const fill = async () => {
    const drafts = rows.filter((a) => a.status === 'draft' && new Date(a.publish_at || 0) < new Date())
    const slots = nextSlots(rows.filter((a) => !drafts.includes(a)).map((a) => a.publish_at), drafts.length)
    for (let k = 0; k < drafts.length; k++) await upsert('articles', { ...drafts[k], publish_at: slots[k] })
    alert(drafts.length ? `${drafts.length} draf dipindah ke slot 08.00/20.00 berikutnya.` : 'Tidak ada draf yang jadwalnya sudah lewat.')
  }
  return (
    <Crud
      table="articles"
      title="Artikel"
      singular="Artikel"
      order="publish_at"
      defaults={{ status: 'draft', brands: [], keywords: [], faq: [], publish_at: nextSlots(rows.map((r) => r.publish_at), 1)[0] }}
      toolbar={<button className="btn btn--ghost" onClick={fill} title="Draf yang jadwalnya sudah lewat dipindah ke slot kosong berikutnya">Atur ulang jadwal draf</button>}
      columns={[
        { label: 'Judul', render: (r) => <a href={`${import.meta.env.BASE_URL}artikel/${r.slug}`} target="_blank" rel="noreferrer">{r.title}</a> },
        { label: 'Status', render: (r) => <span className={`chip chip--${r.status === 'draft' ? 'warn' : 'ok'}`}>{isLive(r) ? 'tayang' : r.status}</span> },
        { label: 'Jadwal', render: (r) => fmtDate(r.publish_at) },
        { label: 'Cek SEO', render: (r) => { const s = seoScore(r).score; return <span className={'score ' + (s >= 70 ? 'ok' : s >= 50 ? 'mid' : 'low')}>{s}</span> } },
        { label: 'Skor URL', render: (r) => { const s = urlScore(r); return <Link to="/admin/seo" className={'score ' + (s >= 60 ? 'ok' : s >= 40 ? 'mid' : 'low')} title="Rincian di menu SEO & Skor">{s}</Link> } },
      ]}
      fields={[
        { key: 'title', label: 'Judul (H1)' },
        { key: 'slug', label: 'Slug URL', slugFrom: 'title' },
        { key: 'status', label: 'Status', type: 'select', options: STATUS_ART },
        { key: 'publish_at', label: 'Jadwal tayang (WIB)', type: 'datetime', hint: 'slot standar 08.00 & 20.00' },
        { key: 'category', label: 'Kategori' },
        { key: 'author', label: 'Penulis' },
        { key: 'excerpt', label: 'Ringkasan', type: 'textarea', rows: 2 },
        { key: 'brands', label: 'Brand terkait', type: 'tags' },
        { key: 'keywords', label: 'Kata kunci (pertama = utama)', type: 'tags' },
        { key: 'meta_title', label: 'Meta title', hint: '30–60 karakter' },
        { key: 'meta_description', label: 'Meta description', type: 'textarea', rows: 2, hint: '120–160 karakter' },
        { key: 'cover_url', label: 'Gambar sampul', type: 'image', folder: 'artikel' },
        { key: 'content', label: 'Isi (Markdown)', type: 'textarea', rows: 18 },
        { key: 'faq', label: 'FAQ (untuk schema & AEO)', type: 'list', itemLabel: 'pertanyaan', fields: [{ key: 'q', label: 'Pertanyaan', wide: true }, { key: 'a', label: 'Jawaban', type: 'textarea', rows: 2, wide: true }] },
      ]}
      extra={(d) => {
        const { score, checks } = seoScore(d)
        return (
          <div className="seo-check">
            <strong>Cek SEO cepat: {score}/100</strong>
            <ul>{checks.map((c) => <li key={c.label} className={c.ok ? 'ok' : ''}>{c.ok ? '✓' : '○'} {c.label}</li>)}</ul>
          </div>
        )
      }}
    />
  )
}

function Leads() {
  const { rows: cons } = useTable('consultants')
  const C = Object.fromEntries(cons.map((c) => [c.id, c]))
  return (
    <Crud
      table="leads"
      title="Leads"
      singular="Lead"
      order="created_at"
      ascending={false}
      defaults={{ status: 'baru' }}
      columns={[
        { label: 'Masuk', render: (r) => fmtDate(r.created_at) },
        { label: 'Nama', render: (r) => <><b>{r.name}</b><br /><small className="muted">{r.city}</small></> },
        { label: 'WhatsApp', render: (r) => r.phone && <a href={`https://wa.me/${r.phone.replace(/\D/g, '').replace(/^0/, '62')}`} target="_blank" rel="noreferrer">{r.phone}</a> },
        { label: 'Mobil', key: 'car_name' },
        { label: 'Rencana', render: (r) => `${r.timeline || '-'} · ${r.payment || '-'}` },
        { label: 'Sales', render: (r) => C[r.consultant_id]?.name || <span className="muted">belum ada</span> },
        { label: 'Status', render: (r) => <span className="chip">{r.status}</span> },
      ]}
      fields={[
        { key: 'name', label: 'Nama' },
        { key: 'phone', label: 'WhatsApp' },
        { key: 'city', label: 'Kota' },
        { key: 'car_name', label: 'Mobil' },
        { key: 'status', label: 'Status', type: 'select', options: STATUS_LEAD },
        { key: 'consultant_id', label: 'Sales consultant', type: 'select', options: cons.map((c) => ({ value: c.id, label: c.name })) },
        { key: 'notes', label: 'Catatan follow-up', type: 'textarea' },
      ]}
    />
  )
}

function Consultants() {
  const { rows: brands } = useTable('brands')
  const B = Object.fromEntries(brands.map((b) => [b.id, b]))
  return (
    <Crud
      table="consultants"
      title="Sales Consultant"
      singular="Sales"
      order="name"
      columns={[
        { label: 'Nama', key: 'name' },
        { label: 'Brand', render: (r) => B[r.brand_id]?.name },
        { label: 'Area', key: 'area' },
        { label: 'WhatsApp', key: 'whatsapp' },
      ]}
      fields={[
        { key: 'name', label: 'Nama' },
        { key: 'brand_id', label: 'Brand', type: 'select', options: brands.map((b) => ({ value: b.id, label: `${b.name} (${SEGMENTS.find((s) => s.key === b.segment)?.short})` })) },
        { key: 'area', label: 'Area / dealer' },
        { key: 'whatsapp', label: 'WhatsApp (format 62…)' },
      ]}
    />
  )
}

function Promos() {
  const { rows: brands } = useTable('brands')
  const { rows: cars } = useTable('cars')
  const B = Object.fromEntries(brands.map((b) => [b.id, b]))
  const status = (p) => (p.active === false ? ['nonaktif', 'warn'] : isPromoLive(p) ? ['tayang', 'ok'] : p.start_at && new Date(p.start_at) > new Date() ? ['terjadwal', ''] : ['berakhir', 'warn'])
  return (
    <Crud
      table="promos"
      title="Promo"
      singular="Promo"
      order="sort"
      defaults={{ active: true, sort: 99, start_at: new Date().toISOString() }}
      columns={[
        { label: 'Gambar', render: (r) => (r.image_url ? <img className="mini-img" src={r.image_url} alt="" /> : <span className="mini-logo">{B[r.brand_id] ? <LogoMark brand={B[r.brand_id]} /> : '%'}</span>) },
        { label: 'Promo', render: (r) => <><b>{r.title}</b><br /><small className="muted">{B[r.brand_id]?.name || 'Semua brand'}{r.badge && ` · ${r.badge}`}</small></> },
        { label: 'Periode', render: (r) => <small>{fmtDate(r.start_at)}<br />s/d {r.end_at ? fmtDate(r.end_at) : 'tanpa batas'}</small> },
        { label: 'Status', render: (r) => { const [l, c] = status(r); return <span className={`chip chip--${c}`}>{l}</span> } },
        { label: 'Urutan', key: 'sort' },
      ]}
      fields={[
        { key: 'title', label: 'Judul promo' },
        { key: 'brand_id', label: 'Brand', hint: 'kosongkan untuk promo umum', type: 'select', options: brands.map((b) => ({ value: b.id, label: `${b.name} (${SEGMENTS.find((s) => s.key === b.segment)?.short})` })) },
        { key: 'car_id', label: 'Model (opsional)', hint: 'tombol promo membuka halaman model ini', type: 'select', options: (d) => cars.filter((c) => !d.brand_id || c.brand_id === d.brand_id).map((c) => ({ value: c.id, label: `${B[c.brand_id]?.name || ''} ${c.name}` })) },
        { key: 'badge', label: 'Label kecil', hint: 'mis. DP 10%, Cashback, Gratis' },
        { key: 'description', label: 'Keterangan', type: 'textarea', rows: 3 },
        { key: 'image_url', label: 'Gambar promo', type: 'image', folder: 'promo', hint: 'disarankan 16:9' },
        { key: 'start_at', label: 'Mulai tayang (WIB)', type: 'datetime' },
        { key: 'end_at', label: 'Berakhir (WIB)', type: 'datetime', hint: 'kosongkan bila tanpa batas' },
        { key: 'cta_label', label: 'Teks tombol', hint: 'kosongkan untuk teks bawaan' },
        { key: 'cta_url', label: 'Link tombol (opsional)', hint: 'kosong = WhatsApp kontak brand atau halaman model' },
        { key: 'active', label: 'Aktif', type: 'checkbox' },
        { key: 'sort', label: 'Urutan', type: 'number' },
      ]}
    />
  )
}

function Contacts() {
  const { rows: brands } = useTable('brands')
  const B = Object.fromEntries(brands.map((b) => [b.id, b]))
  const yes = (v) => (v ? 'Ya' : '—')
  return (
    <Crud
      table="contacts"
      title="Kontak"
      singular="Kontak"
      order="sort"
      defaults={{ active: true, in_menu: true, in_cta: false, cta_label: 'Tanya via WhatsApp', sort: 99 }}
      columns={[
        { label: 'Nama', render: (r) => <><b>{r.name}</b><br /><small className="muted">{r.role}</small></> },
        { label: 'WhatsApp', key: 'whatsapp' },
        { label: 'Brand', render: (r) => B[r.brand_id]?.name || <span className="muted">semua</span> },
        { label: 'Menu Kontak', render: (r) => yes(r.in_menu) },
        { label: 'Tombol CTA', render: (r) => (r.in_cta ? r.cta_label || 'Ya' : '—') },
        { label: 'Aktif', render: (r) => yes(r.active !== false) },
      ]}
      fields={[
        { key: 'name', label: 'Nama' },
        { key: 'role', label: 'Jabatan / keterangan', hint: 'mis. Sales BYD Jakarta' },
        { key: 'photo_url', label: 'Foto (opsional)', type: 'image', folder: 'kontak' },
        { key: 'whatsapp', label: 'WhatsApp (format 62…)' },
        { key: 'phone', label: 'Telepon' },
        { key: 'email', label: 'Email' },
        { key: 'brand_id', label: 'Khusus brand', hint: 'kosongkan bila untuk semua brand', type: 'select', options: brands.map((b) => ({ value: b.id, label: `${b.name} (${SEGMENTS.find((s) => s.key === b.segment)?.short})` })) },
        { key: 'in_menu', label: 'Tampil di menu Kontak', type: 'checkbox' },
        { key: 'in_cta', label: 'Dipakai tombol call to action', type: 'checkbox' },
        { key: 'cta_label', label: 'Teks tombol CTA', hidden: (d) => !d.in_cta },
        { key: 'cta_message', label: 'Pesan WhatsApp awal', type: 'textarea', rows: 2, hint: '{mobil} diganti nama mobil', hidden: (d) => !d.in_cta },
        { key: 'active', label: 'Aktif', type: 'checkbox' },
        { key: 'sort', label: 'Urutan', type: 'number' },
      ]}
    />
  )
}

function Seo() {
  const [tab, setTab] = useState('skor')
  const { rows: arts } = useTable('articles', { order: 'publish_at' })
  const { rows: gsc } = useTable('article_scores', { order: 'checked_at', ascending: false })
  const { rows: leads } = useTable('leads', { order: 'created_at' })
  const [sel, setSel] = useState(null)
  const scored = useMemo(
    () => arts.map((a) => ({ a, g: gsc.find((g) => g.article_id === a.id), s: scoreArticle(a, gsc.find((g) => g.article_id === a.id), arts, leads) })),
    [arts, gsc, leads]
  )
  return (
    <div>
      <div className="crud__bar">
        <h1>SEO & Skor URL</h1>
        <div className="seg">
          {[['skor', 'Skor URL'], ['gsc', 'Data Search Console'], ['kw', 'Kata kunci']].map(([k, l]) => (
            <button key={k} className={tab === k ? 'is-on' : ''} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>
      </div>
      {tab === 'skor' && (
        <>
          <p className="muted small">Skor 0–100: A Indeks 20 · B Visibilitas 25 · C CTR 15 · D Kualitas 20 · E Kesegaran 10 · F Leads 10. A–C terisi setelah Google Search Console disambungkan (atau diisi manual di tab berikutnya). Skor ini alat bantu, bukan jaminan ranking.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>URL</th><th>Skor</th><th>Label</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th /></tr></thead>
              <tbody>
                {scored.map(({ a, s }) => (
                  <tr key={a.id}>
                    <td><b>{a.title}</b><br /><small className="muted">/artikel/{a.slug}</small></td>
                    <td><span className={'score ' + (s.total >= 60 ? 'ok' : s.total >= 40 ? 'mid' : 'low')}>{s.total}</span></td>
                    <td>{s.label}{s.stalePrice && <span className="chip chip--warn">harga basi</span>}</td>
                    {['A', 'B', 'C', 'D', 'E', 'F'].map((k) => <td key={k}>{s.parts[k]}</td>)}
                    <td><button className="btn btn--ghost btn--sm" onClick={() => setSel(sel === a.id ? null : a.id)}>Saran</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <AnimatePresence>
            {sel && (
              <motion.div className="seo-check" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <strong>Saran perbaikan</strong>
                <ul>{scored.find((x) => x.a.id === sel)?.s.notes.map((n) => <li key={n}>{n}</li>)}</ul>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
      {tab === 'gsc' && (
        <Crud
          table="article_scores"
          title="Data Search Console"
          singular="Data"
          order="checked_at"
          ascending={false}
          defaults={{ checked_at: new Date().toISOString().slice(0, 10), index_status: 'unknown' }}
          columns={[
            { label: 'Tanggal', key: 'checked_at' },
            { label: 'Artikel', render: (r) => arts.find((a) => a.id === r.article_id)?.title },
            { label: 'Indeks', key: 'index_status' },
            { label: 'Posisi', key: 'avg_position' },
            { label: 'Klik', key: 'clicks' },
            { label: 'Impresi', key: 'impressions' },
          ]}
          fields={[
            { key: 'article_id', label: 'Artikel', type: 'select', options: arts.map((a) => ({ value: a.id, label: a.title })) },
            { key: 'checked_at', label: 'Tanggal cek (YYYY-MM-DD)' },
            { key: 'index_status', label: 'Status indeks', type: 'select', options: ['indexed', 'discovered', 'crawled_not_indexed', 'unknown', 'blocked'] },
            { key: 'avg_position', label: 'Posisi rata-rata', type: 'number' },
            { key: 'impressions', label: 'Impresi 28 hari', type: 'number' },
            { key: 'clicks', label: 'Klik 28 hari', type: 'number' },
            { key: 'ctr', label: 'CTR (0–1, mis. 0.04)', type: 'number' },
            { key: 'distinct_queries', label: 'Jumlah kueri berbeda', type: 'number' },
          ]}
        />
      )}
      {tab === 'kw' && (
        <Crud
          table="keywords"
          title="Kata kunci"
          singular="Kata kunci"
          order="keyword"
          columns={[
            { label: 'Kata kunci', key: 'keyword' },
            { label: 'Niat', key: 'intent' },
            { label: 'Klaster', key: 'cluster' },
            { label: 'Halaman tujuan', key: 'target_url' },
          ]}
          fields={[
            { key: 'keyword', label: 'Kata kunci' },
            { key: 'intent', label: 'Niat pencarian', type: 'select', options: ['informasional', 'komersial', 'transaksional', 'navigasi'] },
            { key: 'cluster', label: 'Klaster topik' },
            { key: 'volume', label: 'Volume / bulan', type: 'number' },
            { key: 'difficulty', label: 'Tingkat kesulitan (0–100)', type: 'number' },
            { key: 'target_url', label: 'Halaman tujuan' },
          ]}
        />
      )}
    </div>
  )
}

const NAV = [
  ['', 'Ringkasan'],
  ['mobil', 'Mobil'],
  ['brand', 'Brand'],
  ['artikel', 'Artikel'],
  ['leads', 'Leads'],
  ['promo', 'Promo'],
  ['isi', 'Isi Website'],
  ['sales', 'Sales Consultant'],
  ['kontak', 'Kontak & CTA'],
  ['seo', 'SEO & Skor'],
  ['agen', 'Tim Agen AI'],
]

export default function Admin() {
  const [ok, setOk] = useState(null)
  const loc = useLocation()
  useEffect(() => {
    isSignedIn().then(setOk)
    document.title = 'Admin · AutoverseCar'
    let m = document.querySelector('meta[name="robots"]')
    if (!m) (m = document.createElement('meta')), (m.name = 'robots'), document.head.appendChild(m)
    m.content = 'noindex, nofollow'
    return () => (m.content = 'index, follow')
  }, [])
  if (ok === null) return null
  if (!ok) return <Login onOk={() => setOk(true)} />
  return (
    <div className="admin">
      <aside className="admin__side">
        <a href={import.meta.env.BASE_URL} className="wordmark" title="Buka website"><img src={SITE_LOGO} alt="AutoverseCar" width="720" height="217" /> <small className="muted">Admin</small></a>
        <nav>
          {NAV.map(([p, l]) => (
            <NavLink key={p} to={p ? `/admin/${p}` : '/admin'} end={p === ''}>
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="admin-nav" className="admin__pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span>{l}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <button className="btn btn--ghost btn--sm" onClick={async () => { await signOut(); setOk(false) }}>Keluar</button>
      </aside>
      <AnimatePresence mode="wait">
        <motion.section key={loc.pathname} className="admin__main" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <Routes location={loc}>
            <Route index element={<Overview />} />
            <Route path="mobil" element={<Cars />} />
            <Route path="brand" element={<Brands />} />
            <Route path="artikel" element={<Articles />} />
            <Route path="leads" element={<Leads />} />
            <Route path="sales" element={<Consultants />} />
            <Route path="promo" element={<Promos />} />
            <Route path="isi" element={<SiteContent />} />
            <Route path="kontak" element={<Contacts />} />
            <Route path="seo" element={<Seo />} />
            <Route path="agen" element={<Agents />} />
          </Routes>
        </motion.section>
      </AnimatePresence>
    </div>
  )
}
