import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import type { EntryMemory } from '../app/history'
import { SiteHeader } from '../app/SiteHeader'
import media from '../data/b2-storefront-media.json'
import { catalog } from '../data/discoveryCatalog'
import { CategoryNav } from '../features/discovery/components/CategoryNav'
import { ProductCard } from '../features/discovery/components/ProductCard'
import { SearchForm } from '../features/discovery/components/SearchForm'

const groups = catalog.categories.map((parent) => ({
  parent,
  count: catalog.category(parent.id)?.matches.length ?? 0,
}))

const editorials = [
  {
    parentId: 'laptop', childId: 'laptop-kerja', theme: 'work',
    title: 'Ruang kerja,', accent: 'potensi baru.',
    description: 'Temukan laptop untuk bekerja, belajar, dan produktivitas harian.',
    action: 'Jelajahi laptop kerja', artwork: media.reuse.workbench,
    shelfDescription: 'Bandingkan pilihan laptop untuk bekerja, belajar, dan kebutuhan sehari-hari.',
  },
  {
    parentId: 'laptop', childId: 'laptop-gaming', theme: 'gaming',
    title: 'Siap menjelajah gaming?',
    description: 'Jelajahi laptop untuk bermain dan komputasi.',
    action: 'Lihat laptop gaming', artwork: media.assets.gaming,
    shelfDescription: 'Jelajahi laptop gaming dan bandingkan spesifikasinya.',
  },
  {
    parentId: 'komponen-pc', childId: 'ssd', theme: 'storage',
    title: 'Ruang lebih luas.',
    description: 'Temukan pilihan penyimpanan SSD.',
    action: 'Lihat SSD', artwork: media.assets.ssd,
  },
].flatMap((editorial) => {
  const scope = catalog.category(editorial.parentId, editorial.childId)
  if (!scope?.child) return []
  return [{
    ...editorial,
    label: scope.child.label,
    destination: `/kategori/${encodeURIComponent(scope.parent.id)}/${encodeURIComponent(scope.child.id)}`,
    products: scope.matches.slice(0, 4).map(({ product }) => product),
  }]
})

export function HomePage({ memory }: { memory: EntryMemory }) {
  const navigate = useNavigate()
  const snapshot = memory.read()

  return (
    <>
      <SiteHeader isHome memory={memory}>
        <SearchForm
          initialQuery={snapshot.query}
          onEdit={(query) => memory.remember({ query })}
          onQuery={(query) => { void navigate({ pathname: '/search', search: new URLSearchParams({ q: query }).toString() }) }}
        />
      </SiteHeader>
      <main id="content" tabIndex={-1} className="site-container home-page">
        <CategoryNav groups={groups} initialOpen={snapshot.category}
          onOpen={(category) => memory.remember({ category })} />
        {editorials.length > 0 && (
          <section className="campaign" aria-labelledby="promo-title">
            <div className="section-heading">
              <h2 id="promo-title">Sorotan promosi</h2>
              <p>Simulasi promosi</p>
            </div>
            <div className="campaign-grid">
              {editorials.map((editorial) => (
                <article className={`editorial editorial-${editorial.theme}`} key={editorial.childId}>
                  <div className="editorial-copy">
                    <h3>{editorial.title}{editorial.accent && <span>{editorial.accent}</span>}</h3>
                    <p>{editorial.description}</p>
                    <img className="editorial-image" src={editorial.artwork.path} alt="" decoding="async"
                      width={editorial.artwork.width} height={editorial.artwork.height} />
                    <Link id={`campaign-${editorial.childId}`} to={editorial.destination}
                      className={editorial.theme === 'work' ? 'button primary' : 'editorial-link'}>
                      {editorial.action}<ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        {editorials.filter(({ shelfDescription }) => shelfDescription).map((shelf) => (
          <section className="product-shelf" key={shelf.childId} aria-labelledby={`shelf-${shelf.childId}`}>
            <div className="section-heading shelf-heading">
              <div>
                <h2 id={`shelf-${shelf.childId}`}>{shelf.label}</h2>
                <p>{shelf.shelfDescription}</p>
              </div>
              <Link id={`shelf-link-${shelf.childId}`} className="shelf-link" to={shelf.destination}
                aria-label={`Lihat semua ${shelf.label}`}>
                Lihat semua <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <ul className="cards-grid shelf-grid" aria-label={`Produk ${shelf.label}`}>
              {shelf.products.map((product) => <ProductCard key={product.id} product={product} related={false} memory={memory} />)}
            </ul>
          </section>
        ))}
      </main>
    </>
  )
}
