import { useTable } from '../lib/hooks.js'

// Kontak person dari Admin > Kontak & CTA.
const wa = (n) => String(n || '').replace(/\D/g, '').replace(/^0/, '62')
export const waLink = (c, carName) => {
  const msg = (c.cta_message || 'Halo, saya mau tanya soal {mobil}.').replace('{mobil}', carName || 'mobil di AutoverseCar')
  return `https://wa.me/${wa(c.whatsapp)}?text=${encodeURIComponent(msg)}`
}

export function useContacts() {
  const { rows } = useTable('contacts', { order: 'sort' })
  return rows.filter((c) => c.active !== false)
}

// Kontak CTA: yang khusus brand ini dulu, lalu yang umum.
export function pickCta(contacts, brandId) {
  const cta = contacts.filter((c) => c.in_cta && c.whatsapp)
  return cta.find((c) => brandId && c.brand_id === brandId) || cta.find((c) => !c.brand_id) || null
}

export function CtaButton({ brandId, carName, className = 'btn btn--lime' }) {
  const c = pickCta(useContacts(), brandId)
  if (!c) return null
  return (
    <a className={className} href={waLink(c, carName)} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /></svg>
      {c.cta_label || 'Tanya via WhatsApp'}
    </a>
  )
}

export function ContactList() {
  const list = useContacts().filter((c) => c.in_menu)
  if (!list.length) return null
  return (
    <div className="contacts">
      {list.map((c) => (
        <div key={c.id} className="contact">
          {c.photo_url ? <img src={c.photo_url} alt="" /> : <span className="contact__init">{c.name?.[0]}</span>}
          <div>
            <b>{c.name}</b>
            {c.role && <small>{c.role}</small>}
            <span className="contact__links">
              {c.whatsapp && <a href={waLink(c)} target="_blank" rel="noreferrer">WhatsApp</a>}
              {c.phone && <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>{c.phone}</a>}
              {c.email && <a href={`mailto:${c.email}`}>{c.email}</a>}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
