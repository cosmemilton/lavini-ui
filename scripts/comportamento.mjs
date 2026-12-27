// node scripts/comportamento.mjs [lote|slug ...]
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as iguais, inspect } from 'node:util';
import { chromium } from 'playwright-core';
import { abrirNavegador } from './camera.mjs';
import { observar, preparar } from './comportamento/observacao.mjs';

const endereco = process.env.LAVINI_ENDERECO ?? 'http://127.0.0.1:5199';
const entrada = '/catalogo/main.tsx';
const fichas = JSON.parse(readFileSync(new URL('../docs/fichas.json', import.meta.url)));
const lotes = ['base', 'acoes', 'campos', 'conteudo', 'moldura', 'estrutura', 'selecao', 'dados'];
const pedidos = process.argv.slice(2);
const fila = fichas.filter(({ slug, lote }) => !pedidos.length || pedidos.includes(lote) || pedidos.includes(slug))
  .sort((a, b) => lotes.indexOf(a.lote) - lotes.indexOf(b.lote));
const testes = [];
let total = 0, falhas = 0;
const breve = valor => (typeof valor === 'string' ? valor : inspect(valor, { breakLength: Infinity }))
  .replace(/\x1b\[\d+m/g, '').replace(/\s+/g, ' ').slice(0, 480);

function igual(obtido, esperado) {
  if (!iguais(obtido, esperado)) throw Object.assign(new Error(), { obtido, esperado });
}

async function esperar(ler, esperado) {
  const ate = Date.now() + 3500;
  let valor;
  do {
    valor = await ler();
    if (iguais(valor, esperado)) return;
    await new Promise(resolve => setTimeout(resolve, 20));
  } while (Date.now() < ate);
  igual(valor, esperado);
}

async function caso(slug, nome, executar) {
  total++;
  try {
    await executar();
    return true;
  } catch (erro) {
    falhas++;
    const { esperado, obtido } = erro && 'esperado' in Object(erro)
      ? erro : { esperado: 'concluir sem erro', obtido: erro?.message || erro };
    console.log(`${slug} · ${nome} | esperado ${breve(esperado)} | obtido ${breve(obtido)}`);
    return false;
  }
}

async function carregar(url) {
  const resposta = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (!resposta.ok) throw Error(url + ' HTTP ' + resposta.status);
  return resposta.text();
}

async function abrir(p, slug) {
  const pagina = endereco + '/?foto=' + slug + '&tema=dia';
  await p.route(url => url.origin !== endereco || url.pathname === entrada, async rota => {
    const url = new URL(rota.request().url());
    if (url.origin !== endereco) {
      // O mapa usa ladrilhos locais vazios. Nenhum pedido sai para a rede.
      if (url.hostname === 'tile.openstreetmap.org') return rota.fulfill({
        contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"/>',
      });
      return rota.abort();
    }
    // Expõe a raiz apenas na resposta de teste para desmontar pelo React.
    const modulo = await carregar(url);
    await rota.fulfill({ contentType: 'text/javascript', body: modulo + '\nwindow.raizDemo = raiz;' });
  });
  await p.addInitScript(observar, slug);
  await p.goto(pagina, { waitUntil: 'domcontentloaded', timeout: 20000 });
  await p.waitForFunction(() => document.querySelector('section[data-exemplo]:not([data-exemplo="Miniatura"]), [data-quebrou], html[data-foto-pronta]') != null,
    null, { timeout: 20000 });
  igual(await p.locator('[data-quebrou]').allTextContents(), []);
}

async function componente(browser, { slug }) {
  const contexto = await browser.newContext({ reducedMotion: 'reduce', locale: 'pt-BR', viewport: { width: 1200, height: 860 },
    serviceWorkers: 'block' });
  const erros = new Set();
  try {
    const p = await contexto.newPage();
    p.setDefaultTimeout(5000);
    p.on('pageerror', erro => erros.add(erro.message));
    p.on('console', msg => { if (['error', 'warning'].includes(msg.type())) erros.add(msg.text()); });
    const demo = p.locator('section[data-exemplo]:not([data-exemplo="Miniatura"])');
    let pronto = false;
    // Em CDP a preferência pode ser redefinida durante a sessão. Verificar a
    // mídia de fato ativa, inclusive depois de redimensionar ou interagir.
    async function reduzirMovimento() {
      const reduzido = () => p.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (!await reduzido()) {
        await p.emulateMedia({ reducedMotion: 'reduce' });
        await esperar(reduzido, true);
      }
    }
    async function montar(fn, arg) {
      if (!pronto) {
        await p.evaluate(preparar, slug);
        pronto = true;
      }
      return p.evaluate(fn, arg);
    }
    if (await caso(slug, 'montagem', async () => {
      await abrir(p, slug);
      await reduzirMovimento();
      igual(await demo.count() > 0, true);
    })) {
      for (const [, nome, executar] of testes.filter(([alvo]) => alvo === slug)) {
        await caso(slug, nome, async () => {
          try { await executar({ p, demo, montar, igual, esperar }); }
          finally { if (pronto) await p.evaluate(() => window.lavini.limpar()); }
        });
      }
      await caso(slug, 'movimento reduzido', async () => {
        await reduzirMovimento();
        const { reduzido, animacoes } = await p.evaluate(() => window.auditar());
        igual(reduzido, true);
        igual(animacoes, []);
      });
      await caso(slug, 'desmontagem', async () => {
        await p.evaluate(async () => {
          window.raizDemo.unmount();
          await new Promise(requestAnimationFrame);
        });
        igual(await p.locator('#raiz > *, [data-quebrou]').count(), 0);
      });
      const { ids, recursos } = await p.evaluate(() => window.auditar());
      await caso(slug, 'ids únicos', () => igual(ids, []));
      await caso(slug, 'limpeza de ouvintes e relógios', () => igual(recursos, []));
    }
  } finally {
    await contexto.close();
    await caso(slug, 'console limpo', () => igual([...erros], []));
  }
}

async function rodar() {
  for (const id of pedidos) {
    if (!fichas.some(f => f.slug === id || f.lote === id))
      await caso(id, 'argumento', () => igual(id, 'lote ou slug conhecido'));
  }
  if (!fila.length) return;
  for (const lote of new Set(fila.map(f => f.lote))) {
    const lista = (await import('./comportamento/' + lote + '.mjs')).default;
    for (const [slug] of lista) {
      if (!fichas.some(f => f.slug === slug && f.lote === lote)) throw Error('Caso fora do lote ' + lote + ' em ' + slug);
    }
    testes.push(...lista);
  }
  const navegador = process.env.LAVINI_CDP
    ? await chromium.connectOverCDP('http://127.0.0.1:9333') : await abrirNavegador();
  try {
    const filas = Math.min(3, fila.length, Math.max(1, Number(process.env.LAVINI_JOBS) || 3));
    await Promise.all(Array.from({ length: filas }, async () => {
      while (fila.length) {
        const ficha = fila.shift();
        try { await componente(navegador, ficha); }
        catch (erro) { await caso(ficha.slug, 'contexto', () => { throw erro; }); }
      }
    }));
  } finally { await navegador.close(); }
}

try { await rodar(); }
catch (erro) { await caso('roteiro', 'iniciar', () => { throw erro; }); }
console.log(`Total: ${total} casos, ${falhas} falhas`);
if (falhas) process.exitCode = 1;
