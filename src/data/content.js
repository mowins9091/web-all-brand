// Semua tulisan website yang bisa diubah dari Admin > Isi Website.
// Nilai di sini = tulisan bawaan; yang diubah di admin disimpan di tabel site_content (id = kunci).
export const CONTENT = [
  { group: 'Menu & footer', items: [
    ['nav.showroom', 'Menu: Showroom', 'Showroom'],
    ['nav.artikel', 'Menu: Artikel', 'Artikel'],
    ['nav.kontak', 'Menu: Kontak', 'Kontak'],
    ['footer.about', 'Footer: tentang kami', 'Satu tempat untuk melihat mobil listrik, PHEV, dan bensin dari berbagai merek. Pilih modelnya, kami sambungkan ke sales consultant resmi.', true],
    ['footer.showroom', 'Footer: judul kolom showroom', 'Showroom'],
    ['footer.kontak', 'Footer: judul kolom kontak', 'Kontak'],
    ['footer.baca', 'Footer: judul kolom baca', 'Baca'],
    ['footer.note', 'Footer: catatan kaki', 'Harga dan spesifikasi dapat berubah sewaktu-waktu, konfirmasi ke sales consultant.', true],
  ] },
  { group: 'Beranda: pilih brand', items: [
    ['home.eyebrow', 'Teks kecil di atas judul', 'Showroom semua merek · EV · PHEV · Bensin'],
    ['home.title1', 'Judul, kata pertama (hitam)', 'Pilih'],
    ['home.title2', 'Judul, kata kedua (hijau)', 'brandnya'],
    ['home.seg_all', 'Filter: semua', 'Semua'],
    ['home.ring_cta', 'Tombol di bawah logo (nama brand ditambahkan otomatis)', 'Lihat mobil'],
  ] },
  { group: 'Beranda: jenis penggerak', items: [
    ['strip.bev_title', 'BEV: judul', 'Listrik murni'],
    ['strip.bev_text', 'BEV: keterangan', 'Isi daya di rumah atau SPKLU. Tidak ada knalpot, perawatan minim.', true],
    ['strip.phev_title', 'PHEV: judul', 'Plug-in hybrid'],
    ['strip.phev_text', 'PHEV: keterangan', 'Listrik untuk harian, bensin untuk perjalanan jauh. Baterai bisa dicas.', true],
    ['strip.ice_title', 'ICE: judul', 'Mesin bensin & diesel'],
    ['strip.ice_text', 'ICE: keterangan', 'Pilihan paling luas, bengkel dan suku cadang gampang dicari.', true],
  ] },
  { group: 'Beranda: promo', items: [
    ['promo.title', 'Judul bagian promo', 'Promo bulan ini'],
    ['promo.lede', 'Kalimat di bawah judul', 'Penawaran resmi dari dealer. Syarat dan stok mengikuti dealer masing-masing.', true],
    ['promo.brand_title', 'Judul promo di halaman brand (nama brand ditambahkan)', 'Promo'],
    ['promo.brand_empty', 'Teks bila brand belum punya promo (nama brand ditambahkan)', 'Belum ada promo yang berjalan untuk'],
    ['promo.empty', 'Teks bila belum ada promo', 'Belum ada promo yang berjalan. Cek lagi minggu depan.'],
    ['promo.cta', 'Tombol bawaan kartu promo', 'Tanya promo ini'],
    ['promo.until', 'Awalan tanggal berakhir', 'Berlaku sampai'],
  ] },
  { group: 'Beranda: artikel', items: [
    ['journal.title', 'Judul bagian artikel', 'Bacaan sebelum ke dealer'],
    ['journal.all', 'Link semua artikel', 'Semua artikel'],
    ['journal.empty', 'Teks bila belum ada artikel', 'Artikel pertama sedang direview. Jadwal tayang setiap hari pukul 08.00 dan 20.00 WIB.', true],
  ] },
  { group: 'Panggung brand', items: [
    ['stage.back', 'Tombol kembali', 'Semua brand'],
    ['stage.detail', 'Tombol detail', 'Lihat warna & detail'],
    ['stage.from', 'Awalan harga', 'mulai'],
    ['stage.empty', 'Teks bila brand belum punya model', 'Model brand ini segera hadir.'],
  ] },
  { group: 'Halaman artikel', items: [
    ['articles.eyebrow', 'Teks kecil di atas judul', 'Jurnal Autoverse ID'],
    ['articles.title', 'Judul halaman', 'Bacaan sebelum tanda tangan SPK.'],
    ['articles.lede', 'Kalimat pembuka', 'Artikel baru tayang setiap hari pukul 08.00 dan 20.00 WIB.', true],
    ['articles.empty', 'Teks bila belum ada artikel', 'Belum ada artikel yang tayang untuk filter ini.'],
    ['articles.upcoming', 'Judul jadwal berikutnya', 'Segera tayang'],
  ] },
  { group: 'Halaman mobil & form', items: [
    ['car.price_from', 'Label harga', 'Harga mulai (OTR Jakarta)'],
    ['car.brochure', 'Tombol unduh brosur', 'Unduh brosur (PDF)'],
    ['car.color_note', 'Catatan warna', 'Warna di layar bisa sedikit beda dengan aslinya. Tanyakan unit display ke sales consultant.', true],
    ['lead.title', 'Judul form (nama mobil ditambahkan otomatis)', 'Minta penawaran'],
    ['lead.lede', 'Kalimat di bawah judul form', 'Isi singkat saja. Sales consultant resmi yang akan menghubungi kamu.', true],
    ['lead.submit', 'Tombol kirim', 'Hubungi saya'],
    ['lead.alt', 'Teks di atas tombol WhatsApp', 'atau langsung'],
    ['lead.ok_title', 'Judul setelah terkirim', 'Terima kasih, data sudah kami terima.'],
    ['lead.ok_text', 'Pesan setelah terkirim', 'Sales consultant akan menghubungi lewat WhatsApp, biasanya di hari yang sama pada jam kerja.', true],
  ] },
]

export const DEFAULTS = Object.fromEntries(CONTENT.flatMap((g) => g.items.map(([k, , v]) => [k, v])))

// Bagian beranda yang bisa diurutkan dan disembunyikan. Panggung/cincin logo selalu paling atas.
export const SECTIONS = [
  { key: 'strip', label: 'Jenis penggerak (BEV, PHEV, ICE)' },
  { key: 'promo', label: 'Promo semua brand' },
  { key: 'journal', label: 'Bacaan sebelum ke dealer (artikel)' },
]
export const DEFAULT_LAYOUT = SECTIONS.map((s) => ({ key: s.key, visible: true }))
