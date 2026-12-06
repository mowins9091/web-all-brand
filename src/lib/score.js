// Skor URL 0–100, mengikuti rancangan tim SEO (konten/skor-artikel-terindeks.md).
// Bagian A–C dan F butuh data Google Search Console & leads; D dan E dihitung otomatis dari isi artikel.
// Ini alat bantu internal untuk memilih pekerjaan, bukan prediksi ranking.

const EXPECTED_CTR = [0, 0.25, 0.15, 0.1, 0.07, 0.05, 0.04, 0.03, 0.025, 0.022, 0.02]

export function scoreArticle(a, gsc, allArticles = [], leads = []) {
  const parts = {}
  const notes = []
  const content = a.content || ''

  // A. Indeks (20)
  const st = gsc?.index_status
  parts.A = st === 'indexed' ? 20 : st === 'discovered' || st === 'crawled_not_indexed' ? 10 : 0
  if (!gsc) notes.push('Belum ada data Search Console untuk URL ini.')
  else if (parts.A < 20) notes.push('Belum terindeks penuh. Cek URL Inspection dan minta pengindeksan.')

  // B. Visibilitas (25)
  const pos = Number(gsc?.avg_position) || 0
  const posPts = !pos ? 0 : pos <= 3 ? 15 : pos <= 10 ? 11 : pos <= 20 ? 6 : pos <= 50 ? 2 : 0
  const q = Number(gsc?.distinct_queries) || 0
  const qPts = q >= 50 ? 10 : q >= 20 ? 7 : q >= 5 ? 4 : gsc ? 1 : 0
  parts.B = posPts + qPts
  if (pos > 7 && pos <= 20) notes.push(`Posisi rata-rata ${pos}: peluang tercepat naik ke halaman 1.`)

  // C. CTR (15)
  const ctr = Number(gsc?.ctr) || 0
  if (pos && ctr) {
    const exp = EXPECTED_CTR[Math.round(pos)] || 0.01
    parts.C = ctr >= exp * 1.15 ? 15 : ctr >= exp * 0.7 ? 9 : 3
    if (parts.C === 3) notes.push('CTR jauh di bawah perkiraan untuk posisinya. Coba tulis ulang meta title.')
  } else parts.C = 0

  // D. Kualitas halaman (20), otomatis
  const mt = (a.meta_title || a.title || '').length
  const mdl = (a.meta_description || '').length
  const firstPara = content.split('\n').filter((l) => l.trim() && !l.startsWith('#'))[0] || ''
  const internal = (content.match(/\]\(\/[^)]*\)/g) || []).length
  const slugPath = `/artikel/${a.slug}`
  const inbound = allArticles.some((o) => o.id !== a.id && (o.content || '').includes(`](${slugPath}`))
  const author = a.author && !a.author.startsWith('[')
  const hasPrice = /Rp ?\d/.test(content)
  const sourced = !hasPrice || /sumber|per (januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)/i.test(content)
  const checks = [
    [mt >= 30 && mt <= 60 && mdl >= 120 && mdl <= 160, 3, `Judul ${mt} kar. & meta description ${mdl} kar. (ideal 30–60 / 120–160)`],
    [firstPara.split(/\s+/).length < 70, 3, 'Jawaban langsung di paragraf pertama (< 70 kata)'],
    [internal >= 3, 3, `Minimal 3 internal link (${internal})`],
    [inbound, 3, 'Ditautkan dari artikel lain (bukan yatim)'],
    [author, 3, 'Nama penulis terisi'],
    [sourced, 3, 'Angka harga disertai sumber/tanggal'],
    [!/!\[\]\(/.test(content), 2, 'Gambar punya teks alt'],
  ]
  parts.D = checks.reduce((s, [ok, p]) => s + (ok ? p : 0), 0)
  checks.filter(([ok]) => !ok).forEach(([, , l]) => notes.push('Perbaiki: ' + l))

  // E. Kesegaran (10)
  const ref = new Date(a.updated_at || a.publish_at)
  const days = Math.max(0, (Date.now() - ref) / 864e5)
  parts.E = days <= 30 ? 10 : days <= 90 ? 6 : days <= 180 ? 3 : 0
  const stalePrice = hasPrice && days > 45

  // F. Bisnis (10)
  const since = Date.now() - 28 * 864e5
  const l = leads.filter((x) => x.referrer_article_id === a.id && new Date(x.created_at) > since).length
  parts.F = l >= 10 ? 10 : l >= 3 ? 6 : l >= 1 ? 3 : 0

  const total = Object.values(parts).reduce((s, v) => s + v, 0)
  const age = (Date.now() - new Date(a.publish_at)) / 864e5
  const label = age < 14 ? 'Masih baru' : total >= 80 ? 'Sehat' : total >= 60 ? 'Berkembang' : total >= 40 ? 'Perlu perhatian' : 'Kritis'
  return { total, parts, label, notes, stalePrice, checks }
}
