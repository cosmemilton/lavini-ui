async function cabeNaJanela(painel, esperar) {
  await esperar(() => painel.evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight;
  }), true);
}

function menu(slug, letra) {
  const contexto = slug === 'context-menu';
  const caso = (nome, executar) => [slug, nome, async (teste) => {
    const { p, demo, esperar } = teste;
    const gatilho = demo.first().locator(contexto ? '.lavini-context-menu' : '[data-abrir]');
    const painel = p.locator('[role=menu][data-state=open]:not([data-submenu])');
    const itens = painel.locator('[role^=menuitem]:enabled');
    const foco = indice => esperar(() => itens.nth(indice).evaluate(el => el === document.activeElement), true);
    await executar({ ...teste, gatilho, painel, itens, foco });
  }];

  return [
    caso('abre pelo teclado em 390px', async ({ p, gatilho, painel, foco, esperar }) => {
      await p.setViewportSize({ width: 390, height: 860 });
      await gatilho.press(contexto ? 'Shift+F10' : 'Enter');
      await foco(0);
      await cabeNaJanela(painel, esperar);
    }),
    caso('setas percorrem habilitados', async ({ p, foco }) => {
      await p.keyboard.press('ArrowDown');
      await foco(1);
      await p.keyboard.press('ArrowUp');
      await foco(0);
    }),
    caso('End e Home vão aos extremos', async ({ p, foco }) => {
      await p.keyboard.press('End');
      await foco(-1);
      await p.keyboard.press('Home');
      await foco(0);
    }),
    caso('busca pela inicial', async ({ p, foco }) => {
      await p.keyboard.press(letra);
      await foco(1);
    }),
    ...(slug === 'dropdown-menu' ? [
      caso('desabilitado não executa', async ({ painel, igual }) => {
        const bloqueado = painel.locator('[role=menuitem]:disabled');
        igual(await bloqueado.count(), 1);
        await bloqueado.evaluate(el => el.click());
        igual(await painel.count(), 1);
      }),
      ...['ArrowLeft', 'Escape'].map(tecla => caso(tecla + ' fecha só o submenu', async ({ p, foco, esperar }) => {
        const sub = p.locator('[role=menu][data-submenu]');
        await p.keyboard.press('ArrowRight');
        await esperar(() => sub.evaluate(el => el.contains(document.activeElement)), true);
        await cabeNaJanela(sub, esperar);
        await p.keyboard.press(tecla);
        await sub.waitFor({ state: 'hidden' });
        await foco(1);
      })),
    ] : []),
    caso('Escape fecha e devolve foco', async ({ p, gatilho, esperar }) => {
      await p.keyboard.press('Escape');
      await p.locator('.lavini-layer[role=menu]').waitFor({ state: 'hidden' });
      await esperar(() => gatilho.evaluate(el => document.activeElement === el), true);
    }),
  ];
}

export default [
  ...menu('dropdown-menu', 'm'),
  ...menu('context-menu', 'a'),
  ...menu('split-button', 'a'),
  ['split-button', 'seleção atualiza a ação principal', async ({ p, demo, esperar }) => {
    const grupo = demo.first().locator('[role=group]');
    await grupo.locator('[data-abrir]').press('Enter');
    const agendar = p.getByRole('menuitemradio', { name: 'Agendar' });
    await agendar.press('Enter');
    await esperar(() => grupo.getAttribute('aria-label'), 'Agendar');
    await grupo.locator('[data-abrir]').press('Enter');
    await esperar(() => agendar.getAttribute('aria-checked'), 'true');
    await p.keyboard.press('Escape');
  }],
  ['hover-card', 'prévia por foco cabe em 390px', async ({ p, demo, esperar }) => {
    await p.setViewportSize({ width: 390, height: 860 });
    await demo.first().locator('[data-abrir]').focus();
    await cabeNaJanela(p.getByRole('tooltip'), esperar);
  }],
  ['hover-card', 'Escape fecha sem perder o gatilho', async ({ p, demo, igual }) => {
    await p.keyboard.press('Escape');
    await p.getByRole('tooltip').waitFor({ state: 'hidden' });
    igual(await demo.first().locator('[data-abrir]:focus').count(), 1);
  }],
  ['hover-card', 'tooltip fecha ao ocultar a âncora sem puxar a rolagem', async ({ p, montar, esperar, igual }) => {
    await montar(() => {
      const { React: { createElement: h }, componentes: { LaviniHoverCard: HoverCard }, render } = window.lavini;
      render(h('div', { id: 'rolagem-atalho', style: { position: 'fixed', top: 200, left: 80,
        width: 390, height: 120, overflow: 'auto', transform: 'translateZ(0)', zIndex: 1 } },
        h('div', { style: { height: 25 } }, 'Acima'),
        h(HoverCard, { trigger: h('button', { id: 'gatilho-atalho' }, 'Detalhes'), title: 'Detalhe da âncora' }),
        h('div', { style: { height: 600 } }, 'Abaixo')));
    });
    const gatilho = p.locator('#gatilho-atalho');
    const rolagem = p.locator('#rolagem-atalho');
    const tooltip = p.getByRole('tooltip').filter({ hasText: 'Detalhe da âncora' });
    await gatilho.focus();
    await tooltip.waitFor();
    await rolagem.evaluate(el => { el.scrollTop = 90; });
    await tooltip.waitFor({ state: 'hidden' });
    await esperar(() => tooltip.count(), 0);
    igual(await rolagem.evaluate(el => el.scrollTop), 90);
    igual(await gatilho.evaluate(el => el === document.activeElement), true);
    await rolagem.evaluate(el => { el.scrollTop = 0; });
    igual(await tooltip.count(), 0);
  }],
  ['hover-card', 'Tab entra no cartão e Escape retorna', async ({ p, demo, esperar }) => {
    const botao = demo.nth(1).locator('[data-abrir]');
    await botao.focus();
    const cartao = p.getByRole('dialog');
    await cartao.waitFor();
    await p.keyboard.press('Tab');
    await esperar(() => cartao.locator('a:focus').count(), 1);
    await p.keyboard.press('Escape');
    await cartao.waitFor({ state: 'hidden' });
    await esperar(() => botao.evaluate(el => el === document.activeElement), true);
  }],
];
