// Exercita o ciclo real na demonstração, inclusive as duas sentinelas de foco.
export function camadas(slug) {
  const alerta = slug === 'alert-dialog';
  const caso = (nome, executar) => [slug, nome, async ({ p, demo, esperar, igual }) => {
    const gatilho = demo.locator('[data-abrir]').first();
    const painel = p.getByRole(alerta ? 'alertdialog' : 'dialog');
    const dentro = () => painel.evaluate(el => el.contains(document.activeElement));
    await executar({ p, gatilho, painel, dentro, esperar, igual });
  }];
  function limite(tecla, fim) {
    return caso(tecla + ' mantém o foco dentro', async ({ p, painel, dentro, esperar }) => {
      await painel.evaluate((el, fim) => {
        const itens = [...el.querySelectorAll('button, input, textarea, select, a, [tabindex]')]
          .filter(no => no.tabIndex >= 0 && no.matches(':not(:disabled)') && no.checkVisibility());
        (fim ? itens.at(-1) : itens[0])?.focus();
      }, fim);
      await p.keyboard.press(tecla);
      await esperar(dentro, true);
    });
  }
  return [
    caso('clique abre e recebe foco', async ({ gatilho, dentro, esperar }) => {
      await gatilho.click();
      await esperar(dentro, true);
    }),
    ...(['alert-dialog', 'confirm-dialog'].includes(slug) ? [
      caso('saída segura recebe foco inicial', async ({ painel, esperar }) => {
        await esperar(() => painel.locator('button:focus').innerText(), alerta ? 'Manter texto' : 'Cancelar');
      }),
    ] : []),
    caso(alerta ? 'clique fora preserva decisão' : 'clique fora fecha', async ({ p, painel, esperar }) => {
      await esperar(() => painel.getAttribute('data-state'), 'open');
      await p.mouse.click(3, 3);
      if (alerta) {
        await esperar(() => painel.getAttribute('data-state'), 'open');
        await p.keyboard.press('Escape');
      }
      await painel.waitFor({ state: 'hidden' });
    }),
    caso('Enter abre e recebe foco', async ({ gatilho, dentro, esperar }) => {
      await gatilho.press('Enter');
      await esperar(dentro, true);
    }),
    limite('Tab', true),
    limite('Shift+Tab', false),
    caso('Escape fecha e devolve foco', async ({ p, painel, gatilho, esperar }) => {
      await p.keyboard.press('Escape');
      await painel.waitFor({ state: 'hidden' });
      await esperar(() => gatilho.evaluate(el => el === document.activeElement), true);
    }),
    caso('rolagem liberada ao fechar', async ({ p, esperar }) => {
      await p.evaluate(() => {
        const espaco = document.createElement('div');
        espaco.id = 'prova-rolagem';
        espaco.style.height = '150vh';
        document.body.append(espaco);
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      try {
        await p.mouse.move(3, 3);
        await p.mouse.wheel(0, 120);
        await esperar(() => p.evaluate(() => scrollY > 0), true);
      } finally {
        await p.evaluate(() => {
          document.getElementById('prova-rolagem').remove();
          window.scrollTo({ top: 0, behavior: 'instant' });
        });
      }
    }),
  ];
}
