import { Orbit } from 'lucide-react'
import { Link } from 'react-router'
import { catalog } from '../data/discoveryCatalog'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-layout">
          <div className="footer-identity">
            <div className="wordmark">
              <span className="brand-icon"><Orbit size={25} aria-hidden="true" /></span>
              <span className="brand-text"><strong>Klik<span>Galaxy</span></strong><small>Galaxy Solusindo</small></span>
            </div>
            <p>Katalog laptop, komponen PC, dan aksesori untuk membandingkan produk sesuai kebutuhan.</p>
          </div>
          <nav aria-labelledby="footer-catalog">
            <h2 id="footer-catalog">Katalog</h2>
            <ul>{catalog.categories.map(({ id, label }) => (
              <li key={id}><Link id={`footer-parent-${id}`} to={`/kategori/${encodeURIComponent(id)}`}>{label}</Link></li>
            ))}</ul>
          </nav>
          <nav aria-labelledby="footer-discovery">
            <h2 id="footer-discovery">Jelajahi produk</h2>
            <ul>{catalog.categories.flatMap((parent) => parent.children.map(({ id, label }) => (
              <li key={`${parent.id}/${id}`}><Link id={`footer-child-${parent.id}-${id}`}
                to={`/kategori/${encodeURIComponent(parent.id)}/${encodeURIComponent(id)}`}>{label}</Link></li>
            )))}</ul>
          </nav>
          <section aria-labelledby="store-title">
            <h2 id="store-title">Informasi toko</h2>
            <p>Galaxy Solusindo (Gasol)</p>
            <p>Malang dan Surabaya</p>
          </section>
        </div>
        <section className="footer-disclosure" aria-labelledby="prototype-info">
          <h2 id="prototype-info">Prototipe akademik</h2>
          <p>Redesign antarmuka independen untuk keperluan akademik. Harga dan promosi merupakan simulasi.</p>
        </section>
      </div>
    </footer>
  )
}
