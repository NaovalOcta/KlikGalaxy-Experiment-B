import rawProducts from '../../shared-data/products.json'
import rawRegistry from '../../shared-data/categories.json'

export interface ProductImage {
  source_url: string
  local_path: string | null
  verified: boolean
  usage_status: string
}

export interface Product {
  id: string
  name: string
  brand: string
  brand_id: string
  model: string | null
  category_id: string
  subcategory_id: string | null
  product_type_id: string
  product_type: string
  related_to_type_ids: readonly string[]
  price_idr: number
  source_product_url: string
  specifications: Readonly<Record<string, string | readonly string[] | undefined>>
  primary_image: ProductImage
}

export interface Taxon {
  id: string
  label: string
  order: number
}

export interface Category extends Taxon {
  children: readonly Taxon[]
}

export interface ProductType {
  id: string
  label: string
  aliases: readonly string[]
}

export interface Registry {
  categories: readonly Category[]
  product_types: readonly ProductType[]
}

export const products: readonly Product[] = rawProducts
export const registry: Registry = rawRegistry
