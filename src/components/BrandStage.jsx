import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CarVisual } from './Podium.jsx'
import { LogoMark } from './BrandLogo.jsx'
import { rupiah } from '../lib/hooks.js'
import { CtaButton } from './Contact.jsx'

// Panggung brand: nama model raksasa di belakang mobil, pita diagonal dan latar ikut warna mobil,
// mobil masuk meluncur dari samping, panah ganti model, strip spesifikasi di bawah.

const mix = (hex, to, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const a = p(hex || '#888888')
  const b = p(to)
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`
}
const ICON = {
  Motor: 'M4 12h3l2-4h6l2 4h3M7 16a2 2 0 1 0 0 .01M17 16a2 2 0 1 0 0 .01',
  Mesin: 'M5 9h3V7h6v2h2l2 2v4h-2v2H8l-3-3z',
  Baterai: 'M5 8h12v8H5zM17 11h2v2h-2zM8 11v2M11 11v2',
  Tenaga: 'M13 3 5 14h6l-1 7 8-11h-6z',
  Jarak: 'M4 18c4-10 12-10 16 0M12 18V8',
  Kapasitas: 'M8 7a2 2 0 1 0 0 .01M16 7a2 2 0 1 0 0 .01M5 19v-5a3 3 0 0 1 6 0v5M13 19v-5a3 3 0 0 1 6 0v5',
  Transmisi: 'M6 5v14M12 5v14M18 5v7M6 12h12',
  default: 'M12 4v16M4 12h16',
}
const iconFor = (label) => ICON[Object.keys(ICON).find((k) => label.includes(k)) || (/Torsi|Tenaga/.test(label) ? 'Tenaga' : /Jarak/.test(label) ? 'Jarak' : 'default')]

export default function BrandStage({ brand, cars, onBack, t = (k) => k }) {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const nav = useNavigate()
  useEffect(() => setI(0), [brand?.id])
  const car = cars[i]
  const go = (d) => {
    if (cars.length < 2) return
    setDir(d)
    setI((v) => (v + d + cars.length) % cars.length)
  }
  useEffect(() => {
    const k = (e) => {
      if (e.target.closest('input,textarea,select')) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const hex = car?.colors?.[0]?.hex || brand?.accent || '#6d7178'
  // Mobil putih/terang: pakai aksen brand untuk pita supaya kontras.
  // Mobil sangat gelap juga pakai aksen, supaya panggung tidak jadi hitam pekat.
  const sum = parseInt(hex.slice(1, 3), 16) + parseInt(hex.slice(3, 5), 16) + parseInt(hex.slice(5, 7), 16)
  const band = sum > 560 || sum < 150 ? brand?.accent || '#1f5fbf' : hex
  const bg = mix(band, '#ffffff', 0.86)
  // Spesifikasi masih sedikit (mis. brosur belum ada): lengkapi strip dengan harga per tipe.
  const specs = [...(car?.specs || []), ...(car?.variants || []).filter((x) => x.price).map((x) => ({ label: `Tipe ${x.name}`, value: rupiah(x.price) }))].slice(0, 5)
  // Ukuran nama model menyesuaikan panjang nama: nama pendek (G6) tidak boleh raksasa sampai mengalahkan mobilnya.
  const len = Math.max(4, car?.name?.length || 4)
  const titleSize = `min(12.5rem, ${Math.min(16, Math.round(130 / len))}vw)`

  return (
    <motion.section className="stage" animate={{ backgroundColor: bg }} transition={{ duration: 0.8 }}>
      <motion.div className="stage__band" animate={{ backgroundColor: band }} transition={{ duration: 0.8 }} />
      <motion.div className="stage__band stage__band--dark" animate={{ backgroundColor: mix(band, '#000000', 0.55) }} transition={{ duration: 0.8 }} />

      <div className="stage__top">
        <button className="stage__back" onClick={onBack}>
          <svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7" /></svg> {t('stage.back')}
        </button>
        <div className="stage__brand">
          <span className="stage__logo"><LogoMark brand={brand} /></span>
          <span>{brand?.name}</span>
        </div>
        <div className={'stage__types' + (cars.length > 6 ? ' is-many' : '')} role="tablist" aria-label="Tipe mobil">
          {cars.map((c, k) => (
            <button key={c.id} role="tab" aria-selected={k === i} className={k === i ? 'is-on' : ''} onClick={() => { setDir(k > i ? 1 : -1); setI(k) }}>
              {c.name}
              {k === i && <span ref={(el) => el?.parentElement?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })} hidden />}
              {k === i && <motion.span layoutId="type-pill" className="stage__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            </button>
          ))}
        </div>
      </div>

      {car ? (
        <div className="stage__main" style={{ '--t': titleSize }}>
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            <motion.h2
              key={'t' + car.id}
              className="stage__title"
              custom={dir}
              initial={{ opacity: 0, x: dir * 120 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -120 }}
              transition={{ duration: 0.55, ease: [0.2, 0.7, 0.1, 1] }}
            >
              {car.name}
            </motion.h2>
          </AnimatePresence>

          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            <motion.button
              key={'c' + car.id}
              className={'stage__car' + (car.colors?.[0]?.image_url ? ' stage__car--photo' : '')}
              custom={dir}
              onClick={() => nav(`/mobil/${car.slug}`)}
              aria-label={`Lihat detail ${brand.name} ${car.name}`}
              initial={{ x: `${dir * 70}vw`, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: `${dir * -70}vw`, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 70, damping: 16, mass: 1 }}
            >
              <CarVisual car={car} spin className="stage__img" />
            </motion.button>
          </AnimatePresence>

          {cars.length > 1 && (
            <>
              <button className="stage__arrow stage__arrow--l" onClick={() => go(-1)} aria-label="Model sebelumnya">
                <svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7" /></svg>
              </button>
              <button className="stage__arrow stage__arrow--r" onClick={() => go(1)} aria-label="Model berikutnya">
                <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
              </button>
            </>
          )}
        </div>
      ) : (
        <p className="stage__empty">{t('stage.empty')}</p>
      )}

      {car && (
        <motion.div key={'s' + car.id} className="stage__specs" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.45 }}>
          <div className="stage__specs-head">
            <div>
              <small>{car.powertrain} · {car.price_from ? `${t('stage.from')} ${rupiah(car.price_from)}` : rupiah(null)}</small>
              <strong>{car.tagline}</strong>
            </div>
            <span className="stage__cta">
              <CtaButton brandId={car.brand_id} carName={`${brand.name} ${car.name}`} className="btn btn--lime btn--sm" />
              <button className="btn btn--solid btn--sm" onClick={() => nav(`/mobil/${car.slug}`)}>{t('stage.detail')}</button>
            </span>
          </div>
          <ul>
            {specs.map((s) => (
              <li key={s.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={iconFor(s.label)} /></svg>
                <div>
                  <small>{s.label}</small>
                  <b>{s.value}</b>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.section>
  )
}
