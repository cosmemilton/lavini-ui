import { camadas } from './camadas.mjs';

function abas(indice, nome, teclas) {
  return ['tabs', nome, async ({ p, demo, esperar }) => {
    const abas = demo.nth(indice).getByRole('tab');
    await abas.nth(1).focus();
    for (const [tecla, alvo] of teclas) {
      await p.keyboard.press(tecla);
      await esperar(() => abas.evaluateAll(lista => lista.map(el => [
        el.tabIndex, el === document.activeElement, el.ariaSelected, document.getElementById(el.getAttribute('aria-controls'))?.checkVisibility(),
      ])), Array.from({ length: await abas.count() }, (_, i) => (
        i === alvo ? [0, true, 'true', true] : [-1, false, 'false', false]
      )));
    }
  }];
}

function expandir(slug) {
  return [slug, 'Espaço e Enter alternam o painel', async ({ demo, esperar }) => {
    const botao = demo.first().locator('button[aria-expanded]').first();
    for (const [tecla, aberto] of [['Space', false], ['Enter', true]]) {
      await botao.press(tecla);
      await esperar(() => botao.evaluate(el => {
        const painel = document.getElementById(el.getAttribute('aria-controls'));
        return [el.ariaExpanded, painel.ariaHidden, painel.inert, painel.offsetHeight > 0];
      }), [String(aberto), String(!aberto), !aberto, aberto]);
    }
  }];
}

export default [
  ['gallery', 'abre a foto e retorna à miniatura', async ({ p, demo, esperar }) => {
    const gatilho = demo.locator('[data-abrir]').first();
    await gatilho.press('Enter');
    await esperar(() => p.locator('.lavini-lightbox-caption').evaluate(el => el.textContent.includes('A luz da manhã')), true);
    await p.keyboard.press('Escape');
    await p.getByRole('dialog').waitFor({ state: 'hidden' });
    await esperar(() => gatilho.evaluate(el => el === document.activeElement), true);
  }],
  ...['code-block', 'qr-code'].map(slug => [slug, 'cópia e anúncio sem usar área de transferência real', async ({ p, demo, esperar, igual }) => {
    await p.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { async writeText(texto) { window.copiado = texto; } } });
    });
    const codigo = slug === 'code-block';
    const secao = codigo ? demo.filter({ hasText: 'herbario.txt' }) : demo.first();
    await secao.locator('button').first().press('Space');
    await esperar(() => secao.getByRole('status').textContent(), 'Copiado');
    igual(await p.evaluate(() => window.copiado), codigo ? 'grep -in "ipê" herbario.txt' : 'Clube de leitura · Sexta, 15h');
  }]),
  ...camadas('lightbox'),
  ['lightbox', 'foto e miniatura percorrem o álbum', async ({ demo, p, esperar }) => {
    await demo.first().locator('[data-abrir]').press('Enter');
    const painel = p.getByRole('dialog');
    await painel.locator('.lavini-lightbox-photo').click();
    await esperar(() => painel.getAttribute('data-state'), 'open');
    const fotos = painel.locator('.lavini-lightbox-strip button');
    await fotos.first().focus();
    const fim = await fotos.count() - 1;
    for (const [tecla, indice] of [['ArrowRight', 1], ['ArrowLeft', 0], ['End', fim], ['Home', 0]]) {
      await p.keyboard.press(tecla);
      await esperar(() => fotos.nth(indice).evaluate(el => el.ariaCurrent === 'true' && el === document.activeElement
        && el.tabIndex === 0 && el.ariaLabel === document.querySelector('.lavini-layer .lavini-lightbox-photo').alt), true);
    }
    await p.keyboard.press('Escape');
  }],
  ['carousel', 'setas trocam o destaque e o foco', async ({ p, demo, esperar }) => {
    const pontos = demo.first().locator('.lavini-carousel-dot');
    await pontos.first().focus();
    for (const [tecla, alvo] of [['ArrowRight', 1], ['ArrowLeft', 0]]) {
      await p.keyboard.press(tecla);
      await esperar(() => pontos.nth(alvo).evaluate(el => el === document.activeElement && el.ariaCurrent === 'true'), true);
    }
  }],
  ...['accordion', 'collapsible'].map(expandir),
  ['accordion', 'setas e extremos pulam desabilitada', async ({ p, demo, igual }) => {
    const itens = demo.nth(1).getByRole('button');
    await itens.first().focus();
    for (const [tecla, alvo] of [['End', 1], ['Home', 0], ['ArrowUp', 1], ['ArrowDown', 0]]) {
      await p.keyboard.press(tecla);
      igual(await itens.evaluateAll(lista => lista.indexOf(document.activeElement)), alvo);
    }
  }],
  ['accordion', 'uma seção aberta por vez', async ({ demo, esperar }) => {
    const itens = demo.first().locator('[aria-expanded]');
    await itens.nth(1).press('Enter');
    await esperar(() => itens.evaluateAll(lista => lista.filter(el => el.ariaExpanded === 'true').map(el => lista.indexOf(el))), [1]);
  }],
  abas(0, 'setas horizontais e Tab único', [['ArrowRight', 2], ['ArrowRight', 0], ['ArrowLeft', 2]]),
  abas(1, 'Home e End sincronizam painel', [['End', 2], ['Home', 0]]),
  abas(2, 'setas verticais sincronizam painel', [['ArrowDown', 2], ['ArrowUp', 1]]),
  ['tree-view', 'teclado percorre nós visíveis', async ({ demo, p, esperar }) => {
    const nos = demo.first().getByRole('treeitem');
    await nos.first().focus();
    for (const [tecla, alvo] of [
      ['ArrowRight', 'Leituras'], ['ArrowDown', 'Curiosidades'], ['ArrowUp', 'Leituras'],
      ['ArrowLeft', 'Artigos'], ['End', 'Herbário'], ['Home', 'Artigos'], ['t', 'Trabalhos escolares'],
    ]) {
      await p.keyboard.press(tecla);
      await esperar(() => nos.evaluateAll(lista => lista.filter(el => el.tabIndex === 0)
        .map(el => [el.ariaLabel, el === document.activeElement])), [[alvo, true]]);
    }
  }],
  ['tree-view', 'esquerda recolhe e direita expande', async ({ demo, esperar }) => {
    const raiz = demo.first().getByRole('treeitem').first();
    for (const [tecla, valor] of [['ArrowLeft', false], ['ArrowRight', true]]) {
      await raiz.press(tecla);
      await esperar(() => raiz.evaluate(el => [el.ariaExpanded, !!el.querySelector('[role=group]')]), [String(valor), valor]);
    }
  }],
  ['tree-view', 'Espaço propaga seleção parcial', async ({ demo, esperar }) => {
    const nos = demo.nth(1).getByRole('treeitem');
    const estados = () => nos.evaluateAll(lista => lista.map(el => el.ariaChecked));
    await esperar(estados, ['mixed', 'true', 'false', 'true']);
    await nos.nth(2).press('Space');
    await esperar(estados, ['true', 'true', 'true', 'true']);
    await nos.first().press('Space');
    await esperar(estados, ['false', 'false', 'false', 'false']);
  }],
  ['wizard', 'etapa inválida desabilita avanço', async ({ demo, esperar }) => {
    const cena = demo.first();
    const titulo = cena.getByRole('textbox');
    const avancar = cena.locator('.lavini-wizard-actions button').last();
    await titulo.fill('');
    await esperar(() => avancar.isDisabled(), true);
    await titulo.fill('Nossa feira');
    await esperar(() => avancar.isEnabled(), true);
  }],
  ['wizard', 'Enter avança e Espaço retorna', async ({ demo, esperar }) => {
    const cena = demo.first();
    const acoes = cena.locator('.lavini-wizard-actions button');
    const atual = () => cena.locator('[aria-current=step]').evaluate(el => [
      el.closest('ol').querySelectorAll('[aria-current]').length, el.closest('li').previousElementSibling !== null,
      document.getElementById(el.getAttribute('aria-controls')).innerText.includes('Nossa feira'),
    ]);
    await acoes.last().press('Enter');
    await esperar(atual, [1, true, true]);
    await esperar(() => cena.getByRole('status').textContent(), 'Revisão');
    await acoes.first().press('Space');
    await esperar(() => cena.getByRole('status').textContent(), 'Redação');
    await esperar(() => cena.getByRole('textbox').inputValue(), 'Nossa feira');
  }],
];
