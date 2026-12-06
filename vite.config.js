import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// BASE_PATH dipakai saat hosting di GitHub Pages (mis. /web-all-brand/). Default '/'.
// Dua aplikasi terpisah: website (index.html) dan admin (admin/index.html).
// Build pratinjau satu file (VITE_PREVIEW_SINGLEFILE) hanya memuat website.
const single = !!process.env.VITE_PREVIEW_SINGLEFILE
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: single ? {} : { rollupOptions: { input: { main: resolve(__dirname, 'index.html'), admin: resolve(__dirname, 'admin/index.html') } } },
})
