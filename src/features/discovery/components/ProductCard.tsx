import { useState } from 'react'
import type { Product } from '../../../data/catalog'
import { formatPrice } from '../model/filters'
import { DiscoveryIcon } from './categoryIcons'

const assets = import.meta.glob<string>('../../../../shared-data/product-images/**/*.{avif,webp,png,jpg,jpeg}', {
  eager: true, query: '?url', import: 'default',
})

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

function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false)
  const image = product.primary_image
  const local = image.local_path?.replace(/^(?:\.\/)?(?:shared-data\/)?/, '')
  const url = image.verified && image.usage_status === 'approved' && local
    ? assets[`../../../../shared-data/${local}`]
    : undefined
  return (
    <div className="product-image">
      {url && !failed
        ? <img src={url} alt="" loading="lazy" onError={() => setFailed(true)} />
        : <div className="image-placeholder"><DiscoveryIcon id={product.product_type_id} size={32} /><span>Gambar tidak tersedia</span></div>}
    </div>
  )
}

export function ProductCard({ product, related }: { product: Product; related: boolean }) {
  return (
    <li className="product-card" data-product-id={product.id}>
      <ProductImage product={product} />
      <div className="product-content">
        {related && <p className="related-label">Produk terkait</p>}
        <p className="product-type">{product.product_type} <span aria-hidden="true">·</span> {product.brand}</p>
        <h3>{product.name}</h3>
        {product.model && <p className="product-model">Model {product.model}</p>}
        <ul className="product-specs" aria-label="Spesifikasi ringkas">
          {cardSpecs(product).map(({ key, summary }) => <li key={key}>{summary}</li>)}
        </ul>
        <div className="price-display">
          <span>{formatPrice(product.price_idr)}</span>
          <p>Harga simulasi</p>
        </div>
      </div>
    </li>
  )
}
