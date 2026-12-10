const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const products = require('../shared-data/products.json');
const registry = require('../shared-data/categories.json');
const media = require('../src/data/b1-product-media.json');
const packageInfo = require('../package.json');
const vercel = require('../vercel.json');
const useberryScriptUrl = 'https://api.useberry.com/integrations/liveUrl/scripts/useberryScript.js';

const root = path.resolve(process.env.KLIKGALAXY_B3_EVIDENCE_DIR ?? 'docs/b3-evidence');
const screenshots = path.join(root, 'screenshots');
const buildDir = path.resolve(process.env.KLIKGALAXY_BUILD_DIR ?? 'dist');
const viewports = [[360, 800], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]];
const primary = products.find(({ id }) => id === 'kg-acer-al14-44p-r1xh');
const representatives = ['laptop', 'ssd', 'kabel-daya', 'dudukan-laptop']
  .map((type) => products.find((product) => product.product_type_id === type));
const longestName = [...products].sort((a, b) => b.name.length - a.name.length)[0];
const fallback = products.find((product) => media.product_mapping[product.id] === null);
const report = {
  started: new Date().toISOString(),
  version: packageInfo.version,
  origin: null,
  browser: null,
  transport: 'local Vite Preview of the actual production build',
  routeCoverage: { catalogProducts: products.length, productTypes: Object.fromEntries(
    [...new Set(products.map(({ product_type_id }) => product_type_id))].map((type) =>
      [type, products.filter(({ product_type_id }) => product_type_id === type).length]),
  ) },
  vercelConfig: { productRewrite: false, searchAndCategoryRetained: false, globalNoindex: false },
  localHttp: {},
  viewportMetrics: [],
  screenshots: [],
  diagnostics: { pageErrors: [], consoleErrors: [], offOriginRequests: [], failedRequests: [], navigationCancellations: [], httpErrors: [],
    authorizedUseberryIsolations: [], unexpectedUseberryFailures: [] },
};

function screenshotName(value) {
  return value.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
}

async function inspect(page) {
  return page.evaluate(() => {
    const rect = (selector) => {
      const element = document.querySelector(selector);
      if (!element) return null;
      const { x, y, width, height, top, right, bottom, left } = element.getBoundingClientRect();
      return { x, y, width, height, top, right, bottom, left };
    };
    const clipped = [...document.querySelectorAll('main h1, main h2, .product-card h3, .detailed-specification-row dt, .detailed-specification-row dd')]
      .filter((element) => element.getClientRects().length && element.scrollWidth > element.clientWidth + 1)
      .map((element) => element.textContent.trim().slice(0, 80));
    const undersizedTargets = [...document.querySelectorAll('a[href], button, input, select, summary')]
      .filter((element) => element.id !== 'skip-link' && element.getClientRects().length)
      .flatMap((element) => {
        const { width, height } = element.getBoundingClientRect();
        return width < 44 || height < 44
          ? [{ id: element.id || element.textContent.trim().slice(0, 40), width, height }]
          : [];
      });
    const heading = rect('.product-overview h1');
    const price = rect('.product-detail-price');
    return {
      viewport: `${innerWidth}x${innerHeight}`,
      pageWidth: document.documentElement.scrollWidth,
      documentHeight: document.documentElement.scrollHeight,
      heading,
      price,
      identityAndPriceAboveFold: !!heading && !!price && heading.bottom <= innerHeight && price.bottom <= innerHeight,
      mediaClass: document.querySelector('.product-overview .product-image')?.getAttribute('data-media-class') ?? null,
      summaryCount: document.querySelectorAll('.key-specification').length,
      detailRowCount: document.querySelectorAll('.detailed-specification-row').length,
      similarCount: document.querySelectorAll('.similar-products .product-card').length,
      clipped,
      undersizedTargets,
    };
  });
}

async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  const images = page.locator('.similar-products img');
  for (let index = 0; index < await images.count(); index++) {
    const image = images.nth(index);
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((element) => element.decode().catch(() => undefined));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(100);
}

async function capture(page, evidenceId, route, productId, viewport, interaction, purpose, fullPage) {
  const suffix = fullPage ? 'full' : 'initial';
  const fileName = `${screenshotName(evidenceId)}-${suffix}.png`;
  await page.screenshot({ path: path.join(screenshots, fileName), fullPage });
  report.screenshots.push({
    evidenceId: `${evidenceId}-${suffix.toUpperCase()}`,
    route,
    productId: productId ?? null,
    viewport,
    interaction,
    version: packageInfo.version,
    purpose,
    path: `screenshots/${fileName}`,
  });
}

async function capturePage(page, {
  evidenceId, route, productId, width, height, interaction = 'direct entry', purpose,
  initial = true, full = true,
}) {
  await page.setViewportSize({ width, height });
  await page.goto(report.origin + route, { waitUntil: 'domcontentloaded' });
  await page.getByRole('main').waitFor();
  await settle(page);
  const metrics = await inspect(page);
  if (productId === primary.id) report.viewportMetrics.push(metrics);
  if (initial) await capture(page, evidenceId, route, productId, metrics.viewport, interaction, purpose, false);
  if (full) await capture(page, evidenceId, route, productId, metrics.viewport, interaction, purpose, true);
  return metrics;
}

function checkVercelConfig() {
  const rewrites = vercel.rewrites ?? [];
  const route = rewrites.find(({ source }) => source === '/produk/:productId([a-z0-9-]+)');
  const pattern = route && new RegExp(`^/produk/${route.source.match(/^\/produk\/:productId\((.+)\)$/)?.[1]}$`);
  const noindex = (vercel.headers ?? []).some(({ source, headers }) => source === '/(.*)' && headers.some(({ key, value }) =>
    key === 'X-Robots-Tag' && value === 'noindex, nofollow'));
  report.vercelConfig = {
    productRewrite: !!route && route.destination === '/index.html' && !!pattern && products.every(({ id }) => pattern.test(`/produk/${id}`)),
    searchAndCategoryRetained: rewrites.some(({ source }) => source === '/search') &&
      rewrites.some(({ source }) => source === '/kategori/:parentId([a-z0-9-]+)') &&
      rewrites.some(({ source }) => source === '/kategori/:parentId([a-z0-9-]+)/:childId([a-z0-9-]+)') &&
      !rewrites.some(({ source }) => source === '/(.*)'),
    globalNoindex: noindex,
  };
}

(async () => {
  let server;
  let browser;
  try {
    if (!primary || representatives.some((product) => !product) || !longestName || !fallback) {
      throw new Error('Required visual fixtures are missing from the Frozen catalog.');
    }
    fs.mkdirSync(screenshots, { recursive: true });
    checkVercelConfig();
    const { preview } = await import('vite');
    server = await preview({
      build: { outDir: buildDir },
      preview: { host: '127.0.0.1', port: 4211, strictPort: true },
      logLevel: 'silent',
    });
    report.origin = `http://127.0.0.1:${server.httpServer.address().port}`;
    browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--disable-crashpad-for-testing'] });
    report.browser = browser.version();
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on('pageerror', (error) => report.diagnostics.pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') report.diagnostics.consoleErrors.push(message.text());
    });
    page.on('requestfailed', (request) => {
      const failure = request.failure()?.errorText;
      const event = { url: request.url(), failure };
      if (request.url() === useberryScriptUrl) {
        report.diagnostics.unexpectedUseberryFailures.push({ ...event, expected: 'the inert test response should not fail' });
        return;
      }
      if (failure === 'net::ERR_ABORTED') report.diagnostics.navigationCancellations.push(event);
      else report.diagnostics.failedRequests.push(event);
    });
    page.on('response', (response) => {
      if (response.status() >= 400) report.diagnostics.httpErrors.push({ url: response.url(), status: response.status() });
    });
    await page.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (url.href === useberryScriptUrl) {
        report.diagnostics.authorizedUseberryIsolations.push({ url: url.href, action: 'fulfill an inert empty JavaScript response; external script is not contacted' });
        await route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
        return;
      }
      if (url.origin !== report.origin) {
        report.diagnostics.offOriginRequests.push(url.href);
        await route.abort();
      } else await route.continue();
    });

    for (const [width, height] of viewports) {
      const metrics = await capturePage(page, {
        evidenceId: `B3-V-ACER-${width}x${height}`,
        route: `/produk/${primary.id}`,
        productId: primary.id,
        width,
        height,
        purpose: 'Primary Acer detail layout, full authoritative name, price and responsive reflow.',
      });
      if (metrics.pageWidth !== width || metrics.clipped.length || metrics.undersizedTargets.length) {
        report.diagnostics.httpErrors.push({ check: `viewport-${width}x${height}`, status: 'visual-metric-failed', metrics });
      }
    }

    for (const product of representatives.slice(1)) {
      for (const [width, height] of [[390, 844], [1440, 900]]) {
        await capturePage(page, {
          evidenceId: `B3-V-${product.product_type_id}-${width}x${height}`,
          route: `/produk/${product.id}`,
          productId: product.id,
          width,
          height,
          purpose: `Representative ${product.product_type_id} identity, price, media policy, specifications and alternatives.`,
        });
      }
    }

    for (const [width, height] of [[390, 844], [1440, 900]]) {
      await capturePage(page, {
        evidenceId: `B3-V-long-name-${width}x${height}`,
        route: `/produk/${longestName.id}`,
        productId: longestName.id,
        width,
        height,
        purpose: 'Longest catalog product name wraps without truncation or horizontal overflow.',
      });
      await capturePage(page, {
        evidenceId: `B3-V-invalid-${width}x${height}`,
        route: '/produk/not-a-frozen-product',
        width,
        height,
        purpose: 'Unknown product recovery with shared header, Search, Homepage action and no substitute product.',
      });
      await capturePage(page, {
        evidenceId: `B3-V-media-fallback-${width}x${height}`,
        route: `/produk/${fallback.id}`,
        productId: fallback.id,
        width,
        height,
        purpose: 'Existing class C media fallback and disclosure behavior.',
      });
    }

    for (const route of ['/', '/search?q=laptop', '/kategori/laptop/laptop-kerja']) {
      for (const [width, height] of [[390, 844], [1440, 900]]) {
        const pageName = route === '/' ? 'home' : route.startsWith('/search') ? 'search' : 'category';
        await capturePage(page, {
          evidenceId: `B3-V-shared-${pageName}-${width}x${height}`,
          route,
          width,
          height,
          purpose: `Existing ${pageName} appearance after ProductCard navigation integration.`,
          full: false,
        });
      }
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(report.origin + `/search?q=${encodeURIComponent(primary.model)}`, { waitUntil: 'domcontentloaded' });
    const productLink = page.locator(`.product-card[data-product-id="${primary.id}"] a`);
    await productLink.hover();
    await page.screenshot({ path: path.join(screenshots, 'b3-card-hover-1440x900.png') });
    report.screenshots.push({ evidenceId: 'B3-V-card-hover', route: `/search?q=${primary.model}`, productId: primary.id,
      viewport: '1440x900', interaction: 'pointer hover', version: packageInfo.version,
      purpose: 'ProductCard hover feedback without a persistent accent border.', path: 'screenshots/b3-card-hover-1440x900.png' });
    await productLink.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await page.screenshot({ path: path.join(screenshots, 'b3-card-keyboard-focus-1440x900.png') });
    report.screenshots.push({ evidenceId: 'B3-V-card-keyboard-focus', route: `/search?q=${primary.model}`, productId: primary.id,
      viewport: '1440x900', interaction: 'keyboard focus-visible', version: packageInfo.version,
      purpose: 'Visible keyboard focus and one tab stop per ProductCard.', path: 'screenshots/b3-card-keyboard-focus-1440x900.png' });

    for (const pathName of ['/', '/search', '/kategori/laptop/laptop-kerja', `/produk/${primary.id}`, '/produk/not-a-frozen-product']) {
      const response = await fetch(report.origin + pathName);
      report.localHttp[pathName] = { status: response.status, contentType: response.headers.get('content-type') };
    }
    const missingAsset = await fetch(report.origin + '/assets/b3-audit-missing.js');
    report.localHttp.unknownAssetInVitePreview = {
      status: missingAsset.status,
      contentType: missingAsset.headers.get('content-type'),
      interpretation: 'Vite Preview applies its own SPA fallback; deployed Vercel asset behavior is not verified here.',
    };
    report.localHttp.hostedHeaders = 'NOT VERIFIED: Vite Preview is local and does not exercise deployed Vercel headers or rewrites.';
  } catch (error) {
    report.fatalError = String(error?.stack ?? error);
  } finally {
    if (browser) await browser.close();
    if (server) await new Promise((resolve, reject) => server.httpServer.close((error) => error ? reject(error) : resolve()));
    report.closed = new Date().toISOString();
    const visualPass = report.viewportMetrics.length === viewports.length && report.viewportMetrics.every((item) =>
      item.pageWidth === Number(item.viewport.split('x')[0]) && !item.clipped.length && !item.undersizedTargets.length);
    const httpPass = Object.entries(report.localHttp).filter(([key]) =>
      key !== 'hostedHeaders' && key !== 'unknownAssetInVitePreview').every(([, value]) =>
      value.status === 200 && /text\/html/.test(value.contentType ?? ''));
    report.result = {
      screenshotCount: report.screenshots.length,
      viewportPass: visualPass,
      vercelConfigPass: Object.values(report.vercelConfig).every(Boolean),
      localHttpPass: httpPass,
      useberryIsolationPass: report.diagnostics.authorizedUseberryIsolations.length > 0 && !report.diagnostics.unexpectedUseberryFailures.length,
      diagnosticsPass: !report.diagnostics.pageErrors.length && !report.diagnostics.consoleErrors.length &&
        !report.diagnostics.offOriginRequests.length && !report.diagnostics.failedRequests.length && !report.diagnostics.httpErrors.length,
    };
    report.pass = !report.fatalError && Object.values(report.result).every((value) => value === true || typeof value === 'number');
    fs.writeFileSync(path.join(root, 'browser-audit.json'), JSON.stringify(report, null, 2) + '\n');
    console.log(JSON.stringify({ version: report.version, result: report.result, pass: report.pass, fatalError: report.fatalError }));
    if (!report.pass) process.exitCode = 1;
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
