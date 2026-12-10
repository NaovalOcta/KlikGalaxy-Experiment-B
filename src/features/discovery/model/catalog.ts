import type { Product, Registry } from '../../../data/catalog'

export interface Match {
  product: Product
  related: boolean
}

export function normalize(value: string) {
  return value.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.join(' ') ?? ''
}

function requireCatalog(condition: unknown, error: string): asserts condition {
  if (!condition) throw new Error(`Katalog KlikGalaxy: ${error}`)
}

function indexById<T extends { id: string }>(items: readonly T[], label: string) {
  const index = new Map<string, T>()
  for (const item of items) {
    requireCatalog(item.id && !index.has(item.id), `ID ${label} kosong atau duplikat (${item.id}).`)
    index.set(item.id, item)
  }
  return index
}

function canonicalSource(source: string) {
  const url = URL.parse(source)
  requireCatalog(url && ['https:', 'http:'].includes(url.protocol), `URL sumber tidak valid (${source}).`)
  return url.host.replace(/^www\./i, '') + url.pathname.replace(/\/$/, '')
}

function isList(value: unknown): boolean {
  return Array.isArray(value)
}

export function createCatalog(products: readonly Product[], registry: Registry) {
  requireCatalog(isList(products) && isList(registry.categories) &&
    isList(registry.product_types), 'Bentuk data atau registry tidak valid.')
  const categories = registry.categories.map((category) => ({
    ...category,
    children: category.children.toSorted((a, b) => a.order - b.order),
  })).sort((a, b) => a.order - b.order)
  const parents = indexById(categories, 'kategori')
  const children = new Map(categories.map((parent) => [parent.id, indexById(parent.children, 'subkategori')]))
  const types = indexById(registry.product_types, 'jenis')
  const aliases = new Map<string, string>()
  for (const type of types.values()) {
    for (const label of [type.label, ...type.aliases]) {
      const alias = normalize(label)
      requireCatalog(alias && (!aliases.has(alias) || aliases.get(alias) === type.id), `Alias jenis tidak valid (${label}).`)
      aliases.set(alias, type.id)
    }
  }

  const productsById = indexById(products, 'produk')
  const sources = new Set<string>()
  const entries = products.toSorted((a, b) => a.id < b.id ? -1 : a.id === b.id ? 0 : 1).map((product) => {
    const parent = parents.get(product.category_id)
    requireCatalog(parent && (product.subcategory_id === null
      ? parent.children.length === 0
      : children.get(parent.id)?.has(product.subcategory_id)), `Pasangan kategori tidak valid (${product.id}).`)
    requireCatalog(Number.isSafeInteger(product.price_idr) && product.price_idr > 0, `Harga tidak valid (${product.id}).`)

    const type = types.get(product.product_type_id)
    requireCatalog(type && product.related_to_type_ids.every((id) => types.has(id)), `Jenis produk tidak valid (${product.id}).`)
    const source = canonicalSource(product.source_product_url)
    requireCatalog(!sources.has(source), `URL sumber duplikat (${product.id}).`)
    sources.add(source)
    requireCatalog(product.name?.trim() && product.brand?.trim() && product.brand_id?.trim() &&
      product.product_type?.trim() && product.specifications && product.primary_image &&
      typeof product.primary_image.verified === 'boolean' &&
      typeof product.primary_image.usage_status === 'string', `Metadata tidak lengkap (${product.id}).`)
    canonicalSource(product.primary_image.source_url)

    const name = normalize(product.name)
    const model = normalize(product.model ?? '')
    const tokens = new Set(normalize([name, model, product.brand, type.label, ...type.aliases].join(' ')).split(' '))
    return { product, name, model, tokens }
  })

  return {
    categories,
    product(id: string) {
      return productsById.get(id)
    },
    category(parentId: string, childId?: string) {
      const parent = parents.get(parentId)
      const child = childId === undefined ? undefined : children.get(parentId)?.get(childId)
      if (!parent || (childId !== undefined && !child)) return undefined

      const matches = entries.flatMap(({ product }) =>
        product.category_id === parent.id && (!child || product.subcategory_id === child.id)
          ? [{ product, related: false }]
          : [],
      )
      return { parent, child, matches }
    },
    search(query: string): Match[] {
      const key = normalize(query)
      if (!key) return []
      const type = aliases.get(key)
      const direct: Match[] = []
      const secondary: Match[] = []
      if (type) {
        for (const { product } of entries) {
          if (product.product_type_id === type) direct.push({ product, related: false })
          else if (product.related_to_type_ids.includes(type)) secondary.push({ product, related: true })
        }
        return direct.length ? [...direct, ...secondary] : []
      }

      const tokensToFind = key.split(' ')
      for (const { product, name, model, tokens } of entries) {
        if (key === name || key === model) direct.push({ product, related: false })
        else if (tokensToFind.every((token) => tokens.has(token))) secondary.push({ product, related: false })
      }
      return [...direct, ...secondary]
    },
  }
}
