import { useLocation, Link } from 'react-router'
import type { Product } from '../../../data/catalog'
import { formatPrice } from '../model/filters'
import type { EntryMemory, EntryState, ProductOrigin } from '../../../app/history'
import { isSafeProductOrigin } from '../../../app/history'
import { ProductMedia } from '../../product-detail/components/ProductMedia'

const specPriority = new Map([
  ['laptop', ['processor', 'memory', 'storage']],
  ['ssd', ['capacity', 'interface', 'form_factor']],
  ['kabel-daya', ['connector', 'length', 'power']],
  ['dudukan-laptop', ['compatibility', 'dimensions', 'load']],
])

function cardSpecs(product: Product) {
  return (specPriority.get(product.product_type_id) ?? [])
    .flatMap((key) => {
      const value = product.specifications[key]
      const source = typeof value === 'string' ? value : value?.find((item) => item.trim())
      const summary = source?.split(/ \(|, /)[0].trim()
      return summary ? [{ key, summary }] : []
    })
    .slice(0, 2)
}

export function ProductCard({ product, related, memory }: { product: Product; related: boolean; memory: EntryMemory }) {
  const location = useLocation()
  const routeState = location.state as EntryState | null
  const entryId = routeState?.entryId ?? location.key
  const index = window.history.state as { idx?: unknown } | null
  const historyIndex = typeof index?.idx === 'number' && Number.isSafeInteger(index.idx) ? index.idx : undefined
  const originValue: unknown = historyIndex === undefined ? undefined : {
    entryId, location: `${location.pathname}${location.search}`, historyIndex,
  } satisfies ProductOrigin
  const origin = isSafeProductOrigin(originValue) ? originValue : undefined
  const focusId = `product-${product.id}`
  const specs = cardSpecs(product)
  return (
    <li className="product-card" data-product-id={product.id}>
      <Link className="product-card-link" id={focusId} to={`/produk/${encodeURIComponent(product.id)}`}
        state={origin ? { productOrigin: origin } : undefined}
        onClick={() => memory.remember({ location: `${location.pathname}${location.search}`, historyIndex, focus: focusId, scroll: window.scrollY })}>
        <ProductMedia key={product.id} product={product} />
        <div className="product-content">
          {related && <p className="related-label">Produk terkait</p>}
          <h3>{product.name}</h3>
          <p className="product-type">{product.product_type} · {product.brand}
            {product.model && <> · <span className="product-model">Model {product.model}</span></>}
          </p>
          {specs.length > 0 && <ul className="product-specs" aria-label="Spesifikasi ringkas">
            {specs.map(({ key, summary }) => <li key={key}>{summary}</li>)}
          </ul>}
          <div className="price-display">
            <span>{formatPrice(product.price_idr)}</span>
            <p>Harga simulasi</p>
          </div>
        </div>
      </Link>
    </li>
  )
}
