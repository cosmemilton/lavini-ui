const comTabela = ['chart-frame', 'bar-chart', 'line-chart', 'comparison-line-chart', 'donut-chart'];
const numeros = texto => texto.match(/\d+(?:,\d+)?/g) ?? [];

function cursor(slug, indice = 0) {
  return [slug, 'cursor, extremos e Escape', async ({ demo, igual }) => {
    const grafico = demo.nth(indice).getByRole('slider');
    const total = Number(await grafico.getAttribute('aria-valuemax'));
    igual(await grafico.getAttribute('tabindex'), '0');
    const dica = grafico.locator('[role=tooltip]');
    for (const [tecla, valor] of [['Home', 1], ['ArrowRight', 2], ['ArrowLeft', 1], ['End', total]]) {
      await grafico.press(tecla);
      igual(await grafico.getAttribute('aria-valuenow'), String(valor));
      igual(await dica.isVisible(), true);
      igual((await grafico.getAttribute('aria-valuetext')).startsWith(await dica.locator(':scope > span').textContent()), true);
    }
    await grafico.press('Escape');
    igual(await dica.isVisible(), false);
    igual(await grafico.evaluate(el => el.matches(':focus')), true);
  }];
}

function tabela(slug) {
  return [slug, 'cada leitura corresponde à tabela', async ({ demo, igual }) => {
    const exemplo = demo.first();
    const grafico = exemplo.getByRole('slider');
    const total = Number(await grafico.getAttribute('aria-valuemax'));
    const valores = [];
    for (let i = 0; i < total; i++) {
      await grafico.press(i === 0 ? 'Home' : 'ArrowRight');
      const dica = grafico.locator('[role=tooltip]');
      const label = await dica.locator(':scope > span').textContent();
      const valor = numeros(await dica.locator('strong').innerText());
      igual(numeros(await grafico.getAttribute('aria-valuetext')), [...numeros(label), ...valor]);
      valores.push([label, ...valor]);
    }
    const troca = exemplo.locator('summary');
    await troca.press('Enter');
    igual(await grafico.isVisible(), false);
    const linhas = exemplo.locator('tbody tr:visible');
    igual(await linhas.count(), total);
    const celulas = await linhas.evaluateAll(trs => trs.map(tr => [...tr.cells].map(c => c.textContent)));
    igual(celulas.map(([nome, ...dados]) => [nome, ...dados.flatMap(numeros)]), valores);
    await troca.press('Space');
    igual(await grafico.isVisible(), true);
  }];
}

export default [
  ...comTabela.flatMap(slug => [cursor(slug), tabela(slug)]),
  cursor('metric-card'),
  cursor('ratio-bar', 1),
  ['chart-frame', 'estados sem dados disponíveis', async ({ demo, igual }) => {
    for (const i of [1, 2, 3]) {
      igual(await demo.nth(i).getByRole('status').isVisible(), true);
      igual(await demo.nth(i).locator('table, summary, [role=slider]').count(), 0);
    }
  }],
  ['bar-chart', 'cursor vertical acompanha as barras', async ({ demo, igual }) => {
    const cursor = demo.nth(1).getByRole('slider');
    igual(await cursor.getAttribute('aria-orientation'), 'vertical');
    await cursor.press('Home');
    await cursor.press('ArrowDown');
    igual(await cursor.getAttribute('aria-valuenow'), '2');
    await cursor.press('ArrowUp');
    igual(await cursor.getAttribute('aria-valuenow'), '1');
  }],
  ['gauge', 'valor anunciado em escala própria', async ({ demo, igual }) => {
    const medidor = demo.getByRole('progressbar', { name: 'Livros catalogados' });
    igual(await medidor.evaluate(el => ['min', 'max', 'now', 'text'].map(attr => el.getAttribute('aria-value' + attr))),
      ['0', '24', '18', '18 de 24 livros']);
  }],
  ['ratio-bar', 'teclado preserva a soma e o terceiro segmento', async ({ demo, igual }) => {
    const exemplo = demo.first();
    const alca = exemplo.getByRole('slider');
    for (const [tecla, minutos] of [['ArrowRight', 50], ['Home', 15], ['End', 60], ['ArrowLeft', 55]]) {
      await alca.press(tecla);
      igual(await alca.getAttribute('aria-valuenow'), String(minutos));
      igual(await exemplo.locator('td').allTextContents(), [minutos + ' min', (75 - minutos) + ' min', '15 min']);
    }
  }],
  ['ratio-bar', 'limites iguais impedem alteração', async ({ demo, igual }) => {
    const alca = demo.nth(2).getByRole('slider');
    igual(await alca.getAttribute('aria-disabled'), 'true');
    await alca.press('ArrowRight');
    igual(await alca.getAttribute('aria-valuenow'), '12');
  }],
];
