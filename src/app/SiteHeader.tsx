import { ChevronDown, Grid2X2, House, Orbit } from 'lucide-react'
import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { catalog } from '../data/discoveryCatalog'
import type { EntryMemory } from './history'

export function SiteHeader({ children, memory, isHome = false }: {
  children: ReactNode
  memory: EntryMemory
  isHome?: boolean
}) {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(() => memory.read().categoryMenuOpen ?? false)
  const summary = useRef<HTMLElement>(null)

  function updateMenu(open: boolean) {
    setMenuOpen(open)
    memory.remember({ categoryMenuOpen: open })
  }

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
        <nav className="header-nav" aria-label="Navigasi utama">
          <Link className="header-home" id="header-home" to="/" aria-current={isHome ? 'page' : undefined}
            onClick={(event) => { if (isHome) event.preventDefault() }}>
            <House size={18} aria-hidden="true" /> Beranda
          </Link>
          {/* Beranda sudah menampilkan "Jelajahi kategori", jadi menu ini hanya untuk halaman lain. */}
          {!isHome && <details className="header-category-menu" open={menuOpen}
            onToggle={(event) => updateMenu(event.currentTarget.open)}
            onKeyDown={(event) => {
              if (event.key !== 'Escape' || !menuOpen) return
              event.preventDefault()
              updateMenu(false)
              summary.current?.focus()
            }}>
            <summary id="header-categories" ref={summary}>
              <Grid2X2 size={18} aria-hidden="true" /> Kategori <ChevronDown className="nav-chevron" size={16} aria-hidden="true" />
            </summary>
            <ul>
              {catalog.categories.map(({ id, label }) => {
                const to = `/kategori/${encodeURIComponent(id)}`
                const active = pathname === to
                return <li key={id}><Link id={`header-parent-${id}`} to={to} aria-current={active ? 'page' : undefined}
                  onClick={(event) => { if (active) event.preventDefault() }}>{label}</Link></li>
              })}
            </ul>
          </details>}
        </nav>
      </div>
    </header>
  )
}
