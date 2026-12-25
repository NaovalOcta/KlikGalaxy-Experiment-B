
const { chromium } = require('playwright'); const { expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

// Replays the 24 checks from the committed Experiment B B0 browser audit over real HTTP.
const evidence = path.resolve(process.env.KLIKGALAXY_AUDIT_DIR ?? 'test-results/b2/browser-audit');
const buildDir = process.env.KLIKGALAXY_BUILD_DIR ?? 'dist';
const manifest = require('../src/data/b1-product-media.json');
const storefrontMedia = require('../src/data/b2-storefront-media.json');
const { createHash } = require('node:crypto');
const useberryScriptUrl = 'https://api.useberry.com/integrations/liveUrl/scripts/useberryScript.js';
const sha256 = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
fs.mkdirSync(evidence, { recursive: true });
const products = require('../shared-data/products.json');
const typeOf = (p) => p.product_type_id;
const direct = products.filter(p => typeOf(p) === 'laptop');
const related = products.filter(p => typeOf(p) !== 'laptop' && (p.related_to_type_ids ?? []).includes('laptop'));
const sortedIds = (records) => records.map(p => p.id).sort();
const compare = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const buildFiles = fs.readdirSync(path.join(buildDir, 'assets')).filter(name => /\.(js|css)$/.test(name));
const report = {
  started: new Date().toISOString(), version: require('../package.json').version,
  build: Object.fromEntries(buildFiles.map(name => [name, sha256(path.join(buildDir, 'assets', name))])),
  screens: [], checks: [], extended: [], diagnostics: [], navigationCancellations: [],
  authorizedUseberryIsolations: [], unexpectedUseberryFailures: [],
};
const screenshots = path.join(evidence, 'screenshots');
const kindPaths = {
  home: '/', laptop: '/search?q=laptop', gaming: '/kategori/laptop/laptop-gaming',
  filtered: '/search?q=laptop&min=10000000&max=10499000&brand=acer',
  noresult: '/search?q=zzkg-unmatched-742', empty: '/search?q=laptop&min=1&max=10000&brand=acer',
};
const viewports = [[360,800],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];

function metrics() {
  const one = s => document.querySelector(s);
  const n = el => el ? Math.round(el.getBoundingClientRect().top) : null;
  const rect = el => { if (!el) return null; const {x,y,width,height} = el.getBoundingClientRect(); return [x,y,width,height].map(v=>Math.round(v*10)/10); };
  const style = el => { if (!el) return null; const c=getComputedStyle(el); return { color:c.color, background:c.backgroundColor, border:c.borderColor, outline:c.outline, offset:c.outlineOffset, shadow:c.boxShadow, font:c.fontFamily, size:c.fontSize, weight:c.fontWeight }; };
  const active = document.activeElement;
  const bounds = el => {
    if (!el) return null;
    const { left, top, right, bottom } = el.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(el);
    const visible = [...range.getClientRects()].every(line => {
      if (line.left < 0 || line.top < 0 || line.right > innerWidth || line.bottom > innerHeight) return false;
      const points = [line.left + 1, (line.left + line.right) / 2, line.right - 1];
      return points.every(x => el.contains(document.elementFromPoint(x, (line.top + line.bottom) / 2)));
    });
    return { left, top, right, bottom, visible };
  };
  const undersizedTargets = [...document.querySelectorAll('a[href], button, input, select, summary')]
    .filter(el => el.id !== 'skip-link' && el.getClientRects().length > 0)
    .flatMap(el => {
      const { width, height } = el.getBoundingClientRect();
      return width < 44 || height < 44 ? [{ id: el.id, width, height }] : [];
    });
  const cards = [...document.querySelectorAll('.product-card')];
  const clipped = [...document.querySelectorAll('main h1, main h2, .product-card h3, .button, .category-trigger')]
    .filter(el => el.getClientRects().length && el.scrollWidth > el.clientWidth + 1)
    .map(el=>el.textContent.trim().slice(0,70));
  const editorialOverlap = [...document.querySelectorAll('.editorial:not(.editorial-work)')].filter(el => {
    const image = el.querySelector('img').getBoundingClientRect();
    const text = el.querySelector('p').getBoundingClientRect();
    return image.top < text.bottom && image.bottom > text.top &&
      image.left < text.right && image.right > text.left;
  }).length;
  return {
    innerWidth, innerHeight, scrollY, devicePixelRatio, pageWidth:document.documentElement.scrollWidth,
    firstId: cards[0]?.dataset.productId,
    firstName: bounds(one('.product-card h3')), firstPrice: bounds(one('.price-display span')),
    filterExpanded: one('.filter-toggle')?.getAttribute('aria-expanded'),
    undersizedTargets,
    heading:one('h1')?.textContent, result:one('.results-header [role=status]')?.textContent, active:active?.id,
    cardCount:cards.length, firstProductNameTop:n(one('.product-card h3')), firstPriceTop:n(one('.price-display span')),
    namesAboveFold:cards.filter(card=>card.querySelector('h3').getBoundingClientRect().bottom <= innerHeight).length,
    pricesAboveFold:cards.filter(card=>card.querySelector('.price-display span').getBoundingClientRect().bottom <= innerHeight).length,
    fallbackCount:document.querySelectorAll('.image-placeholder').length,
    images:[...document.images].map(i=>({url:i.currentSrc,ok:i.complete && i.naturalWidth > 0,alt:i.alt})),
    search:rect(one('#product-query')), submit:rect(one('#submit-search')), category:rect(one('.category-trigger')),
    promotion:rect(one('.campaign')), filter:rect(one('.filter-panel')), filterToggle:rect(one('.filter-toggle')),
    back:rect(one('#back-home')), chip:rect(one('.chip')), slot:rect(one('.product-image')),
    cols:one('.cards-grid') ? getComputedStyle(one('.cards-grid')).gridTemplateColumns : null,
    header:style(one('.site-header')), primary:style(one('.button.primary')), body:style(document.body),
    h1:style(one('h1')), price:style(one('.price-display span')), focus:style(active), clipped, editorialOverlap,
  };
}

async function waitForVisibleImages(page) {
  await page.evaluate(async () => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await document.fonts.ready;
    await Promise.all([...document.images].filter(img => {
      const rect = img.getBoundingClientRect();
      return rect.top < innerHeight && rect.bottom > 0;
    }).map(img => img.decode()));
  });
}
(async () => {
  let server;
  let browser;
  try {


    server = await (await import('vite')).preview({
      build: { outDir: buildDir },
      preview: { host: '127.0.0.1', port: 4210, strictPort: true },
      logLevel: 'silent',
    });
    const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
    report.origin = origin;
    browser = await chromium.launch({ channel:'chrome', headless:true, args:['--disable-crashpad-for-testing'] });
    report.browser = browser.version();
    report.transport = 'Vite preview HTTP';
    const probe = await browser.newPage();
    try {
      await probe.goto(origin, { timeout: 5000 });
      await probe.getByRole('heading', { level: 1 }).waitFor({ timeout: 3000 });
    } finally {
      await probe.close();
    }
    for (const [width,height] of viewports) {
      const mode = width+'x'+height;
      const standard = width === 390 || width === 1440;
      const mobile = width <= 390;
      const context = await browser.newContext({ viewport:{width,height}, deviceScaleFactor:1, isMobile:mobile, hasTouch:mobile, reducedMotion:'reduce' });
      const page = await context.newPage();
      page.setDefaultTimeout(3500);
      const pendingImages = new Set();
      page.on('request', request => {
        if (request.resourceType() === 'image') pendingImages.add(request);
      });
      page.on('requestfinished', request => pendingImages.delete(request));
      page.on('requestfailed', request => pendingImages.delete(request));
      let phase;
      let documentTransition;
      page.on('pageerror', error=>report.diagnostics.push({mode,phase,type:'exception',message:error.message}));
      page.on('console', msg=>{if(['error','warning'].includes(msg.type())) report.diagnostics.push({mode,phase,type:msg.type(),message:msg.text()});});
      page.on('requestfailed', request => {
        const failure = request.failure()?.errorText;
        const entry = { mode, phase, type: 'requestfailed', url: request.url(), failure };
        if (request.url() === useberryScriptUrl) {
          report.unexpectedUseberryFailures.push({ ...entry, expected: 'the inert test response should not fail' });
          return;
        }
        if (documentTransition && request.resourceType() === 'image' && failure === 'net::ERR_ABORTED') {
          report.navigationCancellations.push({ ...entry, ...documentTransition });
        } else report.diagnostics.push(entry);
      });
      page.on('response', res=>{if(res.status()>=400)report.diagnostics.push({mode,phase,type:'http',url:res.url(),status:res.status()});});
      await page.route('**/*', async route=>{
        const url = new URL(route.request().url());
        if(url.href === useberryScriptUrl) {
          report.authorizedUseberryIsolations.push({ mode, phase, url: url.href, action: 'fulfill an inert empty JavaScript response; external script is not contacted' });
          return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
        }
        if(url.origin !== origin) { report.diagnostics.push({mode,phase,type:'off-origin',url:url.href}); return route.abort(); }
        await route.continue();
      });
      async function go(url) {
        // Let the prior page's in-flight image requests complete before replacing its document.
        if (page.url() !== 'about:blank') await waitForVisibleImages(page);
        await expect.poll(() => pendingImages.size).toBe(0);
        documentTransition = { from: page.url(), to: origin + url };
        try {
          await page.goto(documentTransition.to, { waitUntil: 'load', timeout: 8000 });
        } finally {
          documentTransition = undefined;
        }
        await page.locator('h1').waitFor();
      }
      const query = page.getByRole('searchbox',{name:'Cari produk'});
      const status = page.locator('.results-header [role=status]');
      const cards = page.locator('.product-card');
      const ids = () => cards.evaluateAll(els=>els.map(el=>el.dataset.productId));
      async function capture(name, fullPage=false) {
        const filename = mode+'-'+name+(fullPage?'-full':'')+'.png';
        if (fullPage) {
          // Bring lazy shelf images into view before capturing the full document.
          for (const image of await page.locator('.product-shelf .product-image img').all()) {
            await image.scrollIntoViewIfNeeded();
            await image.evaluate(img => img.decode());
          }
          await page.evaluate(() => window.scrollTo(0, 0));
        }
        await waitForVisibleImages(page);
        const observation = await page.evaluate(metrics);
        await page.screenshot({ path:path.join(screenshots, filename), fullPage, timeout:10000 });
        report.screens.push({id:mode+'-'+name+(fullPage?'-full':''),filename,mode,mobile,fullPage,url:page.url(),at:new Date().toISOString(),observation});
      }
      async function check(id, run) {
        phase=id;
        try { const result=await run(); report.checks.push({mode,id,pass:result.pass,...result}); }
        catch (e) { report.checks.push({mode,id,pass:false,error:String(e)}); }
      }
      for (const name of Object.keys(kindPaths)) {
        phase=name;
        await go(kindPaths[name]);
        await capture(name);
        if (name === 'home') {
          await capture(name, true);
          await page.locator('#category-laptop').press('Space');
          await expect(page.locator('#category-laptop')).toHaveAttribute('aria-expanded', 'true');
          await capture('home-expanded');
        }
      }
      phase = 'invalid';
      await go(kindPaths.filtered);
      if (width < 1024) await page.locator('#filter-toggle').click();
      await page.locator('#filter-min').fill('10499001');
      await page.locator('#apply-filters').click();
      await expect(page.locator('#filter-min')).toBeFocused();
      await expect(status).toHaveText('1 produk');
      await expect(page.getByRole('alert')).toContainText('melebihi');
      await expect(page).toHaveURL(origin + kindPaths.filtered);
      await capture('invalid');
      if (standard) {
        const open = async ()=> { if(mobile && !await page.locator('#apply-filters').isVisible()) await page.getByRole('button',{name:'Filter',exact:true}).click(); };
        await check('S01-search-enter-click-alias',async()=>{
          await go('/');
          await query.fill('  LaPtOp  ');
          await query.press('Enter');
          await expect(status).toHaveText('57 produk'); let enter=await ids();
          await go('/');
          await query.fill('laptop');
          await page.getByRole('button',{name:'Cari',exact:true}).click();
          await expect(status).toHaveText('57 produk'); const click=await ids();
          const labels=await page.locator('.related-label').count();
          return {pass:compare(enter,click) && compare(click.slice(0,direct.length),sortedIds(direct)) && compare(click.slice(direct.length),sortedIds(related)) && labels===related.length, direct:direct.length, related:labels, total:click.length};
        });
        await check('S02-exact-model',async()=>{
          await go('/search?q=AL14-44P-R1XH');
          const actual=await ids();
          return {pass:compare(actual,['kg-acer-al14-44p-r1xh']), actual};
        });
        await check('S03-empty-query-keeps-context', async()=>{
          await go('/search?q=laptop&brand=acer');
          const url=page.url();
          const previous=await ids();
          await query.fill('  ');
          await query.press('Enter');
          const error=await page.getByRole('alert').innerText();
          const active=await page.locator(':focus').getAttribute('id');
          return {pass:page.url()===url && compare(previous,await ids()) && active==='product-query',error,active};
        });
        await check('S04-no-result-recovery',async()=>{
          await go(kindPaths.noresult);
          const no=await status.innerText();
          await page.getByRole('button',{name:'Ubah kata kunci'}).click();
          const selection=await query.evaluate(el=>[el.selectionStart,el.selectionEnd]);
          await query.fill('AL14-44P-R1XH');
          await query.press('Enter');
          await expect(status).toHaveText('1 produk'); return {pass:no==='0 produk' && selection[1]>0 && compare(await ids(),['kg-acer-al14-44p-r1xh']),selection};
        });
        await check('S05-parent-discovery',async()=>{
          await go('/');
          await page.getByRole('button',{name:'Laptop',exact:true}).press('Space');
          await page.getByRole('navigation', { name: 'Jelajahi kategori' })
            .getByRole('link', { name: 'Lihat semua Laptop', exact: true }).press('Enter');
          await expect(status).toHaveText('51 produk');
          const actual=await ids();
          return {pass:compare([...actual].sort(),sortedIds(direct)),count:actual.length,heading:await page.locator('h1').innerText()};
        });
        await check('S06-child-membership-and-recovery',async()=>{
          await go('/');
          await page.getByRole('button',{name:'Laptop',exact:true}).click();
          await page.getByRole('navigation', { name: 'Jelajahi kategori' })
            .getByRole('link', { name: 'Laptop Gaming', exact: true }).click(); await expect(status).toHaveText('24 produk');
          const actual=await ids();
          await page.getByRole('link',{name:'Kembali ke Beranda'}).click(); await expect(page.getByRole('heading',{name:'Jelajahi kategori'})).toBeVisible();
          return {pass:compare([...actual].sort(),sortedIds(products.filter(p=>p.subcategory_id==='laptop-gaming'))) && new URL(page.url()).pathname==='/',count:actual.length};
        });
        for(const kind of ['search','category']) {
          await check('S07-S11-filters-'+kind,async()=>{
            const location = kind==='search'?'/search?q=laptop':'/kategori/laptop';
            const min=page.getByLabel('Harga minimum (Rp)');
            const max=page.getByLabel('Harga maksimum (Rp)');
            const brand=page.getByLabel('Merek',{exact:true});
            const apply=page.getByRole('button',{name:'Terapkan filter'});
            await go(location);
            await expect(status).toHaveText(kind==='search'?'57 produk':'51 produk'); const base=await ids();
            await open();
            await min.fill('10000000');
            await max.fill('10499000');
            await brand.selectOption('acer');
            await apply.click();
            await expect(status).toHaveText('1 produk'); const filtered=await ids();
            const kept=page.url();
            const applyFocus=await page.locator(':focus').getAttribute('id');
            if (kind === 'category') await capture('category-filtered');
            await open();
            await min.fill('10499001');
            await apply.click();
            const invalid=(await page.getByRole('alert').innerText()).includes('melebihi');
            const invalidKept=page.url()===kept && compare(filtered,await ids());
            if (kind === 'category') await capture('category-invalid');
            await page.getByRole('button',{name:/Hapus filter harga/}).click();
            await expect(status).toHaveText('6 produk'); const brandOnly=await ids();
            await open();
            await min.fill('1');
            await max.fill('10000');
            await apply.click();
            await expect(status).toHaveText('0 produk'); const empty=(await status.innerText())==='0 produk' && await page.getByRole('heading',{name:/cocok dengan filter aktif/}).isVisible();
            if (kind === 'category') await capture('category-empty');
            await page.getByRole('button',{name:'Ubah filter'}).click();
            const editFocus=await page.locator(':focus').getAttribute('id');
            await page.getByRole('button',{name:'Hapus semua filter'}).last().click();
            await expect(status).toHaveText(base.length+' produk'); const restored=await ids();
            return {pass:compare(filtered,['kg-acer-al14-44p-r1xh']) && invalid && invalidKept && brandOnly.length===6 && empty && compare(restored,base) && editFocus==='filter-min',base:base.length,filtered,invalid,invalidKept,brandOnly:brandOnly.length,empty,editFocus,applyFocus,restored:restored.length};
          });
        }
        await check('S12-history-and-context',async()=>{
          await go('/');
          await query.fill('laptop');
          await query.press('Enter');
          await open();
          await page.getByLabel('Merek',{exact:true}).selectOption('acer');
          await page.getByRole('button',{name:'Terapkan filter'}).click(); await expect(status).toHaveText('6 produk');
          await query.fill('AL14-44P-R1XH');
          await query.press('Enter');
          await page.goBack();
          await expect(status).toHaveText('6 produk'); const back=[page.url(),await status.innerText()];
          await page.reload();
          const reload=[page.url(),await status.innerText()];
          await page.goForward();
          await expect(status).toHaveText('1 produk'); const forward=[page.url(),await status.innerText()];
          return {pass:back[0].includes('brand=acer') && back[1]==='6 produk' && compare(back,reload) && forward[1]==='1 produk',back,reload,forward};
        });
        await check('A11Y-smoke-skip-focus-and-landmarks',async()=>{
          await go('/');
          await page.keyboard.press('Tab');
          const first=await page.evaluate(metrics);
          await page.keyboard.press('Enter');
          const skip=await page.locator(':focus').getAttribute('id');
          await page.keyboard.press('Tab');
          const next=await page.evaluate(metrics);
          await page.keyboard.press('Shift+Tab');
          const preceding = await page.locator(':focus').getAttribute('id');
          await go(kindPaths.laptop);
          const headings=await page.getByRole('heading').count();
          const landmark=await page.getByRole('region',{name:'57 produk'}).count();
          return {pass:first.active==='skip-link' && skip==='content' && next.active==='category-laptop' && ['header-home','submit-search'].includes(preceding) && headings>3 && landmark===1,first:first.active,skip,next:next.active,preceding,visibleFocus:next.focus,headings,landmark};
        });
        await check('categories-all-direct-and-invalid',async()=>{
          const observed={};
          for(const slug of ['laptop','laptop/laptop-kerja','laptop/laptop-gaming','komponen-pc','komponen-pc/ssd','aksesori','aksesori/kabel-daya','aksesori/dudukan-laptop','laptop/ssd','unknown']) {
            await go('/kategori/'+slug);
            observed[slug]=(await ids()).length;
          }
          return {pass:compare(Object.values(observed),[51,27,24,26,26,23,20,3,0,0]) && await page.getByRole('heading',{name:'Kategori tidak ditemukan.'}).isVisible(),observed};
        });
        await check('card-catalog-and-fallback',async()=>{
          await go('/search?q=laptop');
          const mismatches=await cards.evaluateAll((els,catalog)=>els.flatMap(el=>{
            const p=catalog.products.find(item=>item.id===el.dataset.productId);
            return p && el.querySelector('h3').textContent===p.name &&
              el.querySelector('.price-display span').textContent==='Rp'+p.price_idr.toLocaleString('id-ID') &&
              el.querySelector('.price-display p').textContent==='Harga simulasi' &&
              el.querySelector('.product-image').dataset.mediaClass === (catalog.mapping[p.id] ? 'B' : 'C') &&
              (catalog.mapping[p.id] ?
                el.querySelector('img').alt === '' && el.querySelector('.media-disclosure').textContent === 'Ilustrasi produk'
                : el.querySelector('.image-placeholder').textContent === 'Gambar tidak tersedia')
              ? [] : [el.dataset.productId];
          }), { products, mapping: manifest.product_mapping });
          return {pass:mismatches.length===0,mismatches,count:await cards.count()};
        });
      }
      await context.close();
    }
    const response = await fetch(origin+'/assets/audit-missing.js');
    const asset = buildFiles.find(name => name.endsWith('.js'));
    const good = await fetch(origin+'/assets/'+asset);
    const index = await fetch(origin+'/kategori/laptop/laptop-gaming');
    const unknown = await fetch(origin+'/audit-unknown-route');
    const assetPage = await browser.newPage();
    try {
      await assetPage.goto(origin);
      const assets = [
        ...Object.entries(manifest.assets),
        ...Object.entries(storefrontMedia.assets).map(([id, asset]) => [`b2-${id}`, asset]),
        ...Object.entries(storefrontMedia.reuse),
      ];
      const decoded = await assetPage.evaluate(async entries => {
        return Promise.all(entries.map(async ([id, asset]) => {
          const image = new Image();
          image.src = asset.path;
          await image.decode();
          return { id, path: asset.path, width: image.naturalWidth, height: image.naturalHeight };
        }));
      }, assets);
      report.assets = decoded.map((actual, index) => {
        const [, expected] = assets[index];
        const hash = sha256(path.join(buildDir, actual.path));
        return { ...actual, sha256: hash, pass: actual.width === expected.width &&
          actual.height === expected.height && hash === expected.sha256 };
      });
      for (const width of [320, 720]) {
        await assetPage.setViewportSize({ width, height: 900 });
        for (const [state, route] of Object.entries(kindPaths)) {
          await assetPage.goto(origin + route);
          await assetPage.getByRole('heading', { level: 1 }).waitFor();
          if (state === 'laptop') {
            await assetPage.locator('#filter-toggle').press('Space');
            await expect(assetPage.locator('#filter-min')).toBeVisible();
          }
          const layout = await assetPage.evaluate(metrics);
          report.extended.push({ width, state, pass: layout.pageWidth === width &&
            !layout.clipped.length && !layout.undersizedTargets.length && !layout.editorialOverlap });
        }
      }
    } finally {
      await assetPage.close();
    }
    report.localHttp = {
      missingAsset:{status:response.status,mime:response.headers.get('content-type')},
      existingJs:{status:good.status,mime:good.headers.get('content-type')},
      directRoute:{status:index.status,mime:index.headers.get('content-type')},
      unknownDocument:{status:unknown.status,mime:unknown.headers.get('content-type')}
    };
  } finally {
    if(browser) await browser.close();
    if(server) await new Promise((resolve,reject)=>server.httpServer.close(e=>e?reject(e):resolve()));
    report.closed = new Date().toISOString();
    fs.writeFileSync(path.join(evidence, 'browser-audit.json'), JSON.stringify(report, null, 2) + '\n');
    const matrix = report.screens.length === 60 && report.screens.every(({ observation: m }) =>
      m.pageWidth === m.innerWidth && !m.clipped.length && !m.undersizedTargets.length && !m.editorialOverlap);
    const visibility = report.screens.filter(({ mode, id }) =>
      ['390x844', '1440x900'].includes(mode) && id === mode + '-laptop');
    const visible = visibility.length === 2 && visibility.every(({ observation: m }) =>
      m.firstId === 'kg-acer-al14-44p-r1xh' && m.firstName.visible && m.firstPrice.visible &&
      m.firstName.bottom <= m.innerHeight && m.firstPrice.bottom <= m.innerHeight &&
      m.scrollY === 0 && m.devicePixelRatio === 1 && m.filterExpanded === 'false');
    const success = report.checks.filter(check => check.pass).length;
    const http = report.localHttp;
    // Vite Preview applies its own SPA fallback. Hosted 404 and response headers require a Vercel check.
    const smoke = http?.existingJs.status === 200 &&
      /javascript/.test(http.existingJs.mime) && http.directRoute.status === 200 && /text\/html/.test(http.directRoute.mime);
    console.log(JSON.stringify({ browser: report.browser, checks: [success, report.checks.length],
      screenshots: report.screens.length, matrix, visible, smoke, diagnostics: report.diagnostics.length,
      useberryIsolationRequests: report.authorizedUseberryIsolations.length,
      assetDecodes: report.assets?.length, extended: report.extended.filter(check => check.pass).length }));
    if (report.checks.length !== 24 || success !== 24 || !matrix || !visible || !smoke ||
      !report.authorizedUseberryIsolations.length || report.unexpectedUseberryFailures.length || report.diagnostics.length || !report.assets?.every(asset => asset.pass) ||
      report.extended.some(check => !check.pass)) process.exitCode = 1;
  }
})().catch(err=>{ console.error(err); process.exitCode=1; });
