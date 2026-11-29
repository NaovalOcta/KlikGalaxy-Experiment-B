import type { Product } from '../../../data/catalog'
import manifest from '../../../data/b1-product-media.json'

const approvedPhotos = import.meta.glob<string>('../../../../shared-data/product-images/**/*.{avif,webp,png,jpg,jpeg}', {
  eager: true, query: '?url', import: 'default',
})

const productAssets = new Map(Object.entries(manifest.product_mapping))
const illustrations = new Map(Object.entries(manifest.assets))

export function productMedia(product: Product) {
  const image = product.primary_image
  const local = image.local_path?.replace(/^(?:\.\/)?(?:shared-data\/)?/, '')
  const photo = image.verified && image.usage_status === 'approved' && local
    ? approvedPhotos[`../../../../shared-data/${local}`]
    : undefined
  if (photo) return { url: photo, kind: 'photo' as const }

  const id = productAssets.get(product.id)
  const illustration = id && illustrations.get(id)
  if (illustration) return { url: illustration.path, kind: 'illustration' as const }
}
