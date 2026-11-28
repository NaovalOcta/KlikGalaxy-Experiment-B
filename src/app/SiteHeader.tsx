import { Orbit } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

export function SiteHeader({ children, isHome = false }: { children: ReactNode; isHome?: boolean }) {
  return (
    <header className="site-header">
      <div className="site-container header-layout">
        <Link className="wordmark" to="/" id="brand-home" aria-label="KlikGalaxy — Beranda"
          aria-current={isHome ? 'page' : undefined}
          onClick={(event) => { if (isHome) event.preventDefault() }}>
          <span className="brand-icon"><Orbit size={25} aria-hidden="true" /></span>
          <span className="brand-text"><strong>Klik<span>Galaxy</span></strong><small>Galaxy Solusindo</small></span>
        </Link>
        {children}
        <a className="prototype-link" id="prototype-link" href="#prototype-info" onClick={(event) => {
          event.preventDefault()
          document.getElementById('prototype-info')?.focus()
        }}>Prototipe akademik</a>
      </div>
    </header>
  )
}
