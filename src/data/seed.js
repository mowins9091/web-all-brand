import imported from './artikel.json'
import { toyota as toyotaLineup, chery as cheryLineup } from './lineup.js'
import katalogByd from './katalog/byd.json'
import katalogXpeng from './katalog/xpeng.json'
// Data contoh untuk versi pertama.
// PENTING: harga dan spesifikasi di bawah adalah perkiraan untuk demo tampilan.
// Wajib dicek ulang ke pricelist resmi tiap dealer sebelum website tayang.

export const SEGMENTS = [
  {
    key: 'premium',
    name: 'Showroom Premium',
    short: 'Premium',
    blurb: 'Mobil listrik kelas atas. Kabin lega, teknologi berkendara paling baru, dan detail yang terasa mahal.',
  },
  {
    key: 'newenergy',
    name: 'Showroom Energi Baru',
    short: 'EV & PHEV',
    blurb: 'Mobil listrik dan plug-in hybrid untuk harian. Hemat di SPKLU, tetap nyaman buat mudik.',
  },
  {
    key: 'ice',
    name: 'Garasi Bensin',
    short: 'ICE',
    blurb: 'Nama-nama yang sudah teruji di jalanan Indonesia. Bengkel ada di mana-mana, harga jual kembali aman.',
  },
]

export const brands = [
  { id: 'b-denza', slug: 'denza', name: 'Denza', segment: 'premium', tagline: 'MPV listrik mewah', accent: '#9fb8c9', sort: 1 },
  { id: 'b-xpeng', slug: 'xpeng', name: 'XPENG', segment: 'premium', tagline: 'Teknologi pintar dari Guangzhou', accent: '#8fd0c4', sort: 2 },
  { id: 'b-zeekr', slug: 'zeekr', name: 'ZEEKR', segment: 'premium', tagline: 'Performa listrik premium', accent: '#c7c2b8', sort: 3 },
  { id: 'b-byd', slug: 'byd', name: 'BYD', segment: 'newenergy', tagline: 'Pemimpin pasar EV', accent: '#d9534f', sort: 1 },
  { id: 'b-geely', slug: 'geely', name: 'Geely', segment: 'newenergy', tagline: 'EV keluarga yang rapi', accent: '#5b8fd9', sort: 2 },
  { id: 'b-jaecoo', slug: 'jaecoo', name: 'JAECOO', segment: 'newenergy', tagline: 'SUV urban, PHEV & EV', accent: '#a7b59a', sort: 3 },
  { id: 'b-toyota', slug: 'toyota', name: 'Toyota', logo_key: 'toyota', segment: 'ice', segments: ['ice', 'newenergy'], tagline: 'Andalan keluarga Indonesia', accent: '#d64545', sort: 1 },
  { id: 'b-honda', slug: 'honda', name: 'Honda', logo_key: 'honda', segment: 'ice', tagline: 'Gesit dan irit', accent: '#c94b4b', sort: 2 },
  { id: 'b-daihatsu', slug: 'daihatsu', name: 'Daihatsu', segment: 'ice', tagline: 'Sahabat keluarga', accent: '#5a7fa6', sort: 3 },
  { id: 'b-chery', slug: 'chery', name: 'Chery', logo_key: 'chery', segment: 'newenergy', segments: ['newenergy', 'ice'], tagline: 'EV, Super Hybrid & bensin', accent: '#b01e2f', sort: 5 },
  { id: 'b-hyundai', slug: 'hyundai', name: 'Hyundai', logo_key: 'hyundai', segment: 'ice', segments: ['newenergy', 'ice'], tagline: 'Ioniq, Kona Electric, Creta, Stargazer', accent: '#4f7fb8', sort: 4 },
]

const C = {
  white: { name: 'Putih Mutiara', hex: '#ecebe6' },
  black: { name: 'Hitam Obsidian', hex: '#17181b' },
  grey: { name: 'Abu Titanium', hex: '#6d7178' },
  silver: { name: 'Perak Bulan', hex: '#b9bcc0' },
  blue: { name: 'Biru Laut Dalam', hex: '#1f3b5c' },
  sky: { name: 'Biru Langit', hex: '#8fb3cf' },
  red: { name: 'Merah Delima', hex: '#9b1d24' },
  green: { name: 'Hijau Zaitun', hex: '#4c5a43' },
  sand: { name: 'Pasir Gurun', hex: '#c2ae8f' },
  teal: { name: 'Hijau Toska', hex: '#2f6f6a' },
  orange: { name: 'Oranye Senja', hex: '#c8662f' },
  purple: { name: 'Ungu Anggur', hex: '#4a3550' },
}

const interiorSet = (tone) => [
  { title: 'Kabin depan', desc: 'Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.', tone },
  { title: 'Baris kedua', desc: 'Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.', tone },
  { title: 'Bagasi', desc: 'Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.', tone },
]

let n = 0
const car = (brand_id, slug, name, body_type, powertrain, price_from, tagline, colors, specs, tone = '#2a2522') => ({
  id: `c-${slug}`,
  brand_id,
  slug,
  name,
  body_type,
  powertrain,
  price_from,
  tagline,
  colors: colors.map((c) => ({ ...c, image_url: '' })),
  interior: interiorSet(tone),
  specs,
  published: true,
  sort: ++n,
})

const ev = (motor, power, torque, battery, range, seats) => [
  { group: 'Penggerak', label: 'Motor', value: motor },
  { group: 'Penggerak', label: 'Tenaga maks.', value: power },
  { group: 'Penggerak', label: 'Torsi maks.', value: torque },
  { group: 'Baterai', label: 'Kapasitas', value: battery },
  { group: 'Baterai', label: 'Jarak tempuh (klaim)', value: range },
  { group: 'Kabin', label: 'Kapasitas', value: seats },
]
const phev = (engine, power, battery, evRange, seats) => [
  { group: 'Penggerak', label: 'Mesin + motor', value: engine },
  { group: 'Penggerak', label: 'Tenaga gabungan', value: power },
  { group: 'Baterai', label: 'Kapasitas', value: battery },
  { group: 'Baterai', label: 'Jarak murni listrik', value: evRange },
  { group: 'Kabin', label: 'Kapasitas', value: seats },
]
const ice = (engine, power, trans, fuel, seats) => [
  { group: 'Mesin', label: 'Mesin', value: engine },
  { group: 'Mesin', label: 'Tenaga maks.', value: power },
  { group: 'Mesin', label: 'Transmisi', value: trans },
  { group: 'Mesin', label: 'Bahan bakar', value: fuel },
  { group: 'Kabin', label: 'Kapasitas', value: seats },
]

export const cars = [
  car('b-denza', 'denza-d9', 'D9', 'mpv', 'BEV', 950000000, 'MPV listrik untuk keluarga yang terbiasa kelas bisnis.', [C.black, C.white, C.purple, C.silver], ev('Dual motor', '374 hp', '470 Nm', '103 kWh', '± 600 km', '7 penumpang'), '#3a2b24'),

  car('b-xpeng', 'xpeng-g6', 'G6', 'fastback', 'BEV', 650000000, 'SUV coupe dengan bantuan mengemudi yang terasa paling luwes.', [C.white, C.grey, C.sky, C.black], ev('Single motor', '286 hp', '440 Nm', '87,5 kWh', '± 570 km', '5 penumpang'), '#24292d'),
  car('b-xpeng', 'xpeng-x9', 'X9', 'mpv', 'BEV', 1100000000, 'MPV listrik besar dengan setir roda belakang.', [C.silver, C.black, C.white], ev('Dual motor', '503 hp', '640 Nm', '101,5 kWh', '± 640 km', '7 penumpang'), '#2b2724'),

  car('b-zeekr', 'zeekr-x', 'X', 'hatch', 'BEV', 740000000, 'Crossover ringkas yang galak saat diinjak.', [C.orange, C.white, C.grey, C.green], ev('Dual motor', '428 hp', '543 Nm', '66 kWh', '± 425 km', '5 penumpang'), '#262626'),
  car('b-zeekr', 'zeekr-7x', '7X', 'suv', 'BEV', 900000000, 'SUV menengah dengan kabin tenang dan akselerasi sport.', [C.grey, C.white, C.green, C.black], ev('Dual motor', '637 hp', '710 Nm', '100 kWh', '± 540 km', '5 penumpang'), '#2c2622'),
  car('b-zeekr', 'zeekr-009', '009', 'mpv', 'BEV', 1600000000, 'MPV listrik paling mewah di jajaran ZEEKR.', [C.black, C.silver, C.white], ev('Dual motor', '536 hp', '686 Nm', '116 kWh', '± 700 km', '6 penumpang'), '#3b2a20'),

  car('b-byd', 'byd-dolphin', 'Dolphin', 'hatch', 'BEV', 425000000, 'Hatchback listrik yang pas buat jalanan kota.', [C.sky, C.white, C.grey, C.orange], ev('Single motor', '201 hp', '310 Nm', '60,5 kWh', '± 490 km', '5 penumpang')),
  car('b-byd', 'byd-atto-3', 'Atto 3', 'suv', 'BEV', 515000000, 'SUV listrik keluarga yang sudah banyak dipakai di Indonesia.', [C.white, C.grey, C.blue, C.red], ev('Single motor', '201 hp', '310 Nm', '60,5 kWh', '± 480 km', '5 penumpang')),
  car('b-byd', 'byd-seal', 'Seal', 'sedan', 'BEV', 640000000, 'Sedan listrik dengan pembawaan sporty.', [C.blue, C.white, C.black, C.silver], ev('Single / dual motor', '308 – 523 hp', '360 – 670 Nm', '82,5 kWh', '± 580 km', '5 penumpang')),
  car('b-byd', 'byd-m6', 'M6', 'mpv', 'BEV', 420000000, 'MPV listrik tujuh kursi dengan harga masuk akal.', [C.white, C.grey, C.blue], ev('Single motor', '201 hp', '310 Nm', '71,8 kWh', '± 530 km', '7 penumpang')),

  car('b-geely', 'geely-ex5', 'EX5', 'suv', 'BEV', 475000000, 'SUV listrik dengan kabin rapi dan bagasi luas.', [C.white, C.grey, C.green, C.sky], ev('Single motor', '215 hp', '320 Nm', '60,2 kWh', '± 410 km', '5 penumpang')),

  car('b-jaecoo', 'jaecoo-j7-shs', 'J7 SHS', 'suv', 'PHEV', 500000000, 'PHEV untuk yang mau listrik di kota, bensin di luar kota.', [C.green, C.white, C.black, C.sand], phev('1.5 turbo + motor', '± 340 hp', '18,3 kWh', '± 90 km', '5 penumpang')),
  car('b-jaecoo', 'jaecoo-j5-ev', 'J5 EV', 'suv', 'BEV', 300000000, 'SUV listrik kompak dengan harga paling ramah dompet.', [C.sand, C.white, C.grey], ev('Single motor', '211 hp', '288 Nm', '60,9 kWh', '± 460 km', '5 penumpang')),

  car('b-hyundai', 'hyundai-ioniq-5', 'Ioniq 5', 'hatch', 'BEV', 750000000, 'Ikon desain piksel, dirakit di Cikarang.', [C.silver, C.white, C.teal, C.black], ev('Single motor', '217 hp', '350 Nm', '72,6 kWh', '± 480 km', '5 penumpang')),
  car('b-hyundai', 'hyundai-kona-electric', 'Kona Electric', 'suv', 'BEV', 500000000, 'SUV listrik kecil yang lincah dan efisien.', [C.white, C.sky, C.grey, C.green], ev('Single motor', '201 hp', '255 Nm', '64,8 kWh', '± 600 km', '5 penumpang')),


  car('b-honda', 'honda-brio', 'Brio', 'hatch', 'ICE', 175000000, 'City car favorit anak muda.', [C.orange, C.white, C.red, C.grey], ice('1.2L i-VTEC', '90 ps', 'CVT / Manual', 'Bensin', '5 penumpang')),
  car('b-honda', 'honda-hr-v', 'HR-V', 'suv', 'ICE', 400000000, 'SUV kompak dengan kabin paling fleksibel di kelasnya.', [C.white, C.grey, C.black, C.red], ice('1.5L i-VTEC / turbo', '121 – 177 ps', 'CVT', 'Bensin', '5 penumpang')),
  car('b-honda', 'honda-cr-v', 'CR-V', 'suv', 'HEV', 750000000, 'SUV medium, kini juga hadir dengan e:HEV.', [C.white, C.black, C.silver], ice('2.0L e:HEV', '207 ps (gabungan)', 'e-CVT', 'Bensin + hybrid', '5 penumpang')),

  car('b-daihatsu', 'daihatsu-sigra', 'Sigra', 'mpv', 'ICE', 140000000, 'MPV paling terjangkau untuk keluarga besar.', [C.silver, C.white, C.red], ice('1.0 / 1.2L', '67 – 88 ps', 'Manual / Otomatis', 'Bensin', '7 penumpang')),
  car('b-daihatsu', 'daihatsu-xenia', 'Xenia', 'mpv', 'ICE', 235000000, 'Kembaran Avanza dengan pilihan harga lebih ringan.', [C.white, C.grey, C.black], ice('1.3 / 1.5L', '95 – 106 ps', 'CVT / Manual', 'Bensin', '7 penumpang')),
  car('b-daihatsu', 'daihatsu-rocky', 'Rocky', 'suv', 'ICE', 230000000, 'SUV kompak dengan ground clearance tinggi.', [C.red, C.white, C.black, C.silver], ice('1.0 turbo / 1.2L', '88 – 98 ps', 'CVT / Manual', 'Bensin', '5 penumpang')),

  car('b-hyundai', 'hyundai-creta', 'Creta', 'suv', 'ICE', 300000000, 'SUV kompak dengan fitur lengkap untuk harganya.', [C.white, C.blue, C.grey, C.black], ice('1.5L Smartstream', '115 ps', 'IVT / Manual', 'Bensin', '5 penumpang')),
  car('b-hyundai', 'hyundai-stargazer', 'Stargazer', 'mpv', 'ICE', 260000000, 'MPV dengan desain lampu yang beda sendiri.', [C.white, C.grey, C.sky], ice('1.5L Smartstream', '115 ps', 'IVT / Manual', 'Bensin', '7 penumpang')),
  car('b-hyundai', 'hyundai-santa-fe', 'Santa Fe', 'suv', 'HEV', 750000000, 'SUV besar yang kotak dan gagah, ada versi hybrid.', [C.green, C.white, C.black], ice('1.6 turbo hybrid / 2.5L', '235 ps (hybrid)', 'Otomatis 6/8-percepatan', 'Bensin + hybrid', '7 penumpang')),
  ...toyotaLineup,
  ...cheryLineup,
]

// Data katalog resmi (file yang sama dengan JSON impor admin). Model yang sudah ada diperbarui,
// model baru ditambahkan. Path brosur ditulis untuk situs live, jadi disesuaikan dengan BASE_URL.
const BRAND_ID = { byd: 'b-byd', xpeng: 'b-xpeng' }
const fixUrl = (u) => (u ? u.replace(/^\/web-all-brand\//, import.meta.env.BASE_URL) : u)
for (const { brand, ...it } of [...katalogByd, ...katalogXpeng]) {
  const row = { ...it, brochure_url: fixUrl(it.brochure_url) }
  const cur = cars.find((c) => c.slug === it.slug)
  if (cur) Object.assign(cur, row)
  else cars.push({ id: `c-${it.slug}`, brand_id: BRAND_ID[brand], interior: [], exterior: [], published: true, sort: cars.length + 1, ...row })
}

export const consultants = [
  { id: 's-1', brand_id: 'b-byd', name: 'Rina Wulandari', whatsapp: '6281200000001', area: 'Jakarta Selatan' },
  { id: 's-2', brand_id: 'b-toyota', name: 'Andi Pratama', whatsapp: '6281200000002', area: 'Tangerang' },
  { id: 's-3', brand_id: 'b-xpeng', name: 'Maya Lestari', whatsapp: '6281200000003', area: 'Jakarta Pusat' },
]

// Isi website yang diubah dari admin (kosong = pakai tulisan bawaan di src/data/content.js).
export const site_content = []

// Promo per brand untuk beranda. brand_id kosong = promo umum. Contoh, ganti lewat Admin > Promo.
const inDays = (d) => new Date(Date.now() + d * 864e5).toISOString()
export const promos = [
  { id: 'p-1', brand_id: 'b-byd', title: 'DP mulai 10% untuk BYD Atto 3', description: 'Cicilan ringan dengan leasing rekanan, termasuk wallbox charger gratis.', badge: 'DP 10%', start_at: inDays(-3), end_at: inDays(25), active: true, sort: 1 },
  { id: 'p-2', brand_id: 'b-toyota', title: 'Tukar tambah Toyota bonus Rp 10 juta', description: 'Bawa mobil lama kamu, dapat potongan tambahan untuk semua model bensin dan hybrid.', badge: 'Trade-in', start_at: inDays(-1), end_at: inDays(30), active: true, sort: 2 },
  { id: 'p-3', brand_id: 'b-xpeng', title: 'Test drive XPENG di rumah', description: 'Unit G6 dan X9 diantar ke rumah untuk area Jabodetabek. Gratis, tanpa komitmen.', badge: 'Gratis', start_at: inDays(-5), end_at: inDays(20), active: true, sort: 3 },
]

// Kontak person untuk menu Kontak dan tombol call to action. Nomor contoh, ganti lewat Admin > Kontak.
export const contacts = [
  { id: 'k-1', name: 'Tim Autoverse ID', role: 'Layanan pelanggan', whatsapp: '6281200000000', phone: '021-0000000', email: 'halo@contoh.id', cta_label: 'Tanya via WhatsApp', in_menu: true, in_cta: true, active: true, sort: 1 },
]


// Artikel dari tim konten (/mnt/project-files/konten/artikel.json).
// Status: draft = belum boleh tayang, siap = tayang otomatis saat jadwalnya tiba, published = sudah tayang.
const brandKey = (n) => n.toLowerCase().replace(/[^a-z]/g, '')
export const articles = imported.map((a) => ({
  id: `a-${a.id}`,
  slug: a.slug,
  title: a.judul,
  excerpt: (a.konten_markdown.split('\n').find((l) => /^\*\*[^*]+:\*\*/.test(l)) || a.meta_description).replace(/\*\*[^*]+\*\*\s*/, '').slice(0, 220),
  cover_url: '',
  category: a.kategori,
  brands: a.brand.map(brandKey),
  segments: a.segmen,
  keywords: [a.kata_kunci_utama, ...(a.kata_kunci_pendukung || [])],
  meta_title: a.meta_title,
  meta_description: a.meta_description,
  status: a.status,
  publish_at: new Date(a.jadwal_terbit).toISOString(),
  author: a.penulis,
  faq: a.faq || [],
  content: a.konten_markdown,
}))

export const leads = []

export const keywords = [
  { id: 'k-1', keyword: 'harga byd atto 3', intent: 'transaksional', volume: 0, difficulty: 0, target_url: '/mobil/byd-atto-3', cluster: 'Harga mobil' },
  { id: 'k-2', keyword: 'mobil listrik termurah 2026', intent: 'komersial', volume: 0, difficulty: 0, target_url: '/artikel', cluster: 'EV' },
  { id: 'k-3', keyword: 'phev adalah', intent: 'informasional', volume: 0, difficulty: 0, target_url: '/artikel/mobil-listrik-phev-hybrid-atau-bensin', cluster: 'Edukasi' },
]

export const article_scores = []

export const AGENTS = [
  { key: 'manager', name: 'Manajer', role: 'Menyusun rencana harian, membagi tugas, dan menyetujui hasil akhir.', color: '#d6b679' },
  { key: 'research', name: 'Riset', role: 'Memantau harga, peluncuran model baru, dan topik yang sedang ramai dicari.', color: '#7fb3a8' },
  { key: 'analysis', name: 'Analisis', role: 'Membaca data leads, trafik, dan posisi kata kunci untuk menentukan prioritas.', color: '#8ea3c9' },
  { key: 'seo', name: 'SEO', role: 'Memilih kata kunci, menyusun brief, meta title, dan struktur heading.', color: '#c99c6e' },
  { key: 'article', name: 'Artikel', role: 'Menulis draf artikel dari brief SEO, lalu menjadwalkannya di slot 08.00 / 20.00.', color: '#c97a7a' },
  { key: 'content', name: 'Content Creator', role: 'Mengubah artikel jadi naskah video pendek, carousel, dan caption.', color: '#b38fc9' },
  { key: 'social', name: 'Media Sosial', role: 'Mengatur kalender posting Instagram, TikTok, dan Facebook.', color: '#6fb0d6' },
  { key: 'marketing', name: 'Marketing', role: 'Membuat promo per brand dan mengarahkan leads ke sales consultant.', color: '#a8b86c' },
]

export const agent_tasks = []
export const social_posts = []
