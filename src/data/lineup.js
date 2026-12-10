// Lineup dari pricelist resmi yang dikirim user (Desember 2026).
// Toyota: pricelist OTR plat B + brosur (Fortuner, Innova Zenix, Yaris Cross HEV, Avanza, Raize, Veloz HEV).
// Chery: pricelist Avante Desember 2026 (spesifikasi menyusul dari brosur).
const B = import.meta.env.BASE_URL
const img = (f) => `${B}mobil/toyota/${f}.webp`
const pdf = (f) => `${B}brosur/toyota/${f}.pdf`
const OTR_TOYOTA = 'OTR Jakarta (plat B), pricelist Desember 2026. Harga dapat berubah.'
const OTR_CHERY = 'OTR Jakarta, pricelist Avante Desember 2026. Harga dapat berubah.'

const v = (name, price) => ({ name, price })
const col = (name, hex, image_url = '') => ({ name, hex, image_url })
const spec = (group, label, value) => ({ group, label, value })
const interior = (tone) => [
  { title: 'Kabin depan', desc: 'Foto interior menyusul dari brosur resmi.', tone },
  { title: 'Baris kedua', desc: 'Foto interior menyusul dari brosur resmi.', tone },
]

let sort = 0
const model = (brand_id, slug, name, body_type, powertrain, variants, o = {}) => ({
  id: `c-${slug}`,
  brand_id,
  slug,
  name,
  body_type,
  powertrain,
  variants,
  price_from: Math.min(...variants.map((x) => x.price)),
  price_note: o.note,
  tagline: o.tagline || '',
  colors: o.colors || [col('Putih', '#ecebe6'), col('Hitam', '#17181b'), col('Abu-abu', '#6d7178')],
  interior: interior(o.tone || '#2a2522'),
  exterior: [],
  specs: o.specs || [],
  brochure_url: o.brochure || '',
  published: true,
  sort: ++sort,
})
const T = 'b-toyota'
const t = (slug, name, body, pt, variants, o = {}) => model(T, `toyota-${slug}`, name, body, pt, variants, { ...o, note: [OTR_TOYOTA, o.extra].filter(Boolean).join(' ') })
const basic = (engine, trans, fuel) => [spec('Mesin', 'Mesin', engine), spec('Mesin', 'Transmisi', trans), spec('Mesin', 'Bahan bakar', fuel)]

export const toyota = [
  t('raize', 'Raize', 'suv', 'ICE', [v('1.2 G M/T (SO)', 243500000), v('1.2 G CVT', 258600000), v('1.0T G M/T', 262700000), v('1.0T G CVT', 277800000), v('1.0T GR-S CVT', 292100000), v('1.0T GR-S CVT TSS (SO)', 317100000)], {
    tagline: 'SUV kompak 1.0 turbo, ground clearance 200 mm.',
    extra: 'Two tone (G, GR) ± Rp 2.600.000.',
    brochure: pdf('raize'),
    colors: [col('Black', '#141517', img('raize-hitam')), col('White', '#ecebe6'), col('Red', '#a3161d'), col('Yellow SE', '#d2c13a'), col('Silver Metallic', '#a9abad'), col('Gray Metallic', '#55585c'), col('Turquoise MM', '#1f8c99')],
    specs: [spec('Mesin', 'Mesin', '1.0L 3-silinder turbo / 1.2L 3-silinder'), spec('Mesin', 'Tenaga maks.', '98 PS (1.0T) / 86 PS (1.2)'), spec('Mesin', 'Torsi maks.', '140,2 Nm (1.0T) / 112,8 Nm (1.2)'), spec('Mesin', 'Transmisi', '5 M/T, CVT'), spec('Dimensi', 'Panjang × lebar × tinggi', '4.030 × 1.710 × 1.635 mm'), spec('Dimensi', 'Ground clearance', '200 mm'), spec('Mesin', 'Kapasitas tangki', '36 liter'), spec('Kabin', 'Kapasitas', '5 penumpang')],
  }),
  t('avanza', 'Avanza', 'mpv', 'ICE', [v('1.3 E M/T', 244200000), v('1.3 E CVT', 259200000), v('1.5 G M/T', 267300000), v('1.5 G CVT', 282100000)], {
    tagline: 'MPV keluarga 7 penumpang, mode sofa panjang di kabin.',
    brochure: pdf('avanza'),
    colors: [col('Gray Metallic', '#55585c', img('avanza-abu')), col('Super White', '#ecebe6'), col('Silver Metallic', '#a9abad'), col('Black Mica', '#17181b')],
    specs: [spec('Mesin', 'Mesin', '1.3L 1NR-VE / 1.5L 2NR-VE'), spec('Mesin', 'Tenaga maks.', '98 PS (1.3) / 106 PS (1.5)'), spec('Mesin', 'Torsi maks.', '12,4 kgm (1.3) / 14 kgm (1.5)'), spec('Mesin', 'Transmisi', '5 M/T, CVT'), spec('Dimensi', 'Panjang × lebar × tinggi', '4.395 × 1.730 × 1.665–1.700 mm'), spec('Dimensi', 'Ground clearance', '195–205 mm'), spec('Mesin', 'Kapasitas tangki', '43 liter'), spec('Kabin', 'Kapasitas', '7 penumpang')],
  }),
  t('veloz-hev', 'Veloz HEV', 'mpv', 'HEV', [v('1.5 V HV CVT', 303000000), v('1.5 Q HV CVT', 325000000), v('1.5 Q HV Modellista CVT', 350000000), v('1.5 Q HV Modellista CVT TSS', 385000000)], {
    tagline: 'MPV hybrid 1.5, tenaga sistem 111 PS.',
    extra: 'Warna premium + Rp 1.500.000.',
    brochure: pdf('veloz-hev'),
    colors: [col('Silver Metallic / Black', '#a9abad', img('veloz-hev-silver')), col('Platinum White Pearl', '#eeede8'), col('Silver Metallic', '#a9abad'), col('Dark Red Mica', '#7c1420'), col('Black Metallic', '#141517')],
    specs: [spec('Penggerak', 'Mesin', '1.5L 2NR-VEX hybrid'), spec('Penggerak', 'Tenaga sistem', '111 PS'), spec('Penggerak', 'Motor listrik', '80 PS / 141 Nm'), spec('Penggerak', 'Transmisi', 'CVT'), spec('Dimensi', 'Panjang × lebar × tinggi', '4.475–4.512 × 1.750–1.780 × 1.700 mm'), spec('Dimensi', 'Ground clearance', '205 mm'), spec('Penggerak', 'Kapasitas tangki', '43 liter'), spec('Kabin', 'Kapasitas', '7 penumpang')],
  }),
  t('yaris-cross', 'Yaris Cross', 'suv', 'HEV', [v('1.5 G HV', 399000000), v('1.5 S HV', 448800000), v('1.5 S GR HV', 458200000)], {
    tagline: 'SUV kompak hybrid dengan 6 airbag di semua tipe.',
    extra: 'Warna premium + Rp 2.500.000, two tone premium + Rp 5.100.000.',
    brochure: pdf('yaris-cross'),
    colors: [col('Platinum White Pearl', '#eeede8'), col('Spicy Scarlet', '#c4161c'), col('Attitude Black Mica', '#141517'), col('Silver Metallic', '#a9abad'), col('Greenish Gunmetal', '#3d4442'), col('Dark Red', '#7c1420')],
    specs: [spec('Penggerak', 'Mesin', '1.5L 2NR-VEX hybrid'), spec('Penggerak', 'Tenaga mesin', '67 kW / 5.500 rpm'), spec('Penggerak', 'Motor listrik', '59 kW / 141 Nm'), spec('Penggerak', 'Transmisi', 'CVT'), spec('Dimensi', 'Panjang × lebar × tinggi', '4.310 × 1.770 × 1.615 mm'), spec('Dimensi', 'Ground clearance', '210 mm'), spec('Penggerak', 'Kapasitas tangki', '36 liter'), spec('Keselamatan', 'Airbag', '6 airbag')],
  }),
  t('innova-zenix', 'Innova Zenix', 'mpv', 'HEV', [v('2.0 G CVT', 437700000), v('2.0 G HV CVT', 475400000), v('2.0 V CVT', 476300000), v('2.0 V HV Modellista CVT', 539500000), v('2.0 Q HV Modellista CVT TSS', 618400000)], {
    tagline: 'Kijang generasi baru, pilihan bensin dan hybrid.',
    extra: 'Warna premium + Rp 3.000.000, HV warna premium + Rp 2.900.000.',
    brochure: pdf('innova-zenix'),
    colors: [col('Platinum White Pearl', '#eeede8', img('innova-zenix-putih')), col('Attitude Black Mica', '#141517'), col('Silver Metallic', '#a9abad'), col('Gray Metallic', '#55585c')],
    specs: [spec('Penggerak', 'Mesin', '2.0L M20A, bensin & hybrid'), spec('Penggerak', 'Tenaga maks.', '174 PS (bensin) / 186 PS sistem (HEV)'), spec('Penggerak', 'Torsi', '20,9 kgm (bensin) / motor 21 kgm (HEV)'), spec('Penggerak', 'Transmisi', 'CVT / e-CVT'), spec('Dimensi', 'Panjang × lebar × tinggi', '4.755 × 1.850 × 1.795 mm'), spec('Dimensi', 'Ground clearance', '185 mm'), spec('Penggerak', 'Kapasitas tangki', '52 liter')],
  }),
  t('fortuner', 'Fortuner', 'suv', 'ICE', [v('2.8 VRZ TSS 4x2', 668700000), v('2.8 VRZ GRS TSS 4x2', 679300000), v('2.8 VRZ GRS TSS 4x2 2T', 684300000), v('2.8 4x4 VRZ A/T (SO)', 758400000), v('2.8 4x4 VRZ GR-S A/T', 789600000), v('2.8 4x4 VRZ GR-S A/T 2T', 794300000)], {
    tagline: 'SUV diesel 2.8, torsi 500 Nm, ada GR Sport 4x4.',
    extra: 'Warna premium + Rp 3.000.000.',
    brochure: pdf('fortuner'),
    colors: [col('Black – Platinum White Pearl', '#eeede8', img('fortuner-gr-sport-putih')), col('Super White II', '#f1f0ec'), col('Platinum White Pearl', '#eeede8'), col('Silver Metallic', '#a9abad'), col('Gray Metallic', '#55585c'), col('Attitude Black Mica', '#141517')],
    specs: [spec('Mesin', 'Mesin', '2.8L 1GD-FTV diesel VNT'), spec('Mesin', 'Tenaga maks.', '203,9 PS / 3.000–4.000 rpm'), spec('Mesin', 'Torsi maks.', '500 Nm / 1.600–2.800 rpm'), spec('Mesin', 'Transmisi', 'Otomatis 6 percepatan'), spec('Dimensi', 'Panjang × lebar × tinggi', '4.795 × 1.855 × 1.835 mm'), spec('Mesin', 'Kapasitas tangki', '80 liter'), spec('Kabin', 'Kapasitas', '7 penumpang')],
  }),
  t('agya', 'Agya', 'hatch', 'ICE', [v('1.2 G M/T', 182000000), v('1.2 G CVT', 198200000), v('1.2 G CVT Stylix', 201700000), v('1.2 GR-S CVT (two tone)', 257400000)], { tagline: 'City car 1.2 liter untuk harian di kota.', specs: basic('1.2L bensin', 'M/T, CVT', 'Bensin') }),
  t('calya', 'Calya', 'mpv', 'ICE', [v('1.2 E M/T', 173600000), v('1.2 G M/T', 179300000), v('1.2 G A/T', 193700000)], { tagline: 'MPV 7 penumpang paling terjangkau di Toyota.', extra: 'Suffix DA + Rp 600.000.', specs: basic('1.2L bensin', 'M/T, A/T', 'Bensin') }),
  t('rush', 'Rush', 'suv', 'ICE', [v('1.5 G M/T', 290100000), v('1.5 G A/T', 301100000), v('1.5 S GR-S M/T', 305500000), v('1.5 S GR-S A/T', 316300000)], { tagline: 'SUV 7 penumpang dengan ground clearance tinggi.', specs: basic('1.5L bensin', 'M/T, A/T', 'Bensin') }),
  t('innova-reborn', 'Innova Reborn', 'mpv', 'ICE', [v('2.4 G M/T Diesel', 417800000), v('2.4 G A/T Diesel', 438700000)], { tagline: 'Kijang diesel yang tetap dicari untuk jarak jauh.', specs: basic('2.4L diesel', 'M/T, A/T', 'Diesel') }),
  t('voxy', 'Voxy', 'mpv', 'ICE', [v('2.0 AT (SO)', 632700000), v('2.0 AT Premium Colour', 635800000)], { tagline: 'MPV boxy dengan pintu geser elektrik.', specs: basic('2.0L bensin', 'Otomatis', 'Bensin') }),
  t('hiace', 'Hiace', 'mpv', 'ICE', [v('Commuter 3.0 M/T', 575400000), v('Premio 2.8 M/T', 678800000)], { tagline: 'Van penumpang untuk travel dan perusahaan.', specs: basic('3.0L / 2.8L diesel', 'M/T', 'Diesel') }),
  t('alphard-vellfire', 'Alphard / Vellfire', 'mpv', 'HEV', [v('Alphard 2.5 XE CVT Bensin', 1288000000), v('Alphard 2.5 XE CVT HV', 1388000000), v('Alphard 2.5 G Bensin', 1652100000), v('Alphard 2.5 G CVT HV', 1737400000), v('Vellfire 2.5 VIP CVT HV', 1872800000)], { tagline: 'MPV premium, pilihan bensin dan hybrid.', extra: 'HV warna premium + Rp 3.600.000.', specs: basic('2.5L bensin / hybrid', 'CVT', 'Bensin / hybrid') }),
  t('camry', 'Camry', 'sedan', 'HEV', [v('2.5 V A/T (SO)', 856200000), v('2.5L A/T HV (SO)', 977200000)], { tagline: 'Sedan eksekutif, tersedia versi hybrid.', extra: 'Warna premium + Rp 3.100.000.', specs: basic('2.5L bensin / hybrid', 'Otomatis', 'Bensin / hybrid') }),
  t('corolla-altis', 'Corolla Altis', 'sedan', 'HEV', [v('1.8 V (SO)', 585800000), v('1.8L HV (SO)', 639900000), v('1.8L HV GRS (SO)', 646600000)], { tagline: 'Sedan menengah, irit dengan pilihan hybrid.', extra: 'Warna premium + Rp 3.000.000, HV warna premium + Rp 3.100.000.', specs: basic('1.8L bensin / hybrid', 'CVT', 'Bensin / hybrid') }),
  t('vios', 'Vios', 'sedan', 'HEV', [v('1.5 G (SO)', 375800000), v('1.5 G TSS (SO)', 389200000), v('1.5 G HV One Tone', 460500000)], { tagline: 'Sedan kompak, kini ada versi hybrid.', extra: 'Two tone premium + Rp 5.000.000.', specs: basic('1.5L bensin / hybrid', 'CVT', 'Bensin / hybrid') }),
  t('hilux', 'Hilux', 'suv', 'ICE', [v('2.8 (4x4) M/T Single Cabin', 416800000), v('2.8 E (4x4) M/T Double', 466300000), v('2.8 G (4x4) M/T Double', 497900000), v('2.8 V (4x4) A/T Double', 574200000), v('2.8 EV Battery Double', 1019000000)], { tagline: 'Double cabin 4x4, kini ada versi baterai listrik.', specs: basic('2.8L diesel / listrik', 'M/T, A/T', 'Diesel / listrik') }),
  t('hilux-rangga', 'Hilux Rangga', 'suv', 'ICE', [v('Cab-Chassis PU 2.0 STD M/T', 194300000), v('Pick Up 2.0 STD M/T', 199200000), v('Pick Up 2.0 High M/T', 221500000), v('Pick Up 2.4 DSL STD M/T', 254100000), v('Pick Up 2.4 DSL High M/T', 288400000), v('Dry Box 2.4 STD M/T', 295400000), v('Pick Up 2.4 DSL High A/T', 309600000)], { tagline: 'Pikap serbaguna untuk usaha.', specs: basic('2.0L bensin / 2.4L diesel', 'M/T, A/T', 'Bensin / diesel') }),
  t('fj-cruiser', 'FJ Cruiser', 'suv', 'ICE', [v('2.7 High 4x4', 835000000), v('2.7 High 4x4 Adventure', 870000000)], { tagline: 'SUV off-road kotak yang kembali hadir.', specs: basic('2.7L bensin', 'Otomatis', 'Bensin') }),
  t('land-cruiser', 'Land Cruiser', 'suv', 'HEV', [v('VX-R 4x4 A/T', 2635400000), v('VX-R 4x4 A/T HV', 2716000000), v('GR-S 4x4 A/T', 2716300000), v('GR-S 4x4 A/T HV', 2816000000)], { tagline: 'SUV andalan segala medan, kini ada hybrid.', extra: 'VX-R warna premium + Rp 6.100.000, GR warna premium + Rp 6.000.000.', specs: basic('Bensin / hybrid', 'Otomatis 4x4', 'Bensin / hybrid') }),
  t('urban-cruiser', 'Urban Cruiser', 'suv', 'BEV', [v('Urban Cruiser A/T BEV', 759000000)], { tagline: 'SUV listrik murni dari Toyota.', specs: [spec('Penggerak', 'Penggerak', 'Listrik murni (BEV)'), spec('Penggerak', 'Transmisi', 'Otomatis')] }),
  t('bz4x', 'bZ4X', 'suv', 'BEV', [v('A/T 1 Tone BEV', 799000000), v('AT Touring BEV', 889000000)], { tagline: 'SUV listrik murni untuk keluarga.', specs: [spec('Penggerak', 'Penggerak', 'Listrik murni (BEV)'), spec('Penggerak', 'Transmisi', 'Otomatis')] }),
  t('corolla-cross', 'Corolla Cross', 'suv', 'HEV', [v('HV GR', 646500000)], { tagline: 'SUV hybrid dengan sentuhan GR.', extra: 'HV warna premium + Rp 5.100.000.', specs: basic('1.8L hybrid', 'CVT', 'Bensin / hybrid') }),
  t('prius', 'Prius', 'hatch', 'HEV', [v('1.8 HEV', 707100000)], { tagline: 'Pelopor hybrid, irit untuk harian.', specs: basic('1.8L hybrid', 'CVT', 'Bensin / hybrid') }),
  t('gr-yaris', 'GR Yaris', 'hatch', 'ICE', [v('1.6T A/T (SO)', 1222300000)], { tagline: 'Hot hatch turbo 4WD.', specs: basic('1.6L turbo', 'Otomatis', 'Bensin') }),
  t('gr-corolla', 'GR Corolla', 'hatch', 'ICE', [v('1.6 M/T (SO)', 1379900000), v('1.6 A/T (SO)', 1429900000)], { tagline: 'Hatchback performa 1.6 turbo.', specs: basic('1.6L turbo', 'M/T, A/T', 'Bensin') }),
  t('gr86', 'GR86', 'fastback', 'ICE', [v('2.4L A/T (SO)', 1091600000)], { tagline: 'Coupe penggerak roda belakang.', specs: basic('2.4L bensin', 'Otomatis', 'Bensin') }),
  t('supra', 'GR Supra', 'fastback', 'ICE', [v('3.0L A/T (SO)', 2276400000)], { tagline: 'Sport coupe 3.0 turbo.', specs: basic('3.0L turbo', 'Otomatis', 'Bensin') }),
]

const ch = (brand_id, slug, name, body, pt, variants, o = {}) => model(brand_id, `chery-${slug}`, name, body, pt, variants, { ...o, note: [OTR_CHERY, o.extra].filter(Boolean).join(' '), specs: o.specs || [spec('Penggerak', 'Penggerak', { BEV: 'Listrik murni (BEV)', PHEV: 'Chery Super Hybrid (CSH)', ICE: 'Mesin bensin' }[pt])] })
const W = col('Putih', '#ecebe6'), K = col('Hitam', '#17181b'), G = col('Abu-abu', '#8a8d91'), R = col('Merah', '#b0161d')
export const chery = [
  ch('b-chery', 'q', 'Chery Q', 'hatch', 'BEV', [v('Pure', 249900000), v('Rizz', 269900000)], { tagline: 'Mobil listrik mungil untuk kota.', extra: 'Paket Sigma untuk Rizz Rp 9.900.000 (waktu terbatas).', colors: [col('Krem', '#e4dccf'), W, col('Ungu', '#8c7bbd')] }),
  ch('b-chery', 'e5', 'E5', 'suv', 'BEV', [v('E5', 419900000)], { tagline: 'SUV listrik keluarga.', extra: 'Two tone + Rp 5.000.000.', colors: [col('Hijau Mint', '#b8d3cc'), W, K] }),
  ch('b-chery', 'j6', 'J6', 'suv', 'BEV', [v('RWD', 565500000), v('IWD', 630500000)], { tagline: 'SUV listrik kotak bergaya off-road.', colors: [W, K, G] }),
  ch('b-chery', 'j6t', 'J6T', 'suv', 'BEV', [v('RWD', 585500000), v('IWD', 650500000)], { tagline: 'Versi J6 yang lebih tangguh.', colors: [R, W, K, G] }),
  ch('b-chery', 'j6t-csh', 'J6T CSH', 'suv', 'PHEV', [v('RWD', 549900000), v('IWD', 599900000)], { tagline: 'J6T dengan teknologi Chery Super Hybrid. Model baru.', colors: [W, K, G] }),
  ch('b-chery', 'tiggo-9-csh', 'Tiggo 9 CSH', 'suv', 'PHEV', [v('Tiggo 9 CSH', 749900000)], { tagline: 'SUV flagship 7 penumpang, Super Hybrid.', extra: 'Warna Cosmic Grey + Rp 5.000.000.', colors: [W, K, G] }),
  ch('b-chery', 'tiggo-8-csh', 'Tiggo 8 CSH', 'suv', 'PHEV', [v('Comfort', 459900000), v('Premium', 529900000), v('AWD', 579900000)], { tagline: 'SUV 7 penumpang Super Hybrid.', colors: [W, K, col('Hijau', '#1f5a3a')] }),
  ch('b-chery', 'tiggo-cross-csh', 'Tiggo Cross CSH', 'suv', 'PHEV', [v('Premium', 339800000)], { tagline: 'SUV kompak Super Hybrid.', colors: [W, K, G, R] }),
  ch('b-chery', 'c5-csh', 'C5 CSH', 'suv', 'PHEV', [v('CSH', 409900000)], { tagline: 'Crossover Super Hybrid.', extra: 'Two tone & merah + Rp 5.000.000.', colors: [W, K, R] }),
  ch('b-chery-ice', 'tiggo-cross', 'Tiggo Cross', 'suv', 'ICE', [v('Comfort', 264500000), v('Premium', 294500000), v('Sport', 304900000)], { tagline: 'SUV kompak bensin untuk keluarga muda.', colors: [W, K, G] }),
  ch('b-chery-ice', 'tiggo-8', 'Tiggo 8', 'suv', 'ICE', [v('Comfort', 362500000), v('Premium', 422500000)], { tagline: 'SUV 7 penumpang bensin.', colors: [col('Biru', '#1c2f7a'), W, K] }),
  ch('b-chery-ice', 'c5', 'C5', 'suv', 'ICE', [v('Z', 324900000), v('RZ', 354900000)], { tagline: 'Crossover bensin bergaya.', extra: 'Two tone & merah + Rp 5.000.000.', colors: [W, K, R] }),
]
