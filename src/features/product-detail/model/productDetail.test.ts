import { describe, expect, it } from 'vitest'
import { products } from '../../../data/catalog'
import { detailedSpecifications, getProduct, keySpecifications, selectSimilarProducts } from './productDetail'
import vercel from '../../../../vercel.json'

const acer = products.find(({ id }) => id === 'kg-acer-al14-44p-r1xh')!

describe('product detail projection', () => {
  it('keeps a scoped product rewrite and preserves existing Search/category rewrites and noindex policy', () => {
    const rewrites = vercel.rewrites
    expect(rewrites.some(({ source }) => source === '/produk/:productId([a-z0-9-]+)')).toBe(true)
    expect(rewrites.some(({ source }) => source === '/search')).toBe(true)
    expect(rewrites.some(({ source }) => source.startsWith('/kategori/'))).toBe(true)
    expect(rewrites.some(({ source }) => source === '/(.*)')).toBe(false)
    expect(vercel.headers.some(({ source, headers }) => source === '/(.*)' && headers.some(({ key, value }) =>
      key === 'X-Robots-Tag' && value === 'noindex, nofollow'))).toBe(true)
    const productRule = rewrites.find(({ source }) => source.startsWith('/produk/'))?.source
    const token = productRule?.match(/^\/produk\/:productId\((.+)\)$/)?.[1]
    const routePattern = token ? new RegExp(`^/produk/${token}$`) : undefined
    expect(routePattern && products.every(({ id }) => routePattern.test(`/produk/${id}`))).toBe(true)
  })

  it('resolves every exact Frozen product ID and never resolves by display name', () => {
    expect(products.every((product) => getProduct(product.id) === product)).toBe(true)
    expect(getProduct('unknown-product')).toBeUndefined()
    expect(getProduct(acer.name)).toBeUndefined()
  })

  it('selects up to four available summary values in the type priority order', () => {
    const result = keySpecifications('laptop', {
      processor: ' AMD Ryzen 7 ', memory: '8GB DDR4', storage: '', display: '14.5 inch',
      graphics: 'Radeon', wireless: 'Wi-Fi 6',
    })
    expect(result.map(({ key, value }) => [key, value])).toEqual([
      ['processor', 'AMD Ryzen 7'], ['memory', '8GB DDR4'], ['display', '14.5 inch'], ['graphics', 'Radeon'],
    ])
  })

  it('uses product-type-specific priorities and skips absent or empty values', () => {
    expect(keySpecifications('ssd', { capacity: null, interface: 'PCIe 4.0', form_factor: 'M.2', performance: [] })
      .map(({ key }) => key)).toEqual(['interface', 'form_factor'])
    expect(keySpecifications('dudukan-laptop', { compatibility: '   ', feature: ['Adjustable', 'Foldable'], material: 'Aluminium' })
      .map(({ key, value }) => [key, value])).toEqual([['feature', 'Adjustable, Foldable'], ['material', 'Aluminium']])
    expect(keySpecifications('kabel-daya', {
      connector: 'USB-C', length: '1.8 m', power: '65 W', compatibility: 'Laptop', material: 'Copper',
    }).map(({ key }) => key)).toEqual(['connector', 'length', 'power', 'compatibility'])
  })

  it('preserves full detail values, array items, qualifiers, and readable unknown attributes', () => {
    const result = detailedSpecifications('laptop', {
      weight_listing: '4,00 kg (nilai Berat pada listing, konteks berat tidak dijelaskan sumber)',
      ports: ['1x USB-A', '', '2x USB-C (Full Function)'],
      processor: 'Ryzen 7 (hingga 4.5GHz)', empty: '  ', nothing: null, absent: [],
      special_feature: 'Café-ready ✓',
    })
    expect(result).toEqual([
      { key: 'processor', label: 'Prosesor', values: ['Ryzen 7 (hingga 4.5GHz)'] },
      { key: 'ports', label: 'Port', values: ['1x USB-A', '2x USB-C (Full Function)'] },
      { key: 'weight_listing', label: 'Berat pada listing', values: ['4,00 kg (nilai Berat pada listing, konteks berat tidak dijelaskan sumber)'] },
      { key: 'special_feature', label: 'Special Feature', values: ['Café-ready ✓'] },
    ])
  })

  it('renders the actual single-port array without flattening or losing values', () => {
    const ports = acer.specifications.ports
    expect(Array.isArray(ports)).toBe(true)
    const result = detailedSpecifications('laptop', acer.specifications)
    expect(result.find(({ key }) => key === 'ports')?.values).toEqual(ports)
  })
})

describe('similar product selection', () => {
  const product = (id: string, type: string, subcategory: string | null, related: readonly string[] = []) => ({
    ...acer, id, product_type_id: type, subcategory_id: subcategory, related_to_type_ids: related,
  })

  it('orders same-subcategory items first, fills by same type, excludes current, deduplicates, and caps at four', () => {
    const current = product('z-current', 'laptop', 'subset-a')
    const catalog = [
      product('z-current', 'laptop', 'subset-a'), product('d-same', 'laptop', 'subset-a'),
      product('a-same', 'laptop', 'subset-a'), product('c-same', 'laptop', 'subset-a'),
      product('b-fallback', 'laptop', 'subset-b'), product('e-fallback', 'laptop', 'subset-c'),
      product('related-cable', 'kabel-daya', 'subset-b', ['laptop']),
    ]
    expect(selectSimilarProducts(current, catalog).map(({ id }) => id)).toEqual(['a-same', 'c-same', 'd-same', 'b-fallback'])
  })

  it('returns fewer than four when only a small same-type pool exists and returns none without alternatives', () => {
    const current = product('stand-current', 'dudukan-laptop', 'stand-a')
    const small = [current, product('stand-other', 'dudukan-laptop', 'stand-b'), product('unrelated', 'ssd', 'ssd-a')]
    expect(selectSimilarProducts(current, small).map(({ id }) => id)).toEqual(['stand-other'])
    expect(selectSimilarProducts(current, [current])).toEqual([])
  })

  it('uses the current Frozen taxonomy and stable IDs for a real product', () => {
    const result = selectSimilarProducts(acer, products)
    expect(result).toHaveLength(4)
    expect(result.every(({ id, subcategory_id }) => id !== acer.id && subcategory_id === acer.subcategory_id)).toBe(true)
    expect(result.map(({ id }) => id)).toEqual([...result.map(({ id }) => id)].sort())
  })

  it('applies the full selection contract to every Frozen product', () => {
    for (const current of products) {
      const byId = (a: { id: string }, b: { id: string }) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0
      const sameSubcategory = products.filter((item) => item.id !== current.id && item.subcategory_id === current.subcategory_id)
        .toSorted(byId)
      const sameType = products.filter((item) => item.id !== current.id && item.product_type_id === current.product_type_id)
        .toSorted(byId)
      const expected = [...sameSubcategory, ...sameType.filter((item) => !sameSubcategory.some((candidate) => candidate.id === item.id))]
        .slice(0, 4)
      const actual = selectSimilarProducts(current, products)
      expect(actual.map(({ id }) => id), current.id).toEqual(expected.map(({ id }) => id))
      expect(actual.some(({ id }) => id === current.id), current.id).toBe(false)
      expect(new Set(actual.map(({ id }) => id)).size, current.id).toBe(actual.length)
      expect(actual.length, current.id).toBeLessThanOrEqual(4)
    }
  })
})
