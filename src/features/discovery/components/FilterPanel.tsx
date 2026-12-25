import { CircleAlert, SlidersHorizontal } from 'lucide-react'
import type { FormEvent } from 'react'
import type { FilterDraft, FilterErrors, FilterField } from '../model/filters'

import { groupDigits } from '../model/filters'
import { filterFieldId, filterHeadingId, filterPanelId, filterToggleId } from './filterControls'

// Sisipkan titik ribuan saat mengetik tanpa memindahkan kursor ke ujung.
function formatTyped(input: HTMLInputElement) {
  const raw = input.value
  const next = groupDigits(raw)
  if (next === raw) return raw
  let digitsBefore = raw.slice(0, input.selectionStart ?? raw.length).replaceAll('.', '').length
  let caret = 0
  while (caret < next.length && digitsBefore > 0) if (next[caret++] !== '.') digitsBefore--
  requestAnimationFrame(() => input.setSelectionRange(caret, caret))
  return next
}

export function FilterPanel({ open, onToggle, draft, errors, brands, onEdit, onApply }: {
  open: boolean
  onToggle: () => void
  draft: FilterDraft
  errors: FilterErrors
  brands: ReadonlyMap<string, string>
  onEdit: (field: FilterField, value: string) => void
  onApply: (event: FormEvent<HTMLFormElement>) => void
}) {
  const labels = { min: 'Harga minimum (Rp)', max: 'Harga maksimum (Rp)', brand: 'Merek' }

  return (
    <div className="filters">
      <button id={filterToggleId} type="button" className="button secondary filter-toggle"
        aria-expanded={open} aria-controls={filterPanelId} onClick={onToggle}>
        <SlidersHorizontal size={18} aria-hidden="true" /> Filter
      </button>
      <form id={filterPanelId} className="panel filter-panel" data-open={open} onSubmit={onApply} aria-labelledby={filterHeadingId}>
        <h2 id={filterHeadingId} tabIndex={-1}>Filter produk</h2>
        <p className="help-text" id="price-help">Isi salah satu atau kedua batas harga.</p>
        {(['min', 'max', 'brand'] as const).map((field) => {
          const id = filterFieldId(field)
          const error = errors[field]
          const control = {
            id,
            value: draft[field],
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? `${id}-error` : field === 'brand' ? undefined : 'price-help',
          }

          return (
            <div className="filter-field" key={field}>
              <label htmlFor={id}>{labels[field]}</label>
              {field === 'brand' ? (
                <select {...control} onChange={(event) => onEdit(field, event.target.value)}>
                  <option value="">Semua merek</option>
                  {[...brands].map(([key, brand]) => <option key={key} value={key}>{brand}</option>)}
                </select>
              ) : (
                <div className="price-input">
                  <span aria-hidden="true">Rp</span>
                  <input {...control} type="text" inputMode="numeric" autoComplete="off"
                    onChange={(event) => onEdit(field, formatTyped(event.target))} />
                </div>
              )}
              {error && <p className="form-error" role="alert" id={`${id}-error`}><CircleAlert size={16} aria-hidden="true" />{error}</p>}
            </div>
          )
        })}
        <button className="button primary" id="apply-filters" type="submit">Terapkan filter</button>
      </form>
    </div>
  )
}
