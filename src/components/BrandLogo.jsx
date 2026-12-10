import { motion } from 'framer-motion'
import { lockedLogo, officialPath } from '../data/logos.js'

// Emblem sementara untuk brand yang logonya belum diunggah. Bentuknya beda-beda supaya tidak terlihat seragam.
function Emblem({ brand }) {
  const letters = brand.name.replace(/[^A-Za-z]/g, '').slice(0, brand.name.length > 4 ? 1 : 2).toUpperCase()
  const shapes = {
    denza: <path d="M12 2 22 12 12 22 2 12Z" />,
    xpeng: <path d="M2 6 12 2 22 6 22 18 12 22 2 18Z" />,
    zeekr: <rect x="2" y="5" width="20" height="14" rx="2" />,
    byd: <ellipse cx="12" cy="12" rx="11" ry="7.5" />,
    geely: <circle cx="12" cy="12" r="10" />,
    jaecoo: <path d="M4 3h16l-2 18H6Z" />,
    daihatsu: <path d="M3 4h18v10a9 9 0 0 1-18 0Z" />,
    chery: <ellipse cx="12" cy="12" rx="10.5" ry="8.5" />,
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">{shapes[brand.logo_key || brand.slug] || <circle cx="12" cy="12" r="10" />}</g>
      <text x="12" y="12" textAnchor="middle" dominantBaseline="central" fontSize={letters.length > 1 ? 7 : 9} fontFamily="Instrument Serif, serif" fill="currentColor" letterSpacing=".5">
        {letters}
      </text>
    </svg>
  )
}

export function LogoMark({ brand }) {
  // Urutan: logo terkunci di kode → logo resmi SVG → logo unggahan admin → emblem sementara.
  const locked = lockedLogo(brand)
  if (locked) return <img src={locked.src} alt={`Logo ${brand.name}`} className={locked.wide ? 'logo-img logo-img--wide' : 'logo-img'} loading="lazy" draggable="false" />
  const p = officialPath(brand)
  if (!p && brand.logo_url) return <img src={brand.logo_url} alt={`Logo ${brand.name}`} loading="lazy" />
  if (p)
    return (
      <svg viewBox="0 0 24 24" role="img" aria-label={`Logo ${brand.name}`}>
        <path d={p} fill="currentColor" />
      </svg>
    )
  return <Emblem brand={brand} />
}

export default function BrandLogo({ brand, active, onSelect, index = 0 }) {
  return (
    <motion.button
      type="button"
      className={'brand-float' + (active ? ' is-active' : '')}
      onClick={() => onSelect?.(brand)}
      aria-pressed={active}
      aria-label={brand.name}
      title={brand.name}
      animate={{ y: [0, -7, 0] }}
      transition={{ y: { duration: 3.4 + (index % 3) * 0.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.27 } }}
      whileHover={{ scale: 1.12, rotateY: 18, rotateX: -6 }}
      whileTap={{ scale: 0.92, rotateY: 0 }}
    >
      <span className="brand-float__halo" />
      <span className="brand-float__mark">
        <LogoMark brand={brand} />
      </span>
      <span className="brand-float__name">{brand.name}</span>
    </motion.button>
  )
}
