import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Page } from '../components/Layout.jsx'
import { useSeo, useTable, fmtDate } from '../lib/hooks.js'
import { useContent } from '../lib/content.js'
import { isLive } from '../lib/db.js'
import { md, headings, anchor } from '../lib/markdown.js'

export function ArticleList() {
  const { rows } = useTable('articles', { order: 'publish_at', ascending: false })
  const { t } = useContent()
  const { rows: brands } = useTable('brands')
  const [f, setF] = useState('')
  const live = rows.filter(isLive).filter((a) => !f || a.brands?.includes(f))
  const upcoming = rows.filter((a) => !isLive(a) && a.status !== 'draft' && new Date(a.publish_at) > new Date()).filter((a) => !f || a.brands?.includes(f)).sort((a, b) => (a.publish_at > b.publish_at ? 1 : -1)).slice(0, 6)
  useSeo({
    title: 'Artikel Mobil: Harga, Perbandingan & Tips Beli | AutoverseCar',
    description: 'Ulasan, perbandingan, dan panduan membeli mobil listrik, PHEV, dan bensin di Indonesia. Ditulis untuk membantu kamu memilih sebelum ke dealer.',
  })
  const brandSlugs = [...new Map(brands.filter((b) => b.visible !== false).map((b) => [b.logo_key || b.slug, b])).values()]
  return (
    <Page className="articles">
      <header className="articles__head">
        <p className="eyebrow">{t('articles.eyebrow')}</p>
        <h1 className="display">{t('articles.title')}</h1>
        <p className="lede">{t('articles.lede')}</p>
      </header>
      <div className="filters">
        <button className={!f ? 'is-on' : ''} onClick={() => setF('')}>Semua</button>
        {brandSlugs.map((b) => (
          <button key={b.id} className={f === (b.logo_key || b.slug) ? 'is-on' : ''} onClick={() => setF(b.logo_key || b.slug)}>
            {b.name}
          </button>
        ))}
      </div>
      <div className="articles__grid">
        {live.length === 0 && <p className="muted">{t('articles.empty')}</p>}
        {live.map((a, k) => (
          <motion.div key={a.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.05 }}>
            <Link to={`/artikel/${a.slug}`} className={'card-article' + (k === 0 && !f ? ' card-article--lead' : '')}>
              <div className="card-article__img">{a.cover_url ? <img src={a.cover_url} alt="" loading="lazy" /> : <span />}</div>
              <time>{fmtDate(a.publish_at)}</time>
              <h2>{a.title}</h2>
              <p>{a.excerpt}</p>
            </Link>
          </motion.div>
        ))}
      </div>
      {upcoming.length > 0 && (
        <section className="upcoming">
          <h2 className="section-title">{t('articles.upcoming')}</h2>
          <ol>
            {upcoming.map((a) => (
              <li key={a.id}>
                <time>{fmtDate(a.publish_at)}</time>
                <span>{a.title}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </Page>
  )
}

export function ArticlePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  // Link internal di isi artikel dibuka lewat router, tanpa memuat ulang halaman.
  const onProseClick = (e) => {
    const el = e.target.closest('a')
    const href = el?.getAttribute('href') || ''
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    if (href.startsWith('/') && !el.target) {
      e.preventDefault()
      navigate(href.startsWith(base + '/') && base ? href.slice(base.length) : href)
    }
  }
  const { rows, loading } = useTable('articles', { order: 'publish_at', ascending: false })
  const a = rows.find((x) => x.slug === slug)
  const live = a && isLive(a)
  const faq = a?.faq || []
  useSeo({
    title: live ? a.meta_title || `${a.title} | AutoverseCar` : 'Artikel | AutoverseCar',
    description: live ? a.meta_description || a.excerpt : '',
    jsonLd: live && [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title,
        description: a.meta_description || a.excerpt,
        datePublished: a.publish_at,
        dateModified: a.updated_at || a.publish_at,
        author: { '@type': 'Organization', name: a.author || 'AutoverseCar' },
        image: a.cover_url || undefined,
        keywords: a.keywords?.join(', '),
      },
      faq.length && {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
      },
    ].filter(Boolean),
  })
  if (loading) return <Page><div className="loading" /></Page>
  if (!live)
    return (
      <Page className="notfound">
        <h1 className="display">Artikel ini belum tayang.</h1>
        <Link to="/artikel" className="btn">Lihat artikel lain</Link>
      </Page>
    )
  try { sessionStorage.setItem('paviliun-last-article', a.id) } catch {}
  const toc = headings(a.content)
  const more = rows.filter((x) => isLive(x) && x.id !== a.id).slice(0, 3)
  return (
    <Page className="article">
      <header>
        <Link to="/artikel" className="muted">← Artikel</Link>
        <h1 className="display">{a.title}</h1>
        <p className="lede">{a.excerpt}</p>
        <p className="muted small">{a.author && !a.author.startsWith('[') ? a.author : 'Redaksi AutoverseCar'} · {fmtDate(a.publish_at)}{a.category && ` · ${a.category}`}</p>
      </header>
      {a.cover_url && <img className="article__cover" src={a.cover_url} alt={a.title} />}
      <div className="article__layout">
        {toc.length > 1 && (
          <nav className="toc" aria-label="Daftar isi">
            <strong>Isi artikel</strong>
            {toc.map((h) => (
              <a key={h} href={`#${anchor(h)}`}>{h}</a>
            ))}
          </nav>
        )}
        <div>
          <div className="prose" onClick={onProseClick} dangerouslySetInnerHTML={{ __html: md(a.content) }} />
          {faq.length > 0 && !/^## .*(tanya|faq|pertanyaan)/im.test(a.content) && (
            <section className="faq">
              <h2>Pertanyaan yang sering muncul</h2>
              {faq.map((x, k) => (
                <details key={k}>
                  <summary>{x.q}</summary>
                  <p>{x.a}</p>
                </details>
              ))}
            </section>
          )}
        </div>
      </div>
      {more.length > 0 && (
        <section className="journal">
          <h2 className="section-title">Baca juga</h2>
          <div className="journal__list">
            {more.map((m) => (
              <Link key={m.id} to={`/artikel/${m.slug}`} className="journal__item">
                <time>{fmtDate(m.publish_at)}</time>
                <h3>{m.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </Page>
  )
}
