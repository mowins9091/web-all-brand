// Aplikasi admin terpisah dari website utama: punya file HTML dan bundel JavaScript sendiri
// (dist/admin/), jadi kode admin tidak ikut terunduh oleh pengunjung website.
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Admin from './admin/Admin.jsx'
import './styles/base.css'
import './styles/site.css'
import './styles/light.css'
import './styles/admin.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Routes>
          <Route path="/admin/*" element={<Admin />} />
          <Route path="*" element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  </React.StrictMode>
)
