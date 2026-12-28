import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Layout.jsx'
import { CarVisual } from '../components/Podium.jsx'
import { LogoMark } from '../components/BrandLogo.jsx'
import { useSeo, useTable, rupiah, rupiahFull } from '../lib/hooks.js'
import { upsert } from '../lib/db.js'
import { CtaButton } from '../components/Contact.jsx'
import { useContent } from '../lib/content.js'

const TABS = [
  ['warna', 'Eksterior'],
  ['interior', 'Interior'],
  ['spek', 'Spesifikasi'],
]

function LeadForm({ car, brand }) {
  const { t } = useContent()
  const { rows: consultants } = useTable('consultants')
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    if (!/^(\+?62|0)8\d{7,12}$/.test(f.phone.replace(/[\s-]/g, ''))) return setErr('Nomor WhatsApp sepertinya belum benar. Contoh: 0812xxxxxxx')
    setErr('')
    setState('sending')
    const pool = consultants.filter((c) => c.brand_id === brand.id)
    const assigned = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null
    try {
      await upsert('leads', {
        ...f,
        car_id: car.id,
        brand_id: brand.id,
        car_name: `${brand.name} ${car.name}`,
        consultant_id: assigned?.id || null,
        referrer_article_id: (() => { try { return sessionStorage.getItem('paviliun-last-article') } catch { return null } })(),
        status: 'baru',
      })
      setState('done')
    } catch (x) {
      setErr(x.message)
      setState('idle')
    }
  }
  return (
    <div className="lead">
      <AnimatePresence mode="wait">
        {state === 'done' ? (
          <motion.div key="ok" className="lead__ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <svg viewBox="0 0 52 52" aria-hidden="true">
              <motion.circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
              <motion.path d="M15 27l7 7 15-16" fill="none" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.4 }} />
            </svg>
            <h3>{t('lead.ok_title')}</h3>
            <p>{t('lead.ok_text')}</p>
          </motion.div>
        ) : (
          <motion.form key="f" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h3>{t('lead.title')} {car.name}</h3>
            <p className="muted">{t('lead.lede')}</p>
            <label>Nama<input name="name" required autoComplete="name" /></label>
            <label>No. WhatsApp<input name="phone" required inputMode="tel" autoComplete="tel" placeholder="0812…" /></label>
            <label>Kota<input name="city" required autoComplete="address-level2" /></label>
            <label>
              Rencana beli
              <select name="timeline" defaultValue="1-3 bulan">
                <option>Bulan ini</option>
                <option>1-3 bulan</option>
                <option>Masih lihat-lihat</option>
              </select>
            </label>
            <label>
              Cara bayar
              <select name="payment" defaultValue="Kredit">
                <option>Kredit</option>
                <option>Tunai</option>
                <option>Tukar tambah</option>
              </select>
            </label>
            <label>Pesan (opsional)<textarea name="message" rows="2" /></label>
            {err && <p className="err">{err}</p>}
            <button className="btn btn--solid btn--block" disabled={state === 'sending'}>
              {state === 'sending' ? 'Mengirim…' : t('lead.submit')}
            </button>
            <div className="lead__alt">
              <span className="muted small">{t('lead.alt')}</span>
              <CtaButton brandId={brand.id} carName={`${brand.name} ${car.name}`} className="btn btn--lime btn--block" />
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function CarDetail() {
  const { t } = useContent()
  const { slug } = useParams()
  const { rows: cars, loading } = useTable('cars')
  const { rows: brands } = useTable('brands')
  const car = cars.find((c) => c.slug === slug)
  const brand = brands.find((b) => b.id === car?.brand_id)
  const [ci, setCi] = useState(0)
  const [tab, setTab] = useState('warna')

  useSeo({
    title: car && brand ? `${brand.name} ${car.name}: Harga, Warna & Spesifikasi | Autoverse ID` : 'Autoverse ID',
    description: car && brand ? `${brand.name} ${car.name}${car.price_from ? ` mulai ${rupiah(car.price_from)}` : ''}. ${car.tagline} Lihat pilihan warna, interior, spesifikasi, lalu minta penawaran.` : '',
    jsonLd: car && brand && {
      '@context': 'https://schema.org',
      '@type': 'Car',
      name: `${brand.name} ${car.name}`,
      brand: { '@type': 'Brand', name: brand.name },
      bodyType: car.body_type,
      color: car.colors?.map((c) => c.name).join(', '),
      ...(car.price_from ? { offers: { '@type': 'Offer', priceCurrency: 'IDR', price: car.price_from, availability: 'https://schema.org/InStock' } } : {}),
    },
  })

  if (loading) return <Page><div className="loading" /></Page>
  if (!car || !brand)
    return (
      <Page className="notfound">
        <h1 className="display">Model ini tidak ditemukan.</h1>
        <Link to="/" className="btn">Kembali ke showroom</Link>
      </Page>
    )

  const color = car.colors?.[ci] || car.colors?.[0]
  const groups = [...new Set((car.specs || []).map((s) => s.group))]

  return (
    <Page className="detail">
      <div className="detail__crumbs">
        <Link to={`/brand/${brand.slug}`}>← {brand.name}</Link>
      </div>
      <section className="detail__hero" style={{ '--car': color?.hex }}>
        <div className="detail__title">
          <motion.span className="detail__logo" initial={{ opacity: 0, rotate: -20, scale: 0.6 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }}>
            <LogoMark brand={brand} />
          </motion.span>
          <div>
            <p className="eyebrow">{brand.name} · <span className={`chip chip--${car.powertrain.toLowerCase()}`}>{car.powertrain}</span></p>
            <h1 className="display">{car.name}</h1>
            <p className="lede">{car.tagline}</p>
          </div>
        </div>
        <div className="detail__stage">
          <div className="detail__glow" />
          <motion.div key={ci} initial={{ x: 40, opacity: 0.4 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
            <CarVisual car={car} color={color} className="detail__img" />
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.p key={color?.name} className="detail__colorname" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              {color?.name}
            </motion.p>
          </AnimatePresence>
          <div className="swatches" role="radiogroup" aria-label="Pilih warna">
            {car.colors?.map((c, k) => (
              <motion.button
                key={c.name + k}
                role="radio"
                aria-checked={k === ci}
                aria-label={c.name}
                title={c.name}
                className={'swatch' + (k === ci ? ' is-on' : '')}
                style={{ '--sw': c.hex }}
                onClick={() => setCi(k)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.88 }}
              >
                {k === ci && <motion.span layoutId="sw-ring" className="swatch__ring" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <div className="detail__body">
        <div>
          <div className="tabs" role="tablist">
            {TABS.map(([k, l]) => (
              <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'is-on' : ''} onClick={() => setTab(k)}>
                {l}
                {tab === k && <motion.span layoutId="tab-line" className="tabs__line" />}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }}>
              {tab === 'warna' && (
                <div className="colorlist">
                  {car.colors?.map((c, k) => (
                    <button key={k} className={'colorlist__item' + (k === ci ? ' is-on' : '')} onClick={() => setCi(k)}>
                      <span style={{ background: c.hex }} />
                      {c.name}
                    </button>
                  ))}
                  <p className="muted small">{t('car.color_note')}</p>
                  {car.exterior?.some((x) => x.image_url) && (
                    <div className="interior exterior">
                      {car.exterior.filter((x) => x.image_url).map((x, k) => (
                        <figure key={k}>
                          <img src={x.image_url} alt={`${brand.name} ${car.name} ${x.title || ''}`} loading="lazy" />
                          {x.title && <figcaption>{x.title}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {tab === 'interior' && (
                <div className="interior">
                  {car.interior?.map((it, k) => (
                    <motion.figure key={k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.08 }}>
                      {it.image_url ? <img src={it.image_url} alt={it.title} loading="lazy" /> : <div className="interior__ph" style={{ '--tone': it.tone || '#2a2522' }}><span>Foto menyusul</span></div>}
                      <figcaption>
                        <strong>{it.title}</strong>
                        {it.desc}
                      </figcaption>
                    </motion.figure>
                  ))}
                </div>
              )}
              {tab === 'spek' && (
                <div className="specs">
                  {groups.map((g) => (
                    <div key={g}>
                      <h4>{g}</h4>
                      <dl>
                        {car.specs.filter((s) => s.group === g).map((s, k) => (
                          <div key={k}>
                            <dt>{s.label}</dt>
                            <dd>{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <aside className="detail__side">
          <div className="price">
            <small>{t('car.price_from')}</small>
            <strong>{rupiahFull(car.price_from)}</strong>
            <span className="muted small">{car.price_note || 'Perkiraan. Harga final mengikuti pricelist dealer.'}</span>
            {car.variants?.length > 0 && (
              <table className="variants">
                <caption className="sr-only">Harga per tipe</caption>
                <tbody>
                  {[...car.variants].sort((a, b) => (a.price || Infinity) - (b.price || Infinity)).map((x) => (
                    <tr key={x.name}>
                      <th scope="row">{x.name}</th>
                      <td>{rupiahFull(x.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {car.brochure_url && (
              <a className="btn btn--ghost btn--sm price__brochure" href={car.brochure_url} target="_blank" rel="noreferrer">
                {t('car.brochure')}
              </a>
            )}
          </div>
          <LeadForm car={car} brand={brand} />
        </aside>
      </div>
    </Page>
  )
}
