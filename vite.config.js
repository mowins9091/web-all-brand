import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH dipakai saat hosting di GitHub Pages (mis. /showroom-all-brand/). Default '/'.
export default defineConfig({ base: process.env.BASE_PATH || '/', plugins: [react()] })
