// Markdown kecil untuk isi artikel: ## / ### judul, paragraf, daftar, tabel, kutipan, **tebal**, *miring*, [link](url).
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const inline = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${/^https?:/.test(u) ? u : /^\//.test(u) ? import.meta.env.BASE_URL.replace(/\/$/, '') + u : '#'}"${/^https?:/.test(u) ? ' rel="noopener" target="_blank"' : ''}>${t}</a>`)

export const anchor = (s) => s.toLowerCase().replace(/<[^>]+>|\*/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

export function md(src = '') {
  const lines = src.replace(/\r/g, '').split('\n')
  const out = []
  let list = null
  let para = []
  const flushPara = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`)
    para = []
  }
  const flushList = () => {
    if (list) out.push(`<${list.t}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.t}>`)
    list = null
  }
  const flush = () => (flushPara(), flushList())
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    let m
    if (!line.trim()) { flush(); continue }
    if ((m = line.match(/^(#{2,4}) (.+)/))) {
      flush()
      const n = m[1].length
      out.push(`<h${n} id="${anchor(m[2])}">${inline(m[2])}</h${n}>`)
    } else if (/^\|/.test(line)) {
      flush()
      const rows = []
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++])
      i--
      const head = cells(rows[0])
      const body = rows.slice(/^\|[\s:|-]+\|?$/.test(rows[1] || '') ? 2 : 1)
      out.push(`<div class="table-scroll"><table><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
    } else if ((m = line.match(/^> ?(.*)/))) {
      flush()
      const q = [m[1]]
      while (i + 1 < lines.length && /^>/.test(lines[i + 1])) q.push(lines[++i].replace(/^> ?/, ''))
      out.push(`<blockquote>${inline(q.join(' '))}</blockquote>`)
    } else if ((m = line.match(/^\s*[-*] (.+)/))) {
      flushPara()
      if (list?.t !== 'ul') flushList(), (list = { t: 'ul', items: [] })
      list.items.push(m[1])
    } else if ((m = line.match(/^\s*\d+\. (.+)/))) {
      flushPara()
      if (list?.t !== 'ol') flushList(), (list = { t: 'ol', items: [] })
      list.items.push(m[1])
    } else if (/^# /.test(line)) {
      flush() // judul H1 sudah ditampilkan di header halaman
    } else {
      flushList()
      para.push(line.trim())
    }
  }
  flush()
  return out.join('\n')
}

export const headings = (src = '') => [...src.matchAll(/^## (.+)$/gm)].map((m) => m[1].replace(/\*/g, ''))
