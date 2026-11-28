import type { Page, TestInfo } from '@playwright/test'
import { expect, products, test } from './fixtures.ts'
import media from '../src/data/b1-product-media.json' with { type: 'json' }

const acer = products.find((product) => product.id === 'kg-acer-al14-44p-r1xh')!
const cable = products.find((product) => product.id === 'kg-datafast-kabel-power-laptop-1-8m')!
const noMatch = 'zzkg-unmatched-742'
const laptopList = products.filter((p) => p.category_id === 'laptop').map((p) => p.id).sort()
const relatedList = products.filter((p) => p.related_to_type_ids.some((type) => type === 'laptop')).map((p) => p.id).sort()
const categoryTitle = (page: Page) => page.getByRole('heading', { level: 1 })
const count = (page: Page) => page.locator('.results-header [role="status"]')
const input = (page: Page) => page.getByRole('searchbox', { name: 'Cari produk' })
const minimum = (page: Page) => page.getByLabel('Harga minimum (Rp)')
const maximum = (page: Page) => page.getByLabel('Harga maksimum (Rp)')
const brandSelect = (page: Page) => page.getByLabel('Merek', { exact: true })
const filterToggle = (page: Page) => page.getByRole('button', { name: 'Filter', exact: true })
const applyButton = (page: Page) => page.getByRole('button', { name: 'Terapkan filter' })
const cards = (page: Page) => page.locator('[data-product-id]')
const cardIds = (page: Page) => cards(page).evaluateAll((items) => items.map((item) => item.getAttribute('data-product-id')))
const productIllustrations = new Map(Object.entries(media.product_mapping))
const opening = [
  { label: 'search', url: '/search?q=laptop', ids: [...laptopList, ...relatedList] },
  { label: 'kategori', url: '/kategori/laptop', ids: laptopList },
]

async function checkResults(page: Page, ids: readonly string[]) {
  await expect(count(page)).toHaveText(`${ids.length} produk`)
  await expect(cards(page)).toHaveCount(ids.length)
  expect(await cardIds(page)).toEqual(ids)
}

async function checkMediaClasses(page: Page, ids: readonly string[]) {
  const classes = ids.map((id) => productIllustrations.get(id) ? 'B' : 'C')
  await expect.poll(() => cards(page).locator('[data-media-class]').evaluateAll((slots) =>
    slots.map((slot) => slot.getAttribute('data-media-class')))).toEqual(classes)
}

async function search(page: Page, keyword: string, method: 'Enter' | 'click' = 'Enter') {
  await input(page).fill(keyword)
  if (method === 'Enter') await input(page).press('Enter')
  else await page.getByRole('button', { name: 'Cari', exact: true }).click()
}

async function openFilters(page: Page) {
  const toggle = filterToggle(page)
  if (page.viewportSize()!.width < 1024 && await toggle.getAttribute('aria-expanded') === 'false') await toggle.click()
  await expect(minimum(page)).toBeVisible()
}

async function setFilters(page: Page, values: { min?: string; max?: string; brand?: string }) {
  await openFilters(page)
  if (values.min !== undefined) await minimum(page).fill(values.min)
  if (values.max !== undefined) await maximum(page).fill(values.max)
  if (values.brand !== undefined) await brandSelect(page).selectOption(values.brand)
  await applyButton(page).click()
}

async function checkViewport(page: Page) {
  const width = page.viewportSize()!.width
  const bounds = await page.evaluate(() => ({
    viewport: innerWidth,
    page: document.documentElement.scrollWidth,
  }))
  expect(bounds.viewport).toBe(width)
  expect(bounds.page).toBeLessThanOrEqual(width)
}

async function evidence(page: Page, testInfo: TestInfo, name: string) {
  await page.screenshot({ path: testInfo.outputPath(`${name}.png`), animations: 'disabled' })
}

test('AC-01/05/12/13 · Beranda menampilkan dua jalur dan promosi sekunder', async ({ page }, testInfo) => {
  await page.goto('/')
  await expect(categoryTitle(page)).toHaveText('Temukan produk komputer')
  await expect(input(page)).toBeInViewport()
  await expect(page.getByRole('button', { name: 'Laptop', exact: true })).toBeInViewport()
  const order = await page.locator('[role="search"], #category-title, #promo-title, #store-title').evaluateAll((nodes) =>
    nodes.map((node) => node.id || node.getAttribute('role')))
  expect(order).toEqual(['search', 'category-title', 'promo-title', 'store-title'])
  await checkViewport(page)
  for (const target of [input(page), page.getByRole('button', { name: 'Cari', exact: true }), page.getByRole('button', { name: 'Laptop', exact: true })]) {
    const box = await target.boundingBox()
    expect(box!.height).toBeGreaterThanOrEqual(44)
    expect(box!.width).toBeGreaterThanOrEqual(44)
  }

  await evidence(page, testInfo, 'beranda')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Lewati ke konten' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'KlikGalaxy — Beranda' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(input(page)).toBeFocused()
  expect(await input(page).evaluate((el) => getComputedStyle(el).outlineWidth)).toBe('2px')
  await page.keyboard.press('Shift+Tab')
  await expect(page.getByRole('link', { name: 'KlikGalaxy — Beranda' })).toBeFocused()
})

test('AC-02/10 · Enter dan Cari memberi hasil serta prioritas yang sama', async ({ page }, testInfo) => {
  const cases = [
    { query: 'laptop', ids: [...laptopList, ...relatedList] },
    { query: 'notebook', ids: [...laptopList, ...relatedList] },
    { query: acer.model!, ids: [acer.id] },
    { query: acer.name, ids: [acer.id] },
  ]
  for (const { query, ids } of cases) {
    for (const method of ['Enter', 'click'] as const) {
      await page.goto('/')
      await search(page, `  ${query}  `, method)
      await expect(categoryTitle(page)).toHaveText(`Hasil pencarian: “${query}”`)
      await expect(categoryTitle(page)).toBeFocused()
      await expect(input(page)).toHaveValue(query)
      await checkResults(page, ids)
      await expect(page.getByText('Produk terkait', { exact: true })).toHaveCount(ids.length === 57 ? 6 : 0)
    }
  }
  await search(page, cable.name)
  await checkResults(page, [cable.id])
  await expect(page.getByText('Produk terkait', { exact: true })).toHaveCount(0)
  await search(page, 'laptop')
  await checkMediaClasses(page, [...laptopList, ...relatedList])
  await expect(cards(page).filter({ hasText: 'Harga simulasi' })).toHaveCount(57)
  const card = cards(page).filter({ hasText: acer.model! }).first()
  await expect(card.getByRole('heading')).toHaveText(acer.name)
  await expect(card.getByText('Rp10.499.000')).toBeVisible()
  await expect(card.getByText('Rp11.999.000')).toHaveCount(0)
  await expect(card.getByText('Ilustrasi produk')).toBeVisible()
  await expect(card.locator('.product-image img')).toHaveAttribute('alt', '')
  await checkViewport(page)
  await evidence(page, testInfo, 'hasil-pencarian')
})

test('AC-03/12/13 · Validasi kata kunci dan pemulihan hasil kosong', async ({ page }, testInfo) => {
  await page.goto('/')
  await search(page, '   ')
  await expect(input(page)).toBeFocused()
  await expect(input(page)).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByRole('alert')).toHaveText('Masukkan kata kunci untuk mencari produk.')
  await search(page, noMatch, 'click')
  await checkResults(page, [])
  await expect(page.getByRole('heading', { name: `Tidak ada produk untuk ‘${noMatch}’.` })).toBeVisible()
  await expect(filterToggle(page)).toBeHidden()
  await expect(minimum(page)).toBeHidden()
  await evidence(page, testInfo, 'pencarian-kosong')
  await page.getByRole('button', { name: 'Ubah kata kunci' }).press('Enter')
  await expect(input(page)).toBeFocused()
  expect(await input(page).evaluate(() => window.getSelection()?.toString())).toBe(noMatch)
  await search(page, acer.model!)
  await checkResults(page, [acer.id])
  await page.goto('/search?q=laptop&brand=acer')
  const url = page.url()
  await search(page, '   ')
  await expect(count(page)).toHaveText('6 produk')
  await expect(page.getByRole('button', { name: /Hapus filter merek/ })).toBeVisible()
  await expect(page).toHaveURL(url)
  await search(page, acer.model!)
  await checkResults(page, [acer.id])
  await expect(page).not.toHaveURL(/brand=/)
})

test('AC-01/04/10/11/12/13 · Induk dan subkategori sesuai registry', async ({ page }, testInfo) => {
  const paths = [
    { parent: 'Laptop', child: 'Laptop Kerja', parentId: 'laptop', childId: 'laptop-kerja', length: 27 },
    { parent: 'Laptop', child: 'Laptop Gaming', parentId: 'laptop', childId: 'laptop-gaming', length: 24 },
    { parent: 'Laptop', child: '', parentId: 'laptop', childId: '', length: 51 },
    { parent: 'Aksesori', child: 'Kabel Daya', parentId: 'aksesori', childId: 'kabel-daya', length: 20 },
    { parent: 'Aksesori', child: 'Dudukan Laptop', parentId: 'aksesori', childId: 'dudukan-laptop', length: 3 },
    { parent: 'Aksesori', child: '', parentId: 'aksesori', childId: '', length: 23 },
    { parent: 'Komponen PC', child: 'SSD', parentId: 'komponen-pc', childId: 'ssd', length: 26 },
  ]
  await page.goto('/')
  for (const path of paths) {
    await expect(input(page)).toHaveValue('')
    const group = page.getByRole('button', { name: path.parent, exact: true })
    await group.press('Space')
    await expect(group).toBeFocused()
    await expect(group).toHaveAttribute('aria-expanded', 'true')
    const link = page.getByRole('navigation', { name: 'Jelajahi kategori' })
      .getByRole('link', { name: path.child || `Lihat semua ${path.parent}`, exact: true })
    await link.press('Enter')
    await expect(categoryTitle(page)).toBeFocused()
    await expect(categoryTitle(page)).toHaveText(`Kategori: ${path.parent}${path.child ? ` / ${path.child}` : ''}`)
    const ids = products.filter((p) => p.category_id === path.parentId && (!path.childId || p.subcategory_id === path.childId))
      .map((p) => p.id).sort()
    expect(ids).toHaveLength(path.length)
    await checkResults(page, ids)
    await checkMediaClasses(page, ids)
    await checkViewport(page)
    if (path.childId === 'laptop-kerja') await evidence(page, testInfo, 'kategori-laptop-kerja')
    await page.getByRole('link', { name: 'Kembali ke Beranda' }).press('Enter')
    await expect(categoryTitle(page)).toHaveText('Temukan produk komputer')
    await expect(group).toHaveAttribute('aria-expanded', 'false')
  }
  await page.getByRole('button', { name: 'Laptop', exact: true }).click()
  await page.getByRole('button', { name: 'Aksesori', exact: true }).click()
  await expect(page.getByRole('navigation', { name: 'Jelajahi kategori' })
    .getByRole('link', { name: 'Laptop Kerja', exact: true })).toBeHidden()
})

for (const { label, url, ids } of opening) {
  test(`AC-06–10/12/13 · Kombinasi harga dan merek, invalid, reset, pemulihan (${label})`, async ({ page }, testInfo) => {
    await page.goto(url)
    const isMobile = page.viewportSize()!.width < 1024
    const oracle = (min: number, max: number, brand?: string) => {
      const allowed = new Set(products.filter((p) => p.price_idr >= min && p.price_idr <= max && (!brand || p.brand_id === brand)).map((p) => p.id))
      return ids.filter((id) => allowed.has(id))
    }
    const originalTitle = await categoryTitle(page).textContent()
    await expect(minimum(page)).toBeVisible({ visible: !isMobile })
    await setFilters(page, { min: '10499000', max: '10499000' })
    await checkResults(page, [acer.id])
    await expect(page.getByRole('button', { name: /Hapus filter harga/ })).toContainText('Rp10.499.000')
    await expect(isMobile ? filterToggle(page) : applyButton(page)).toBeFocused()

    await setFilters(page, { min: '', max: '', brand: 'acer' })
    await checkResults(page, oracle(0, Infinity, 'acer'))
    await setFilters(page, { min: '9000000', max: '12000000' })
    await checkResults(page, oracle(9000000, 12000000, 'acer'))
    await expect(count(page)).toHaveText('2 produk')
    await setFilters(page, { brand: '' })
    await checkResults(page, oracle(9000000, 12000000))
    await expect(count(page)).toHaveText('11 produk')
    await setFilters(page, { brand: 'asus' })
    await checkResults(page, oracle(9000000, 12000000, 'asus'))
    await expect(count(page)).toHaveText('4 produk')
    await page.getByRole('button', { name: /Hapus filter harga/ }).click()
    await expect(page.getByRole('button', { name: /Hapus filter merek/ })).toBeFocused()
    await checkResults(page, oracle(0, Infinity, 'asus'))
    await expect(count(page)).toHaveText('14 produk')

    await setFilters(page, { min: '1', max: '10000', brand: 'acer' })
    await checkResults(page, [])
    await expect(page.getByRole('heading', { name: 'Tidak ada produk yang cocok dengan filter aktif.' })).toBeVisible()
    await checkViewport(page)
    await evidence(page, testInfo, `${label}-filter-kosong`)
    await page.getByRole('button', { name: 'Ubah filter', exact: true }).press('Enter')
    await expect(minimum(page)).toBeFocused()
    await minimum(page).fill('10499000')
    await maximum(page).fill('10499000')
    await maximum(page).press('Enter')
    await checkResults(page, [acer.id])

    const appliedUrl = page.url()
    for (const bad of ['10499001', '-1', '10.499.000', '1e6', '9007199254740992']) {
      await setFilters(page, { min: bad })
      await expect(minimum(page)).toBeFocused()
      await expect(minimum(page)).toHaveAttribute('aria-invalid', 'true')
      await expect(page.getByRole('alert')).toContainText(bad === '10499001'
        ? 'Harga minimum tidak boleh melebihi harga maksimum.'
        : 'Masukkan harga dalam Rupiah tanpa titik atau koma.')
      await expect(page).toHaveURL(appliedUrl)
      await checkResults(page, [acer.id])
    }
    await evidence(page, testInfo, `${label}-harga-invalid`)
    await setFilters(page, { min: '10499000' })
    await expect(page.getByRole('alert')).toHaveCount(0)
    await expect(cards(page).getByRole('heading', { level: 3 })).toHaveText(acer.name)
    await expect(cards(page).getByText('Rp10.499.000')).toBeVisible()
    await expect(cards(page).getByText('Harga simulasi')).toBeVisible()
    await evidence(page, testInfo, `${label}-filter-aktif`)

    await setFilters(page, { min: '1', max: '10000' })
    await page.getByRole('button', { name: /Hapus filter merek/ }).click()
    await expect(page.getByRole('button', { name: /Hapus filter harga/ })).toBeFocused()
    await checkResults(page, [])
    await page.locator('#reset-empty').press('Enter')
    await expect(isMobile ? filterToggle(page) : page.getByRole('heading', { name: 'Filter produk' })).toBeFocused()
    await checkResults(page, ids)
    await expect(page).not.toHaveURL(/[?&](brand|min|max)=/)
    await expect(categoryTitle(page)).toHaveText(originalTitle!)

    await setFilters(page, { min: '10499000' })
    await checkResults(page, oracle(10499000, Infinity))
    await expect(count(page)).toHaveText('34 produk')
    await setFilters(page, { min: '', max: '10499000' })
    await checkResults(page, oracle(0, 10499000))
    await setFilters(page, { max: '0' })
    await expect(page).toHaveURL(/max=0/)
    await checkResults(page, [])
  })
}

test('AC-11 · Back, Forward, refresh, snapshot Beranda dan penyimpanan diblokir', async ({ page }) => {
  await page.addInitScript(() => {
    for (const key of ['localStorage', 'sessionStorage']) {
      Object.defineProperty(window, key, { get() { throw new Error(`Unexpected ${key} access`) } })
    }
  })
  await page.goto('/')
  await input(page).fill('laptop')
  const group = page.getByRole('button', { name: 'Laptop', exact: true })
  await group.click()
  const child = page.getByRole('navigation', { name: 'Jelajahi kategori' })
    .getByRole('link', { name: 'Laptop Kerja', exact: true })
  await child.click()
  await page.goBack()
  await expect(child).toBeFocused()
  await expect(group).toHaveAttribute('aria-expanded', 'true')
  await expect(input(page)).toHaveValue('laptop')

  await input(page).press('Enter')
  await expect(categoryTitle(page)).toHaveText('Hasil pencarian: “laptop”')
  await setFilters(page, { max: '10499000', brand: 'acer' })
  await expect(count(page)).toHaveText('4 produk')
  const filtered = page.url()
  await openFilters(page)
  await maximum(page).fill('5')
  await search(page, 'laptop', 'click')
  await expect(page).toHaveURL(filtered)
  await expect(maximum(page)).toHaveValue('10499000')
  await expect(page.getByRole('button', { name: 'Cari', exact: true })).toBeFocused()

  await search(page, acer.model!, 'click')
  await checkResults(page, [acer.id])
  await expect(page).not.toHaveURL(/brand=/)
  await page.goBack()
  await expect(page).toHaveURL(filtered)
  await expect(count(page)).toHaveText('4 produk')
  await expect(page.getByRole('button', { name: 'Cari', exact: true })).toBeFocused()
  await page.goForward()
  await checkResults(page, [acer.id])
  await page.goBack()
  await page.reload()
  await expect(page).toHaveURL(filtered)
  await expect(count(page)).toHaveText('4 produk')
  await expect(page.locator('#remove-brand')).toContainText('Acer')

  await page.goto('/kategori/laptop')
  await setFilters(page, { max: '10499000', brand: 'acer' })
  await expect(count(page)).toHaveText('4 produk')
  const categoryUrl = page.url()
  await page.getByRole('link', { name: 'Kembali ke Beranda' }).click()
  await expect(input(page)).toHaveValue('')
  await expect(group).toHaveAttribute('aria-expanded', 'false')
  await page.goBack()
  await expect(page).toHaveURL(categoryUrl)
  await expect(count(page)).toHaveText('4 produk')
  await expect(page.getByRole('link', { name: 'Kembali ke Beranda' })).toBeFocused()

  await page.evaluate(() => window.scrollTo(0, 300))
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(300)
  await page.goForward()
  await expect(categoryTitle(page)).toHaveText('Temukan produk komputer')
  await page.goBack()
  await expect(page).toHaveURL(categoryUrl)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(300)
})

test('INT-13 · URL invalid pulih pada template yang tersedia', async ({ page }) => {
  await page.goto('/kategori/laptop?min=1&max=10000&brand=bukan-merek')
  await expect(page).toHaveURL(/\/kategori\/laptop$/)
  await expect(page.getByText('Filter dari tautan tidak dapat diterapkan.')).toBeVisible()
  await checkResults(page, laptopList)
  await page.goto('/kategori/laptop/ssd')
  await expect(page.getByRole('heading', { name: 'Kategori tidak ditemukan.' })).toBeVisible()
  await checkResults(page, [])
  await page.goto('/search?q=%20&min=3')
  await expect(page.getByRole('heading', { name: 'Pencarian belum memiliki kata kunci.' })).toBeVisible()
  await expect(page).not.toHaveURL(/min=/)
  await search(page, acer.model!)
  await checkResults(page, [acer.id])
})

test('AC-12/13 · Breakpoint mempertahankan draft, fokus dan preferensi motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/kategori/laptop')
  await minimum(page).fill('9000000')
  await expect(minimum(page)).toBeFocused()
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(filterToggle(page)).toBeFocused()
  await expect(filterToggle(page)).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Space')
  await expect(filterToggle(page)).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(minimum(page)).toBeFocused()
  await expect(minimum(page)).toHaveValue('9000000')
  await page.keyboard.press('Shift+Tab')
  await expect(filterToggle(page)).toBeFocused()
  await page.setViewportSize({ width: 1440, height: 900 })
  await expect(minimum(page)).toBeFocused()
  await expect(minimum(page)).toHaveValue('9000000')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await applyButton(page).evaluate((el) => getComputedStyle(el).transitionDuration)).toBe('0s')
})
