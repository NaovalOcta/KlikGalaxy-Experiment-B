import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { ArrowLeft, PackageOpen, X } from 'lucide-react'
import { Link } from 'react-router'
import type { EntryMemory } from '../../../app/history'
import { SiteHeader } from '../../../app/SiteHeader'
import type { Match } from '../model/catalog'
import type { FilterCriteria, FilterErrors, FilterField } from '../model/filters'
import { filterProducts, formatPrice, makeDraft, validateFilters } from '../model/filters'
import { FilterPanel } from './FilterPanel'
import { desktopFilters, filterFieldId, filterHeadingId, filterPanelId, filterToggleId } from './filterControls'
import { ProductCard } from './ProductCard'
import { SearchForm } from './SearchForm'

export type ListingContext = { kind: 'search'; query: string } | { kind: 'category'; categoryLabel?: string }

function focus(id: string, preventScroll = false) {
  document.getElementById(id)?.focus({ preventScroll })
}

function EmptyState({ message, children }: { message: string; children?: ReactNode }) {
  return (
    <section className="panel empty-state" aria-labelledby="empty-message">
      <span className="empty-icon"><PackageOpen size={28} aria-hidden="true" /></span>
      <h2 id="empty-message">{message}</h2>
      {children && <div className="empty-actions">{children}</div>}
    </section>
  )
}

function priceLabel({ min, max }: FilterCriteria) {
  if (min !== undefined && max !== undefined) return `${formatPrice(min)} – ${formatPrice(max)}`
  if (min !== undefined) return `Mulai ${formatPrice(min)}`
  if (max !== undefined) return `Hingga ${formatPrice(max)}`
}

function ResetFiltersButton({ onReset, id }: { onReset: () => void; id: string }) {
  return <button type="button" id={id} className="button secondary" onClick={onReset}>Hapus semua filter</button>
}

export function ProductListing({ context, base, applied, brands, categoryNav, memory, invalidFilters, onApply, onQuery }: {
  context: ListingContext
  base: readonly Match[]
  applied: FilterCriteria
  brands: ReadonlyMap<string, string>
  categoryNav?: ReactNode
  memory: EntryMemory
  invalidFilters: boolean
  onApply: (criteria: FilterCriteria) => void
  onQuery: (query: string) => void
}) {
  const [open, setOpen] = useState(() => memory.read().filterOpen ?? false)
  const [draft, setDraft] = useState(() => makeDraft(applied))
  const [errors, setErrors] = useState<FilterErrors>({})
  const focusPriceAfterOpen = useRef(false)
  const hasBase = base.length > 0
  const results = filterProducts(base, applied)
  const price = priceLabel(applied)
  const brand = applied.brand ? brands.get(applied.brand) : undefined
  const isSearch = context.kind === 'search'
  const title = isSearch
    ? context.query ? `Hasil pencarian: “${context.query}”` : 'Hasil pencarian'
    : context.categoryLabel ? `Kategori: ${context.categoryLabel}` : 'Daftar kategori'

  function toggle(next: boolean) {
    memory.remember({ filterOpen: next })
    setOpen(next)
  }

  useLayoutEffect(() => {
    if (open && focusPriceAfterOpen.current) {
      focusPriceAfterOpen.current = false
      focus(filterFieldId('min'))
    }
  }, [open])

  useEffect(() => {
    if (!hasBase) return
    const breakpoint = window.matchMedia(desktopFilters)

    function followBreakpoint() {
      const active = document.activeElement
      const focusedId = active === document.body ? memory.read().focus : active?.id
      if (!focusedId) return
      if (breakpoint.matches && focusedId === filterToggleId) {
        focus(filterFieldId('min'))
      } else if (!breakpoint.matches && !open &&
        document.getElementById(filterPanelId)?.contains(document.getElementById(focusedId))) {
        focus(filterToggleId)
      }
    }

    breakpoint.addEventListener('change', followBreakpoint)
    return () => breakpoint.removeEventListener('change', followBreakpoint)
  }, [hasBase, open, memory])

  function syncDraft(criteria: FilterCriteria) {
    setDraft(makeDraft(criteria))
    setErrors({})
  }

  function commit(criteria: FilterCriteria) {
    syncDraft(criteria)
    onApply(criteria)
  }

  function edit(field: FilterField, value: string) {
    const next = { ...draft, [field]: value }
    setDraft(next)
    if (Object.keys(errors).length) {
      const nextErrors = validateFilters(next, brands).errors ?? {}
      const visible: FilterErrors = {}
      for (const key of ['min', 'max', 'brand'] as const) {
        if (errors[key] && nextErrors[key]) visible[key] = nextErrors[key]
      }
      setErrors(visible)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validation = validateFilters(draft, brands)
    if (validation.errors) {
      setErrors(validation.errors)
      const invalid = (['min', 'max', 'brand'] as const).find((key) => validation.errors[key])
      if (invalid) focus(filterFieldId(invalid))
      return
    }
    commit(validation.criteria)
    if (window.matchMedia(desktopFilters).matches) focus('apply-filters')
    else {
      toggle(false)
      focus(filterToggleId)
    }
  }

  function editFilters() {
    if (open || window.matchMedia(desktopFilters).matches) focus(filterFieldId('min'))
    else {
      focusPriceAfterOpen.current = true
      toggle(true)
    }
  }

  function clearCriteria(kind?: 'price' | 'brand') {
    const next = kind === 'price'
      ? { brand: applied.brand }
      : kind === 'brand' ? { min: applied.min, max: applied.max } : {}
    const nextFocus = next.brand ? 'remove-brand' : priceLabel(next) ? 'remove-price'
      : window.matchMedia(desktopFilters).matches ? filterHeadingId : filterToggleId
    commit(next)
    focus(nextFocus)
  }

  function emptyState() {
    if (hasBase) {
      return <EmptyState message="Tidak ada produk yang cocok dengan filter aktif.">
        <button type="button" id="edit-filters" className="button primary" onClick={editFilters}>Ubah filter</button>
        <ResetFiltersButton id="reset-empty" onReset={() => clearCriteria()} />
      </EmptyState>
    }
    if (isSearch && context.query) {
      return <EmptyState message={`Tidak ada produk untuk ‘${context.query}’.`}>
        <button type="button" className="button secondary" id="edit-query" onClick={() => {
          const input = document.querySelector<HTMLInputElement>('#product-query')
          input?.focus()
          input?.select()
        }}>Ubah kata kunci</button>
      </EmptyState>
    }
    if (isSearch) return <EmptyState message="Pencarian belum memiliki kata kunci." />
    return <EmptyState message={context.categoryLabel ? 'Belum ada produk di kategori ini.' : 'Kategori tidak ditemukan.'} />
  }

  return (
    <>
      <SiteHeader memory={memory}>
        <SearchForm initialQuery={isSearch ? context.query : memory.read().query}
          onEdit={isSearch ? undefined : (query) => memory.remember({ query })}
          onQuery={(query) => {
            if (isSearch && query === context.query) syncDraft(applied)
            else onQuery(query)
          }} />
      </SiteHeader>
      <main id="content" tabIndex={-1} className="site-container listing-page">
        <Link className="back-link" id="back-home" to="/"><ArrowLeft size={18} aria-hidden="true" /> Kembali ke Beranda</Link>
        <h1 id="page-title" tabIndex={-1}>{title}</h1>
        {categoryNav}

        {invalidFilters && <p className="notice" role="status">Filter dari tautan tidak dapat diterapkan.</p>}
        <div className={`listing-grid${hasBase ? ' with-filters' : ''}`}>
          {hasBase && <FilterPanel open={open} onToggle={() => toggle(!open)} draft={draft} errors={errors}
            brands={brands} onEdit={edit} onApply={submit} />}

          <section className="listing-results" aria-labelledby="result-title">
            <div className="results-header" id="result-title">
              <h2><span role="status" aria-live="polite" aria-atomic="true">{results.length} produk</span></h2>
            </div>
            {hasBase && (
              <div className="active-filters" role="group" aria-label="Status filter">
                {!price && !brand && <p>Belum ada filter aktif</p>}
                {price && <button className="chip" type="button" id="remove-price" aria-label={`Hapus filter harga: ${price}`}
                  onClick={() => clearCriteria('price')}>Harga: {price}<X size={16} aria-hidden="true" /></button>}
                {brand && <button className="chip" type="button" id="remove-brand" aria-label={`Hapus filter merek: ${brand}`}
                  onClick={() => clearCriteria('brand')}>Merek: {brand}<X size={16} aria-hidden="true" /></button>}
                {(price || brand) && <ResetFiltersButton id="reset-active" onReset={() => clearCriteria()} />}
              </div>
            )}
            {results.length > 0
              ? <ul className="cards-grid" aria-label="Daftar produk">{results.map(({ product, related }) =>
                <ProductCard key={product.id} product={product} related={related} memory={memory} />)}</ul>
              : emptyState()}
          </section>
        </div>
      </main>
    </>
  )
}
