import { describe, expect, it } from 'vitest'
import { products, registry } from '../../../data/catalog'
import { createCatalog } from './catalog'
import { filterProducts, formatPrice, getBrands, groupDigits, makeDraft, readFilters, validateFilters, writeFilters } from './filters'

const catalog = createCatalog(products, registry)
const acerId = 'kg-acer-al14-44p-r1xh'

describe.each([
  { name: 'search', base: catalog.search('laptop'), count: 57, maxCount: 24 },
  { name: 'category', base: catalog.category('laptop')!.matches, count: 51, maxCount: 18 },
])('$name filters', ({ base, count, maxCount }) => {
  const ids = (criteria: Parameters<typeof filterProducts>[1]) =>
    filterProducts(base, criteria).map(({ product }) => product.id)

  it('includes both boundaries and accepts either bound independently', () => {
    expect(ids({ min: 10499000, max: 10499000 })).toEqual([acerId])
    expect(ids({ min: 10499000 })).toHaveLength(34)
    expect(ids({ max: 10499000 })).toHaveLength(maxCount)
    expect(ids({ max: 0 })).toEqual([])
  })

  it('combines criteria with AND and preserves base order through changes and reset', () => {
    expect(ids({ min: 9000000, max: 12000000 })).toHaveLength(11)
    expect(ids({ brand: 'acer' })).toHaveLength(6)
    expect(ids({ min: 9000000, max: 12000000, brand: 'acer' })).toEqual([
      acerId, 'kg-acer-aspire-lite-14-al14-44p-r64e-ryzen-5-5-7430u-512gb-ssd-8gb-ram-silver',
    ])
    expect(ids({ min: 9000000, max: 12000000, brand: 'asus' })).toHaveLength(4)
    expect(ids({ brand: 'asus' })).toHaveLength(14)
    expect(ids({ min: 1, max: 10000, brand: 'acer' })).toEqual([])
    expect(ids({})).toHaveLength(count)
    expect(ids({})).toEqual(base.map(({ product }) => product.id))
  })
})

describe('filter forms and URLs', () => {
  const brands = getBrands(catalog.category('laptop')!.matches)

  it('allows empty, padded, zero and safe-integer price input', () => {
    expect(validateFilters({ min: ' 0 ', max: '9007199254740991', brand: '' }, brands))
      .toEqual({ criteria: { min: 0, max: Number.MAX_SAFE_INTEGER } })
    expect(validateFilters({ min: '', max: '', brand: '' }, brands)).toEqual({ criteria: {} })
  })

  it.each(['-1', '10.49.000', '1,99', '1e6', '9007199254740992', '１２', '2 0'])('rejects %s', (value) => {
    expect(validateFilters({ min: value, max: value, brand: '' }, brands)).toMatchObject({ errors: { min: expect.any(String), max: expect.any(String) } })
  })

  it('accepts Indonesian thousands separators and formats drafts with them', () => {
    expect(validateFilters({ min: '8.000.000', max: '10000000', brand: '' }, brands))
      .toEqual({ criteria: { min: 8000000, max: 10000000 } })
    expect(groupDigits('8000000')).toBe('8.000.000')
    expect(groupDigits('8.000.0000')).toBe('80.000.000')
    expect(groupDigits('1,5')).toBe('1,5')
    expect(makeDraft({ min: 8000000 })).toEqual({ min: '8.000.000', max: '', brand: '' })
    expect(readFilters(new URLSearchParams('min=8.000'), brands)).toBeUndefined()
  })

  it('rejects reversed prices and brands absent from the base', () => {
    expect(validateFilters({ min: '2', max: '1', brand: '' }, brands))
      .toEqual({ errors: { min: 'Harga minimum tidak boleh melebihi harga maksimum.' } })
    expect(validateFilters({ min: '', max: '', brand: 'unknown' }, brands))
      .toEqual({ errors: { brand: 'Pilih merek yang tersedia.' } })
  })

  it('serializes and restores applied values including zero and preserves query context on reset', () => {
    const url = new URLSearchParams('q=notebook')
    const criteria = { min: 0, max: 10499000, brand: 'acer' }
    const encoded = writeFilters(url, criteria)
    expect(encoded.toString()).toBe('q=notebook&min=0&max=10499000&brand=acer')
    expect(readFilters(encoded, brands)).toEqual(criteria)
    expect(writeFilters(encoded, {}).toString()).toBe('q=notebook')
    expect(url.toString()).toBe('q=notebook')
  })

  it.each(['min=3&max=2&brand=acer', 'brand=unknown&max=3', 'min=1&min=2'])('rejects invalid URL atomically (%s)', (value) => {
    expect(readFilters(new URLSearchParams(value), brands)).toBeUndefined()
  })

  it('shows the active price with Indonesian digit grouping', () => {
    expect(formatPrice(10499000)).toBe('Rp10.499.000')
    expect(formatPrice(0)).toBe('Rp0')
  })
})
