import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTable, fmtDate } from '../lib/hooks.js'
import { LogoMark } from './BrandLogo.jsx'
import { useContacts, pickCta, waLink } from './Contact.jsx'

// Promo aktif: dicentang aktif, sudah mulai, belum berakhir, dan brand-nya tidak disembunyikan.
export const isPromoLive = (p, now = new Date()) =>
  p.active !== false && (!p.start_at || new Date(p.start_at) <= now) && (!p.end_at || new Date(p.end_at) >= now)

export default function Promos({ t, brands, brand }) {
  const { rows } = useTable('promos', { order: 'sort' })
  const { rows: cars } = useTable('cars')
  const contacts = useContacts()
  const B = Object.fromEntries(brands.map((b) => [b.id, b]))
  // brand = halaman panggung brand: hanya promo brand itu (semua entri brand dengan logo yang sama).
  const key = (b) => b && (b.logo_key || b.slug)
  const live = rows.filter((p) => isPromoLive(p) && (brand ? B[p.brand_id] && key(B[p.brand_id]) === key(brand) : !p.brand_id || B[p.brand_id]))
  return (
    <section className={'promos' + (brand ? ' promos--brand' : '')} id="promo">
      <div className="journal__head">
        <div>
          <h2 className="section-title">{brand ? `${t('promo.brand_title')} ${brand.name}` : t('promo.title')}</h2>
          <p className="muted promos__lede">{t('promo.lede')}</p>
        </div>
      </div>
      {!live.length && <p className="muted">{brand ? `${t('promo.brand_empty')} ${brand.name}.` : t('promo.empty')}</p>}
      <div className="promos__grid">
        {live.map((p, i) => {
          const brand = B[p.brand_id]
          const car = cars.find((c) => c.id === p.car_id)
          const name = [brand?.name, car?.name].filter(Boolean).join(' ')
          const c = pickCta(contacts, p.brand_id)
          const href = p.cta_url || (car ? null : c ? waLink({ ...c, cta_message: `Halo, saya mau tanya promo "${p.title}".` }) : null)
          const label = p.cta_label || t('promo.cta')
          return (
            <motion.article key={p.id} className="promo" style={{ '--accent': brand?.accent || '#a4ce4c' }} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <div className="promo__img">
                {p.image_url ? <img src={p.image_url} alt={p.title} loading="lazy" /> : <span className="promo__mark">{brand ? <LogoMark brand={brand} /> : '%'}</span>}
                {p.badge && <em className="promo__badge">{p.badge}</em>}
              </div>
              <div className="promo__body">
                <small>{name || 'Semua brand'}</small>
                <h3>{p.title}</h3>
                {p.description && <p>{p.description}</p>}
                {p.end_at && <time>{t('promo.until')} {fmtDate(p.end_at).replace(/,? \d\d[.:]\d\d WIB$/, '')}</time>}
                {car && !p.cta_url ? (
                  <Link className="btn btn--lime btn--sm" to={`/mobil/${car.slug}`}>{label}</Link>
                ) : href ? (
                  <a className="btn btn--lime btn--sm" href={href} target="_blank" rel="noreferrer">{label}</a>
                ) : null}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
