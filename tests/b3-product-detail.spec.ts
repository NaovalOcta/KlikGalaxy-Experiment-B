import { test, expect, products, mountBuild } from './fixtures.ts'
import manifest from '../src/data/b1-product-media.json' with { type: 'json' }

const acer = products.find(({ id }) => id === 'kg-acer-al14-44p-r1xh')!
type BrowserProduct = { id: string; name: string; model: string | null; product_type_id: string; price_idr: number; specifications: Readonly<Record<string, unknown>> }
const frozenProducts: readonly BrowserProduct[] = products
const productMediaMap: Readonly<Record<string, string | null>> = manifest.product_mapping
const mediaAssets: Readonly<Record<string, { path: string }>> = manifest.assets
const summaryPriority: Readonly<Record<string, readonly string[]>> = {
  laptop: ['processor', 'memory', 'storage', 'display', 'graphics'],
  ssd: ['capacity', 'interface', 'form_factor', 'performance'],
  'kabel-daya': ['connector', 'length', 'power', 'compatibility', 'material'],
  'dudukan-laptop': ['compatibility', 'feature', 'material'],
}

function meaningfulValues(value: unknown): string[] {
  if (typeof value === 'string') return value.trim() ? [value.trim()] : []
  if (Array.isArray(value)) return value.flatMap(meaningfulValues)
  return []
}

test.describe('B3 Product Detail initial contract', () => {
  test('B3-QA-11 · direct detail entry renders exact identity, price, breadcrumb, specifications, and shared shell', async ({ page }) => {
    await page.goto(`/produk/${acer.id}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(acer.name)
    await expect(page.locator('.product-identity')).toContainText('Acer')
    await expect(page.locator('.product-identity')).toContainText('AL14-44P-R1XH')
    await expect(page.getByText('Rp10.499.000', { exact: true })).toBeVisible()
    await expect(page.locator('.product-detail-price').getByText('Harga simulasi', { exact: true })).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Laptop Kerja' }))
      .toHaveAttribute('href', '/kategori/laptop/laptop-kerja')
    await expect(page.getByRole('heading', { name: 'Spesifikasi lengkap' })).toBeVisible()
    await expect(page.getByText('1x USB 3.2 Gen 1', { exact: true })).toBeVisible()
    await expect(page.getByRole('banner')).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
  })

  test('B3-QA-13 · unknown product has recovery actions and no stale product identity', async ({ page }) => {
    await page.goto(`/produk/${acer.id}`)
    await page.goto('/produk/product-does-not-exist')
    await expect(page.getByRole('heading', { name: 'Produk tidak ditemukan' })).toBeVisible()
    await expect(page.getByRole('main').getByRole('link', { name: 'Beranda', exact: true })).toBeVisible()
    await expect(page.getByRole('main').getByRole('link', { name: /Cari produk/ })).toBeVisible()
    await expect(page.getByRole('heading', { name: acer.name })).toHaveCount(0)
  })

  test('B3-QA-02/22 · homepage shelf exposes one keyboard-accessible product link and return restores its card', async ({ page }) => {
    await page.goto('/')
    const card = page.locator(`.product-card[data-product-id="${acer.id}"]`)
    const link = card.getByRole('link')
    await expect(link).toHaveCount(1)
    await expect(link).toHaveAttribute('href', `/produk/${acer.id}`)
    await expect(link).toHaveAccessibleName(new RegExp(acer.name))
    await link.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(acer.name)
    await page.getByRole('button', { name: 'Kembali ke Beranda' }).click()
    await expect(page).toHaveURL('/')
    await expect(card).toBeVisible()
    await expect(card.getByRole('link')).toBeFocused()
  })

  test('B3-QA-06 · filtered Search preserves the applied URL and returns to the activated product', async ({ page }) => {
    await page.goto('/search?q=laptop&min=10000000&max=10499000&brand=acer')
    const link = page.locator(`.product-card[data-product-id="${acer.id}"]`).getByRole('link')
    await expect(link).toHaveCount(1)
    await link.click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(acer.name)
    await page.getByRole('button', { name: 'Kembali ke hasil pencarian' }).click()
    await expect(page).toHaveURL(/\/search\?q=laptop&min=10000000&max=10499000&brand=acer/)
    await expect(page.getByRole('status')).toHaveText('1 produk')
    await expect(page.locator(`.product-card[data-product-id="${acer.id}"]`).getByRole('link')).toBeFocused()
  })
})

test.describe('B3 Product Detail coverage matrix', () => {
  test('B3-QA-01 · all 100 Frozen IDs open their own exact direct detail route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'The exhaustive route sweep runs once on desktop.')
    test.setTimeout(120_000)
    for (const product of frozenProducts) {
      await page.goto(`/produk/${product.id}`, { waitUntil: 'domcontentloaded' })
      await expect(page.locator('.product-overview h1')).toHaveText(product.name)
      await expect(page.locator('.product-detail-price > span')).toHaveText(`Rp${product.price_idr.toLocaleString('id-ID')}`)
      await expect(page).toHaveTitle(`${product.name} | KlikGalaxy`)
      await expect(page.locator('.product-overview .product-image')).toHaveAttribute('data-media-class', /^(B|C)$/)
      const expectedSummary = (summaryPriority[product.product_type_id] ?? [])
        .flatMap((key) => {
          const values = meaningfulValues(product.specifications[key])
          return values.length ? [values.join(', ')] : []
        }).slice(0, 4)
      expect(await page.locator('.key-specification dd').allTextContents()).toEqual(expectedSummary)
      const expectedDetails = Object.values(product.specifications).flatMap(meaningfulValues).sort()
      const actualDetails = await page.locator('.detailed-specification-row dd').evaluateAll((rows) => rows.flatMap((row) => {
        const items = [...row.querySelectorAll('li')].map((item) => item.textContent?.trim() ?? '')
        return items.length ? items : [row.textContent?.trim() ?? '']
      }).filter(Boolean).sort())
      expect(actualDetails).toEqual(expectedDetails)
    }
  })

  test('B3-QA-03 · direct Search result card opens its exact product', async ({ page }) => {
    await page.goto(`/search?q=${encodeURIComponent(acer.model!)}`)
    const link = page.locator(`.product-card[data-product-id="${acer.id}"]`).getByRole('link')
    await expect(link).toHaveCount(1)
    await link.click()
    await expect(page.locator('.product-overview h1')).toHaveText(acer.name)
    await expect(page.getByRole('button', { name: 'Kembali ke hasil pencarian' })).toBeVisible()
  })

  test('B3-QA-04 · a related Search result remains a single correct product link', async ({ page }) => {
    await page.goto('/search?q=laptop')
    const relatedCard = page.locator('.product-card').filter({ has: page.getByText('Produk terkait', { exact: true }) }).first()
    const id = await relatedCard.getAttribute('data-product-id')
    const product = products.find((item) => item.id === id)!
    await relatedCard.getByRole('link').click()
    await expect(page.locator('.product-overview h1')).toHaveText(product.name)
    await expect(page.getByRole('button', { name: 'Kembali ke hasil pencarian' })).toBeVisible()
  })

  test('B3-QA-05 · parent and child category cards open the correct product and preserve taxonomy', async ({ page }) => {
    for (const route of ['/kategori/laptop', '/kategori/laptop/laptop-kerja']) {
      await page.goto(route)
      const card = page.locator('.product-card').first()
      const id = await card.getAttribute('data-product-id')
      const product = products.find((item) => item.id === id)!
      await card.getByRole('link').click()
      await expect(page.locator('.product-overview h1')).toHaveText(product.name)
      const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
      await expect(breadcrumb.getByRole('link', { name: 'Laptop', exact: true })).toHaveAttribute('href', '/kategori/laptop')
      await expect(breadcrumb.getByRole('link', { name: 'Laptop Kerja', exact: true })).toHaveAttribute('href', '/kategori/laptop/laptop-kerja')
    }
  })

  test('B3-QA-07 · a scrolled listing restores its exact position and activated card focus', async ({ page }) => {
    await page.goto('/kategori/laptop')
    const link = page.locator('.product-card').nth(28).getByRole('link')
    await link.scrollIntoViewIfNeeded()
    const originScroll = await page.evaluate(() => window.scrollY)
    const productName = await link.locator('h3').innerText()
    const focusId = await link.getAttribute('id')
    await link.click()
    await expect(page.locator('.product-overview h1')).toHaveText(productName)
    await page.getByRole('button', { name: 'Kembali ke daftar kategori' }).click()
    await expect(page).toHaveURL('/kategori/laptop')
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(originScroll - 8)
    await expect(page.locator(`#${focusId}`)).toBeFocused()
  })

  test('B3-QA-08 · Homepage detail return restores the homepage entry', async ({ page }) => {
    await page.goto('/')
    const link = page.locator('.product-card').first().getByRole('link')
    const id = await link.getAttribute('href')
    await link.click()
    await expect(page).toHaveURL(id!)
    await page.getByRole('button', { name: 'Kembali ke Beranda' }).click()
    await expect(page).toHaveURL('/')
  })

  test('B3-QA-09 · Similar Product navigation shows the previous exact product and returns', async ({ page }) => {
    await page.goto(`/produk/${acer.id}`)
    const next = page.locator('.similar-products .product-card').first()
    const nextName = await next.locator('h3').innerText()
    await next.getByRole('link').click()
    await expect(page.locator('.product-overview h1')).toHaveText(nextName)
    await expect(page.getByRole('button', { name: 'Kembali ke produk sebelumnya' })).toBeVisible()
    await page.getByRole('button', { name: 'Kembali ke produk sebelumnya' }).click()
    await expect(page.locator('.product-overview h1')).toHaveText(acer.name)
  })

  test('B3-QA-10 · native Back and Forward traverse discovery and product entries', async ({ page }) => {
    await page.goto(`/search?q=${encodeURIComponent(acer.model!)}`)
    await page.locator(`.product-card[data-product-id="${acer.id}"] a`).click()
    await page.goBack()
    await expect(page).toHaveURL(new RegExp(`/search\\?q=${acer.model}`))
    await expect(page.locator('.product-card[data-product-id="' + acer.id + '"]')).toBeVisible()
    await page.goForward()
    await expect(page.locator('.product-overview h1')).toHaveText(acer.name)
  })

  test('B3-QA-11 · direct entry and reload use a safe category fallback without origin state', async ({ page }) => {
    await page.goto(`/produk/${acer.id}`)
    await expect(page.getByRole('link', { name: 'Kembali ke kategori' })).toHaveAttribute('href', '/kategori/laptop/laptop-kerja')
    await page.reload()
    await expect(page.locator('.product-overview h1')).toHaveText(acer.name)
    await expect(page.getByRole('link', { name: 'Kembali ke kategori' })).toBeVisible()
  })

  test('B3-QA-12 · a new-tab URL has no trusted in-memory origin and uses the category fallback', async ({ page, context, baseURL }) => {
    await page.goto('/')
    const href = await page.locator(`.product-card[data-product-id="${acer.id}"] a`).getAttribute('href')
    const newPage = await context.newPage()
    const errors: string[] = []
    newPage.on('pageerror', (error) => errors.push(error.message))
    await mountBuild(newPage, baseURL!, process.env.KLIKGALAXY_BUILD_DIR ?? 'dist')
    await newPage.goto(href!, { waitUntil: 'domcontentloaded' })
    await expect(newPage.locator('.product-overview h1')).toHaveText(acer.name)
    await expect(newPage.getByRole('link', { name: 'Kembali ke kategori' })).toBeVisible()
    expect(errors).toEqual([])
    await newPage.close()
  })

  test('B3-QA-14/15/16 · four product types retain all meaningful detail values and valid summaries', async ({ page }) => {
    const representatives = ['laptop', 'ssd', 'kabel-daya', 'dudukan-laptop'].map((type) =>
      frozenProducts.find((product) => product.product_type_id === type)!)
    for (const product of representatives) {
      await page.goto(`/produk/${product.id}`, { waitUntil: 'domcontentloaded' })
      await expect(page.locator('.product-overview h1')).toHaveText(product.name)
      await expect(page.locator('.key-specification')).toHaveCount(Math.min(4,
        Object.keys(product.specifications).filter((key) => {
          const value = (product.specifications as Readonly<Record<string, unknown>>)[key]
          return typeof value === 'string' ? !!value.trim() : Array.isArray(value) && value.length > 0
        }).length))
      const expectedRows = Object.values(product.specifications).filter((value) =>
        typeof value === 'string' ? !!value.trim() : Array.isArray(value) && value.some((item) => typeof item === 'string' && !!item.trim())).length
      await expect(page.locator('.detailed-specification-row')).toHaveCount(expectedRows)
      await expect(page.locator('.product-detail-price')).toContainText('Harga simulasi')
      const mediaClass = productMediaMap[product.id] ? 'B' : 'C'
      await expect(page.locator('.product-overview .product-image')).toHaveAttribute('data-media-class', mediaClass)
    }
  })

  test('B3-QA-19 · breadcrumb ancestor links point to Homepage, parent, and child listings', async ({ page }) => {
    await page.goto(`/produk/${acer.id}`)
    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
    await expect(breadcrumb.getByRole('link', { name: 'Beranda' })).toHaveAttribute('href', '/')
    await expect(breadcrumb.getByRole('link', { name: 'Laptop', exact: true })).toHaveAttribute('href', '/kategori/laptop')
    await expect(breadcrumb.getByRole('link', { name: 'Laptop Kerja' })).toHaveAttribute('href', '/kategori/laptop/laptop-kerja')
    await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText('Detail Produk')
  })

  test('B3-QA-20 · Search and category navigation work without carrying old filters from detail', async ({ page }) => {
    await page.goto('/produk/' + acer.id)
    await page.getByRole('searchbox', { name: 'Cari produk' }).fill('ssd')
    await page.getByRole('button', { name: 'Cari' }).click()
    await expect(page).toHaveURL('/search?q=ssd')
    await page.goto('/produk/' + acer.id)
    await page.getByRole('navigation', { name: 'Navigasi utama' }).getByText('Kategori').click()
    await page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', { name: 'Komponen PC' }).click()
    await expect(page).toHaveURL('/kategori/komponen-pc')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Komponen PC')
  })

  test('B3-QA-21 · representative illustrations disclose their class and failed media falls back safely', async ({ page }) => {
    const key = productMediaMap[acer.id]
    const assetPath = mediaAssets[key!].path
    await page.goto(`/produk/${acer.id}`)
    await expect(page.locator('.product-detail-image')).toHaveAttribute('data-media-class', 'B')
    await expect(page.locator('.product-detail-image .media-disclosure')).toHaveText('Ilustrasi produk')
    await page.route(`**${assetPath}`, (route) => route.abort())
    await page.goto(`/produk/${acer.id}`)
    await expect(page.locator('.product-detail-image')).toHaveAttribute('data-media-class', 'C')
    await expect(page.locator('.product-detail-image .image-placeholder')).toHaveText('Gambar tidak tersedia')
    await expect(page.locator('.product-detail-image .media-disclosure')).toHaveCount(0)
    await page.unroute(`**${assetPath}`)
    const fallback = frozenProducts.find((product) => productMediaMap[product.id] === null)!
    await page.goto(`/produk/${fallback.id}`)
    await expect(page.locator('.product-detail-image')).toHaveAttribute('data-media-class', 'C')
  })

  test('B3-QA-13 · not-found recovery routes to Search without stale product content', async ({ page }) => {
    await page.goto(`/produk/${acer.id}`)
    await page.goto('/produk/not-a-frozen-product')
    await page.getByRole('main').getByRole('link', { name: 'Cari produk' }).click()
    await expect(page).toHaveURL('/search')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hasil pencarian')
  })
})
