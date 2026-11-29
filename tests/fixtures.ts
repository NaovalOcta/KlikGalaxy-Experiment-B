import { readFile } from 'node:fs/promises'
import { extname, resolve } from 'node:path'
import { expect, test as base } from '@playwright/test'
import type { Page } from '@playwright/test'
import rawProducts from '../shared-data/products.json' with { type: 'json' }

export const products = rawProducts
const contentTypes = new Map([
  ['.html', 'text/html'],
  ['.js', 'text/javascript'],
  ['.css', 'text/css'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.webp', 'image/webp'],
])

export async function mountBuild(page: Page, url: string, directory: string) {
  const origin = new URL(url).origin
  const offOrigin: string[] = []
  await page.route('**/*', async (route) => {
    const target = new URL(route.request().url())
    if (target.origin !== origin) {
      offOrigin.push(target.href)
      await route.abort()
      return
    }

    const extension = extname(target.pathname)
    const name = extension ? target.pathname : '/index.html'
    if (!/^\/[a-z0-9/.\-_]+$/i.test(name) || name.includes('..')) {
      await route.fulfill({ status: 404 })
      return
    }
    const file = resolve(directory, `.${name}`)
    const body = await readFile(file).catch(() => undefined)
    await route.fulfill(body
      ? { body, contentType: contentTypes.get(extension || '.html') }
      : { status: 404 })
  })
  return offOrigin
}

export const test = base.extend<{ openBuild: void }>({
  openBuild: [async ({ page, baseURL }, use) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    const offOrigin = await mountBuild(page, baseURL!, process.env.KLIKGALAXY_BUILD_DIR ?? 'dist')
    await use()
    expect(errors).toEqual([])
    expect(offOrigin, 'All application assets and data should come from the local build').toEqual([])
  }, { auto: true }],
})

export { expect }
