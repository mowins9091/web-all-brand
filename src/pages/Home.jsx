import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Page } from '../components/Layout.jsx'
import BrandLogo from '../components/BrandLogo.jsx'
import Podium from '../components/Podium.jsx'
import { SEGMENTS } from '../data/seed.js'
import { useSeo, useTable, fmtDate } from '../lib/hooks.js'
import { isLive } from '../lib/db.js'

export default function Home() {
  const [params] = useSearchParams()
  const route = useParams()
  const navigate = useNavigate()
  const { rows: brands } = useTable('brands')
  // Rute: /showroom/:segmen (premium | energi-baru | ice), /brand/:slug, atau ?zona=
  const SEG_ALIAS = { premium: 'premium', 'energi-baru': 'newenergy', newenergy: 'newenergy', ev: 'newenergy', ice: 'ice' }
  const routeBrand = route.brand && (brands.find((b) => b.slug === route.brand) || brands.find((b) => (b.logo_key || b.slug) === route.brand))
  const zone = routeBrand?.segment || SEG_ALIAS[route.segment] || SEG_ALIAS[params.get('zona')] || 'premium'
  const setZone = (k) => navigate(`/showroom/${k === 'newenergy' ? 'energi-baru' : k}`, { replace: true })
  const { rows: cars } = useTable('cars')
  const { rows: articles } = useTable('articles', { order: 'publish_at', ascending: false })
  const [brandId, setBrandId] = useState(null)
  useEffect(() => {
    if (routeBrand) setBrandId(routeBrand.id)
  }, [routeBrand?.id])

  const zoneBrands = useMemo(() => brands.filter((b) => b.segment === zone), [brands, zone])
  useEffect(() => {
    if (zoneBrands.length && !zoneBrands.some((b) => b.id === brandId)) setBrandId(zoneBrands[0].id)
  }, [zoneBrands, brandId])
  const brand = zoneBrands.find((b) => b.id === brandId)
  const lineup = cars.filter((c) => c.brand_id === brandId && c.published !== false)
  const seg = SEGMENTS.find((s) => s.key === zone)

  useSeo({
    title: 'Paviliun — Showroom Online Semua Merek Mobil Listrik, PHEV & Bensin',
    description: 'Lihat harga, warna, interior, dan spesifikasi mobil BYD, Denza, XPENG, ZEEKR, Geely, JAECOO, Hyundai, Toyota, Honda, dan Daihatsu dalam satu showroom online.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AutoDealer',
      name: 'Paviliun',
      url: location.origin,
      brand: brands.map((b) => ({ '@type': 'Brand', name: b.name })),
    },
  })

  return (
    <Page className={`home zone-${zone}`}>
      <section className="hall" data-zone={zone}>
        <div className="hall__light" aria-hidden="true" />
        <div className="hall__head">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            Showroom semua merek · EV · PHEV · Bensin
          </motion.p>
          <h1 className="display">
            {'Masuk, pilih ruangannya,'.split(' ').map((w, k) => (
              <motion.span key={k} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * k, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
                {w}{' '}
              </motion.span>
            ))}
            <motion.em initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
              lalu naik ke podium.
            </motion.em>
          </h1>
        </div>

        <div className="halls" role="tablist" aria-label="Pilih showroom">
          {SEGMENTS.map((s, k) => (
            <button
              key={s.key}
              role="tab"
              aria-selected={zone === s.key}
              className={'halls__door' + (zone === s.key ? ' is-on' : '')}
              onClick={() => setZone(s.key)}
            >
              <span className="halls__num">0{k + 1}</span>
              <span className="halls__name">{s.name}</span>
              <span className="halls__short">{s.short}</span>
              {zone === s.key && <motion.span layoutId="door-line" className="halls__line" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p key={zone} className="hall__blurb" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.3 }}>
            {seg.blurb}
          </motion.p>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={zone}
            className="brand-row"
            initial="hide"
            animate="show"
            exit="hide"
            variants={{ show: { transition: { staggerChildren: 0.07 } }, hide: {} }}
          >
            {zoneBrands.map((b, k) => (
              <motion.div key={b.id} variants={{ hide: { opacity: 0, y: 20, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}>
                <BrandLogo brand={b} index={k} active={b.id === brandId} onSelect={(x) => { setBrandId(x.id); navigate(`/brand/${x.slug}`, { replace: true }) }} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <Podium cars={lineup} brand={brand} />
      </section>

      <section className="strip">
        {[
          ['BEV', 'Listrik murni', 'Isi daya di rumah atau SPKLU. Tidak ada knalpot, perawatan minim.'],
          ['PHEV', 'Plug-in hybrid', 'Listrik untuk harian, bensin untuk perjalanan jauh. Baterai bisa dicas.'],
          ['ICE', 'Mesin bensin & diesel', 'Pilihan paling luas, bengkel dan suku cadang gampang dicari.'],
        ].map(([k, t, d], idx) => (
          <motion.article key={k} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: idx * 0.1, duration: 0.5 }}>
            <span className={`chip chip--${k.toLowerCase()}`}>{k}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </motion.article>
        ))}
      </section>

      <section className="journal">
        <div className="journal__head">
          <h2 className="section-title">Bacaan sebelum ke dealer</h2>
          <Link to="/artikel" className="link-arrow">Semua artikel</Link>
        </div>
        {!articles.some(isLive) && <p className="muted">Artikel pertama sedang direview. Jadwal tayang setiap hari pukul 08.00 dan 20.00 WIB.</p>}
        <div className="journal__list">
          {articles.filter(isLive).slice(0, 3).map((a, idx) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }}>
              <Link to={`/artikel/${a.slug}`} className="journal__item">
                <time>{fmtDate(a.publish_at)}</time>
                <h3>{a.title}</h3>
                <p>{a.excerpt}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </Page>
  )
}
