export interface PageSnapshot {
  scroll?: number
  focus?: string
  query?: string
  category?: string
  categoryMenuOpen?: boolean
  filterOpen?: boolean
  location?: string
  historyIndex?: number
}

export interface ProductOrigin {
  entryId: string
  location: string
  historyIndex: number
}

export interface EntryState {
  entryId?: string
  invalidFilters?: boolean
  productOrigin?: ProductOrigin
}

export interface EntryMemory {
  read: () => Readonly<PageSnapshot>
  remember: (patch: Partial<PageSnapshot>) => void
}

export function isSafeProductOrigin(value: unknown): value is ProductOrigin {
  if (!value || typeof value !== 'object') return false
  const origin = value as Partial<ProductOrigin>
  if (typeof origin.entryId !== 'string' || !origin.entryId.trim() || typeof origin.location !== 'string' ||
    !Number.isSafeInteger(origin.historyIndex) || (origin.historyIndex ?? -1) < 0 ||
    !origin.location.startsWith('/') || origin.location.startsWith('//') || origin.location.includes('\\')) return false

  const url = new URL(origin.location, 'https://klikgalaxy.invalid')
  const allowedPath = url.pathname === '/' || url.pathname === '/search' ||
    /^\/kategori\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(url.pathname) ||
    /^\/produk\/[a-z0-9-]+$/.test(url.pathname)
  return url.origin === 'https://klikgalaxy.invalid' && !url.hash && allowedPath
}

export class PageHistory {
  private readonly entries = new Map<string, PageSnapshot>()

  visit(id: string) {
    const hasHistory = this.entries.size > 0
    this.entries.set(id, this.entries.get(id) ?? {})
    return hasHistory
  }

  entry(id: string): EntryMemory {
    return {
      read: () => this.entries.get(id) ?? {},
      remember: (patch) => { this.entries.set(id, { ...this.entries.get(id), ...patch }) },
    }
  }

  canReturnTo(origin: ProductOrigin, currentHistoryIndex: number) {
    if (!isSafeProductOrigin(origin) || currentHistoryIndex !== origin.historyIndex + 1) return false
    const snapshot = this.entries.get(origin.entryId)
    return snapshot?.location === origin.location && snapshot.historyIndex === origin.historyIndex
  }
}
