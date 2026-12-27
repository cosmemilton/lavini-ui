// Fotografa e audita páginas do catálogo com o Chrome instalado na máquina.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';
import { ENDERECO, TRABALHO } from './comum.mjs';

const AXE = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const RUIDO = /tile\.openstreetmap|basemaps|net::ERR_|Download the React DevTools|favicon/i;

export const abrirNavegador = () => chromium.launch({ channel: 'chrome', headless: true, args: ['--disable-gpu', '--hide-scrollbars'] });

async function auditar(pagina, alvo, noCelular) {
  return pagina.evaluate(async ({ alvo, noCelular }) => {
    const raiz = document.querySelector(alvo) ?? document.body;
    const r = await window.axe.run(raiz, { resultTypes: ['violations'], runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] });
    const onde = (el) => { const s = el.closest('[data-exemplo]')?.dataset.exemplo ?? 'camada'; const c = [...el.classList].find((x) => x.startsWith('lavini-')) ?? el.tagName.toLowerCase(); return `${s} > .${c}`; };
    const axe = r.violations.map((v) => ({ regra: v.id, vezes: v.nodes.length, onde: v.nodes.slice(0, 3).map((n) => { const el = document.querySelector(n.target[0]); const d = n.any[0]?.data; return (el ? onde(el) : String(n.target[0])) + (d?.contrastRatio ? ` (${d.contrastRatio}:1, ${d.fgColor} sobre ${d.bgColor})` : ''); }) }));
    const largura = document.documentElement.clientWidth; const vazamento = []; const cortados = []; const pequenos = [];
    for (const el of raiz.querySelectorAll('*')) {
      const e = getComputedStyle(el); const q = el.getBoundingClientRect(); if (!q.width || e.visibility === 'hidden') continue;
      let rola = false; for (let p = el.parentElement; p && p !== raiz; p = p.parentElement) if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) { rola = true; break; }
      if (!rola && (q.right > largura + 1 || q.left < -1)) vazamento.push(`${onde(el)} passa ${Math.round(Math.max(q.right - largura, -q.left))}px`);
      const temTexto = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (temTexto && !el.closest('.lavini-sr-only') && /hidden|clip/.test(e.overflow + e.overflowX) && e.textOverflow !== 'ellipsis' && e.webkitLineClamp === 'none' && (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 3)) cortados.push(`${onde(el)}: "${el.textContent.trim().slice(0, 30)}"`);
      if (noCelular && el.matches('button, a[href], input:not([type=hidden]), select, [role=button], [role=tab], [role=menuitem]') && !el.closest('[inert]') && q.height < 24 && q.width < 24) pequenos.push(`${onde(el)} ${Math.round(q.width)}×${Math.round(q.height)}`);
    }
    return { axe, vazamento: [...new Set(vazamento)].slice(0, 6), cortados: [...new Set(cortados)].slice(0, 6), pequenos: [...new Set(pequenos)].slice(0, 6), quebrados: [...document.querySelectorAll('[data-quebrou]')].map((e) => e.textContent) };
  }, { alvo, noCelular });
}

/** Fotografa um componente: página inteira e cada exemplo com camada aberta. */
export async function fotografar(navegador, { slug, tema = 'dia', largura = 1200, soMiniatura = false, abertos = true }) {
  const contexto = await navegador.newContext({ viewport: { width: largura, height: 860 }, deviceScaleFactor: 1, locale: 'pt-BR', reducedMotion: 'no-preference', hasTouch: largura < 700 });
  const pagina = await contexto.newPage(); const console_ = [];
  pagina.on('console', (m) => { if (m.type() === 'error' && !RUIDO.test(m.text())) console_.push(m.text().slice(0, 260)); });
  pagina.on('pageerror', (e) => console_.push(`exceção: ${e.message.slice(0, 260)}`));
  const base = path.join(TRABALHO, 'fotos', `${slug}-${tema}${largura < 700 ? '-celular' : ''}`); fs.mkdirSync(path.dirname(base), { recursive: true });
  const saida = { slug, tema, largura, foto: `${base}.png`, abertos: [] };
  try {
    await pagina.goto(`${ENDERECO}/?foto=${slug}&tema=${tema}${soMiniatura ? '&parte=miniatura' : ''}`, { waitUntil: 'load', timeout: 30000 });
    await pagina.waitForSelector('html[data-foto-pronta]', { timeout: 20000 });
    await pagina.evaluate(AXE);
    const altura = await pagina.evaluate(() => document.documentElement.scrollHeight);
    await pagina.setViewportSize({ width: largura, height: Math.min(Math.max(altura, 500), 4200) });
    await pagina.waitForTimeout(150);
    await pagina.screenshot({ path: saida.foto });
    Object.assign(saida, await auditar(pagina, '[data-palco]', largura < 700));
    await pagina.setViewportSize({ width: largura, height: 860 });
    const gatilhos = abertos && !soMiniatura ? await pagina.locator('section:not([data-exemplo="Miniatura"]) [data-abrir]').count() : 0;
    for (let i = 0; i < Math.min(gatilhos, 6); i++) {
      const g = pagina.locator('section:not([data-exemplo="Miniatura"]) [data-abrir]').nth(i);
      try {
        const modo = await g.getAttribute('data-abrir'); await g.scrollIntoViewIfNeeded({ timeout: 3000 });
        if (modo === 'hover') await g.hover({ timeout: 3000 }); else if (modo === 'focus') await g.focus({ timeout: 3000 }); else if (modo === 'contextmenu') await g.click({ button: 'right', timeout: 3000 }); else await g.click({ timeout: 3000 });
        await pagina.waitForTimeout(650);
        const arquivo = `${base}-aberto${i + 1}.png`; await pagina.screenshot({ path: arquivo });
        const a = await auditar(pagina, 'body', largura < 700); saida.abertos.push({ foto: arquivo, axe: a.axe, vazamento: a.vazamento, cortados: a.cortados });
        await pagina.keyboard.press('Escape'); await pagina.mouse.move(2, 2); await pagina.waitForTimeout(400);
      } catch (e) { saida.abertos.push({ erro: `gatilho ${i + 1}: ${e.message.split('\n')[0].slice(0, 160)}` }); }
    }
  } catch (e) { saida.falha = e.message.split('\n')[0].slice(0, 240); }
  saida.console = [...new Set(console_)].slice(0, 5); await contexto.close(); return saida;
}

export async function fotografarMural(navegador, { mural, tema = 'dia', largura = 1400, saida }) {
  const pagina = await navegador.newPage({ viewport: { width: largura, height: 900 } });
  await pagina.goto(`${ENDERECO}/?mural=${mural}&tema=${tema}`, { waitUntil: 'load', timeout: 30000 });
  await pagina.waitForSelector('html[data-foto-pronta]', { timeout: 40000 }); await pagina.waitForTimeout(500);
  const foto = saida ?? path.join(TRABALHO, 'fotos', `mural-${mural.replace(/\W+/g, '-').slice(0, 40)}-${tema}.png`); fs.mkdirSync(path.dirname(foto), { recursive: true });
  await pagina.screenshot({ path: foto, fullPage: true }); await pagina.close(); return { foto };
}

/** Resumo legível: só o que precisa de ação. */
export function resumir(r) {
  const p = [];
  if (r.falha) p.push(`FALHA ${r.falha}`);
  r.console?.forEach((c) => p.push(`console: ${c}`)); r.quebrados?.forEach((q) => p.push(`quebrou: ${q}`));
  const lista = (o, pre = '') => { o.axe?.forEach((v) => p.push(`${pre}${v.regra} ×${v.vezes}: ${v.onde.join(' ; ')}`)); o.vazamento?.forEach((v) => p.push(`${pre}vaza: ${v}`)); o.cortados?.forEach((v) => p.push(`${pre}texto cortado: ${v}`)); o.pequenos?.forEach((v) => p.push(`${pre}alvo pequeno: ${v}`)); };
  lista(r); r.abertos?.forEach((a, i) => (a.erro ? p.push(a.erro) : lista(a, `aberto ${i + 1}: `)));
  return p;
}

/** Fotografa uma rota do catálogo (não um componente isolado), rolando a página para montar o que é preguiçoso. */
export async function fotografarRota(navegador, { rota, tema = 'dia', largura = 1440, abaDaPagina = false }) {
  const pagina = await navegador.newPage({ viewport: { width: largura, height: largura < 700 ? 844 : 900 }, locale: 'pt-BR' }); const console_ = [];
  pagina.on('console', (m) => { if (m.type() === 'error' && !RUIDO.test(m.text())) console_.push(m.text().slice(0, 260)); }); pagina.on('pageerror', (e) => console_.push(`exceção: ${e.message.slice(0, 260)}`));
  const foto = path.join(TRABALHO, 'fotos', `rota-${rota.replace(/\W+/g, '-') || 'inicio'}-${tema}-${largura}.png`); fs.mkdirSync(path.dirname(foto), { recursive: true });
  const saida = { slug: rota, tema, largura, foto };
  try {
    await pagina.goto(`${ENDERECO}/${rota}`, { waitUntil: 'networkidle', timeout: 40000 }); await pagina.evaluate(() => document.fonts.ready);
    if (tema === 'noite') await pagina.evaluate(() => (document.documentElement.dataset.laviniTheme = 'dark'));
    if (!abaDaPagina) await pagina.evaluate(async () => { for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 9000); y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); } scrollTo(0, 0); });
    await pagina.waitForTimeout(700); const altura = await pagina.evaluate(() => document.documentElement.scrollHeight);
    await pagina.screenshot({ path: foto, fullPage: true, clip: { x: 0, y: 0, width: largura, height: Math.min(altura, abaDaPagina ? 900 : 3600) } });
    await pagina.evaluate(AXE); Object.assign(saida, await auditar(pagina, 'body', largura < 700));
  } catch (e) { saida.falha = e.message.split('\n')[0].slice(0, 240); }
  saida.console = [...new Set(console_)].slice(0, 5); await pagina.close(); return saida;
}
