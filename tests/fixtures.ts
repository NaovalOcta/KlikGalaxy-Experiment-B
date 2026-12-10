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
export const USEBERRY_SCRIPT_URL = 'https://api.useberry.com/integrations/liveUrl/scripts/useberryScript.js'

export type UseberryRequestMode = 'block' | 'allow' | 'delay'
export type UseberryNetworkObservation = {
  status: number
  elapsedMs: number
  redirectLocation: string | null
  redirectBlocked: boolean
}
export type BuildMountOptions = {
  useberryMode?: UseberryRequestMode
  delayMs?: number
  useberryRequests?: string[]
  useberryNetworkObservations?: UseberryNetworkObservation[]
}

export async function mountBuild(page: Page, url: string, directory: string, options: BuildMountOptions = {}) {
  const origin = new URL(url).origin
  const offOrigin: string[] = []
  const useberryRequests = options.useberryRequests ?? []
  const useberryNetworkObservations = options.useberryNetworkObservations ?? []
  await page.route('**/*', async (route) => {
    const target = new URL(route.request().url())
    if (target.href === USEBERRY_SCRIPT_URL) {
      useberryRequests.push(target.href)
      if (options.useberryMode === 'allow') {
        const startedAt = Date.now()
        const response = await route.fetch({ maxRedirects: 0, timeout: 25_000 })
        const locationHeader = response.headers()['location']
        const redirectTarget = locationHeader ? new URL(locationHeader, target) : null
        const redirectLocation = redirectTarget ? `${redirectTarget.origin}${redirectTarget.pathname}` : null
        const redirectBlocked = response.status() >= 300 && response.status() < 400
        useberryNetworkObservations.push({
          status: response.status(),
          elapsedMs: Date.now() - startedAt,
          redirectLocation,
          redirectBlocked,
        })
        if (redirectBlocked) {
          await response.dispose()
          await route.abort()
          return
        }
        await route.fulfill({ response })
      } else if (options.useberryMode === 'delay') {
        await new Promise((resolveDelay) => setTimeout(resolveDelay, options.delayMs ?? 1500))
        await route.fulfill({
          status: 200,
          contentType: 'text/javascript',
          body: 'window.__useberrySlowProbeExecuted = true;',
        })
      } else {
        // Keep synthetic application regression deterministic; a separate integration audit
        // permits the official URL and records its actual network behavior.
        await route.abort()
      }
      return
    }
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
