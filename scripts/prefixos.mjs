
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { transform } from 'lightningcss';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const fichas = JSON.parse(fs.readFileSync(new URL('../catalogo/fichas.json', import.meta.url), 'utf8'));
const entradas = Object.fromEntries(await Promise.all(['client','server','theme','map'].map(async entrada => [entrada, await import('lavini-ui/' + entrada)])));
const exports = Object.values(entradas).flatMap(Object.keys);
const prefixo = /^(Lavini|lavini|useLavini)/;
assert.deepEqual(exports.filter(nome => !prefixo.test(nome)), [], 'Export público sem prefixo');
assert.equal(new Set(fichas.map(f => f.slug)).size, fichas.length);
for (const ficha of fichas) {
  assert.ok(ficha.nome.startsWith('Lavini'), ficha.nome);
  assert.equal(typeof entradas[ficha.entrada][ficha.nome], 'function', ficha.nome);
}
const css = fs.readFileSync(new URL('../dist/styles.css', import.meta.url), 'utf8');
assert.ok(css.includes('.lavini-button'));
assert.doesNotThrow(() => transform({ filename: 'styles.css', code: Buffer.from(css) }), 'CSS único precisa compilar integralmente');
assert.ok(css.includes('--lavini-plum'));
assert.ok(!/\bjc-|data-jc-/.test(css), 'CSS com namespace antigo');
function Button() { return h('button', {className:'button'}, 'Outro botão'); }
const html = renderToStaticMarkup(h('div', null, h(Button), h(entradas.client.LaviniButton, null, 'Lavini')));
assert.match(html, /class="button"/);
assert.match(html, /class="lavini-button lavini-focusable"/);
assert.ok(!('Button' in entradas.client), 'Alias genérico ainda exportado');
console.log(fichas.length + ' componentes; ' + exports.length + ' exports runtime prefixados; coexistência com Button genérico verificada.');
