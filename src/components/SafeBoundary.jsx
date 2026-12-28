import React from 'react'

// Pengaman: bila ada bagian halaman yang error saat dirender, tampilkan pesan + tombol muat ulang
// alih-alih layar kosong. Data demo yang rusak bisa dibersihkan dari sini juga.
export default class SafeBoundary extends React.Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  componentDidCatch(error) {
    console.error('[AutoverseCar] render error', error)
  }
  componentDidUpdate(prev) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null })
  }
  render() {
    if (!this.state.error) return this.props.children
    const resetDemo = () => {
      try {
        Object.keys(localStorage).filter((k) => k.startsWith('paviliun-demo')).forEach((k) => localStorage.removeItem(k))
      } catch {}
      location.reload()
    }
    return (
      <main className="page safe-error">
        <h1>Halaman gagal dimuat</h1>
        <p className="muted">Biasanya karena data tersimpan di browser sudah tidak cocok dengan versi website terbaru.</p>
        <p>
          <button className="btn btn--solid" onClick={() => location.reload()}>Muat ulang</button>{' '}
          <button className="btn btn--ghost" onClick={resetDemo}>Reset data demo lalu muat ulang</button>
        </p>
      </main>
    )
  }
}
