import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { preview } from 'vite';
import { chromium } from 'playwright-core';
import dados from '../catalogo/fichas.json' with { type: 'json' };

const app = await preview({ preview: { host: '127.0.0.1', port: 49219, strictPort: true } });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const base = 'http://127.0.0.1:49219/';
let cases = 0;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1.1, a + ' vs ' + b);
async function open(width, theme, path = '#/') {
  const context = await browser.newContext({ viewport: { width, height: 850 }, locale: 'pt-BR',
    reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(mode => { if (!localStorage.getItem('lavini-catalogo')) localStorage.setItem('lavini-catalogo', JSON.stringify({ themeName: mode })); }, theme);
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(mode => document.documentElement.dataset.laviniTheme === mode, theme);
  return { page, context, errors };
}
async function accessibility(page, name) {
  await page.addScriptTag({ path: axe });
  const violations = await page.evaluate(async () => (await window.axe.run(document.querySelector('.lavini-site-shell'), {
    runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']
  })).violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })));
  assert.deepEqual(violations, [], 'Acessibilidade: ' + name);
  cases++;
}
async function geometry(page) {
  const q = await page.evaluate(() => {
    const box = s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.right]; };
    return {
      header: box('.lavini-site-header'), hero: box('.lavini-hero'), search: box('[role=search]'),
      feature: box('.lavini-feature-card'), grid: box('[data-catalog-results]'),
      input: getComputedStyle(document.querySelector('.lavini-input')).display,
      image: document.querySelector('.lavini-feature-card-image').naturalWidth,
      overflow: document.documentElement.scrollWidth > innerWidth,
      dropped: getComputedStyle(document.documentElement).getPropertyValue('--lavini-folhas-com-erro').trim(),
      svg: !!document.querySelector('.lavini-site-backdrop > svg'),
    };
  });
  near(q.header[0], q.hero[0]); near(q.header[1], q.hero[1]); near(q.search[0], q.grid[0]); near(q.feature[1], q.grid[1]);
  assert.equal(q.input, 'flex'); assert.ok(q.image > 0); assert.equal(q.overflow, false); assert.equal(q.dropped, '""'); assert.equal(q.svg, true);
  cases++;
}
async function siteShellGeometry(page, selector, miniature) {
  const shell = page.locator(selector);
  await shell.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const result = await shell.evaluate((el, mini) => {
    const box = node => node.getBoundingClientRect();
    const header = box(el.querySelector('.lavini-site-header'));
    const title = el.querySelector('h2');
    const description = el.querySelector('.lavini-site-main p');
    const footer = box(el.querySelector('.lavini-site-footer'));
    const titleRange = document.createRange();
    titleRange.selectNodeContents(title);
    const titleRects = Array.from(titleRange.getClientRects());
    const bounds = box(el);
    const parent = box(el.parentElement);
    return {
      width: bounds.width, height: bounds.height,
      inside: bounds.left >= parent.left - 1 && bounds.right <= parent.right + 1 &&
        (!mini || bounds.top >= parent.top - 1 && bounds.bottom <= parent.bottom + 1),
      titleLines: titleRects.length,
      titleInside: titleRects.every(r => r.left >= bounds.left - 1 && r.right <= bounds.right + 1 && r.top >= header.bottom - 1 && r.bottom <= footer.top + 1),
      headerGap: box(title).top - header.bottom,
      descriptionGap: box(description).top - box(title).bottom,
      footerGap: footer.top - box(description).bottom,
      overflow: el.scrollWidth > el.clientWidth + 1,
      pageOverflow: document.documentElement.scrollWidth > innerWidth,
    };
  }, miniature);
  assert.ok(result.width >= (miniature ? 200 : 180), JSON.stringify(result));
  assert.ok(result.inside && result.titleInside && !result.overflow && !result.pageOverflow, JSON.stringify(result));
  assert.ok(result.headerGap >= (miniature ? 4 : 16) && result.descriptionGap >= 0 && result.footerGap >= 0, JSON.stringify(result));
  if (miniature) {
    assert.equal(result.titleLines, 1, JSON.stringify(result));
    // A miniatura aplica apenas maxWidth: a largura da shell deve vir da biblioteca.
    const fillsContainer = await shell.evaluate(el =>
      el.style.width === '' && Math.abs(el.offsetWidth - Math.min(el.parentElement.clientWidth, 300)) <= 1);
    assert.equal(fillsContainer, true, 'SiteShell sem largura inline deve preencher o container até maxWidth');
  }
  cases++;
}
try {
  for (const width of [320, 390, 768, 1536]) for (const theme of ['light', 'dark']) {
    const {page, context, errors} = await open(width, theme, '#/?q=shell');
    const card = page.locator('article').filter({ has: page.locator('#cartao-site-shell') });
    await card.scrollIntoViewIfNeeded();
    await siteShellGeometry(page, 'article:has(#cartao-site-shell) .lavini-site-shell', true);
    await card.locator('#cartao-site-shell').click();
    await page.waitForURL('**/#/c/site-shell');
    await siteShellGeometry(page, '#exemplo-1 .lavini-site-shell', false);
    assert.deepEqual(errors, []);
    await context.close();
  }
  for (const width of [320, 390, 768, 1024, 1280, 1376, 1920]) for (const theme of ['light', 'dark']) {
    const {page, context, errors} = await open(width, theme);
    await geometry(page);
    if ([390, 1376].includes(width)) await accessibility(page, width + '/' + theme);
    assert.equal(await page.locator('[data-catalog-results] > article').count(), dados.length);
    assert.deepEqual(errors, []);
    await context.close();
  }
  const {page, context, errors} = await open(1376, 'light');
  const search = page.getByRole('searchbox', { name: 'Buscar componentes' });
  await search.fill('LaviniButton');
  await page.waitForFunction(n => document.querySelectorAll('[data-catalog-results] > article').length < n, dados.length);
  await page.getByRole('button', { name: 'Buscar', exact: true }).click();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'todos');
  await page.getByRole('button', { name: 'Limpar filtros' }).click();
  await page.waitForFunction(n => document.querySelectorAll('[data-catalog-results] > article').length === n, dados.length);
  assert.equal(await search.inputValue(), '');
  await page.getByRole('button', { name: /^Formulários/ }).click();
  const categoryCount = dados.filter(f => f.categoria === 'Formulários').length;
  await page.waitForFunction(n => document.querySelectorAll('[data-catalog-results] > article').length === n, categoryCount);
  await page.getByRole('button', { name: 'Limpar filtros' }).click();
  await page.locator('#destaque').click();
  await page.waitForURL('**/#/c/button');
  await page.locator('#exemplo-1').waitFor();
  assert.equal(await page.locator('h1').first().textContent(), 'LaviniButton');
  const details = page.locator('details[data-appearance="bar"]').first();
  await details.locator('summary').click();
  assert.equal(await details.getAttribute('open'), '');
  await details.locator('summary').click();
  assert.equal(await details.getAttribute('open'), null);
  await page.getByRole('button', { name: 'Copiar importação' }).click();
  await page.waitForFunction(async () => (await navigator.clipboard.readText()).includes('LaviniButton'));
  await page.getByRole('button', { name: 'Props', exact: true }).click();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'props');
  await page.goBack(); await page.waitForURL('**/#/');
  await page.locator('#destaque').waitFor();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'destaque');
  const densidade = page.getByRole('button', { name: /^Densidade:/ });
  await densidade.click();
  const radios = page.getByRole('radiogroup', { name: 'Densidade' }).getByRole('radio');
  assert.deepEqual(await radios.evaluateAll(els => els.map(el => el.value)), ['comfortable', 'compact', 'dense']);
  await radios.first().press('ArrowRight');
  await page.waitForFunction(() => document.documentElement.dataset.laviniDensity === 'compact');
  await radios.nth(1).press('ArrowRight');
  await page.waitForFunction(() => document.documentElement.dataset.laviniDensity === 'dense');
  await page.keyboard.press('Escape');
  await page.getByRole('radiogroup', { name: 'Densidade' }).waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label')?.startsWith('Densidade:'));
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.laviniDensity === 'dense');
  await geometry(page);
  await densidade.click();
  await radios.nth(2).press('ArrowLeft');
  await radios.nth(1).press('ArrowLeft');
  await page.waitForFunction(() => document.documentElement.dataset.laviniDensity === 'comfortable');
  await page.keyboard.press('Escape');
  cases += 5;
  await page.locator('.lavini-site-header .lavini-theme-toggle').click();
  await page.waitForFunction(() => document.documentElement.dataset.laviniTheme === 'dark');
  await page.reload(); await page.waitForFunction(() => document.documentElement.dataset.laviniTheme === 'dark');
  await page.locator('.lavini-site-header').getByRole('link', { name: 'Como usar' }).click();
  await page.getByRole('heading', { name: 'Como usar' }).waitFor();
  assert.ok((await page.locator('.lavini-code-block').first().textContent()).includes('npm install lavini-ui'));
  assert.deepEqual(errors, []);
  await context.close();
  cases += 10;
  const mobile = await open(390, 'dark');
  const menu = mobile.page.getByRole('button', { name: 'Abrir menu' });
  await menu.click();
  assert.equal(await mobile.page.getByRole('button', { name: 'Fechar menu' }).getAttribute('aria-expanded'), 'true');
  await mobile.page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await menu.evaluate(el => el === document.activeElement), true);
  await menu.click();
  await mobile.page.locator('.lavini-site-header').getByRole('link', { name: 'Como usar' }).click();
  await mobile.page.getByRole('heading', { name: 'Como usar' }).waitFor();
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await mobile.page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await mobile.page.locator('[aria-label="Comparação de densidades"]').waitFor();
  await mobile.page.getByRole('button', { name: /^Densidade:/ }).click();
  await mobile.page.locator('.lavini-radio-group-option').filter({ hasText: 'Denso' }).click();
  await mobile.page.waitForFunction(() => document.documentElement.dataset.laviniDensity === 'dense');
  await mobile.page.keyboard.press('Escape');
  assert.equal(await mobile.page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await accessibility(mobile.page, 'guia mobile denso');
  cases += 2;
  assert.deepEqual(mobile.errors, []); await mobile.context.close(); cases += 4;
  console.log('Catálogo: ' + cases + ' verificações concluídas.');
} finally {
  await browser.close();
  await new Promise(resolve => app.httpServer.close(resolve));
}
