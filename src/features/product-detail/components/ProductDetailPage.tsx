import { useEffect } from 'react'
import { ArrowLeft, PackageOpen } from 'lucide-react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { isSafeProductOrigin } from '../../../app/history'
import type { EntryMemory, EntryState, PageHistory, ProductOrigin } from '../../../app/history'
import { registry } from '../../../data/catalog'
import { ProductCard } from '../../discovery/components/ProductCard'
import { formatPrice } from '../../discovery/model/filters'
import { detailedSpecifications, getProduct, keySpecifications, similarProducts } from '../model/productDetail'
import { ProductMedia } from './ProductMedia'
import { SiteHeader } from '../../../app/SiteHeader'
import { SearchForm } from '../../discovery/components/SearchForm'

function historyIndex() {
  const state = window.history.state as { idx?: unknown } | null
  return typeof state?.idx === 'number' && Number.isSafeInteger(state.idx) ? state.idx : undefined
}

function taxonomyFor(parentId: string, childId?: string | null) {
  const parent = registry.categories.find((category) => category.id === parentId)
  const child = parent?.children.find((item) => item.id === childId)
  return { parent, child }
}

function productCategoryPath(parentId: string, childId?: string | null) {
  const { parent, child } = taxonomyFor(parentId, childId)
  if (parent && child) return `/kategori/${encodeURIComponent(parent.id)}/${encodeURIComponent(child.id)}`
  if (parent) return `/kategori/${encodeURIComponent(parent.id)}`
  return '/'
}

function originLabel(origin: ProductOrigin) {
  const pathname = new URL(origin.location, 'https://klikgalaxy.invalid').pathname
  if (pathname === '/') return 'Kembali ke Beranda'
  if (pathname === '/search') return 'Kembali ke hasil pencarian'
  if (pathname.startsWith('/kategori/')) return 'Kembali ke daftar kategori'
  return 'Kembali ke produk sebelumnya'
}

function similarCategoryPath(product: NonNullable<ReturnType<typeof getProduct>>, similar: ReturnType<typeof similarProducts>) {
  if (similar.length && similar.every((item) => item.category_id === product.category_id && item.subcategory_id === product.subcategory_id)) {
    return productCategoryPath(product.category_id, product.subcategory_id)
  }
  if (similar.length && similar.every((item) => item.category_id === product.category_id)) {
    return productCategoryPath(product.category_id)
  }
}

function NotFoundPage({ memory }: { memory: EntryMemory }) {
  const navigate = useNavigate()
  useEffect(() => { document.title = 'Produk tidak ditemukan | KlikGalaxy' }, [])

  return (
    <>
      <SiteHeader memory={memory}>
        <SearchForm initialQuery={memory.read().query}
          onQuery={(query) => { void navigate({ pathname: '/search', search: new URLSearchParams({ q: query }).toString() }) }} />
      </SiteHeader>
      <main id="content" tabIndex={-1} className="site-container product-not-found">
        <section className="panel empty-state" aria-labelledby="page-title">
          <span className="empty-icon"><PackageOpen size={28} aria-hidden="true" /></span>
          <h1 id="page-title" tabIndex={-1}>Produk tidak ditemukan</h1>
          <p>Produk yang diminta tidak tersedia di katalog prototipe ini.</p>
          <div className="empty-actions">
            <Link className="button primary" to="/">Beranda</Link>
            <Link className="button secondary" to="/search">Cari produk</Link>
          </div>
        </section>
      </main>
    </>
  )
}

export function ProductDetailPage({ memory, history }: { memory: EntryMemory; history: PageHistory }) {
  const { productId = '' } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const product = getProduct(productId)
  const routeState = location.state as EntryState | null
  const originValue: unknown = routeState?.productOrigin
  const currentIndex = historyIndex()
  const hasReturn = currentIndex !== undefined && isSafeProductOrigin(originValue) && history.canReturnTo(originValue, currentIndex)
  const similar = product ? similarProducts(product) : []
  const summary = product ? keySpecifications(product.product_type_id, product.specifications) : []
  const details = product ? detailedSpecifications(product.product_type_id, product.specifications) : []
  const { parent, child } = product ? taxonomyFor(product.category_id, product.subcategory_id) : { parent: undefined, child: undefined }
  const categoryPath = product ? productCategoryPath(product.category_id, product.subcategory_id) : '/'
  const seeAllPath = product ? similarCategoryPath(product, similar) : undefined

  useEffect(() => {
    document.title = product ? `${product.name} | KlikGalaxy` : 'Produk tidak ditemukan | KlikGalaxy'
  }, [product])

  if (!product) return <NotFoundPage memory={memory} />

  const origin = isSafeProductOrigin(originValue) ? originValue : undefined

  return (
    <>
      <SiteHeader memory={memory}>
        <SearchForm initialQuery={memory.read().query}
          onQuery={(query) => { void navigate({ pathname: '/search', search: new URLSearchParams({ q: query }).toString() }) }} />
      </SiteHeader>
      <main id="content" tabIndex={-1} className="site-container product-detail-page">
        <nav className="product-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Beranda</Link></li>
            {parent && <li><Link to={`/kategori/${encodeURIComponent(parent.id)}`}>{parent.label}</Link></li>}
            {child && <li><Link to={`/kategori/${encodeURIComponent(parent!.id)}/${encodeURIComponent(child.id)}`}>{child.label}</Link></li>}
            <li><span aria-current="page">Detail Produk</span></li>
          </ol>
        </nav>
        <div className="product-return-row">
          {hasReturn && origin
            ? <button className="back-link product-return" id="detail-return" type="button" onClick={() => navigate(-1)}>
              <ArrowLeft size={18} aria-hidden="true" /> {originLabel(origin)}
            </button>
            : <Link className="back-link product-return" id="detail-return" to={categoryPath}>
              <ArrowLeft size={18} aria-hidden="true" /> Kembali ke kategori
            </Link>}
        </div>

        <section className="product-overview" aria-labelledby="page-title">
          <ProductMedia key={product.id} product={product} size="detail" />
          <div className="product-overview-copy">
            <p className="product-identity">{product.brand}{product.model && <> · Model {product.model}</>} · {product.product_type}</p>
            <h1 id="page-title" tabIndex={-1}>{product.name}</h1>
            <p className="product-category-line">{[parent?.label, child?.label].filter(Boolean).join(' · ')}</p>
            <div className="product-detail-price" aria-label={`Harga simulasi ${formatPrice(product.price_idr)}`}>
              <span>{formatPrice(product.price_idr)}</span>
              <p>Harga simulasi</p>
            </div>
            <section className="key-specifications" aria-labelledby="key-specifications-title">
              <h2 id="key-specifications-title">Spesifikasi utama</h2>
              {summary.length
                ? <dl className="key-specification-grid">{summary.map(({ key, label, value }) => (
                  <div className="key-specification" key={key}><dt>{label}</dt><dd>{value}</dd></div>
                ))}</dl>
                : <p className="specification-empty">Spesifikasi ringkas belum tersedia pada katalog.</p>}
            </section>
          </div>
        </section>

        <section className="panel detailed-specifications" aria-labelledby="detailed-specifications-title">
          <h2 id="detailed-specifications-title">Spesifikasi lengkap</h2>
          {details.length
            ? <dl className="detailed-specification-list">{details.map(({ key, label, values }) => (
              <div className="detailed-specification-row" key={key}>
                <dt>{label}</dt>
                <dd>{values.length === 1
                  ? values[0]
                  : <ul>{values.map((value, index) => <li key={`${key}-${index}`}>{value}</li>)}</ul>}</dd>
              </div>
            ))}</dl>
            : <p className="specification-empty">Spesifikasi rinci belum tersedia pada katalog.</p>}
          <p className="specification-disclosure">Kelengkapan spesifikasi mengikuti data katalog yang tersedia.</p>
        </section>

        {similar.length > 0 && <section className="product-shelf similar-products" aria-labelledby="similar-products-title">
          <div className="section-heading">
            <h2 id="similar-products-title">Produk sejenis</h2>
            {seeAllPath && <Link className="shelf-link" to={seeAllPath}>Lihat semua</Link>}
          </div>
          <ul className="cards-grid similar-products-grid" aria-label="Produk sejenis">
            {similar.map((item) => <ProductCard key={item.id} product={item} related={false} memory={memory} />)}
          </ul>
        </section>}
      </main>
    </>
  )
}
