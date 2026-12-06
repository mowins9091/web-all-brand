import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CarArt from './CarArt.jsx'
import { rupiah } from '../lib/hooks.js'

export function CarVisual({ car, color, spin, className }) {
  const c = color || car.colors?.[0]
  if (c?.image_url) return <img className={className} src={c.image_url} alt={`${car.name} warna ${c.name}`} />
  return <CarArt className={className} type={car.body_type} color={c?.hex} spin={spin} />
}

export default function Podium({ cars, brand }) {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(0)
  const nav = useNavigate()
  useEffect(() => {
    setI(0)
  }, [brand?.id])

  const go = (n) => {
    if (!cars.length) return
    const next = (n + cars.length) % cars.length
    setDir(next > i ? 1 : -1)
    setI(next)
  }

  useEffect(() => {
    const k = (e) => {
      if (e.target.closest('input,textarea,select')) return
      if (e.key === 'ArrowRight') go(i + 1)
      if (e.key === 'ArrowLeft') go(i - 1)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const car = cars[i]
  return (
    <section className="podium" aria-roledescription="carousel" aria-label={`Model ${brand?.name || ''}`}>
      <div className="podium__stage">
        <div className="podium__spot" />
        <motion.div
          className="podium__track"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(i + 1)
            else if (info.offset.x > 60) go(i - 1)
          }}
        >
          {cars.map((c, idx) => {
            let off = idx - i
            if (cars.length > 2) {
              if (off > cars.length / 2) off -= cars.length
              if (off < -cars.length / 2) off += cars.length
            }
            const abs = Math.abs(off)
            return (
              <motion.button
                key={c.id}
                type="button"
                className="podium__car"
                aria-label={off === 0 ? `Lihat detail ${c.name}` : `Pilih ${c.name}`}
                onClick={() => (off === 0 ? nav(`/mobil/${c.slug}`) : go(idx))}
                initial={false}
                animate={{
                  x: `${off * 62}%`,
                  scale: off === 0 ? 1 : 0.58,
                  opacity: abs > 1 ? 0 : off === 0 ? 1 : 0.42,
                  y: off === 0 ? 0 : 34,
                  filter: off === 0 ? 'blur(0px) saturate(1)' : 'blur(1.5px) saturate(.5)',
                  zIndex: 10 - abs,
                }}
                transition={{ type: 'spring', stiffness: 170, damping: 24, mass: 0.9 }}
                style={{ pointerEvents: abs > 1 ? 'none' : 'auto' }}
              >
                <CarVisual car={c} className="podium__img" />
              </motion.button>
            )
          })}
        </motion.div>
        <div className="podium__disc" aria-hidden="true">
          <motion.div className="podium__ring" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 18, ease: 'linear' }} />
        </div>
        {cars.length > 1 && (
          <>
            <button className="podium__arrow podium__arrow--l" onClick={() => go(i - 1)} aria-label="Sebelumnya">
              <svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7" /></svg>
            </button>
            <button className="podium__arrow podium__arrow--r" onClick={() => go(i + 1)} aria-label="Berikutnya">
              <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
            </button>
          </>
        )}
      </div>

      <div className="podium__caption">
        <AnimatePresence mode="wait" custom={dir}>
          {car ? (
            <motion.div
              key={car.id}
              custom={dir}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.3, 0, 0.2, 1] }}
            >
              <div className="podium__meta">
                <span className={`chip chip--${car.powertrain.toLowerCase()}`}>{car.powertrain}</span>
                <span className="podium__count">
                  {String(i + 1).padStart(2, '0')} / {String(cars.length).padStart(2, '0')}
                </span>
              </div>
              <h2 className="podium__name">
                <span>{brand?.name}</span> {car.name}
              </h2>
              <p className="podium__tag">{car.tagline}</p>
              <div className="podium__row">
                <div>
                  <small>Mulai dari</small>
                  <strong>{rupiah(car.price_from)}</strong>
                </div>
                <button className="btn btn--solid" onClick={() => nav(`/mobil/${car.slug}`)}>
                  Lihat warna &amp; detail
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="podium__tag">
              Belum ada model untuk brand ini. Tambahkan lewat halaman admin.
            </motion.p>
          )}
        </AnimatePresence>
        {cars.length > 1 && (
          <div className="podium__dots">
            {cars.map((c, idx) => (
              <button key={c.id} className={idx === i ? 'on' : ''} onClick={() => go(idx)} aria-label={c.name} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
