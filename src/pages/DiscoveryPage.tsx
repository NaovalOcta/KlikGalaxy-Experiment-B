import { useEffect } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import type { EntryMemory, EntryState } from '../app/history'
import { catalog } from '../data/discoveryCatalog'
import { CategoryContextNav } from '../features/discovery/components/CategoryContextNav'
import type { ListingContext } from '../features/discovery/components/ProductListing'
import { ProductListing } from '../features/discovery/components/ProductListing'
import type { FilterCriteria } from '../features/discovery/model/filters'
import { getBrands, readFilters, writeFilters } from '../features/discovery/model/filters'

export function DiscoveryPage({ kind, memory, entryId }: {
  kind: ListingContext['kind']
  memory: EntryMemory
  entryId: string
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const { parentId, childId } = useParams()
  const params = new URLSearchParams(location.search)
  const query = params.get('q')?.trim() ?? ''
  const category = kind === 'category' && parentId ? catalog.category(parentId, childId) : undefined
  const base = kind === 'search' ? catalog.search(query) : category?.matches ?? []
  const context: ListingContext = kind === 'search'
    ? { kind, query }
    : { kind, categoryLabel: category && [category.parent.label, category.child?.label].filter(Boolean).join(' / ') }
  const brands = getBrands(base)
  const applied = base.length ? readFilters(params, brands) : {}
  const invalid = applied === undefined
  const state: EntryState | null = location.state
  const clearParams = writeFilters(params, {}).toString()
  const shouldClean = (invalid || !base.length) && clearParams !== params.toString()

  useEffect(() => {
    if (!shouldClean) return
    void navigate({ pathname: location.pathname, search: clearParams }, {
      replace: true, state: { entryId, invalidFilters: invalid },
    })
  }, [clearParams, entryId, invalid, location.pathname, navigate, shouldClean])

  function apply(criteria: FilterCriteria) {
    const next = writeFilters(params, criteria).toString()
    if (next === params.toString() && !state?.invalidFilters) return
    void navigate({ pathname: location.pathname, search: next }, { replace: true, state: { entryId } })
  }

  return <ProductListing
    context={context} base={base} applied={applied ?? {}} brands={brands}
    categoryNav={category && <CategoryContextNav parent={category.parent} child={category.child}
      alternatives={base.length ? [] : catalog.categories} />}
    memory={memory} invalidFilters={invalid || !!state?.invalidFilters} onApply={apply}
    onQuery={(q) => { void navigate({ pathname: '/search', search: new URLSearchParams({ q }).toString() }) }}
  />
}
