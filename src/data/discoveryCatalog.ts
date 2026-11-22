import { createCatalog } from '../features/discovery/model/catalog'
import { products, registry } from './catalog'

export const catalog = createCatalog(products, registry)
