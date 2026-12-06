import { motion } from 'framer-motion'
import { useId } from 'react'

// Siluet mobil SVG yang warnanya bisa diganti. Dipakai sampai foto resmi tiap warna diunggah.
const SHAPES = {
  sedan: {
    r: 150, f: 490,
    body: (a) => `M40 170 L40 140 Q42 122 70 118 L170 112 C205 108 230 82 262 72 L380 66 C420 68 452 92 482 108 L560 120 Q600 126 606 148 L608 170 Q606 182 590 182 ${a} L56 182 Q40 182 40 170 Z`,
    glass: 'M204 110 C232 90 250 82 268 79 L376 73 C404 75 426 90 452 108 Z',
    pillars: [328],
    belt: 'M70 124 L590 132',
  },
  fastback: {
    r: 150, f: 495,
    body: (a) => `M36 168 L38 124 Q42 108 66 104 L110 98 Q170 60 240 54 L380 52 Q410 54 434 66 L486 102 L568 112 Q604 118 608 142 L610 168 Q608 182 592 182 ${a} L52 182 Q36 182 36 168 Z`,
    glass: 'M140 98 Q186 68 242 62 L378 60 Q404 62 424 72 L468 102 Z',
    pillars: [318],
    belt: 'M60 112 L596 126',
  },
  suv: {
    r: 150, f: 495,
    body: (a) => `M36 170 L36 112 Q38 92 64 88 L100 62 Q108 54 126 54 L400 52 Q418 52 432 62 L482 98 L568 110 Q604 116 608 140 L610 168 Q608 182 592 182 ${a} L52 182 Q36 182 36 170 Z`,
    glass: 'M110 98 L132 66 L396 64 Q410 64 420 72 L462 100 Z',
    pillars: [236, 342],
    belt: 'M48 108 L596 122',
  },
  mpv: {
    r: 144, f: 498,
    body: (a) => `M30 172 L30 100 Q32 66 60 60 L110 54 L420 52 Q440 52 456 66 L500 104 L572 114 Q606 120 610 144 L612 170 Q610 182 594 182 ${a} L46 182 Q30 182 30 172 Z`,
    glass: 'M46 102 L50 74 Q54 64 70 63 L416 61 Q432 61 444 72 L484 104 Z',
    pillars: [140, 290, 404],
    belt: 'M36 110 L598 124',
  },
  hatch: {
    r: 160, f: 470,
    body: (a) => `M48 168 L50 116 Q54 86 80 80 L130 64 Q150 56 180 56 L360 56 Q386 58 404 72 L450 104 L540 116 Q578 122 584 146 L586 170 Q584 182 568 182 ${a} L64 182 Q48 182 48 168 Z`,
    glass: 'M80 102 L92 84 L136 68 Q156 62 184 62 L356 62 Q378 64 394 76 L432 104 Z',
    pillars: [262],
    belt: 'M58 112 L576 126',
  },
}

const arcs = (r, f) =>
  `L${f + 44} 182 A44 44 0 0 0 ${f - 44} 182 L${r + 44} 182 A44 44 0 0 0 ${r - 44} 182`

function Wheel({ cx, spin }) {
  return (
    <g>
      <circle cx={cx} cy={182} r={38} fill="#0d0e10" />
      <circle cx={cx} cy={182} r={26} fill="#2a2c31" />
      <motion.g
        style={{ originX: `${cx}px`, originY: '182px' }}
        animate={spin ? { rotate: 360 } : { rotate: 0 }}
        transition={spin ? { repeat: Infinity, duration: 1.2, ease: 'linear' } : { duration: 0 }}
      >
        {[0, 72, 144, 216, 288].map((d) => (
          <rect key={d} x={cx - 3} y={160} width={6} height={22} rx={2} fill="#8d9097" transform={`rotate(${d} ${cx} 182)`} />
        ))}
      </motion.g>
      <circle cx={cx} cy={182} r={6} fill="#b6b9bf" />
    </g>
  )
}

export default function CarArt({ type = 'sedan', color = '#b9bcc0', spin = false, className, shadow = true }) {
  const s = SHAPES[type] || SHAPES.sedan
  const id = useId().replace(/:/g, '')
  const body = s.body(arcs(s.r, s.f))
  return (
    <svg viewBox="0 0 640 240" className={className} role="img" aria-label={`Ilustrasi ${type}`}>
      <defs>
        <linearGradient id={`sh${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".38" stopColor="#fff" stopOpacity=".04" />
          <stop offset=".55" stopColor="#000" stopOpacity=".05" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`gl${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c2430" />
          <stop offset=".6" stopColor="#0b0e13" />
          <stop offset="1" stopColor="#2b3442" />
        </linearGradient>
        <radialGradient id={`gr${id}`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      {shadow && <ellipse cx="322" cy="220" rx="300" ry="16" fill={`url(#gr${id})`} />}
      <motion.path d={body} initial={false} animate={{ fill: color }} transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }} />
      <path d={body} fill={`url(#sh${id})`} />
      <path d={s.belt} stroke="#fff" strokeOpacity=".22" strokeWidth="2" fill="none" />
      <clipPath id={`cg${id}`}><path d={s.glass} /></clipPath>
      <path d={s.glass} fill={`url(#gl${id})`} />
      <path d={s.glass} fill="#fff" opacity=".07" clipPath={`url(#cg${id})`} transform="translate(0 -8)" />
      <g clipPath={`url(#cg${id})`}>
        {s.pillars.map((x) => <rect key={x} x={x - 4} y={40} width={8} height={80} fill="#0a0b0d" />)}
      </g>
      <path d={s.glass} fill="none" stroke="#000" strokeOpacity=".45" strokeWidth="1.5" />
      {s.pillars.map((x) => <line key={x} x1={x + 2} y1={112} x2={x + 6} y2={172} stroke="#000" strokeOpacity=".28" strokeWidth="1.5" />)}
      {/* lampu depan & belakang */}
      <path d={`M${s.f + 78} 128 q14 1 20 8 l-22 -1 z`} fill="#f4f1e6" opacity=".9" />
      <rect x={type === 'mpv' ? 31 : 38} y={type === 'hatch' ? 118 : 120} width="10" height="12" rx="2" fill="#b3202a" />
      <Wheel cx={s.r} spin={spin} />
      <Wheel cx={s.f} spin={spin} />
    </svg>
  )
}
