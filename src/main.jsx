import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'

// Build pratinjau (satu file HTML) memakai MemoryRouter karena tidak punya alamat URL sendiri.
const Router = import.meta.env.VITE_PREVIEW_SINGLEFILE ? MemoryRouter : BrowserRouter
import { MotionConfig } from 'framer-motion'
import { Nav, Footer } from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SafeBoundary from './components/SafeBoundary.jsx'
import CarDetail from './pages/CarDetail.jsx'
import { ArticleList, ArticlePage } from './pages/Articles.jsx'
import './styles/base.css'
import './styles/site.css'
import './styles/light.css'
import './styles/stage.css'

function Site() {
  const loc = useLocation()
  return (
    <>
      <Nav />
      {/* Transisi halaman: animasi masuk saja (exit + mode wait bisa macet bila ada AnimatePresence bersarang) */}
      <SafeBoundary resetKey={loc.pathname}>
      <Routes location={loc} key={loc.pathname.split('/')[1] === 'mobil' || loc.pathname.split('/')[1] === 'artikel' ? loc.pathname : 'home'}>
          <Route path="/" element={<Home />} />
          <Route path="/showroom/:segment" element={<Home />} />
          <Route path="/brand/:brand" element={<Home />} />
          <Route path="/mobil/:slug" element={<CarDetail />} />
          <Route path="/artikel" element={<ArticleList />} />
          <Route path="/artikel/:slug" element={<ArticlePage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </SafeBoundary>
      <Footer />
    </>
  )
}

// Setelah deploy baru, tab lama bisa meminta file JS yang sudah dihapus. Muat ulang sekali agar dapat versi baru.
window.addEventListener('vite:preloadError', () => {
  try {
    if (sessionStorage.getItem('paviliun-reloaded')) return
    sessionStorage.setItem('paviliun-reloaded', '1')
  } catch {}
  location.reload()
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Router basename={import.meta.env.VITE_PREVIEW_SINGLEFILE ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Site />
      </Router>
    </MotionConfig>
  </React.StrictMode>
)
