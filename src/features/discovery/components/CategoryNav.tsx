import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import type { Category } from '../../../data/catalog'
import media from '../../../data/b2-storefront-media.json'
import { DiscoveryIcon } from './categoryIcons'

const categoryArtwork = new Map([
  ['laptop', media.assets.laptop],
  ['komponen-pc', media.assets.ssd],
  ['aksesori', media.assets.accessories],
])

export function CategoryNav({ groups, initialOpen, onOpen }: {
  groups: readonly { parent: Category; count: number }[]
  initialOpen?: string
  onOpen: (id: string | undefined) => void
}) {
  const [open, setOpen] = useState(initialOpen)

  return (
    <nav className="category-panel" aria-labelledby="page-title">
      <div className="section-heading">
        <h1 id="page-title" tabIndex={-1}>Jelajahi kategori</h1>
        <p>{groups.reduce((total, group) => total + group.count, 0)} produk · {groups.length} kategori utama</p>
      </div>
      <ul className="category-groups">
        {groups.map(({ parent, count }) => {
          const expanded = open === parent.id
          const base = `/kategori/${encodeURIComponent(parent.id)}`
          const artwork = categoryArtwork.get(parent.id)
          const nameId = `category-name-${parent.id}`
          const countId = `category-count-${parent.id}`
          const content = <>
            <span className="category-art">
              {artwork ? <img src={artwork.path} width={artwork.width} height={artwork.height} alt="" />
                : <DiscoveryIcon id={parent.id} size={32} />}
            </span>
            <span className="category-name"><strong id={nameId}>{parent.label}</strong><small id={countId}>{count} produk</small></span>
          </>

          return (
            <li key={parent.id} className="category-group" data-expanded={expanded}>
              {parent.children.length === 0 ? (
                <Link className="category-trigger" id={`category-${parent.id}`} to={base}
                  aria-labelledby={nameId} aria-describedby={countId}>{content}<ArrowRight size={18} aria-hidden="true" /></Link>
              ) : (
                <>
                  <button
                    type="button" className="category-trigger" id={`category-${parent.id}`}
                    aria-labelledby={nameId} aria-describedby={countId}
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
                        <Link id={`child-${parent.id}-${child.id}`} to={`${base}/${encodeURIComponent(child.id)}`}>
                          <DiscoveryIcon id={child.id} size={18} /> {child.label}
                          <ArrowRight size={16} className="category-arrow" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                    <li><Link id={`all-${parent.id}`} to={base}>Lihat semua {parent.label}
                      <ArrowRight size={16} className="category-arrow" aria-hidden="true" />
                    </Link></li>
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
