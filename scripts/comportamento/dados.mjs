import graficos from './graficos.mjs';

const mudas = demo => demo.first().locator('tbody tr:not(.lavini-data-table-detail) td:last-child')
  .evaluateAll(cells => cells.map(c => Number(c.innerText)));

// Os ouvintes do Leaflet podem ser registrados por uma pilha inteiramente de terceiros.
async function ouvintes(cdp, alvo, tipo) {
  const { result } = await cdp.send('Runtime.evaluate', { expression: alvo });
  const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
  await cdp.send('Runtime.releaseObject', { objectId: result.objectId });
  return listeners.filter(evento => evento.type === tipo).length;
}

export default [
  ...graficos,
  ['data-table', 'detalhe acompanha a seleção', async ({ demo, igual }) => {
    const tabela = demo.first();
    const acao = tabela.getByRole('button', { name: 'Detalhes de Alecrim' });
    await acao.press('Space');
    igual(await tabela.locator('button[aria-expanded=true]').count(), 1);
    igual(await acao.evaluate(el => document.getElementById(el.getAttribute('aria-controls'))?.textContent),
      'Canteiro C · Sol pleno, ao lado da quadra.');
    await acao.press('Enter');
    igual(await acao.getAttribute('aria-expanded'), 'false');
    igual(await tabela.locator('.lavini-data-table-detail').count(), 0);
  }],
  ['data-table', 'ordenação numérica e aria-sort', async ({ demo, igual }) => {
    const coluna = demo.first().getByRole('columnheader', { name: 'Mudas' });
    const botao = coluna.getByRole('button');
    await botao.press('Enter');
    igual(await coluna.getAttribute('aria-sort'), 'ascending');
    igual(await mudas(demo), [12, 16, 18]);
    await botao.press('Space');
    igual(await coluna.getAttribute('aria-sort'), 'descending');
    igual(await mudas(demo), [24, 20, 18]);
    igual(await demo.first().locator('th[aria-sort]').count(), 1);
  }],
  ['data-table', 'página final mantém a ordem e a faixa', async ({ demo, igual }) => {
    const tabela = demo.first();
    await tabela.getByRole('button', { name: 'Próxima página' }).click();
    igual(await mudas(demo), [16, 12]);
    igual(await tabela.getByText('4–5 de 5').isVisible(), true);
    igual(await tabela.locator('[aria-current=page]:visible').textContent(), '2');
  }],
  ['data-table', 'recuperação da busca vazia', async ({ demo, igual }) => {
    const tabela = demo.nth(1);
    await tabela.locator('input').fill('Inexistente');
    igual(await tabela.locator('tbody tr').count(), 0);
    await tabela.getByRole('button', { name: 'Mostrar todas' }).press('Enter');
    igual(await tabela.locator('tbody tr').count(), 5);
    igual(await tabela.locator('input').inputValue(), '');
  }],
  ['data-table', 'colunas visíveis e preferência salva', async ({ demo, p, igual, esperar }) => {
    const tabela = demo.first();
    const abrir = tabela.getByRole('button', { name: 'Colunas' });
    await abrir.press('Enter');
    const opcao = name => p.getByRole('checkbox', { name });
    igual(await opcao('Espécie').isDisabled(), true);
    await opcao('Turma').press('Space');
    await opcao('Canteiro').press('Space');
    await p.keyboard.press('Escape');
    await esperar(() => abrir.evaluate(el => el.matches(':focus')), true);
    igual(await tabela.locator('thead th').allTextContents(), ['Espécie', 'Mudas', 'Canteiro']);
    igual(await p.evaluate(() => JSON.parse(localStorage.getItem('jc.columns.horta'))), ['turma']);
  }],
  ['data-table-actions', 'contagem bate com as linhas marcadas', async ({ demo, igual }) => {
    const tabela = demo.first();
    const marcados = tabela.getByRole('checkbox', { checked: true });
    igual(await marcados.count(), 2);
    await tabela.getByRole('button', { name: 'Limpar seleção' }).press('Enter');
    igual(await marcados.count(), 0);
    await tabela.getByRole('button', { name: 'Marcar todos' }).press('Space');
    igual(await marcados.count(), 3);
    igual(await tabela.getByRole('status').textContent(), '3 selecionados');
  }],
  ['data-table-actions', 'ação afeta só a seleção', async ({ demo, igual }) => {
    const tabela = demo.first();
    const livro = tabela.getByRole('checkbox', { name: 'A menina e a maré' });
    await livro.uncheck();
    await tabela.getByRole('button', { name: 'Devolver' }).press('Enter');
    igual(await tabela.locator('tbody tr').count(), 1);
    igual(await livro.isChecked(), false);
  }],
  ['scheduler', 'dia escolhido filtra os compromissos', async ({ demo, igual }) => {
    const agenda = demo.nth(1);
    const dias = agenda.locator('.lavini-scheduler-date');
    igual(await dias.count(), 5);
    await dias.nth(1).press('Space');
    igual(await dias.nth(1).getAttribute('aria-pressed'), 'true');
    await agenda.getByRole('button', { name: 'Dia', exact: true }).press('Enter');
    igual(await agenda.locator('.lavini-scheduler-views [aria-pressed=true]').textContent(), 'Dia');
    igual(await agenda.getByRole('button', { name: /^Fotos,/ }).isVisible(), true);
    igual(await agenda.getByRole('button', { name: /^Entrevista,/ }).count(), 0);
  }],
  ['scheduler', 'navegação entre horários', async ({ demo, igual, p }) => {
    const horarios = demo.nth(2).locator('.lavini-scheduler-slot');
    await horarios.first().focus();
    for (const [tecla, i] of [['ArrowDown', 1], ['ArrowUp', 0], ['End', 2], ['Home', 0]]) {
      await p.keyboard.press(tecla);
      igual(await horarios.evaluateAll(els => els.map(el => [el === document.activeElement, el.tabIndex])),
        [0, 1, 2].map(j => [i === j, i === j ? 0 : -1]));
    }
  }],
  ['scheduler', 'reservar e liberar um horário', async ({ demo, igual }) => {
    const agenda = demo.nth(2);
    await agenda.locator('.lavini-scheduler-slot').first().press('Enter');
    const reserva = agenda.getByRole('button', { name: /^Ensaio, 13:00/ });
    igual(await reserva.isVisible(), true);
    await reserva.press('Enter');
    igual(await reserva.count(), 0);
  }],
  ['scheduler', 'sem now, o fio segue o relógio do navegador', async ({ p, montar, esperar }) => {
    await montar(() => {
      const { React, componentes, render } = window.lavini;
      render(React.createElement(componentes.LaviniScheduler, { events: [], startHour: 0, endHour: 24, className: 'relogio' }));
    });
    await esperar(() => p.locator('.relogio .lavini-scheduler-now').count(), 1);
    await esperar(() => p.locator('.relogio .lavini-scheduler-date[aria-current=date] .lavini-scheduler-number').allTextContents(),
      [String(new Date().getDate())]);
  }],
  ['map', 'marcadores após a montagem', async ({ demo, esperar }) => {
    await esperar(() => demo.first().locator('.lavini-map-marker[aria-label]').count(), 3);
  }],
  ['map', 'monta e libera a instância do Leaflet', async ({ p, montar, igual, esperar }) => {
    const cdp = await p.context().newCDPSession(p);
    const contar = () => Promise.all([ouvintes(cdp, 'window', 'resize'), ouvintes(cdp, 'document', 'keydown')]);
    try {
      const antes = await contar();
      await montar(() => {
        const { React, componentes, render } = window.lavini;
        render(React.createElement(componentes.LaviniMap, { onReady: mapa => {
          window.ciclo = 'montado';
          mapa.once('unload', () => { window.ciclo = 'desmontado'; });
        } }));
      });
      await esperar(() => p.evaluate(() => window.ciclo), 'montado');
      await p.locator('#ensaio .lavini-map-canvas').focus();
      igual(await contar(), antes.map(n => n + 1));
      await p.evaluate(() => window.lavini.render(null));
      await esperar(() => p.evaluate(() => window.ciclo), 'desmontado');
      igual(await contar(), antes);
    } finally {
      await cdp.detach();
    }
  }],
];
