import { useLayoutEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { PageHistory } from './app/history'
import type { EntryState } from './app/history'
import { SiteFooter } from './app/SiteFooter'
import { HomePage } from './pages/HomePage'
import { DiscoveryPage } from './pages/DiscoveryPage'
import { ProductDetailPage } from './features/product-detail/components/ProductDetailPage'

function Frame({ entryId, history }: {
  entryId: string
  history: PageHistory
}) {
  const location = useLocation()
  const navigation = useNavigationType()
  const [memory] = useState(() => history.entry(entryId))
  const restoredOnce = useRef(false)
  const currentLocation = `${location.pathname}${location.search}`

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

    const state = window.history.state as { idx?: unknown } | null
    const historyIndex = typeof state?.idx === 'number' && Number.isSafeInteger(state.idx) ? state.idx : undefined
    memory.remember({ location: currentLocation, historyIndex })

    function rememberScroll() {
      memory.remember({ scroll: window.scrollY })
    }
    window.addEventListener('scroll', rememberScroll, { passive: true })
    return () => {
      // Capture the current position even if navigation beats the next scroll event.
      rememberScroll()
      window.removeEventListener('scroll', rememberScroll)
    }
  }, [currentLocation, entryId, history, memory, navigation])

  return (
    <div className="app-frame" onFocusCapture={(event) => {
      if (event.target.id) memory.remember({ focus: event.target.id })
    }}>
      <a href="#content" id="skip-link" className="skip-link" onClick={(event) => {
        event.preventDefault()
        document.getElementById('content')?.focus()
      }}>Lewati ke konten</a>
      <Routes>
        <Route index element={<HomePage memory={memory} />} />
        <Route path="/search" element={<DiscoveryPage kind="search" memory={memory} entryId={entryId} />} />
        <Route path="/kategori/:parentId?/:childId?" element={<DiscoveryPage kind="category" memory={memory} entryId={entryId} />} />
        <Route path="/produk/:productId" element={<ProductDetailPage memory={memory} history={history} />} />
        <Route path="*" element={<DiscoveryPage kind="category" memory={memory} entryId={entryId} />} />
      </Routes>
      <SiteFooter />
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
