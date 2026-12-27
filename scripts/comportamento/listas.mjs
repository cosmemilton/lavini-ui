const atual = nav => nav.locator('[aria-current="page"]:visible').allTextContents();

export default [
  ['table', 'legenda e escopo dos cabeçalhos', async ({ demo, igual }) => {
    const tabela = demo.first().getByRole('table', { name: 'Herbário do pátio' });
    igual(await tabela.locator('thead th[scope=col]').allTextContents(), ['Planta', 'Coleta', 'Amostra']);
    igual(await tabela.locator('tbody th[scope=row]').allTextContents(), ['Jacarandá', 'Ipê-rosa', 'Flamboyant']);
  }],
  ['table', 'região rolável pelo teclado em 390px', async ({ demo, p, esperar }) => {
    const tamanho = p.viewportSize();
    try {
      await p.setViewportSize({ width: 390, height: 844 });
      const regiao = demo.getByRole('region', { name: 'Crescimento das mudas' });
      await regiao.press('ArrowRight');
      await esperar(() => regiao.evaluate(el => el.scrollLeft > 0 && el.matches(':focus')), true);
    } finally {
      await p.setViewportSize(tamanho);
    }
  }],
  ['pagination', 'número e resumo da página escolhida', async ({ demo, igual }) => {
    const nav = demo.first();
    await nav.getByRole('button', { name: 'Página 12', exact: true }).press('Enter');
    igual(await atual(nav), ['12']);
    igual(await nav.locator('.lavini-pagination-summary').textContent(), 'Resenhas 56 a 60 de 60');
    igual(await nav.getByRole('button', { name: 'Próxima página' }).isDisabled(), true);
    await nav.getByRole('button', { name: 'Página anterior' }).press('Space');
    igual(await atual(nav), ['11']);
    igual(await nav.locator('.lavini-pagination-summary').textContent(), 'Resenhas 51 a 55 de 60');
  }],
  ['pagination', 'contador compacto', async ({ demo, igual }) => {
    const nav = demo.nth(1);
    await nav.getByRole('button', { name: 'Próxima página' }).click();
    igual(await atual(nav), ['4']);
    igual(await nav.locator('[aria-live=polite]').textContent(), '4 de 12');
  }],
  ['pagination', 'limite inicial', async ({ demo, igual }) => {
    const nav = demo.nth(2);
    igual(await atual(nav), ['1']);
    igual(await nav.getByRole('button', { name: 'Página anterior' }).isDisabled(), true);
    igual(await nav.locator('.lavini-pagination-number:visible').allTextContents(), ['1', '2', '3', '4', '5']);
  }],
  ['filter-bar', 'termo e opção atualizam o total anunciado', async ({ demo, igual }) => {
    const form = demo.getByRole('search');
    const busca = form.getByRole('searchbox');
    await busca.fill('Jardim');
    await busca.press('Enter');
    const resumo = form.locator('[aria-live=polite]');
    igual(await resumo.textContent(), 'Artigos · 1 resultado para “Jardim”');
    await form.getByRole('button', { name: /^Todos/ }).press('Space');
    igual(await resumo.textContent(), 'Todos · 2 resultados para “Jardim”');
    igual(await form.locator('[aria-pressed=true]').count(), 1);
    igual(await form.getByRole('button', { name: /^Todos/ }).getAttribute('aria-pressed'), 'true');
  }],
  ['filter-bar', 'limpar restaura opções e resultados', async ({ demo, igual }) => {
    const form = demo.getByRole('search');
    await form.getByRole('button', { name: /^Poemas/ }).click();
    await form.getByRole('button', { name: 'Limpar' }).click();
    igual(await form.getByRole('searchbox').inputValue(), '');
    igual(await form.locator('[aria-live=polite]').textContent(), 'Todos · 5 resultados');
  }],
  ['filter-bar', 'mês indisponível não executa', async ({ demo, igual }) => {
    const mes = demo.getByRole('button', { name: 'Junho' });
    igual(await mes.isDisabled(), true);
    await mes.evaluate(el => el.click());
    igual(await mes.getAttribute('aria-pressed'), 'false');
  }],
];
