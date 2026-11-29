import { Link } from 'react-router'
import type { Category } from '../../../data/catalog'

export function CategoryContextNav({ parent, child, alternatives }: {
  parent: Category
  child?: Category['children'][number]
  alternatives: readonly Category[]
}) {
  const parentPath = `/kategori/${encodeURIComponent(parent.id)}`
  const destinations = [
    { id: parent.id, label: parent.label, path: parentPath, active: !child },
    ...parent.children.map((item) => ({
      id: item.id, label: item.label, path: `${parentPath}/${encodeURIComponent(item.id)}`, active: item.id === child?.id,
    })),
    ...alternatives.filter((item) => item.id !== parent.id).map((item) => ({
      id: item.id, label: item.label, path: `/kategori/${encodeURIComponent(item.id)}`, active: false,
    })),
  ]

  return (
    <nav className="category-context" aria-label="Kategori terkait">
      <ul>
        {destinations.map((item) => (
          <li key={item.path}>
            {item.active
              ? <span aria-current="page">{item.label}</span>
              : <Link id={`context-${item.id}`} to={item.path}>{item.label}</Link>}
          </li>
        ))}
      </ul>
    </nav>
  )
}
