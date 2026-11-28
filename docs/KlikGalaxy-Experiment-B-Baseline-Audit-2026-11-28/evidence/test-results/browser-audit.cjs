
const { chromium } = require('playwright'); const { expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

const evidence = path.resolve('../../evidence');
const before = JSON.parse(fs.readFileSync(path.join(evidence, 'integrity/before.json'), 'utf8').replace(/^\uFEFF/, ''));
const products = require('./shared-data/products.json');
const typeOf = (p) => p.product_type_id;
const direct = products.filter(p => typeOf(p) === 'laptop');
const related = products.filter(p => typeOf(p) !== 'laptop' && (p.related_to_type_ids ?? []).includes('laptop'));
const sortedIds = (records) => records.map(p => p.id).sort();
const compare = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const report = { started: new Date().toISOString(), source: before.head, status: before.status, screens: [], checks: [], diagnostics: [] };
const screenshots = path.join(evidence, 'screenshots');
const kindPaths = {
  home: '/', laptop: '/search?q=laptop', gaming: '/kategori/laptop/laptop-gaming',
  filtered: '/search?q=laptop&min=10000000&max=10499000&brand=acer',
  noresult: '/search?q=zzkg-unmatched-742', empty: '/search?q=laptop&min=1&max=10000&brand=acer',
};
const viewports = [[360,800],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
const mime = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.png':'image/png' };
function metrics() {
  const one = s => document.querySelector(s);
  const n = el => el ? Math.round(el.getBoundingClientRect().top) : null;
  const rect = el => { if (!el) return null; const {x,y,width,height} = el.getBoundingClientRect(); return [x,y,width,height].map(v=>Math.round(v*10)/10); };
  const style = el => { if (!el) return null; const c=getComputedStyle(el); return { color:c.color, background:c.backgroundColor, border:c.borderColor, outline:c.outline, offset:c.outlineOffset, shadow:c.boxShadow, font:c.fontFamily, size:c.fontSize, weight:c.fontWeight }; };
  const active = document.activeElement;
  const cards = [...document.querySelectorAll('.product-card')];
  const clipped = [...document.querySelectorAll('main h1, main h2, .product-card h3, .button, .category-trigger')]
    .filter(el => el.getClientRects().length && el.scrollWidth > el.clientWidth + 1)
    .map(el=>el.textContent.trim().slice(0,70));
  return {
    innerWidth, innerHeight, pageWidth:document.documentElement.scrollWidth,
    heading:one('h1')?.textContent, result:one('.results-header [role=status]')?.textContent, active:active?.id,
    cardCount:cards.length, firstProductNameTop:n(one('.product-card h3')), firstPriceTop:n(one('.price-display span')),
    namesAboveFold:cards.filter(card=>card.querySelector('h3').getBoundingClientRect().bottom <= innerHeight).length,
    pricesAboveFold:cards.filter(card=>card.querySelector('.price-display span').getBoundingClientRect().bottom <= innerHeight).length,
    fallbackCount:document.querySelectorAll('.image-placeholder').length,
    images:[...document.images].map(i=>({url:i.currentSrc,ok:i.complete && i.naturalWidth > 0,alt:i.alt})),
    search:rect(one('#product-query')), submit:rect(one('#submit-search')), category:rect(one('.category-trigger')),
    promotion:rect(one('.secondary-panel')), filter:rect(one('.filter-panel')), filterToggle:rect(one('.filter-toggle')),
    back:rect(one('#back-home')), chip:rect(one('.chip')), slot:rect(one('.product-image')),
    cols:one('.cards-grid') ? getComputedStyle(one('.cards-grid')).gridTemplateColumns : null,
    header:style(one('.site-header')), primary:style(one('.button.primary')), body:style(document.body),
    h1:style(one('h1')), price:style(one('.price-display span')), focus:style(active), clipped,
  };
}
(async () => {
  let server;
  let browser;
  try {


    server = await (await import('vite')).preview({ preview: { host:'127.0.0.1', port: 4209, strictPort:true }, logLevel:'silent' });
    const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
    report.origin = origin;
    browser = await chromium.launch({ channel:'chrome', headless:true, args:['--disable-crashpad-for-testing'] });
    report.browser = browser.version();
    report.transport = 'Vite preview HTTP';
    const probe = await browser.newPage();
    try { await probe.goto(origin, {timeout:5000}); await probe.locator('h1').waitFor({timeout:3000}); }
    catch (e) { report.probeError = String(e); report.transport = 'intercepted local build'; }
    finally { await probe.close(); }
    for (const [width,height] of viewports) {
      const mode = width+'x'+height;
      const standard = width === 390 || width === 1440;
      const mobile = width <= 390;
      const context = await browser.newContext({ viewport:{width,height}, deviceScaleFactor:1, isMobile:mobile, hasTouch:mobile, reducedMotion:'reduce' });
      const page = await context.newPage();
      page.setDefaultTimeout(3500);
      let phase;
      page.on('pageerror', error=>report.diagnostics.push({mode,phase,type:'exception',message:error.message}));
      page.on('console', msg=>{if(['error','warning'].includes(msg.type())) report.diagnostics.push({mode,phase,type:msg.type(),message:msg.text()});});
      page.on('requestfailed', req=>report.diagnostics.push({mode,phase,type:'requestfailed',url:req.url(),failure:req.failure()}));
      page.on('response', res=>{if(res.status()>=400)report.diagnostics.push({mode,phase,type:'http',url:res.url(),status:res.status()});});
      await page.route('**/*', async route=>{
        const url = new URL(route.request().url());
        if(url.origin !== origin) { report.diagnostics.push({mode,phase,type:'off-origin',url:url.href}); return route.abort(); }
        if(report.transport === 'Vite preview HTTP') return route.continue();
        const ext = path.extname(url.pathname);
        const file = path.resolve('dist', '.' + (ext ? url.pathname : '/index.html'));
        if (!file.startsWith(path.resolve('dist')+path.sep) || !fs.existsSync(file)) return route.fulfill({status:404});
        return route.fulfill({status:200,body:fs.readFileSync(file),contentType:mime[ext||'.html']});
      });
      async function go(url) {
        await page.goto(origin + url, {waitUntil:'load',timeout:8000});
        await page.locator('h1').waitFor();
      }
      const query = page.getByRole('searchbox',{name:'Cari produk'});
      const status = page.locator('.results-header [role=status]');
      const cards = page.locator('.product-card');
      const ids = () => cards.evaluateAll(els=>els.map(el=>el.dataset.productId));
      async function capture(name, fullPage=false) {
        const filename = mode+'-'+name+(fullPage?'-full':'')+'.png';
        const observation = await page.evaluate(metrics);
        await page.screenshot({ path:path.join(screenshots, filename), fullPage, timeout:10000 });
        report.screens.push({id:mode+'-'+name+(fullPage?'-full':''),filename,mode,mobile,fullPage,url:page.url(),at:new Date().toISOString(),observation});
      }
      async function check(id, run) {
        phase=id;
        try { const result=await run(); report.checks.push({mode,id,pass:result.pass,...result}); }
        catch (e) { report.checks.push({mode,id,pass:false,error:String(e)}); }
      }
      for (const name of standard ? Object.keys(kindPaths) : ['home','laptop','gaming']) {
        phase=name;
        await go(kindPaths[name]);
        await capture(name);
        if(standard && name==='home') await capture(name,true);
      }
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
          await page.getByRole('link',{name:'Lihat semua Laptop'}).press('Enter'); await expect(status).toHaveText('51 produk');
          const actual=await ids();
          return {pass:compare([...actual].sort(),sortedIds(direct)),count:actual.length,heading:await page.locator('h1').innerText()};
        });
        await check('S06-child-membership-and-recovery',async()=>{
          await go('/');
          await page.getByRole('button',{name:'Laptop',exact:true}).click();
          await page.getByRole('link',{name:'Laptop Gaming',exact:true}).click(); await expect(status).toHaveText('24 produk');
          const actual=await ids();
          await page.getByRole('link',{name:'Kembali ke Beranda'}).click(); await expect(page.getByRole('heading',{name:'Temukan produk komputer'})).toBeVisible();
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
            await open();
            await min.fill('10499001');
            await apply.click();
            const invalid=(await page.getByRole('alert').innerText()).includes('melebihi');
            const invalidKept=page.url()===kept && compare(filtered,await ids());
            if (kind==='search') await capture('invalid');
            await page.getByRole('button',{name:/Hapus filter harga/}).click();
            await expect(status).toHaveText('6 produk'); const brandOnly=await ids();
            await open();
            await min.fill('1');
            await max.fill('10000');
            await apply.click();
            await expect(status).toHaveText('0 produk'); const empty=(await status.innerText())==='0 produk' && await page.getByRole('heading',{name:/cocok dengan filter aktif/}).isVisible();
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
          await go(kindPaths.laptop);
          const headings=await page.getByRole('heading').count();
          const landmark=await page.getByRole('region',{name:'57 produk'}).count();
          return {pass:first.active==='skip-link' && skip==='content' && next.active==='product-query' && headings>3 && landmark===1,first:first.active,skip,next:next.active,visibleFocus:next.focus,headings,landmark};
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
            const p=catalog.find(item=>item.id===el.dataset.productId);
            return p && el.querySelector('h3').textContent===p.name &&
              el.querySelector('.price-display span').textContent==='Rp'+p.price_idr.toLocaleString('id-ID') &&
              el.querySelector('.price-display p').textContent==='Harga simulasi' &&
              el.querySelector('.image-placeholder') ? [] : [el.dataset.productId];
          }),products);
          return {pass:mismatches.length===0,mismatches,count:await cards.count()};
        });
      }
      await context.close();
    }
    const response = await fetch(origin+'/assets/audit-missing.js');
    const asset = fs.readdirSync('dist/assets').find(x=>x.endsWith('.js'));
    const good = await fetch(origin+'/assets/'+asset);
    const index = await fetch(origin+'/kategori/laptop/laptop-gaming');
    const unknown = await fetch(origin+'/audit-unknown-route');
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
    fs.writeFileSync(path.join(evidence,'test-results/browser-audit.json'),JSON.stringify(report,null,2));
  }
})().catch(err=>{ console.error(err); process.exitCode=1; });
