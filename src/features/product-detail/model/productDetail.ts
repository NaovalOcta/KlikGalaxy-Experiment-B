import type { Product } from '../../../data/catalog'
import { products } from '../../../data/catalog'
import { catalog } from '../../../data/discoveryCatalog'

type SpecificationValue = unknown

export interface ProductSpecification {
  key: string
  label: string
  values: readonly string[]
  value?: string
}

const keyPriority: Readonly<Record<string, readonly string[]>> = {
  laptop: ['processor', 'memory', 'storage', 'display', 'graphics'],
  ssd: ['capacity', 'interface', 'form_factor', 'performance'],
  'kabel-daya': ['connector', 'length', 'power', 'compatibility', 'material'],
  'dudukan-laptop': ['compatibility', 'feature', 'material'],
}

const labels: Readonly<Record<string, string>> = {
  processor: 'Prosesor', memory: 'RAM', storage: 'Penyimpanan', display: 'Layar', graphics: 'Grafis',
  capacity: 'Kapasitas', interface: 'Antarmuka', form_factor: 'Form factor', performance: 'Performa',
  connector: 'Konektor', length: 'Panjang kabel', power: 'Daya', compatibility: 'Kompatibilitas',
  feature: 'Fitur', material: 'Material', ports: 'Port', wireless: 'Konektivitas nirkabel',
  keyboard: 'Keyboard', webcam: 'Webcam', speakers: 'Speaker', battery: 'Baterai',
  operating_system_and_software: 'Sistem operasi dan perangkat lunak', warranty: 'Garansi',
  weight_listing: 'Berat pada listing', variant_color: 'Warna varian',
}

const detailOrder: Readonly<Record<string, readonly string[]>> = {
  laptop: ['processor', 'memory', 'storage', 'graphics', 'display', 'keyboard', 'ports', 'wireless', 'webcam',
    'speakers', 'battery', 'operating_system_and_software', 'warranty', 'weight_listing', 'variant_color'],
  ssd: ['capacity', 'form_factor', 'interface', 'performance'],
  'kabel-daya': ['length', 'power', 'connector', 'compatibility', 'material'],
  'dudukan-laptop': ['feature', 'compatibility', 'material'],
}

function valuesOf(value: SpecificationValue): string[] {
  if (typeof value === 'string') return value.trim() ? [value.trim()] : []
  if (Array.isArray(value)) return value.flatMap(valuesOf)
  if (value === null || value === undefined) return []
  if (typeof value === 'number' || typeof value === 'boolean') return [String(value)]
  if (typeof value === 'object') return [JSON.stringify(value)]
  return []
}

function labelFor(key: string) {
  return labels[key] ?? key.split('_').filter(Boolean).map((part) => part[0]?.toUpperCase() + part.slice(1)).join(' ')
}

export function getProduct(productId: string): Product | undefined {
  return catalog.product(productId)
}

export function keySpecifications(productTypeId: string, specifications: Readonly<Record<string, unknown>>): ProductSpecification[] {
  return (keyPriority[productTypeId] ?? [])
    .flatMap((key) => {
      const values = valuesOf(specifications[key])
      return values.length ? [{ key, label: labelFor(key), values, value: values.join(', ') }] : []
    })
    .slice(0, 4)
}

export function detailedSpecifications(productTypeId: string, specifications: Readonly<Record<string, unknown>>): ProductSpecification[] {
  const preferred = detailOrder[productTypeId] ?? []
  const remaining = Object.keys(specifications).filter((key) => !preferred.includes(key)).sort()
  const keys = [...preferred, ...remaining]
  return keys.flatMap((key) => {
    const values = valuesOf(specifications[key])
    return values.length ? [{ key, label: labelFor(key), values }] : []
  })
}

function compareIds(a: Product, b: Product) {
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0
}

export function selectSimilarProducts(current: Product, records: readonly Product[]): Product[] {
  const stable = [...records].sort(compareIds)
  const candidates = [
    ...stable.filter((product) => product.id !== current.id && product.subcategory_id === current.subcategory_id),
    ...stable.filter((product) => product.id !== current.id && product.product_type_id === current.product_type_id),
  ]
  const seen = new Set<string>()
  const result: Product[] = []
  for (const product of candidates) {
    if (seen.has(product.id)) continue
    seen.add(product.id)
    result.push(product)
    if (result.length === 4) break
  }
  return result
}

export function similarProducts(current: Product) {
  return selectSimilarProducts(current, products)
}
