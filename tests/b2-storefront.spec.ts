import registry from '../shared-data/categories.json' with { type: 'json' }
import { expect, products, test } from './fixtures.ts'

test('B2-AC-01/04 · Search ringkas dan navigasi kategori global pada ketiga template', async ({ page }) => {
  for (const path of ['/', '/search?q=laptop', '/kategori/laptop/laptop-gaming']) {
    await page.goto(path)
    const header = page.getByRole('banner')
    const search = header.getByRole('searchbox', { name: 'Cari produk' })
    await expect(search).toHaveAttribute('placeholder', 'Cari nama, merek, atau model')
    await expect(search).toHaveAccessibleDescription('Masukkan nama, merek, atau model produk.')
    await expect(header).not.toContainText('Prototipe akademik')
    await expect(page.getByRole('contentinfo').getByText('Prototipe akademik', { exact: true })).toBeVisible()

    const menu = header.locator('#header-categories')
    if (path === '/') {
      await expect(menu).toHaveCount(0)
      continue
    }
    await menu.press('Enter')
    const parent = header.getByRole('link', { name: 'Aksesori', exact: true })
    await expect(parent).toBeVisible()
    await parent.press('Enter')
    await expect(page).toHaveURL(/\/kategori\/aksesori$/)
    await page.goBack()
    await expect(parent).toBeFocused()
    await parent.press('Escape')
    await expect(menu).toBeFocused()
    await expect(parent).toBeHidden()
  }
})

test('B2-AC-02/05/06 · karya kategori lokal, editorial, dan dua rak dari katalog Frozen', async ({ page }) => {
  await page.goto('/')
  const discovery = page.getByRole('navigation', { name: 'Jelajahi kategori' })
  for (const parent of registry.categories) {
    const count = products.filter((product) => product.category_id === parent.id).length
    const toggle = discovery.getByRole('button', { name: parent.label, exact: true })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(toggle).toHaveAccessibleDescription(`${count} produk`)
    await expect(toggle.locator('img')).toHaveAttribute('alt', '')
    await expect.poll(() => toggle.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  }

  const editorials = page.getByRole('region', { name: 'Sorotan promosi' })
  await expect(editorials.getByText('Simulasi promosi', { exact: true })).toBeVisible()
  for (const [name, path] of [
    ['Jelajahi laptop kerja', '/kategori/laptop/laptop-kerja'],
    ['Lihat laptop gaming', '/kategori/laptop/laptop-gaming'],
    ['Lihat SSD', '/kategori/komponen-pc/ssd'],
  ]) await expect(editorials.getByRole('link', { name })).toHaveAttribute('href', path)

  await expect(page.locator('.product-shelf')).toHaveCount(2)
  for (const [label, id] of [['Laptop Kerja', 'laptop-kerja'], ['Laptop Gaming', 'laptop-gaming']]) {
    const shelf = page.getByRole('region', { name: label, exact: true })
    const cards = shelf.locator('[data-product-id]')
    const expected = products.filter((product) => product.category_id === 'laptop' && product.subcategory_id === id)
      .map((product) => product.id).sort().slice(0, 4)
    await expect(cards).toHaveCount(4)
    expect(await cards.evaluateAll((items) => items.map((card) => card.getAttribute('data-product-id')))).toEqual(expected)
    for (const productId of expected) {
      const product = products.find(({ id }) => id === productId)!
      const card = shelf.locator(`[data-product-id="${productId}"]`)
      await expect(card.getByRole('heading', { name: product.name, exact: true })).toBeVisible()
      await expect(card.locator('.price-display > span')).toHaveText(`Rp${product.price_idr.toLocaleString('id-ID')}`)
      await expect(card.getByText('Harga simulasi')).toBeVisible()
    }
    const link = shelf.getByRole('link', { name: `Lihat semua ${label}` })
    await link.press('Enter')
    await expect(page).toHaveURL(new RegExp(`/kategori/laptop/${id}$`))
    await page.goBack()
    await expect(link).toBeFocused()
  }
})
