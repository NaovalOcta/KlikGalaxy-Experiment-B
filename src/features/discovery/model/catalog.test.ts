import { describe, expect, it } from 'vitest'
import { products, registry } from '../../../data/catalog'
import { createCatalog, normalize } from './catalog'

const acerId = 'kg-acer-al14-44p-r1xh'
const cableId = 'kg-datafast-kabel-power-laptop-1-8m'

describe('catalog discovery', () => {
  const catalog = () => createCatalog(products, registry)

  it('normalizes Unicode words and treats punctuation as token boundaries', () => {
    expect(normalize(' ÉCRAN… AL14-44P   / 8GB ')).toBe('écran al14 44p 8gb')
  })

  it.each(['Laptop', ' notebook '])('ranks the direct type before explicit relationships for %s', (query) => {
    const hits = catalog().search(query)
    expect(hits).toHaveLength(57)
    expect(hits.slice(0, 51).every(({ product, related }) => product.product_type_id === 'laptop' && !related)).toBe(true)
    expect(hits.slice(51).every(({ product, related }) => product.related_to_type_ids.includes('laptop') && related)).toBe(true)
    expect(hits.slice(51).map(({ product }) => product.id)).toContain(cableId)
  })

  it.each([
    [' AL14—44P r1xh ', acerId],
    ['ACER ASPIRE LITE 14 AL14-44P-R1XH - Ryzen 7 7730U 512GB SSD 8GB RAM - Silver', acerId],
    ['DATAFAST Kabel Power Laptop 1.8M', cableId],
    ['acer r1xh', acerId],
  ])('finds %s directly by full identity or whole tokens', (query, id) => {
    expect(catalog().search(query).map(({ product, related }) => [product.id, related])).toEqual([[id, false]])
  })

  it.each(['aspir', '', '…', 'zzkg-unmatched-742'])('returns no match for %s', (query) => {
    expect(catalog().search(query)).toEqual([])
  })

  it('puts exact identity ahead of token matches and orders each group by ID', () => {
    const acer = products.find((p) => p.id === acerId)!
    const sample = [
      { ...acer, id: 'a-token', source_product_url: 'https://example.test/1', name: 'Model z9 extra', model: null },
      { ...acer, id: 'z-exact', source_product_url: 'https://example.test/2', name: 'Model z9', model: 'z9' },
      { ...acer, id: 'b-token', source_product_url: 'https://example.test/3', name: 'Model z9 extra', model: null },
    ]
    expect(createCatalog(sample, registry).search('z9').map(({ product }) => product.id)).toEqual(['z-exact', 'a-token', 'b-token'])
  })

  it('validates category pairs and includes both children in their parent listing', () => {
    const index = catalog()
    const parent = index.category('laptop')!
    const work = index.category('laptop', 'laptop-kerja')!
    const gaming = index.category('laptop', 'laptop-gaming')!
    const workIds = new Set(work.matches.map(({ product }) => product.id))
    const gamingIds = new Set(gaming.matches.map(({ product }) => product.id))
    expect([parent.matches.length, workIds.size, gamingIds.size]).toEqual([51, 27, 24])
    expect(workIds.has(acerId)).toBe(true)
    expect([...workIds].filter((id) => gamingIds.has(id))).toHaveLength(0)
    expect(new Set(parent.matches.map(({ product }) => product.id))).toEqual(new Set([...workIds, ...gamingIds]))
    expect(index.category('laptop', 'ssd')).toBeUndefined()
    expect(index.category('missing')).toBeUndefined()
  })

  it('takes product additions from data and keeps registered empty categories routable', () => {
    const acer = products.find((p) => p.id === acerId)!
    const empty = createCatalog([], registry)
    expect(empty.search('AL14-44P-R1XH')).toEqual([])
    expect(empty.category('aksesori', 'dudukan-laptop')?.matches).toEqual([])
    const restored = createCatalog([acer], registry)
    expect(restored.search('AL14-44P-R1XH')[0]?.product.id).toBe(acerId)
    expect(restored.category('laptop')?.matches[0]?.product.id).toBe(acerId)
    expect(restored.category('laptop', 'laptop-kerja')?.matches[0]?.product.id).toBe(acerId)
  })

  it('rejects duplicate IDs, canonical sources, invalid taxonomy, prices and colliding aliases', () => {
    const p = products[0]
    expect(() => createCatalog([p, p], registry)).toThrow(/ID/)
    expect(() => createCatalog([p, { ...p, id: 'another-id' }], registry)).toThrow(/URL/)
    expect(() => createCatalog([{ ...p, subcategory_id: 'ssd' }], registry)).toThrow(/kategori/i)
    expect(() => createCatalog([{ ...p, price_idr: 1.2 }], registry)).toThrow(/harga/i)
    const extra = { id: 'other', label: 'Other', aliases: ['Notebook'] }
    expect(() => createCatalog([], { ...registry, product_types: [...registry.product_types, extra] })).toThrow(/alias/i)
  })
})
