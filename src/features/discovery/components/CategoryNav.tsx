import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import type { Category } from '../../../data/catalog'
import { DiscoveryIcon } from './categoryIcons'

export function CategoryNav({ categories, initialOpen, onOpen }: {
  categories: readonly Category[]
  initialOpen?: string
  onOpen: (id: string | undefined) => void
}) {
  const [open, setOpen] = useState(initialOpen)

  return (
    <nav className="panel category-panel" aria-labelledby="category-title">
      <h2 id="category-title">Jelajahi kategori</h2>
      <ul className="category-groups">
        {categories.map((parent) => {
          const expanded = open === parent.id
          const base = `/kategori/${encodeURIComponent(parent.id)}`
          const content = <><span className="category-icon"><DiscoveryIcon id={parent.id} size={20} /></span><span>{parent.label}</span></>

          return (
            <li key={parent.id} className="category-group">
              {parent.children.length === 0 ? (
                <Link className="category-trigger" id={`category-${parent.id}`} to={base}>{content}<ArrowRight size={18} aria-hidden="true" /></Link>
              ) : (
                <>
                  <button
                    type="button" className="category-trigger" id={`category-${parent.id}`}
                    aria-expanded={expanded} aria-controls={`children-${parent.id}`}
                    onClick={() => {
                      const next = expanded ? undefined : parent.id
                      setOpen(next)
                      onOpen(next)
                    }}
                  >
                    {content}
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                  <ul id={`children-${parent.id}`} className="category-children" hidden={!expanded}>
                    {parent.children.map((child) => (
                      <li key={child.id}>
                        <Link id={`child-${parent.id}-${child.id}`} to={`${base}/${encodeURIComponent(child.id)}`}>{child.label}</Link>
                      </li>
                    ))}
                    <li><Link id={`all-${parent.id}`} to={base}>Lihat semua {parent.label}<ArrowRight size={16} aria-hidden="true" /></Link></li>
                  </ul>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
