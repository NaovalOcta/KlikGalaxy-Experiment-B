import { useState } from 'react'
import type { Product } from '../../../data/catalog'
import { productMedia } from '../../discovery/model/productMedia'
import { DiscoveryIcon } from '../../discovery/components/categoryIcons'

export function ProductMedia({ product, size = 'card' }: { product: Product; size?: 'card' | 'detail' }) {
  const [failedUrl, setFailedUrl] = useState<string>()
  const media = productMedia(product)
  const available = media && failedUrl !== media.url
  const className = `product-image${size === 'detail' ? ' product-detail-image' : ''}`

  return (
    <div className={className} data-media-class={available ? media.kind === 'photo' ? 'A' : 'B' : 'C'}>
      {available
        ? <img src={media.url} alt="" loading={size === 'detail' ? 'eager' : 'lazy'}
          fetchPriority={size === 'detail' ? 'high' : undefined} decoding="async"
          onError={() => setFailedUrl(media.url)} />
        : <div className="image-placeholder"><DiscoveryIcon id={product.product_type_id} size={size === 'detail' ? 46 : 32} />
          <span>Gambar tidak tersedia</span></div>}
      {available && media.kind === 'illustration' && <span className="media-disclosure">Ilustrasi produk</span>}
    </div>
  )
}
