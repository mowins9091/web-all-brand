import { motion } from 'framer-motion'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { isDemo } from '../lib/db.js'
import { ContactList, CtaButton } from './Contact.jsx'
import { useContent } from '../lib/content.js'

export function Page({ children, className = '' }) {
  return (
    <motion.main
      className={'page ' + className}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.1, 1] }}
    >
      {children}
    </motion.main>
  )
}

export function Nav() {
  const { t } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [loc.pathname])
  return (
    <header className={'nav' + (scrolled ? ' nav--solid' : '')}>
      <Link to="/" className="wordmark" aria-label="AutoverseCar beranda">
        <svg viewBox="0 0 40 24" aria-hidden="true">
          <path d="M2 22 20 3l18 19" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11 22h18" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <span>AutoverseCar</span>
      </Link>
      <nav>
        <NavLink to="/" end>{t('nav.showroom')}</NavLink>
        <NavLink to="/artikel">{t('nav.artikel')}</NavLink>
        <a href="#kontak">{t('nav.kontak')}</a>
      </nav>
    </header>
  )
}

export function Footer() {
  const { t } = useContent()
  return (
    <footer className="footer" id="kontak">
      <div className="footer__grid">
        <div>
          <div className="wordmark wordmark--lg">
            <span>AutoverseCar</span>
          </div>
          <p>{t('footer.about')}</p>
        </div>
        <div>
          <h4>{t('footer.showroom')}</h4>
          <Link to="/showroom/premium">Showroom Premium</Link>
          <Link to="/showroom/energi-baru">Energi Baru</Link>
          <Link to="/showroom/ice">Garasi Bensin</Link>
        </div>
        <div className="footer__contact">
          <h4>{t('footer.kontak')}</h4>
          <ContactList />
        </div>
        <div>
          <h4>{t('footer.baca')}</h4>
          <Link to="/artikel">Semua artikel</Link>
        </div>
      </div>
      <div className="cta-float"><CtaButton className="btn btn--lime btn--float" /></div>
      <small>
        © {new Date().getFullYear()} AutoverseCar. {t('footer.note')}
        {isDemo && ' · Mode demo (data tersimpan di browser ini).'}
      </small>
    </footer>
  )
}
