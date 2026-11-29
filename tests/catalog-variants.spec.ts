import { relative } from 'node:path'
import { expect, test } from '@playwright/test'
import type { Page, TestInfo } from '@playwright/test'
import { build } from 'vite'
import { mountBuild, products } from './fixtures.ts'

const productId = 'kg-acer-al14-44p-r1xh'
const example = products.find((product) => product.id === productId)!
const buildHost = 'http://127.0.0.1:4173'

async function buildVariant(page: Page, testInfo: TestInfo, name: string, records: typeof products) {
  const outDir = relative(process.cwd(), testInfo.outputPath(name))
  await build({
    logLevel: 'warn',
    build: { outDir },
    plugins: [{
      name: 'isolated-catalog-qa',
      enforce: 'pre',
      load(id) {
        if (id.replaceAll('\\', '/').endsWith('/shared-data/products.json')) return JSON.stringify(records)
      },
    }],
  })
  await page.unrouteAll()
  return mountBuild(page, buildHost, outDir)
}

test('TC-13-B · Build terisolasi memuat penambahan produk dan kategori kosong', async ({ page }, testInfo) => {
  test.setTimeout(60_000)
  const removed = products.filter((product) => product.id !== productId)
  const card = page.locator(`[data-product-id="${productId}"]`)
  const status = page.locator('.results-header [role="status"]')
  const title = page.getByRole('heading', { level: 1 })

  const firstRequests = await buildVariant(page, testInfo, 'qa-removed', removed)
  await page.goto(`${buildHost}/search?q=${example.model}`)
  await expect(status).toHaveText('0 produk')
  await expect(card).toHaveCount(0)
  expect(firstRequests).toEqual([])

  const restoredRequests = await buildVariant(page, testInfo, 'qa-restored', [...removed, example])
  for (const path of [
    `/search?q=${example.model}`,
    '/kategori/laptop',
    '/kategori/laptop/laptop-kerja',
    '/kategori/laptop/laptop-kerja?min=10499000&max=10499000&brand=acer',
  ]) {
    await page.goto(`${buildHost}${path}`)
    await expect(card).toHaveCount(1)
  }
  await expect(status).toHaveText('1 produk')
  expect(restoredRequests).toEqual([])

  const emptyRequests = await buildVariant(page, testInfo, 'qa-empty-category',
    products.filter((product) => product.subcategory_id !== 'dudukan-laptop'))
  await page.goto(buildHost)
  await page.getByRole('button', { name: 'Aksesori', exact: true }).click()
  await page.getByRole('navigation', { name: 'Jelajahi kategori' }).getByRole('link', { name: 'Dudukan Laptop', exact: true }).click()
  await expect(title).toHaveText('Kategori: Aksesori / Dudukan Laptop')
  await expect(status).toHaveText('0 produk')
  await expect(page.getByRole('heading', { name: 'Belum ada produk di kategori ini.' })).toBeVisible()
  await expect(page.getByLabel('Harga minimum (Rp)')).toHaveCount(0)
  await page.screenshot({ path: testInfo.outputPath('kategori-terdaftar-kosong.png') })
  await page.getByRole('link', { name: 'Kembali ke Beranda' }).click()
  await expect(title).toHaveText('Jelajahi kategori')
  expect(emptyRequests).toEqual([])
})
