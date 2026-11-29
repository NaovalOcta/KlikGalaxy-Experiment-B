import type { FilterField } from '../model/filters'

export const filterPanelId = 'filter-panel'
export const filterToggleId = 'filter-toggle'
export const filterHeadingId = 'filter-title'
export const filterFieldId = (field: FilterField) => `filter-${field}`
export const desktopFilters = '(min-width: 1024px)'
