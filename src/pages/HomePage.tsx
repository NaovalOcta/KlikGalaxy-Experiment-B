import { Info, Tag } from 'lucide-react'
import { useNavigate } from 'react-router'
import type { EntryMemory } from '../app/history'
import type { Category } from '../data/catalog'
import { CategoryNav } from '../features/discovery/components/CategoryNav'
import { SearchForm } from '../features/discovery/components/SearchForm'

export function HomePage({ categories, memory }: { categories: readonly Category[]; memory: EntryMemory }) {
  const navigate = useNavigate()
  const snapshot = memory.read()

  return (
    <div className="site-container home-page">
      <div className="home-intro">
        <h1 id="page-title" tabIndex={-1}>Temukan produk komputer</h1>
      </div>
      <div className="discovery-grid">
        <section className="panel search-panel" aria-labelledby="search-title">
          <h2 id="search-title">Pencarian langsung</h2>
          <SearchForm
            initialQuery={snapshot.query}
            onEdit={(query) => memory.remember({ query })}
            onQuery={(query) => { void navigate({ pathname: '/search', search: new URLSearchParams({ q: query }).toString() }) }}
          />
        </section>
        <CategoryNav
          categories={categories} initialOpen={snapshot.category}
          onOpen={(category) => memory.remember({ category })}
        />
      </div>
      <div className="secondary-grid">
        <section className="secondary-panel" aria-labelledby="promo-title">
          <Tag size={20} aria-hidden="true" />
          <div><h2 id="promo-title">Promosi</h2><p>Sorotan produk komputer</p></div>
        </section>
        <section className="secondary-panel" aria-labelledby="store-title">
          <Info size={20} aria-hidden="true" />
          <div><h2 id="store-title">Informasi toko</h2><p>Galaxy Solusindo (Gasol) · Malang dan Surabaya</p></div>
        </section>
      </div>
    </div>
  )
}
