import { createElement } from 'react'
import { Cable, Gamepad2, HardDrive, Laptop, Layers3 } from 'lucide-react'

const categoryIcons = new Map([
  ['laptop', Laptop],
  ['laptop-kerja', Laptop],
  ['laptop-gaming', Gamepad2],
  ['komponen-pc', HardDrive],
  ['aksesori', Cable],
  ['ssd', HardDrive],
  ['kabel-daya', Cable],
  ['dudukan-laptop', Layers3],
])

export function DiscoveryIcon({ id, size }: { id: string; size: number }) {
  return createElement(categoryIcons.get(id) ?? Layers3, { size, 'aria-hidden': true })
}
