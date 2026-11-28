import { describe, expect, it } from 'vitest'
import manifest from '../../../data/b1-product-media.json'
import { products } from '../../../data/catalog'
import { productMedia } from './productMedia'
import { catalog } from '../../../data/discoveryCatalog'

describe('B1 product media', () => {
  it('maps every frozen product to a compatible local illustration or to the fallback', () => {
    expect(Object.keys(manifest.product_mapping).sort()).toEqual(products.map(({ id }) => id).sort())
    const illustrated = products.flatMap((product) => {
      const media = productMedia(product)
      if (!media) return []
      const asset = Object.values(manifest.assets).find(({ path }) => path === media.url)
      expect(media.kind).toBe('illustration')
      expect(asset?.represented_type).toBe(catalog.category(product.category_id, product.subcategory_id ?? undefined)?.child?.label)
      return [product.id]
    })
    expect(illustrated).toHaveLength(95)
  })
})
