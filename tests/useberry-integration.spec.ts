import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Page, TestInfo } from '@playwright/test'
import { expect, test } from '@playwright/test'
import packageInfo from '../package.json' with { type: 'json' }
import { mountBuild, products, USEBERRY_SCRIPT_URL } from './fixtures.ts'

const buildDir = resolve(process.env.KLIKGALAXY_BUILD_DIR ?? 'dist')
const evidenceDir = resolve(process.env.KLIKGALAXY_USEBERRY_EVIDENCE_DIR ?? 'docs/useberry-evidence')
const integrationComment = '<!-- Useberry Integration — Worksheet 13 -->'
const integrationScript = '<script type="text/javascript" src="https://api.useberry.com/integrations/liveUrl/scripts/useberryScript.js"></script>'
const acerId = 'kg-acer-al14-44p-r1xh'
const buildVersion = packageInfo.version

type ScriptState = Window & { __useberryScriptState?: string; __useberrySlowProbeExecuted?: boolean }
type StartupState = Window & { __appHeadingFirstVisibleAt?: number; __documentLoadAt?: number }

async function monitorScriptEvents(page: Page) {
  await page.addInitScript((url) => {
    const probe = window as ScriptState
    probe.__useberryScriptState = 'not-seen'
    const attached = new WeakSet<HTMLScriptElement>()
    const attach = () => {
      document.querySelectorAll<HTMLScriptElement>('script[src]').forEach((script) => {
        if (script.src !== url || attached.has(script)) return
        attached.add(script)
        probe.__useberryScriptState = 'pending'
        script.addEventListener('load', () => { probe.__useberryScriptState = 'load' }, { once: true })
        script.addEventListener('error', () => { probe.__useberryScriptState = 'error' }, { once: true })
      })
    }
    new MutationObserver(attach).observe(document, { childList: true, subtree: true })
    attach()
  }, USEBERRY_SCRIPT_URL)
}

async function monitorAppStartup(page: Page) {
  await page.addInitScript(() => {
    const probe = window as StartupState
    const observeHeading = () => {
      if (probe.__appHeadingFirstVisibleAt !== undefined) return
      const heading = document.querySelector('h1')
      if (!heading) return
      const style = getComputedStyle(heading)
      const bounds = heading.getBoundingClientRect()
      if (style.display === 'none' || style.visibility === 'hidden' || bounds.width === 0 || bounds.height === 0) return
      probe.__appHeadingFirstVisibleAt = performance.now()
      observer.disconnect()
    }
    const observer = new MutationObserver(observeHeading)
    observer.observe(document, { childList: true, subtree: true, attributes: true })
    window.addEventListener('load', () => { probe.__documentLoadAt = performance.now() }, { once: true })
    observeHeading()
  })
}

function observeBrowser(page: Page, localOrigin: string, startedAt: number) {
  const requests: Array<{ origin: string; path: string; method: string; resourceType: string; elapsedSinceNavigationStartMs: number }> = []
  const responses: Array<{ origin: string; path: string; status: number; contentType: string | undefined; elapsedSinceNavigationStartMs: number; requestToFirstByteMs: number | null; bodyTransferMs: number | null }> = []
  const failures: Array<{ origin: string; path: string; error: string | undefined; elapsedSinceNavigationStartMs: number }> = []
  const pageErrors: string[] = []
  const consoleErrors: Array<{ type: string; message: string }> = []
  page.on('request', (request) => {
    const target = new URL(request.url())
    if (target.origin !== localOrigin) requests.push({
      origin: target.origin,
      path: target.pathname,
      method: request.method(),
      resourceType: request.resourceType(),
      elapsedSinceNavigationStartMs: Date.now() - startedAt,
    })
  })
  page.on('response', (response) => {
    const target = new URL(response.url())
    if (target.origin !== localOrigin) {
      const timing = response.request().timing()
      responses.push({
        origin: target.origin,
        path: target.pathname,
        status: response.status(),
        contentType: response.headers()['content-type'],
        elapsedSinceNavigationStartMs: Date.now() - startedAt,
        requestToFirstByteMs: timing.requestStart >= 0 && timing.responseStart >= 0 ? timing.responseStart - timing.requestStart : null,
        bodyTransferMs: timing.responseStart >= 0 && timing.responseEnd >= 0 ? timing.responseEnd - timing.responseStart : null,
      })
    }
  })
  page.on('requestfailed', (request) => {
    const target = new URL(request.url())
    if (target.origin !== localOrigin) failures.push({
      origin: target.origin,
      path: target.pathname,
      error: request.failure()?.errorText,
      elapsedSinceNavigationStartMs: Date.now() - startedAt,
    })
  })
  page.on('pageerror', (error) => pageErrors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') consoleErrors.push({ type: message.type(), message: message.text().slice(0, 300) })
  })
  return { requests, responses, failures, pageErrors, consoleErrors }
}

async function writeEvidence(testInfo: TestInfo, name: string, record: Record<string, unknown>) {
  const body = `${JSON.stringify(record, null, 2)}\n`
  await mkdir(evidenceDir, { recursive: true })
  await writeFile(resolve(evidenceDir, `${name}.json`), body, 'utf8')
  await testInfo.attach(`${name}.json`, { body, contentType: 'application/json' })
}

async function exerciseTemplates(page: Page) {
  const routes: Array<{ route: string; heading: string | null; scriptCount: number }> = []
  const record = async (route: string) => {
    routes.push({
      route,
      heading: await page.getByRole('heading', { level: 1 }).innerText(),
      scriptCount: await page.evaluate((url) => [...document.scripts].filter((script) => script.src === url).length, USEBERRY_SCRIPT_URL),
    })
  }

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await record('/')
  const header = page.getByRole('banner')
  await header.getByRole('searchbox', { name: 'Cari produk' }).fill('AL14-44P-R1XH')
  await header.getByRole('searchbox', { name: 'Cari produk' }).press('Enter')
  await expect(page).toHaveURL(/\/search\?q=AL14-44P-R1XH$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hasil pencarian')
  const productCard = page.locator(`.product-card[data-product-id="${acerId}"]`)
  await expect(productCard).toHaveCount(1)
  await expect(page.locator('.results-header [role="status"]')).toHaveText('1 produk')
  await record('/search?q=AL14-44P-R1XH')
  await productCard.getByRole('link').click()
  await expect(page.locator('.product-overview h1')).toBeVisible()
  await record(`/produk/${acerId}`)
  await page.locator('#brand-home').click()
  await expect(page).toHaveURL(/\/$/)
  // Sejak v0.4.2 beranda tidak memakai menu kategori di header; gunakan "Jelajahi kategori".
  const categories = page.getByRole('navigation', { name: 'Jelajahi kategori' })
  await categories.getByRole('button', { name: 'Laptop', exact: true }).click()
  await categories.getByRole('link', { name: 'Lihat semua Laptop', exact: true }).click()
  await expect(page).toHaveURL(/\/kategori\/laptop$/)
  await record('/kategori/laptop')
  await page.locator(`.product-card[data-product-id="${acerId}"]`).getByRole('link').click()
  await expect(page.locator('.product-overview h1')).toBeVisible()
  await expect(page).toHaveURL(new RegExp(`/produk/${acerId}$`))
  await record(`/produk/${acerId}`)
  return routes
}

async function runDirectedTaskFixtures(page: Page) {
  const resultCount = page.locator('.results-header [role="status"]')
  const cards = page.locator('[data-product-id]')

  await page.goto('/')
  const search = page.getByRole('searchbox', { name: 'Cari produk' })
  await search.fill('MacBook Air')
  await search.press('Enter')
  await expect(page).toHaveURL(/\/search\?/)
  await expect.poll(() => new URL(page.url()).searchParams.get('q')).toBe('MacBook Air')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hasil pencarian')
  await expect(resultCount).toHaveText('1 produk')
  const macBookAirIds = await cards.evaluateAll((items) => items.map((item) => item.getAttribute('data-product-id')))
  const macBookAirOracle = products.filter((product) => product.model === 'MacBook Air').map((product) => product.id).sort()

  await page.goto('/')
  const homeCategories = page.getByRole('navigation', { name: 'Jelajahi kategori' })
  await homeCategories.getByRole('button', { name: 'Laptop', exact: true }).click()
  await homeCategories.getByRole('link', { name: 'Laptop Gaming', exact: true }).click()
  await expect(page).toHaveURL(/\/kategori\/laptop\/laptop-gaming$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kategori: Laptop / Laptop Gaming')
  await expect(resultCount).toHaveText('24 produk')
  const gamingIds = await cards.evaluateAll((items) => items.map((item) => item.getAttribute('data-product-id')))
  const gamingOracle = products.filter((product) => product.category_id === 'laptop' && product.subcategory_id === 'laptop-gaming')
    .map((product) => product.id).sort()

  await page.goto('/kategori/laptop')
  const isMobile = (page.viewportSize()?.width ?? 1440) < 1024
  const filterToggle = page.getByRole('button', { name: 'Filter', exact: true })
  if (isMobile && await filterToggle.getAttribute('aria-expanded') === 'false') await filterToggle.click()
  await page.getByLabel('Harga minimum (Rp)').fill('8000000')
  await page.getByLabel('Harga maksimum (Rp)').fill('10000000')
  await page.getByLabel('Merek', { exact: true }).selectOption('acer')
  await page.getByRole('button', { name: 'Terapkan filter' }).click()
  await expect(page).toHaveURL(/min=8000000&max=10000000&brand=acer/)
  await expect(resultCount).toHaveText('3 produk')
  const acerPriceIds = await cards.evaluateAll((items) => items.map((item) => item.getAttribute('data-product-id')))
  const oracle = products.filter((product) => product.category_id === 'laptop' && product.brand_id === 'acer' &&
    product.price_idr >= 8000000 && product.price_idr <= 10000000).map((product) => product.id).sort()

  return { macBookAirIds, macBookAirOracle, gamingIds, gamingOracle, acerPriceIds, acerPriceOracle: oracle }
}

test('UB-AC-01/02 · source placement and production HTML preserve exactly one owner-supplied Useberry snippet', async () => {
  const sourceHtml = await readFile(resolve(process.cwd(), 'index.html'), 'utf8')
  const builtHtml = await readFile(resolve(buildDir, 'index.html'), 'utf8')
  const sourceBody = sourceHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]
  const builtBody = builtHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]
  expect(sourceBody).toBeDefined()
  expect(builtBody).toBeDefined()
  expect(sourceBody!.split(integrationComment)).toHaveLength(2)
  expect(sourceBody!.split(integrationScript)).toHaveLength(2)
  const sourceModulePosition = sourceBody!.indexOf('<script type="module"')
  expect(sourceModulePosition).toBeGreaterThanOrEqual(0)
  expect(sourceModulePosition).toBeLessThan(sourceBody!.indexOf(integrationComment))
  expect(sourceBody!.indexOf(integrationComment)).toBeLessThan(sourceBody!.indexOf(integrationScript))
  expect(builtBody!.split(integrationComment)).toHaveLength(2)
  expect(builtBody!.split(integrationScript)).toHaveLength(2)
  expect([...builtHtml.matchAll(/<script type="text\/javascript" src="https:\/\/api\.useberry\.com\/integrations\/liveUrl\/scripts\/useberryScript\.js"><\/script>/g)]).toHaveLength(1)
  const builtModulePosition = builtHtml.indexOf('<script type="module"')
  expect(builtModulePosition).toBeGreaterThanOrEqual(0)
  expect(builtModulePosition).toBeLessThan(builtHtml.indexOf('<body'))
})

test('UB-AC-03 · actual Useberry script load is observed and client routes remain usable without reinsertion', async ({ page, baseURL }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The real third-party script is requested once in the desktop project.')
  test.setTimeout(60_000)
  const localOrigin = new URL(baseURL!).origin
  const startedAt = Date.now()
  const browser = observeBrowser(page, localOrigin, startedAt)
  await monitorScriptEvents(page)
  const useberryNetworkObservations: Array<{ status: number; elapsedMs: number; redirectLocation: string | null; redirectBlocked: boolean }> = []
  const useberryRequests: string[] = []
  const offOrigin = await mountBuild(page, baseURL!, buildDir, { useberryMode: 'allow', useberryRequests, useberryNetworkObservations })
  let responseStatus: number | null = null
  let contentType: string | undefined
  let scriptSha256: string | null = null
  let responseBytes = 0
  let scriptTiming: Record<string, number | null> | undefined
  let loadState: string | undefined
  let routes: Awaited<ReturnType<typeof exerciseTemplates>> = []
  let passiveObservation: Record<string, unknown> | undefined
  let elapsedToLoadMs: number | null = null
  let storageAfterNavigation: { localStorageKeys: string[]; sessionStorageKeys: string[]; cookieNames: string[] } | undefined
  let screenshot: string | undefined
  let fatalError: string | undefined
  try {
    const responsePromise = page.waitForResponse((response) => response.url() === USEBERRY_SCRIPT_URL, { timeout: 25_000 })
    await page.goto('/', { waitUntil: 'load', timeout: 30_000 })
    const response = await responsePromise
    elapsedToLoadMs = Date.now() - startedAt
    responseStatus = response.status()
    contentType = response.headers()['content-type']
    const body = await response.body()
    responseBytes = body.byteLength
    scriptSha256 = createHash('sha256').update(body).digest('hex')
    scriptTiming = {
      exactUrlRouteFetchElapsedMs: useberryNetworkObservations[0]?.elapsedMs ?? null,
      browserBodyReadCompleteAfterNavigationMs: Date.now() - startedAt,
    }
    await expect.poll(() => page.evaluate(() => (window as ScriptState).__useberryScriptState)).toBe('load')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.waitForTimeout(1000)
    const storageDuringPassiveHome = await page.evaluate(() => ({
      localStorageKeys: Object.keys(localStorage).sort(),
      sessionStorageKeys: Object.keys(sessionStorage).sort(),
      documentCookieNames: document.cookie.split(';').map((item) => item.trim().split('=')[0]).filter(Boolean).sort(),
    }))
    const browserCookiesDuringPassiveHome = (await page.context().cookies()).map(({ name, domain }) => ({ name, domain }))
    passiveObservation = {
      activeUseberryStudySessionConfigured: false,
      observationAfterHomeLoadMs: 1000,
      scriptLoadState: await page.evaluate(() => (window as ScriptState).__useberryScriptState),
      thirdPartyRequests: [...browser.requests],
      thirdPartyResponses: [...browser.responses],
      thirdPartyFailures: [...browser.failures],
      additionalOffOriginRequestsBlockedByHarness: [...offOrigin],
      storage: storageDuringPassiveHome,
      browserCookieNamesAndDomains: browserCookiesDuringPassiveHome,
      interpretation: 'Observed on the local Home page without a Useberry study session; this finite sample does not establish platform behavior for a configured study or other environments.',
    }
    screenshot = resolve(evidenceDir, 'screenshots/useberry-loaded-home-1440x900.png')
    await mkdir(resolve(evidenceDir, 'screenshots'), { recursive: true })
    await page.screenshot({ path: screenshot })
    routes = await exerciseTemplates(page)
    await page.waitForTimeout(750)
    loadState = await page.evaluate(() => (window as ScriptState).__useberryScriptState)
    storageAfterNavigation = await page.evaluate(() => ({
      localStorageKeys: Object.keys(localStorage).sort(),
      sessionStorageKeys: Object.keys(sessionStorage).sort(),
      cookieNames: document.cookie.split(';').map((item) => item.trim().split('=')[0]).filter(Boolean).sort(),
    }))
  } catch (error) {
    fatalError = String(error)
  }
  const record = {
    id: 'UB-E-04-NORMAL',
    buildVersion,
    browser: testInfo.project.use.channel,
    url: USEBERRY_SCRIPT_URL,
    source: 'fresh local production build served over loopback; fresh Playwright browser context',
    elapsedToLoadMs,
    responseStatus,
    contentType,
    responseBytes,
    scriptSha256,
    scriptTiming,
    browserScriptLoadState: loadState,
    scriptElementCountAfterSpaNavigation: routes.map(({ scriptCount }) => scriptCount),
    routes,
    thirdPartyRequests: browser.requests,
    thirdPartyResponses: browser.responses,
    thirdPartyFailures: browser.failures,
    exactUrlNetworkObservations: useberryNetworkObservations,
    redirectsBlocked: useberryNetworkObservations.filter(({ redirectBlocked }) => redirectBlocked),
    additionalOffOriginRequestsBlockedByTestHarness: offOrigin,
    passiveObservation,
    localStorageAndCookieNamesAfterSpaNavigation: storageAfterNavigation,
    pageErrors: browser.pageErrors,
    consoleWarningsOrErrors: browser.consoleErrors,
    screenshot: screenshot ? 'screenshots/useberry-loaded-home-1440x900.png' : null,
    fatalError,
    interpretation: 'A script load event proves browser loading and execution reached the classic-script load event; it does not prove Useberry dashboard detection, recording, task completion, or study behavior.',
  }
  await writeEvidence(testInfo, 'UB-E-04-NORMAL', record)
  expect(fatalError).toBeUndefined()
  expect(responseStatus).toBe(200)
  expect(responseBytes).toBeGreaterThan(0)
  expect(loadState).toBe('load')
  expect(useberryRequests).toHaveLength(1)
  expect(useberryNetworkObservations).toHaveLength(1)
  expect(useberryNetworkObservations[0].redirectBlocked).toBe(false)
  expect(offOrigin).toEqual([])
  expect(routes).toHaveLength(5)
  expect(routes.every(({ scriptCount }) => scriptCount === 1)).toBe(true)
  expect(browser.pageErrors).toEqual([])
})

test('UB-AC-03 · application remains usable when the exact Useberry request is blocked', async ({ page, baseURL }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The blocked third-party behavior is checked once in the desktop project.')
  const localOrigin = new URL(baseURL!).origin
  const startedAt = Date.now()
  const browser = observeBrowser(page, localOrigin, startedAt)
  await monitorScriptEvents(page)
  const useberryRequests: string[] = []
  const offOrigin = await mountBuild(page, baseURL!, buildDir, { useberryMode: 'block', useberryRequests })
  let routes: Awaited<ReturnType<typeof exerciseTemplates>> = []
  let loadState: string | undefined
  let screenshot: string | undefined
  let fatalError: string | undefined
  try {
    await page.goto('/', { waitUntil: 'load', timeout: 15_000 })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    loadState = await page.evaluate(() => (window as ScriptState).__useberryScriptState)
    screenshot = resolve(evidenceDir, 'screenshots/useberry-blocked-home-1440x900.png')
    await mkdir(resolve(evidenceDir, 'screenshots'), { recursive: true })
    await page.screenshot({ path: screenshot })
    routes = await exerciseTemplates(page)
  } catch (error) {
    fatalError = String(error)
  }
  const record = {
    id: 'UB-E-04-BLOCKED',
    buildVersion,
    browser: testInfo.project.use.channel,
    url: USEBERRY_SCRIPT_URL,
    action: 'fresh browser context aborts the exact Useberry request before response',
    browserScriptLoadState: loadState,
    scriptRequestAttempts: useberryRequests.length,
    routes,
    thirdPartyRequests: browser.requests,
    thirdPartyFailures: browser.failures,
    additionalOffOriginRequests: offOrigin,
    pageErrors: browser.pageErrors,
    consoleWarningsOrErrors: browser.consoleErrors,
    screenshot: screenshot ? 'screenshots/useberry-blocked-home-1440x900.png' : null,
    fatalError,
  }
  await writeEvidence(testInfo, 'UB-E-04-BLOCKED', record)
  expect(fatalError).toBeUndefined()
  expect(loadState).toBe('error')
  expect(useberryRequests).toHaveLength(1)
  expect(offOrigin).toEqual([])
  expect(routes).toHaveLength(5)
  expect(routes.every(({ scriptCount }) => scriptCount === 1)).toBe(true)
  expect(browser.pageErrors).toEqual([])
})

test('UB-AC-03 · slow classic-script response startup impact is measured with a synthetic isolated response', async ({ page, baseURL }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The controlled delay check runs once in the desktop project.')
  test.setTimeout(15_000)
  const localOrigin = new URL(baseURL!).origin
  const startedAt = Date.now()
  const browser = observeBrowser(page, localOrigin, startedAt)
  await monitorScriptEvents(page)
  await monitorAppStartup(page)
  const delayMs = 1500
  const useberryRequests: string[] = []
  const offOrigin = await mountBuild(page, baseURL!, buildDir, { useberryMode: 'delay', delayMs, useberryRequests })
  let appReadyMs: number | null = null
  let documentLoadMs: number | null = null
  let loadState: string | undefined
  let slowProbeExecuted: boolean | undefined
  let fatalError: string | undefined
  try {
    await page.goto('/', { waitUntil: 'commit', timeout: 12_000 })
    await expect.poll(() => page.evaluate(() => (window as StartupState).__appHeadingFirstVisibleAt ?? 0)).toBeGreaterThan(0)
    appReadyMs = Math.round(await page.evaluate(() => (window as StartupState).__appHeadingFirstVisibleAt!))
    await page.waitForLoadState('load', { timeout: 12_000 })
    documentLoadMs = Math.round(await page.evaluate(() => (window as StartupState).__documentLoadAt ?? 0))
    loadState = await page.evaluate(() => (window as ScriptState).__useberryScriptState)
    slowProbeExecuted = await page.evaluate(() => (window as ScriptState).__useberrySlowProbeExecuted)
  } catch (error) {
    fatalError = String(error)
  }
  const record = {
    id: 'UB-E-04-SLOW',
    buildVersion,
    browser: testInfo.project.use.channel,
    action: 'test-only route handler waits 1500 ms, then serves a non-Useberry no-op probe at the exact script URL',
    syntheticDelayMs: delayMs,
    timeToAppHeadingMs: appReadyMs,
    documentLoadMs,
    headingObservation: 'A MutationObserver records the first visible h1 with browser performance.now() while navigation continues after the commit event.',
    browserScriptLoadState: loadState,
    syntheticProbeExecuted: slowProbeExecuted,
    scriptRequestAttempts: useberryRequests.length,
    additionalOffOriginRequests: offOrigin,
    thirdPartyRequests: browser.requests,
    pageErrors: browser.pageErrors,
    consoleWarningsOrErrors: browser.consoleErrors,
    fatalError,
    interpretation: 'This controlled response measures the first visible application heading during a synthetic 1500 ms script delay; it is not an observed Useberry network latency measurement.',
  }
  await writeEvidence(testInfo, 'UB-E-04-SLOW', record)
  expect(fatalError).toBeUndefined()
  expect(appReadyMs).toBeGreaterThanOrEqual(1300)
  expect(documentLoadMs).toBeGreaterThan(0)
  expect(loadState).toBe('load')
  expect(slowProbeExecuted).toBe(true)
  expect(useberryRequests).toHaveLength(1)
  expect(offOrigin).toEqual([])
})

test('UB-AC-04/05 · historical directed-task fixtures remain usable as local engineering smoke checks', async ({ page, baseURL }, testInfo) => {
  const offOrigin = await mountBuild(page, baseURL!, buildDir, { useberryMode: 'block' })
  const fixtures = await runDirectedTaskFixtures(page)
  const record = {
    id: 'UB-E-05-FX',
    buildVersion,
    browser: testInfo.project.use.channel,
    viewport: testInfo.project.use.viewport,
    tasksAreLocalEngineeringSmokeChecks: true,
    fixtures,
    offOriginRequestsBlockedByHarness: offOrigin,
  }
  await writeEvidence(testInfo, `UB-E-05-FX-${testInfo.project.name}`, record)
  expect(fixtures.macBookAirIds).toHaveLength(1)
  expect([...fixtures.macBookAirIds].sort()).toEqual(fixtures.macBookAirOracle)
  expect(fixtures.gamingIds).toHaveLength(24)
  expect([...fixtures.gamingIds].sort()).toEqual(fixtures.gamingOracle)
  expect(fixtures.acerPriceIds).toHaveLength(3)
  expect([...fixtures.acerPriceIds].sort()).toEqual(fixtures.acerPriceOracle)
  expect(offOrigin).toEqual([])
})
