import type { Match } from './catalog'

export interface FilterCriteria {
  min?: number
  max?: number
  brand?: string
}

const fields = ['min', 'max', 'brand'] as const
export type FilterField = typeof fields[number]
export type FilterDraft = Record<FilterField, string>
export type FilterErrors = Partial<FilterDraft>
type BrandOptions = ReadonlyMap<string, string>

export function getBrands(base: readonly Match[]): BrandOptions {
  const brands = new Map(base.map(({ product }) => [product.brand_id, product.brand]))
  return new Map([...brands].sort((a, b) => a[1].localeCompare(b[1], 'id')))
}

export function filterProducts(base: readonly Match[], { min, max, brand }: FilterCriteria) {
  return base.filter(({ product }) =>
    (min === undefined || product.price_idr >= min) &&
    (max === undefined || product.price_idr <= max) &&
    (brand === undefined || product.brand_id === brand),
  )
}

// Titik ribuan untuk isian harga; masukan yang bukan angka dibiarkan agar pesan galat tetap muncul.
export function groupDigits(raw: string) {
  if (!/^[0-9.]*$/.test(raw)) return raw
  return raw.replaceAll('.', '').replace(/\B(?=([0-9]{3})+(?![0-9]))/g, '.')
}

export function makeDraft({ min, max, brand }: FilterCriteria): FilterDraft {
  return { min: groupDigits(min?.toString() ?? ''), max: groupDigits(max?.toString() ?? ''), brand: brand ?? '' }
}

export function validateFilters(draft: FilterDraft, brands: BrandOptions):
  { criteria: FilterCriteria; errors?: never } | { criteria?: never; errors: FilterErrors } {
  const criteria: FilterCriteria = {}
  const errors: FilterErrors = {}

  for (const field of ['min', 'max'] as const) {
    const raw = draft[field].trim()
    if (!raw) continue
    const digits = /^([0-9]+|[0-9]{1,3}(\.[0-9]{3})+)$/.test(raw) ? raw.replaceAll('.', '') : ''
    const value = Number(digits)
    if (digits && Number.isSafeInteger(value)) criteria[field] = value
    else errors[field] = 'Masukkan harga berupa angka Rupiah, tanpa koma.'
  }
  if (criteria.min !== undefined && criteria.max !== undefined && criteria.min > criteria.max) {
    errors.min = 'Harga minimum tidak boleh melebihi harga maksimum.'
  }

  if (draft.brand) {
    if (brands.has(draft.brand)) criteria.brand = draft.brand
    else errors.brand = 'Pilih merek yang tersedia.'
  }
  return Object.keys(errors).length ? { errors } : { criteria }
}

export function readFilters(params: URLSearchParams, brands: BrandOptions) {
  if (fields.some((key) => params.getAll(key).length > 1)) return undefined
  // URL tetap memakai angka polos; titik ribuan hanya untuk isian di layar.
  if (['min', 'max'].some((key) => params.get(key)?.includes('.'))) return undefined
  return validateFilters({
    min: params.get('min') ?? '',
    max: params.get('max') ?? '',
    brand: params.get('brand') ?? '',
  }, brands).criteria
}

export function writeFilters(params: URLSearchParams, criteria: FilterCriteria) {
  const next = new URLSearchParams(params)
  for (const key of fields) {
    next.delete(key)
    const value = criteria[key]
    if (value !== undefined) next.set(key, String(value))
  }
  return next
}

const rupiahDigits = new Intl.NumberFormat('id-ID')
export function formatPrice(value: number) {
  return `Rp${rupiahDigits.format(value)}`
}
