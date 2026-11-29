import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { CircleAlert, Search } from 'lucide-react'

export function SearchForm({ initialQuery = '', onQuery, onEdit }: {
  initialQuery?: string
  onQuery: (query: string) => void
  onEdit?: (query: string) => void
}) {
  const [text, setText] = useState(initialQuery)
  const [invalid, setInvalid] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = text.trim()
    if (!query) {
      setInvalid(true)
      input.current?.focus()
      return
    }
    setInvalid(false)
    setText(query)
    onQuery(query)
  }

  return (
    <form role="search" aria-label="Pencarian produk" className="search-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="product-query">Cari produk</label>
      <p className="sr-only" id="search-help">Masukkan nama, merek, atau model produk.</p>
      <div className="search-controls">
        <div className="search-field">
          <Search size={20} aria-hidden="true" />
          <input
            id="product-query" ref={input} type="search" value={text}
            placeholder="Cari nama, merek, atau model" autoComplete="off"
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? 'search-help search-error' : 'search-help'}
            onChange={(event) => {
              const value = event.target.value
              setText(value)
              onEdit?.(value)
              if (value.trim()) setInvalid(false)
            }}
          />
        </div>
        <button type="submit" id="submit-search" className="button primary">Cari</button>
      </div>
      {invalid && (
        <p id="search-error" className="form-error" role="alert">
          <CircleAlert size={16} aria-hidden="true" /> Masukkan kata kunci untuk mencari produk.
        </p>
      )}
    </form>
  )
}
