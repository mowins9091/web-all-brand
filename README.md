# AutoverseCar — Showroom Online Semua Merek Mobil

Versi pertama. React 18 + Vite, animasi Framer Motion, CSS ditulis manual (tanpa framework), database Supabase.
Kunci penyimpanan browser masih memakai awalan lama `paviliun-` supaya data demo tidak hilang.

## Menjalankan di komputer

```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # hasil di folder dist/
```

Tanpa file `.env`, website berjalan dalam **mode demo**: semua data disimpan di browser (localStorage), admin masuk dengan kata sandi `demo`.

## Menyambungkan Supabase

1. Buat project di supabase.com.
2. SQL Editor: jalankan `supabase/schema.sql`, lalu `supabase/seed.sql`.
3. Authentication > Users: buat akun admin (email + kata sandi).
4. Salin `.env.example` jadi `.env`, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (Project Settings > API).
5. Upload logo dan foto langsung dari Admin (tombol Unggah gambar). File masuk ke bucket Storage `media` yang dibuat oleh schema.sql.

Keamanan sudah diatur lewat RLS: pengunjung hanya bisa membaca data publik dan mengirim leads; semua ubah/hapus butuh login admin.

## Halaman

| URL | Isi |
|---|---|
| `/` , `/showroom/premium` , `/showroom/energi-baru` , `/showroom/ice` | Beranda: 3 ruang showroom, logo brand mengambang, podium carousel (bisa digeser, panah, keyboard) |
| `/brand/:slug` | Beranda dengan brand tertentu langsung di podium |
| `/mobil/:slug` | Detail: palet warna (mobil berubah warna), interior, spesifikasi, harga, form minta penawaran |
| `/artikel` , `/artikel/:slug` | Artikel dengan daftar isi, FAQ, schema Article + FAQPage |
| `/admin` | **Aplikasi terpisah** (`admin/index.html` → `src/admin-main.jsx`, bundel sendiri, tidak ditautkan dari website). Ringkasan, Mobil (impor JSON), Brand (tampil/sembunyi), Artikel, Leads, Sales Consultant, Kontak & CTA, SEO & Skor URL, Tim Agen AI |

## Jadwal artikel

Artikel punya `status` dan `publish_at`. Artikel tampil otomatis kalau statusnya `siap` (atau `published`) **dan** jam tayangnya sudah lewat. Status `draft` tidak pernah tampil. Slot standar 08.00 dan 20.00 WIB. Tidak perlu cron karena aturan ini dijalankan oleh database (RLS).

## Tim Agen AI

Menu Admin > Tim Agen AI berisi 8 agen (Manajer, Riset, Analisis, SEO, Artikel, Content Creator, Media Sosial, Marketing). Tombol "Jalankan siklus harian" menjalankan alurnya berurutan dan mencatat setiap hasil.

- **Mode simulasi (default):** agen bekerja dari data di database (mobil, harga, warna, leads, kata kunci) memakai template. Hasilnya draf artikel, brief SEO, naskah video, dan 3 draf posting sosial. Tidak ada yang tayang sebelum disetujui.
- **Mode AI:** deploy `supabase/functions/agent-run` (memakai Claude), simpan `ANTHROPIC_API_KEY` sebagai secret Supabase, lalu nyalakan "Mode AI" di halaman agen. Kunci API tidak pernah ada di browser.

Posting ke Instagram/TikTok/Facebook belum otomatis terkirim; butuh akses API Meta dan TikTok.

## Yang masih sementara

- Logo Denza, XPENG, ZEEKR, BYD, Geely, JAECOO, Daihatsu masih emblem pengganti. Logo Toyota, Honda, Hyundai sudah memakai logo asli (Simple Icons). Ganti lewat Admin > Brand > URL logo.
- Gambar mobil masih siluet SVG yang bisa berubah warna. Setelah foto per warna diunggah (Admin > Mobil > Palet warna > Foto), foto otomatis menggantikan siluet.
- Harga dan spesifikasi di data awal adalah perkiraan. Wajib dicek ke pricelist resmi.
- Website ini SPA. Untuk SEO terbaik, tahap berikutnya: prerender/SSR (mis. migrasi ke Next.js atau vite-plugin-prerender) dan sitemap.xml otomatis.
