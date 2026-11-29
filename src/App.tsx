import { useLayoutEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { PageHistory } from './app/history'
import type { EntryState } from './app/history'
import { catalog } from './data/discoveryCatalog'
import { HomePage } from './pages/HomePage'
import { DiscoveryPage } from './pages/DiscoveryPage'

function Frame({ entryId, history }: {
  entryId: string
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
    return () => {
      // Capture the current position even if navigation beats the next scroll event.
      rememberScroll()
      window.removeEventListener('scroll', rememberScroll)
    }
  }, [entryId, history, memory, navigation])

  return (
    <div className="app-frame" onFocusCapture={(event) => {
      if (event.target.id) memory.remember({ focus: event.target.id })
    }}>
      <a href="#content" id="skip-link" className="skip-link" onClick={(event) => {
        event.preventDefault()
        document.getElementById('content')?.focus()
      }}>Lewati ke konten</a>
      <Routes>
        <Route index element={<HomePage categories={catalog.categories} memory={memory} />} />
        <Route path="/search" element={<DiscoveryPage kind="search" memory={memory} entryId={entryId} />} />
        <Route path="/kategori/:parentId?/:childId?" element={<DiscoveryPage kind="category" memory={memory} entryId={entryId} />} />
        <Route path="*" element={<DiscoveryPage kind="category" memory={memory} entryId={entryId} />} />
      </Routes>
      <footer className="site-footer">
        <div className="site-container footer-layout">
          <strong>KlikGalaxy</strong>
          <section aria-labelledby="prototype-info">
            <h2 id="prototype-info" tabIndex={-1}>Prototipe akademik</h2>
            <p>Redesign penelusuran produk dengan katalog dan harga simulasi. Ini adalah proyek akademik independen dari toko Galaxy Solusindo.</p>
          </section>
        </div>
      </footer>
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

  return <Frame key={entryId} entryId={entryId} history={history} />
}

export default function App() {
  return <BrowserRouter><Navigation /></BrowserRouter>
}
