async function responsivo({ p, igual }, ler, amplo, estreito) {
  const tamanho = p.viewportSize();
  igual(await ler(), amplo);
  try {
    await p.setViewportSize({ width: 390, height: 844 });
    igual(await ler(), estreito);
  } finally {
    await p.setViewportSize(tamanho);
  }
}

const largura = alca => alca.evaluate(el => [
  Number(el.getAttribute('aria-valuenow')),
  document.getElementById(el.getAttribute('aria-controls')).offsetWidth,
]);

export default [
  ['aspect-ratio', 'proporções anunciadas', async ({ demo, igual }) => {
    const proporcoes = await demo.first().locator('.lavini-aspect-ratio').evaluateAll(els => els.map(el => {
      const [x, y] = el.textContent.split(':').map(Number);
      const { width, height } = el.getBoundingClientRect();
      return Math.abs(width - height * x / y) < 1;
    }));
    igual(proporcoes, [true, true, true, true]);
  }],
  ['box', 'preserva semântica do conteúdo', async ({ demo, igual }) => {
    igual(await demo.first().getByRole('article').count(), 4);
    igual(await demo.getByRole('figure').locator('figcaption').count(), 1);
  }],
  ['canvas', 'largura de prévia cabe na área', async t => {
    const folha = t.demo.first().locator('.lavini-canvas-sheet');
    await responsivo(t, () => folha.evaluate(el => {
      if (el.offsetWidth > el.parentElement.clientWidth) return 'fora da área';
      return el.offsetWidth === 390 ? 'integral' : 'reduzida';
    }), 'integral', 'reduzida');
  }],
  ['col', 'colunas passam a ocupar linhas distintas', async t => {
    const colunas = t.demo.first().locator('.lavini-col');
    await responsivo(t, () => colunas.evaluateAll(([a, b]) => a.offsetLeft === b.offsetLeft), false, true);
  }],
  ['container', 'limite de largura e modo fluido', async ({ demo, igual }) => {
    const larguras = await demo.locator('.lavini-container-guide').evaluateAll(els =>
      els.map(el => el.offsetWidth < el.parentElement.clientWidth));
    igual(larguras, [true, false]);
  }],
  ['frame', 'documentos nomeados e isolados', async ({ demo, igual }) => {
    igual(await demo.locator('iframe').evaluateAll(els => els.map(el => [el.title, el.getAttribute('sandbox')])),
      [['O bairro ao entardecer', ''], ['Detalhe da mesa de estudos', '']]);
  }],
  ['grid', 'distribuição das colunas em 390px', async t => {
    const itens = t.demo.first().locator('.lavini-grid-mural > .lavini-grid');
    await responsivo(t, () => itens.evaluateAll(([a, b]) => a.offsetWidth > b.offsetWidth + 1), true, false);
  }],
  ['grid-container', 'colunas empilhadas em 390px', async t => {
    const itens = t.demo.first().locator('.lavini-grid-container-proof > .lavini-grid');
    await responsivo(t, () => itens.evaluateAll(([a, b]) => a.offsetTop < b.offsetTop), false, true);
  }],
  ['page', 'rolagem interna', async ({ demo, igual }) => {
    const pagina = demo.getByRole('region', { name: 'Seleção de leitura' });
    igual(await pagina.evaluate(el => { el.scrollTop = el.scrollHeight; return el.scrollTop > 0; }), true);
  }],
  ['page-header', 'busca mantém título e atualiza descrição', async ({ demo, igual }) => {
    const campo = demo.getByRole('textbox', { name: 'Nome popular' });
    await campo.fill('Ipê');
    await campo.press('Enter');
    igual(await demo.nth(1).getByRole('heading', { level: 1 }).textContent(), 'Herbário da turma');
    igual(await demo.getByText('Espécie em consulta — Ipê').isVisible(), true);
  }],
  ['panel', 'título nomeia região e ação preserva contexto', async ({ demo, igual }) => {
    const painel = demo.getByRole('region', { name: 'Clube de leitura' });
    igual(await painel.getByRole('heading', { level: 2 }).textContent(), 'Clube de leitura');
    await painel.getByRole('button', { name: 'Participar' }).press('Enter');
    igual(await painel.getByRole('button', { name: 'Na lista' }).getAttribute('aria-pressed'), 'true');
  }],
  ['resizable', 'setas e limites correspondem à largura', async ({ demo, esperar }) => {
    const alca = demo.first().getByRole('separator');
    const max = Number(await alca.getAttribute('aria-valuemax'));
    for (const [tecla, esperado] of [['Home', 208], ['ArrowRight', 218], ['Shift+ArrowLeft', 217], ['End', max]]) {
      await alca.press(tecla);
      await esperar(() => largura(alca), [esperado, esperado]);
    }
  }],
  ['resizable', 'Enter recolhe e restaura', async ({ demo, esperar }) => {
    const alca = demo.nth(1).getByRole('separator');
    const inicial = await largura(alca);
    await alca.press('Enter');
    await esperar(() => largura(alca), [180, 180]);
    await alca.press('Enter');
    await esperar(() => largura(alca), inicial);
  }],
  ['row', 'seleção atualiza destino do formulário', async ({ demo, igual }) => {
    const selecao = demo.getByRole('combobox', { name: 'Edição do jornal' });
    await selecao.selectOption({ label: 'Março' });
    igual(await demo.locator('form').getAttribute('action'), '/fotos/home-notebook.webp');
  }],
  ['scroll-area', 'teclado percorre início e fim', async ({ demo, igual, esperar }) => {
    const area = demo.getByRole('region', { name: 'Edições anteriores' });
    igual(await area.getAttribute('tabindex'), '0');
    await area.press('End');
    await esperar(() => area.evaluate(el => el.scrollTop > 0 && !el.hasAttribute('data-fade-end')), true);
    await area.press('Home');
    await esperar(() => area.evaluate(el => el.scrollTop === 0 && !el.hasAttribute('data-fade-start')), true);
  }],
  ['section-header', 'expansão corresponde às publicações', async ({ demo, igual }) => {
    const exemplo = demo.first();
    const acao = exemplo.getByRole('button');
    for (const expandido of [true, false]) {
      await acao.press('Enter');
      igual(await acao.getAttribute('aria-expanded'), String(expandido));
      igual(await exemplo.getByText('Poemas no intervalo').isVisible(), expandido);
    }
  }],
  ['separator', 'orientação e nome acessíveis', async ({ demo, igual }) => {
    igual(await demo.getByRole('separator', { name: 'ou' }).getAttribute('aria-orientation'), 'horizontal');
    igual(await demo.nth(2).getByRole('separator').getAttribute('aria-orientation'), 'vertical');
  }],
  ['skeleton', 'anúncio único por exemplo', async ({ demo, igual }) => {
    igual(await demo.locator('.lavini-skeleton:not([aria-hidden=true])').count(), 0);
    for (const secao of await demo.all()) igual(await secao.getByRole('status').count(), 1);
  }],
  ['stack', 'direção responsiva', async t => {
    const pilha = t.demo.first().locator('article.lavini-stack');
    await responsivo(t, () => pilha.evaluate(el => getComputedStyle(el).flexDirection), 'row', 'column');
  }],
  // Toolbar é um agrupamento de servidor. O papel group conserva o Tab nativo.
  ['toolbar', 'Tab e Espaço escolhem a seção', async ({ demo, igual, p }) => {
    const grupo = demo.getByRole('group', { name: 'Seção' });
    await grupo.getByRole('button', { name: 'Início' }).press('Tab');
    igual(await grupo.locator('button:focus').textContent(), 'Artigos');
    await p.keyboard.press('Space');
    igual(await grupo.locator('[aria-pressed=true]').allTextContents(), ['Artigos']);
  }],
  ['toolbar', 'formatação reflete estado pressionado', async ({ demo, igual }) => {
    const italico = demo.getByRole('button', { name: 'Itálico' });
    const titulo = demo.getByText('O quintal da escola');
    for (const ativo of [false, true]) {
      await italico.press('Enter');
      igual(await italico.getAttribute('aria-pressed'), String(ativo));
      igual(await titulo.evaluate(el => getComputedStyle(el).fontStyle), ativo ? 'italic' : 'normal');
    }
  }],
  ['toolbar', 'Enter submete e limpa o filtro', async ({ demo, igual }) => {
    const campo = demo.getByRole('textbox');
    await campo.fill('Feira');
    await campo.press('Enter');
    igual(await campo.inputValue(), '');
    igual(await demo.getByRole('button', { name: 'Limpar' }).isDisabled(), true);
  }],
];
