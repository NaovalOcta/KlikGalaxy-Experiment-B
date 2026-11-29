export interface PageSnapshot {
  scroll?: number
  focus?: string
  query?: string
  category?: string
  categoryMenuOpen?: boolean
  filterOpen?: boolean
}

export interface EntryState {
  entryId?: string
  invalidFilters?: boolean
}

export interface EntryMemory {
  read: () => Readonly<PageSnapshot>
  remember: (patch: Partial<PageSnapshot>) => void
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
}
