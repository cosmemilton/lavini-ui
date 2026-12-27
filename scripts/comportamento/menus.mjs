export const emFoco = el => el.evaluate(no => no === document.activeElement);

export async function naJanela(painel, esperar) {
  await esperar(() => painel.evaluate(el => {
    const { x, y, right, bottom, width, height } = el.getBoundingClientRect();
    if (innerWidth === 390 && width && height && x >= -0.5 && y >= -0.5 && right <= innerWidth + 0.5 && bottom <= innerHeight + 0.5)
      return 'dentro';
    return [innerWidth, innerHeight, x, y, right, bottom];
  }), 'dentro');
}

export function flutuante(slug, seletor, indice = 0) {
  return [slug, 'painel em 390px e Escape', async ({ p, demo, esperar }) => {
    const tamanho = p.viewportSize();
    try {
      await p.setViewportSize({ width: 390, height: 844 });
      await esperar(() => p.evaluate(() => window.innerWidth), 390);
      const gatilho = demo.locator('[data-abrir]').nth(indice);
      await gatilho.scrollIntoViewIfNeeded();
      if (await gatilho.getAttribute('data-abrir') === 'focus') await gatilho.focus();
      else await gatilho.click();
      const painel = p.locator('.lavini-layer' + seletor).last();
      await esperar(() => painel.getAttribute('data-state'), 'open');
      await naJanela(painel, esperar);
      await p.keyboard.press('Escape');
      await painel.waitFor({ state: 'hidden' });
      await esperar(() => emFoco(gatilho), true);
    } finally { await p.setViewportSize(tamanho); }
  }];
}

export function menu(slug, letra, alvo, indice = 0) {
  const teste = (nome, acao) => [slug, nome, async ({ p, demo, igual, esperar }) => {
    const gatilho = demo.locator('[data-abrir]').nth(indice);
    const painel = p.locator('.lavini-layer[role=menu]').last();
    const itens = painel.locator('[role^=menuitem]:not(:disabled):not([aria-disabled=true])');
    const foco = i => esperar(() => emFoco(itens.nth(i)), true);
    const tecla = async (tecla, i) => { await p.keyboard.press(tecla); await foco(i); };
    try {
      await gatilho.press('ArrowDown');
      await painel.waitFor();
      await foco(0);
      await acao({ p, demo, gatilho, painel, itens, tecla, igual, esperar });
    } finally {
      if (await gatilho.getAttribute('aria-expanded') === 'true') await p.keyboard.press('Escape');
      await painel.waitFor({ state: 'hidden' });
    }
  }];
  return [
    teste('setas e extremos', async ({ tecla, itens, igual }) => {
      await tecla('ArrowDown', 1);
      await tecla('ArrowUp', 0);
      await tecla('End', -1);
      await tecla('Home', 0);
      igual(await itens.evaluateAll(nos => nos.filter(n => n.tabIndex === 0).length), 1);
    }),
    teste('busca por letra', async ({ p, esperar }) => {
      await p.keyboard.press(letra);
      await esperar(() => p.evaluate(() => document.activeElement.querySelector('.lavini-dropdown-menu-label')?.textContent), alvo);
    }),
    teste('Escape devolve foco', async ({ p, gatilho, esperar }) => {
      await p.keyboard.press('Escape');
      await esperar(() => gatilho.getAttribute('aria-expanded'), 'false');
      await esperar(() => emFoco(gatilho), true);
    }),
    flutuante(slug, '[role=menu]', indice),
  ];
}
