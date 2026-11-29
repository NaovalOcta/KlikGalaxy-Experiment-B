import { createElement } from 'react'
import { Cable, HardDrive, Laptop, Layers3 } from 'lucide-react'

const categoryIcons = new Map([
  ['laptop', Laptop],
  ['komponen-pc', HardDrive],
  ['aksesori', Cable],
  ['ssd', HardDrive],
  ['kabel-daya', Cable],
  ['dudukan-laptop', Layers3],
])

export function DiscoveryIcon({ id, size }: { id: string; size: number }) {
  return createElement(categoryIcons.get(id) ?? Layers3, { size, 'aria-hidden': true })
}
