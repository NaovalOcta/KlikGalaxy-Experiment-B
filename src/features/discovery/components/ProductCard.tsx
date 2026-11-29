import { useState } from 'react'
import type { Product } from '../../../data/catalog'
import { formatPrice } from '../model/filters'
import { productMedia } from '../model/productMedia'
import { DiscoveryIcon } from './categoryIcons'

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
  const [failedUrl, setFailedUrl] = useState<string>()
  const media = productMedia(product)
  const available = media && failedUrl !== media.url
  return (
    <div className="product-image" data-media-class={available ? media.kind === 'photo' ? 'A' : 'B' : 'C'}>
      {available
        ? <img src={media.url} alt="" loading="lazy" decoding="async" onError={() => setFailedUrl(media.url)} />
        : <div className="image-placeholder"><DiscoveryIcon id={product.product_type_id} size={32} /><span>Gambar tidak tersedia</span></div>}
      {available && media.kind === 'illustration' && <span className="media-disclosure">Ilustrasi produk</span>}
    </div>
  )
}

export function ProductCard({ product, related }: { product: Product; related: boolean }) {
  const specs = cardSpecs(product)
  return (
    <li className="product-card" data-product-id={product.id}>
      <ProductImage product={product} />
      <div className="product-content">
        {related && <p className="related-label">Produk terkait</p>}
        <p className="product-type">{product.product_type} <span aria-hidden="true">·</span> {product.brand}</p>
        <h3>{product.name}</h3>
        <div className="price-display">
          <span>{formatPrice(product.price_idr)}</span>
          <p>Harga simulasi</p>
        </div>
        {product.model && <p className="product-model">Model {product.model}</p>}
        {specs.length > 0 && <ul className="product-specs" aria-label="Spesifikasi ringkas">
          {specs.map(({ key, summary }) => <li key={key}>{summary}</li>)}
        </ul>}
      </div>
    </li>
  )
}
