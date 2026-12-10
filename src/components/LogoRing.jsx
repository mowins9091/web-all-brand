import { animate, motion, useAnimationFrame, useMotionValue, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { LogoMark } from './BrandLogo.jsx'

// Cincin 3D logo brand: berputar pelan sendiri, bisa digeser (drag/swipe), panah, atau keyboard.
// Klik logo untuk masuk ke showroom brand itu.
const TAU = Math.PI * 2

function RingItem({ brand, index, count, rot, radius, onPick, onFocus }) {
  const angle = useTransform(rot, (r) => r + (index / count) * TAU)
  const x = useTransform(angle, (a) => Math.sin(a) * radius)
  const z = useTransform(angle, (a) => Math.cos(a))
  const scale = useTransform(z, (v) => 0.55 + (v + 1) * 0.3)
  const opacity = useTransform(z, (v) => 0.25 + (v + 1) * 0.375)
  const y = useTransform(z, (v) => -v * 18)
  const zIndex = useTransform(z, (v) => Math.round((v + 1) * 50))
  const blur = useTransform(z, (v) => `blur(${Math.max(0, -v) * 2.2}px)`)
  return (
    <motion.button
      type="button"
      className="ring__item"
      style={{ x, y, scale, opacity, zIndex, filter: blur }}
      onClick={() => onPick(brand)}
      onFocus={() => onFocus(index)}
      aria-label={`Lihat mobil ${brand.name}`}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="ring__disc">
        <LogoMark brand={brand} />
      </span>
    </motion.button>
  )
}

export default function LogoRing({ brands, onPick, ctaLabel = 'Lihat mobil' }) {
  const rot = useMotionValue(0)
  const [paused, setPaused] = useState(false)
  const [front, setFront] = useState(0)
  const drag = useRef(null)
  const count = brands.length || 1
  const step = TAU / count
  const radius = typeof window !== 'undefined' && window.innerWidth < 640 ? 140 : Math.min(420, 120 + count * 34)

  // Brand yang sedang di depan = sudutnya paling dekat ke 0.
  const frontIndex = (r) => ((Math.round(-r / step) % count) + count) % count

  useAnimationFrame((_, delta) => {
    if (paused || drag.current) return
    rot.set(rot.get() - delta * 0.00018)
    const f = frontIndex(rot.get())
    if (f !== front) setFront(f)
  })

  const goTo = (i) => {
    const target = -i * step
    // Putar lewat jalur terpendek
    let cur = rot.get()
    let diff = ((target - cur) % TAU + TAU + Math.PI) % TAU - Math.PI
    animate(rot, cur + diff, { type: 'spring', stiffness: 90, damping: 18, onUpdate: (v) => setFront(frontIndex(v)) })
  }
  const nudge = (d) => {
    setPaused(true)
    goTo((frontIndex(rot.get()) + d + count) % count)
  }

  return (
    <div
      className="ring"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') nudge(1)
        if (e.key === 'ArrowLeft') nudge(-1)
      }}
    >
      <motion.div
        className="ring__stage"
        onPanStart={() => (drag.current = rot.get())}
        onPan={(_, info) => {
          rot.set(drag.current + info.offset.x * 0.006)
          setFront(frontIndex(rot.get()))
        }}
        onPanEnd={(_, info) => {
          const r = rot.get() + info.velocity.x * 0.0012
          drag.current = null
          setPaused(true)
          goTo(frontIndex(r))
        }}
      >
        <div className="ring__floor" aria-hidden="true" />
        {brands.map((b, i) => (
          <RingItem key={b.id} brand={b} index={i} count={count} rot={rot} radius={radius} onPick={onPick} onFocus={(k) => { setPaused(true); goTo(k) }} />
        ))}
      </motion.div>

      <div className="ring__caption">
        <button className="ring__arrow" onClick={() => nudge(-1)} aria-label="Putar ke kiri">
          <svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7" /></svg>
        </button>
        <motion.div key={brands[front]?.id} className="ring__name" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <strong>{brands[front]?.name}</strong>
          <small>{brands[front]?.tagline}</small>
          <button className="btn btn--solid" onClick={() => brands[front] && onPick(brands[front])}>
            {ctaLabel} {brands[front]?.name}
          </button>
        </motion.div>
        <button className="ring__arrow" onClick={() => nudge(1)} aria-label="Putar ke kanan">
          <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  )
}
