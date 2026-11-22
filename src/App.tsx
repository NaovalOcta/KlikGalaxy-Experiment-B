import { useLayoutEffect, useRef, useState } from 'react'
import { Orbit } from 'lucide-react'
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { PageHistory } from './app/history'
import type { EntryState } from './app/history'
import { catalog } from './data/discoveryCatalog'
import { HomePage } from './pages/HomePage'
import { DiscoveryPage } from './pages/DiscoveryPage'

function Frame({ entryId, isHome, history }: {
  entryId: string
  isHome: boolean
  history: PageHistory
}) {
  const navigation = useNavigationType()
  const [memory] = useState(() => history.entry(entryId))
  const restoredOnce = useRef(false)

  useLayoutEffect(() => {
    if (!restoredOnce.current) {
      const snapshot = memory.read()
      if (history.visit(entryId)) {
        const restored = navigation === 'POP'
        const trigger = restored && snapshot.focus ? document.getElementById(snapshot.focus) : null
        const destination = trigger?.getClientRects().length ? trigger : document.getElementById('page-title')
        window.scrollTo(0, restored ? snapshot.scroll ?? 0 : 0)
        destination?.focus({ preventScroll: true })
      }
      restoredOnce.current = true
    }

    function rememberScroll() {
      memory.remember({ scroll: window.scrollY })
    }
    window.addEventListener('scroll', rememberScroll, { passive: true })
    return () => window.removeEventListener('scroll', rememberScroll)
  }, [entryId, history, memory, navigation])

  return (
    <div className="app-frame" onFocusCapture={(event) => {
      if (event.target.id) memory.remember({ focus: event.target.id })
    }}>
      <a href="#content" id="skip-link" className="skip-link" onClick={(event) => {
        event.preventDefault()
        document.getElementById('content')?.focus()
      }}>Lewati ke konten</a>
      <header className="site-header">
        <div className="site-container">
          <Link className="wordmark" to="/" id="brand-home" aria-label="KlikGalaxy — Beranda"
            onClick={(event) => { if (isHome) event.preventDefault() }}>
            <span className="brand-icon"><Orbit size={25} aria-hidden="true" /></span>
            <span className="brand-text"><strong>Klik<span>Galaxy</span></strong><small>Galaxy Solusindo</small></span>
          </Link>
        </div>
      </header>

      <main id="content" tabIndex={-1}>
        <Routes>
          <Route index element={<HomePage categories={catalog.categories} memory={memory} />} />
          <Route path="/search" element={<DiscoveryPage kind="search" memory={memory} entryId={entryId} />} />
          <Route path="/kategori/:parentId?/:childId?" element={<DiscoveryPage kind="category" memory={memory} entryId={entryId} />} />
          <Route path="*" element={<DiscoveryPage kind="category" memory={memory} entryId={entryId} />} />
        </Routes>
      </main>
    </div>
  )
}

function Navigation() {
  const location = useLocation()
  const state: EntryState | null = location.state
  const entryId = state?.entryId ?? location.key
  const [history] = useState(() => new PageHistory())

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = previous }
  }, [])

  return <Frame key={entryId} entryId={entryId} isHome={location.pathname === '/'} history={history} />
}

export default function App() {
  return <BrowserRouter><Navigation /></BrowserRouter>
}
