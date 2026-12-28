import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Page } from '../components/Layout.jsx'
import LogoRing from '../components/LogoRing.jsx'
import BrandStage from '../components/BrandStage.jsx'
import { SEGMENTS } from '../data/seed.js'
import { useSeo, useTable, fmtDate } from '../lib/hooks.js'
import { isLive } from '../lib/db.js'
import { useContent } from '../lib/content.js'
import Promos from '../components/Promos.jsx'

export default function Home() {
  const [params] = useSearchParams()
  const route = useParams()
  const navigate = useNavigate()
  const { t, layout } = useContent()
  const { rows: allBrands, loading: brandsLoading } = useTable('brands')
  // Brand yang disembunyikan di Admin tidak muncul di beranda.
  const brands = useMemo(() => allBrands.filter((b) => b.visible !== false), [allBrands])
  // Rute: /showroom/:segmen (premium | energi-baru | ice), /brand/:slug, atau ?zona=
  const SEG_ALIAS = { premium: 'premium', 'energi-baru': 'newenergy', newenergy: 'newenergy', ev: 'newenergy', ice: 'ice' }
  // Alamat lama brand ganda diarahkan ke brand gabungan.
  const LEGACY = { 'hyundai-ev': 'hyundai', 'chery-bensin': 'chery' }
  const brandSlug = LEGACY[route.brand] || route.brand
  const routeBrand = brandSlug && (brands.find((b) => b.slug === brandSlug) || brands.find((b) => (b.logo_key || b.slug) === brandSlug))
  // Filter segmen di cincin logo: '' = semua brand.
  const zone = SEG_ALIAS[route.segment] || SEG_ALIAS[params.get('zona')] || ''
  const setZone = (k) => navigate(k ? `/showroom/${k === 'newenergy' ? 'energi-baru' : k}` : '/', { replace: true })
  const { rows: cars } = useTable('cars')
  const { rows: articles } = useTable('articles', { order: 'publish_at', ascending: false })
  const key = (b) => b.logo_key || b.slug

  // Di cincin, brand dengan logo sama (mis. Hyundai EV & Hyundai bensin) cukup tampil sekali.
  const ringBrands = useMemo(() => {
    const seen = new Set()
    return brands
      .filter((b) => !zone || b.segment === zone || b.segments?.includes(zone))
      .sort((a, b) => SEGMENTS.findIndex((s) => s.key === a.segment) - SEGMENTS.findIndex((s) => s.key === b.segment) || (a.sort ?? 0) - (b.sort ?? 0))
      .filter((b) => (seen.has(key(b)) ? false : seen.add(key(b))))
  }, [brands, zone])
  const lineup = routeBrand ? cars.filter((c) => c.published !== false && brands.some((b) => b.id === c.brand_id && key(b) === key(routeBrand))) : []

  useSeo({
    title: 'AutoverseCar — Showroom Online Semua Merek Mobil Listrik, PHEV & Bensin',
    description: 'Lihat harga, warna, interior, dan spesifikasi mobil BYD, Denza, XPENG, ZEEKR, Geely, JAECOO, Hyundai, Toyota, Honda, dan Daihatsu dalam satu showroom online.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AutoDealer',
      name: 'AutoverseCar',
      url: location.origin,
      brand: brands.map((b) => ({ '@type': 'Brand', name: b.name })),
    },
  })

  return (
    <Page className={`home zone-${zone}`}>
      {/* Tanpa AnimatePresence mode="wait": pergantian cincin ↔ panggung yang terjadi saat data masih dimuat
          bisa membuat animasi keluar macet sehingga halaman tampak kosong. Sekarang hanya animasi masuk. */}
      {route.brand && brandsLoading ? (
        <div className="stage-wait" aria-busy="true" />
      ) : routeBrand ? (
          <motion.div key={'stage-' + key(routeBrand)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            <BrandStage brand={routeBrand} cars={lineup} onBack={() => navigate('/')} t={t} />
            <Promos t={t} brands={brands} brand={routeBrand} />
          </motion.div>
        ) : (
          <motion.section key="ring" className="lobby" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
            <div className="lobby__head">
              <p className="eyebrow">{t('home.eyebrow')}</p>
              <h1 className="lobby__title">
                <span>{t('home.title1')}</span> <span>{t('home.title2')}</span>
              </h1>
              <div className="seg-chips" role="tablist" aria-label="Filter jenis">
                {[['', t('home.seg_all')], ...SEGMENTS.map((s) => [s.key, s.short])].map(([k, l]) => (
                  <button key={k || 'all'} role="tab" aria-selected={zone === k} className={zone === k ? 'is-on' : ''} onClick={() => setZone(k)}>
                    {l}
                    {zone === k && <motion.span layoutId="seg-pill" className="seg-chips__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  </button>
                ))}
              </div>
            </div>
            <LogoRing key={zone || 'all'} brands={ringBrands} onPick={(b) => navigate(`/brand/${b.slug}`)} ctaLabel={t('home.ring_cta')} />
          </motion.section>
        )}

      {layout.filter((x) => x.visible !== false && !(routeBrand && x.key === 'promo')).map(({ key: k }) => (
        <div key={k} className="home-block">
          {k === 'strip' && (
      <section className="strip">
            {[
              ['BEV', t('strip.bev_title'), t('strip.bev_text')],
              ['PHEV', t('strip.phev_title'), t('strip.phev_text')],
              ['ICE', t('strip.ice_title'), t('strip.ice_text')],
            ].map(([k, t, d], idx) => (
              <motion.article key={k} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: idx * 0.1, duration: 0.5 }}>
                <span className={`chip chip--${k.toLowerCase()}`}>{k}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </motion.article>
            ))}
          </section>
          )}
          {k === 'promo' && <Promos t={t} brands={brands} />}
          {k === 'journal' && (
      <section className="journal">
            <div className="journal__head">
              <h2 className="section-title">{t('journal.title')}</h2>
              <Link to="/artikel" className="link-arrow">{t('journal.all')}</Link>
            </div>
            {!articles.some(isLive) && <p className="muted">{t('journal.empty')}</p>}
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
          )}
        </div>
      ))}
    </Page>
  )
}
