import { describe, expect, it } from 'vitest'
import { PageHistory, isSafeProductOrigin } from './history'

describe('product return navigation validation', () => {
  it('accepts only a matching in-memory route immediately before the product entry', () => {
    const history = new PageHistory()
    const entryId = 'listing-entry-key'
    const origin = { entryId, location: '/search?q=laptop&brand=acer', historyIndex: 4 }
    history.visit(entryId)
    history.entry(entryId).remember({ location: origin.location, historyIndex: origin.historyIndex })
    expect(isSafeProductOrigin(origin)).toBe(true)
    expect(history.canReturnTo(origin, 5)).toBe(true)
    expect(history.canReturnTo(origin, 7)).toBe(false)
    expect(history.canReturnTo({ ...origin, location: '/kategori/laptop' }, 5)).toBe(false)
  })

  it('rejects external URLs, unknown local routes, malformed state, and missing entries', () => {
    expect(isSafeProductOrigin({ entryId: 'x', location: 'https://outside.invalid/', historyIndex: 0 })).toBe(false)
    expect(isSafeProductOrigin({ entryId: 'x', location: '//outside.invalid/', historyIndex: 0 })).toBe(false)
    expect(isSafeProductOrigin({ entryId: 'x', location: '/admin', historyIndex: 0 })).toBe(false)
    expect(isSafeProductOrigin(null)).toBe(false)
    expect(isSafeProductOrigin({ entryId: '', location: '/', historyIndex: 0 })).toBe(false)
    expect(isSafeProductOrigin({ entryId: 'x', location: '/', historyIndex: -1 })).toBe(false)
    expect(new PageHistory().canReturnTo({ entryId: 'missing', location: '/', historyIndex: 0 }, 1)).toBe(false)
  })
})
