import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import type { EntryMemory } from '../app/history'
import { SiteHeader } from '../app/SiteHeader'
import type { Category } from '../data/catalog'
import { CategoryNav } from '../features/discovery/components/CategoryNav'
import { SearchForm } from '../features/discovery/components/SearchForm'

export function HomePage({ categories, memory }: { categories: readonly Category[]; memory: EntryMemory }) {
  const navigate = useNavigate()
  const snapshot = memory.read()
  const laptop = categories.find(({ id }) => id === 'laptop')
  const work = laptop?.children.find(({ id }) => id === 'laptop-kerja')
  const gaming = laptop?.children.find(({ id }) => id === 'laptop-gaming')

  return (
    <>
      <SiteHeader isHome>
        <SearchForm
          initialQuery={snapshot.query}
          onEdit={(query) => memory.remember({ query })}
          onQuery={(query) => { void navigate({ pathname: '/search', search: new URLSearchParams({ q: query }).toString() }) }}
        />
      </SiteHeader>
      <main id="content" tabIndex={-1} className="site-container home-page">
        <div className="home-intro">
          <h1 id="page-title" tabIndex={-1}>Temukan produk komputer</h1>
          <p>Bandingkan laptop, komponen PC, dan aksesori sesuai kebutuhan dan anggaran.</p>
        </div>
        <CategoryNav
          categories={categories} initialOpen={snapshot.category}
          onOpen={(category) => memory.remember({ category })}
        />
        {laptop && work && gaming && (
          <section className="campaign" aria-labelledby="promo-title">
            <div className="campaign-copy">
              <p className="campaign-label">Simulasi promosi</p>
              <h2 id="promo-title">Laptop untuk kerja dan gaming</h2>
              <p>Mulai dari jenis penggunaan, lalu bandingkan spesifikasi dan harga di katalog.</p>
              <div className="campaign-links">
                {[work, gaming].map((category) => (
                  <Link key={category.id} id={`campaign-${category.id}`} to={`/kategori/${laptop.id}/${category.id}`}>
                    {category.label}<ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
            <img className="campaign-image" src="/assets/b1/workbench.webp" width="900" height="600" alt="" />
          </section>
        )}
        <section className="store-info" aria-labelledby="store-title">
          <h2 id="store-title">Informasi toko</h2>
          <p>Galaxy Solusindo (Gasol) · Malang dan Surabaya</p>
        </section>
      </main>
    </>
  )
}
