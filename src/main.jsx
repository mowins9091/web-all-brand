import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'

// Build pratinjau (satu file HTML) memakai MemoryRouter karena tidak punya alamat URL sendiri.
const Router = import.meta.env.VITE_PREVIEW_SINGLEFILE ? MemoryRouter : BrowserRouter
import { MotionConfig } from 'framer-motion'
import { Nav, Footer } from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import CarDetail from './pages/CarDetail.jsx'
import { ArticleList, ArticlePage } from './pages/Articles.jsx'
import Admin from './admin/Admin.jsx'
import './styles/base.css'
import './styles/site.css'
import './styles/light.css'
import './styles/stage.css'
import './styles/admin.css'

function Site() {
  const loc = useLocation()
  if (loc.pathname.startsWith('/admin'))
    return (
      <Routes>
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    )
  return (
    <>
      <Nav />
      {/* Transisi halaman: animasi masuk saja (exit + mode wait bisa macet bila ada AnimatePresence bersarang) */}
      <Routes location={loc} key={loc.pathname.split('/')[1] === 'mobil' || loc.pathname.split('/')[1] === 'artikel' ? loc.pathname : 'home'}>
          <Route path="/" element={<Home />} />
          <Route path="/showroom/:segment" element={<Home />} />
          <Route path="/brand/:brand" element={<Home />} />
          <Route path="/mobil/:slug" element={<CarDetail />} />
          <Route path="/artikel" element={<ArticleList />} />
          <Route path="/artikel/:slug" element={<ArticlePage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      <Footer />
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Router basename={import.meta.env.VITE_PREVIEW_SINGLEFILE ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Site />
      </Router>
    </MotionConfig>
  </React.StrictMode>
)
