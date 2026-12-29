import { camadas } from './camadas.mjs';
import { emFoco, flutuante } from './menus.mjs';

function formulario(slug) {
  function teste(nome, executar) {
    return [slug, nome, async ({ p, montar, igual }) => {
      await montar(tipo => {
        const { React: { createElement: h }, componentes: { LaviniField: Field, LaviniInput: Input }, render } = window.lavini;
        const props = { name: 'titulo', defaultValue: 'Feira', id: 'nome-feira' };
        const campo = tipo === 'input' ? h(Input, { ...props, label: 'Título', clearable: true, required: true })
          : h(Field, { label: 'Título', control: 'native', required: true }, h('input', props));
        render(h('form', { onSubmit: e => { e.preventDefault(); e.currentTarget.dataset.enviado = 'sim'; } }, campo));
      }, slug);
      const form = p.locator('#ensaio form');
      const campo = form.locator('input');
      await executar({ form, campo, igual });
    }];
  }
  return [
    teste('nome no FormData', async ({ form, campo, igual }) => {
      await campo.fill('Horta');
      igual(await form.evaluate(el => [...new FormData(el)]), [['titulo', 'Horta']]);
    }),
    teste('required bloqueia envio', async ({ form, campo, igual }) => {
      await campo.fill('');
      igual(await form.evaluate(el => {
        el.requestSubmit();
        return [el.elements.titulo.validity.valueMissing, !!el.dataset.enviado];
      }), [true, false]);
    }),
    teste('reset restaura valor', async ({ form, campo, igual }) => {
      await campo.fill('Outro');
      await form.evaluate(el => el.reset());
      igual(await campo.inputValue(), 'Feira');
    }),
  ];
}

const mensagem = campo => campo.evaluate(el => [
  el.getAttribute('aria-invalid'),
  document.getElementById(el.getAttribute('aria-describedby'))?.textContent,
]);

export default [
  ...camadas('dialog'),
  ...formulario('field'), ...formulario('input'),
  ['field', 'erro dá lugar à descrição', async ({ demo, igual }) => {
    const campo = demo.locator('#titulo-projeto');
    igual(await mensagem(campo), ['true', 'Informe o título do projeto.']);
    await campo.fill('Herbário');
    igual(await mensagem(campo), [null, 'Use o título do cartaz.']);
  }],
  ['field', 'erros longos respeitam duas linhas e reservam altura', async ({ demo, igual }) => {
    const campo = demo.last();
    const input = campo.getByRole('textbox', { name: 'Código do produto' });
    const mensagem = campo.locator('.lavini-field-message');
    const texto = mensagem.locator('.lavini-field-message-text');
    const antes = await mensagem.boundingBox();
    const dados = await texto.evaluate(el => ({
      clamp: getComputedStyle(el).webkitLineClamp,
      altura: el.clientHeight,
      lineHeight: parseFloat(getComputedStyle(el).lineHeight),
      scroll: el.scrollHeight,
      title: el.title,
      full: el.textContent.trim(),
    }));
    igual(dados.clamp, '2');
    igual(dados.altura <= 2 * dados.lineHeight + 1 && dados.scroll > dados.altura, true);
    igual(dados.title, dados.full);
    igual(await input.getAttribute('aria-invalid'), 'true');
    igual(await input.evaluate(el => document.getElementById(el.getAttribute('aria-describedby'))?.textContent.trim()), dados.full);
    await input.fill('A123');
    igual(await mensagem.locator('.lavini-field-message-text').count(), 0);
    const depois = await mensagem.boundingBox();
    igual(Math.abs(antes.height - depois.height) <= 1, true);
  }],

  ['input', 'erro associado', async ({ demo, igual }) => {
    igual(await mensagem(demo.locator('input[required]')), ['true', 'Escolha um título para a matéria.']);
  }],
  ['input', 'limites e passos numéricos', async ({ demo, igual }) => {
    const numero = demo.getByRole('spinbutton');
    const grupo = demo.nth(1);
    await grupo.locator('button').last().click();
    igual(await numero.inputValue(), '25');
    await numero.fill('1');
    await grupo.locator('button').first().click();
    igual(await numero.inputValue(), '1');
    igual(await emFoco(numero), true);
  }],
  ['input', 'revelar e ocultar senha', async ({ demo, igual }) => {
    const senha = demo.locator('input[autocomplete=current-password]');
    const botao = demo.first().locator('button[aria-controls]').last();
    await senha.fill('leitura');
    await botao.press('Space');
    igual(await senha.getAttribute('type'), 'text');
    await botao.press('Enter');
    igual(await senha.getAttribute('type'), 'password');
    igual(await senha.inputValue(), 'leitura');
  }],
  ['input', 'limpar devolve o foco', async ({ demo, igual }) => {
    const email = demo.first().locator('input[type=email]');
    await demo.first().locator('button[aria-controls]').first().press('Enter');
    igual(await email.inputValue(), '');
    igual(await emFoco(email), true);
  }],
  ['label', 'clique foca o campo', async ({ demo, igual }) => {
    await demo.locator('label[for=especie-herbario]').click();
    igual(await emFoco(demo.locator('#especie-herbario')), true);
  }],
  ['button', 'alternância por teclado', async ({ demo, igual }) => {
    const botao = demo.locator('button[aria-pressed]');
    for (const [tecla, valor] of [['Space', 'false'], ['Enter', 'true']]) {
      await botao.press(tecla);
      igual(await botao.getAttribute('aria-pressed'), valor);
    }
  }],
  ['button', 'ocupado fica desabilitado', async ({ demo, igual }) => {
    igual(await demo.locator('button[aria-busy=true]').isDisabled(), true);
  }],
  ['button', 'desmonta durante envio', async ({ demo, igual }) => {
    const botao = demo.getByRole('button', { name: 'Enviar texto' });
    await botao.press('Space');
    igual(await demo.getByRole('button', { name: 'Enviando' }).isDisabled(), true);
  }],
  ['portal', 'Escape retorna à origem', async ({ p, demo, esperar }) => {
    const origem = demo.locator('[data-abrir]');
    await origem.press('Enter');
    const pin = p.locator('.lavini-portal-pin');
    await pin.getByRole('button').focus();
    await p.keyboard.press('Escape');
    await pin.waitFor({ state: 'hidden' });
    await esperar(() => emFoco(origem), true);
  }],
  ['popover', 'Escape descarta edição', async ({ demo, p, esperar, igual }) => {
    const botao = demo.locator('[data-abrir]').nth(1);
    const antes = await botao.textContent();
    await botao.press('Enter');
    const titulo = p.locator('.lavini-layer input[name=title]');
    await titulo.fill('Rascunho');
    await titulo.press('Escape');
    await titulo.waitFor({ state: 'hidden' });
    await esperar(() => emFoco(botao), true);
    igual(await botao.textContent(), antes);
  }],
  ['popover', 'Escape fecha um nível por vez', async ({ p, montar, esperar }) => {
    await montar(() => {
      const { React: { createElement: h }, componentes: { LaviniPopover: Popover }, render } = window.lavini;
      const camada = (nome, filho) => h(Popover, {
        trigger: h('button', { id: nome }, nome), 'aria-label': nome,
      }, filho);
      render(camada('primeiro', camada('segundo', h('button', null, 'Ação'))));
    });
    for (const id of ['primeiro', 'segundo']) await p.locator('#' + id).press('Enter');
    await p.getByRole('button', { name: 'Ação', exact: true }).focus();
    for (const [id, n] of [['segundo', 1], ['primeiro', 0]]) {
      await p.keyboard.press('Escape');
      await esperar(() => p.locator('.lavini-layer').count(), n);
      await esperar(() => emFoco(p.locator('#' + id)), true);
    }
  }],
  ['popover', 'lado horizontal sem espaço busca o eixo vertical no celular', async ({ p, montar, esperar }) => {
    await p.setViewportSize({ width: 320, height: 568 });
    try {
      for (const side of ['left', 'right']) {
        await montar(side => {
          const { React: { createElement: h }, componentes: { LaviniPopover: Popover }, render } = window.lavini;
          render(h('div', { style: { position: 'fixed', top: '35%', left: 0, width: '100%', zIndex: 1 } },
            h(Popover, {
              trigger: h('button', { id: 'gatilho-eixo', style: { width: '100%' } }, 'Abrir'), side,
            }, h('button', { id: 'acao-eixo' }, 'Ação'))));
        }, side);
        const gatilho = p.locator('#gatilho-eixo');
        await gatilho.click();
        const acao = p.locator('#acao-eixo');
        await esperar(() => acao.evaluate(el => {
          const painel = el.closest('.lavini-popover');
          const rect = painel.getBoundingClientRect();
          const alvo = el.getBoundingClientRect();
          return ['top', 'bottom'].includes(painel.dataset.side)
            && rect.width > 100 && rect.left >= 11 && rect.right <= innerWidth - 11
            && rect.top >= 11 && rect.bottom <= innerHeight - 11
            && el.contains(document.elementFromPoint(alvo.x + alvo.width / 2, alvo.y + alvo.height / 2));
        }), true);
        await acao.click();
        await p.keyboard.press('Escape');
        await acao.waitFor({ state: 'hidden' });
        await esperar(() => emFoco(gatilho), true);
        await esperar(() => p.locator('.lavini-popover:has(#acao-eixo)').count(), 0);
      }
    } finally {
      await p.setViewportSize({ width: 1200, height: 860 });
    }
  }],
  ['popover', 'portal acompanha a rolagem e fecha quando a âncora deixa de ser visível', async ({ p, montar, esperar, igual }) => {
    for (const controlled of [false, true]) {
      await montar(controlled => {
        const { React: { createElement: h, useState }, componentes: { LaviniPopover: Popover }, render } = window.lavini;
        function Ensaio() {
          const [open, setOpen] = useState(false);
          const [changes, setChanges] = useState([]);
          return h('div', {
            id: 'rolagem-interna', 'data-mudancas': changes.join(','),
            style: { position: 'fixed', top: 200, left: 80, width: 390, height: 120,
              overflow: 'auto', transform: 'translateZ(0)', zIndex: 1 },
          }, h('div', { style: { height: 25 } }, 'Acima'),
            h(Popover, {
              trigger: h('button', { id: 'gatilho-rolagem' }, 'Abrir'), align: 'start',
              ...(controlled ? { open } : {}),
              onOpenChange: next => { setOpen(next); setChanges(previous => [...previous, next]); },
            }, h('button', { id: 'acao-rolagem' }, 'Ação')),
            h('div', { style: { height: 600 } }, 'Abaixo'));
        }
        render(h(Ensaio));
      }, controlled);
      const gatilho = p.locator('#gatilho-rolagem');
      const rolagem = p.locator('#rolagem-interna');
      const acao = p.locator('#acao-rolagem');
      await gatilho.click();
      const distancia = () => acao.evaluate(el => {
        const painel = el.closest('.lavini-popover');
        const alvo = el.getBoundingClientRect();
        return Math.abs(painel.getBoundingClientRect().top - document.querySelector('#gatilho-rolagem').getBoundingClientRect().bottom - 20) < 1
          && el.contains(document.elementFromPoint(alvo.x + alvo.width / 2, alvo.y + alvo.height / 2));
      });
      await esperar(distancia, true);
      await rolagem.evaluate(el => { el.scrollTop = 35; });
      await esperar(distancia, true);
      await rolagem.evaluate(el => { el.scrollTop = 90; });
      await acao.waitFor({ state: 'hidden' });
      await esperar(() => p.locator('.lavini-popover:has(#acao-rolagem)').count(), 0);
      igual(await rolagem.evaluate(el => el.scrollTop), 90);
      igual(await gatilho.getAttribute('aria-expanded'), 'false');
      await rolagem.evaluate(el => { el.scrollTop = 0; });
      igual(await acao.count(), 0);
      igual(await rolagem.getAttribute('data-mudancas'), 'true,false');
    }
  }],
  flutuante('popover', '.lavini-popover'),
  ['theme-menu', 'setas mudam o tema local', async ({ p, demo, esperar, igual }) => {
    const botao = demo.locator('[data-abrir]');
    await botao.press('Enter');
    const opcoes = p.locator('.lavini-layer .lavini-theme-menu-themes input');
    await opcoes.first().press('ArrowRight');
    await esperar(() => opcoes.nth(1).isChecked(), true);
    igual(await demo.first().locator('[data-lavini-theme]').first().getAttribute('data-lavini-theme'), 'dark');
    igual(await p.locator('html').getAttribute('data-lavini-theme'), 'light');
    await p.keyboard.press('Escape');
    await p.locator('.lavini-layer').waitFor({ state: 'hidden' });
    await esperar(() => emFoco(botao), true);
  }],
  ['theme-menu', 'três escolhas de densidade por teclado', async ({ p, demo, esperar, igual }) => {
    await demo.first().locator('[data-abrir]').press('Enter');
    const opcoes = p.locator('.lavini-layer .lavini-theme-menu-sizes input');
    igual(await opcoes.evaluateAll(els => els.map(el => el.value)), ['comfortable', 'compact', 'dense']);
    await opcoes.first().press('ArrowRight');
    await esperar(() => opcoes.nth(1).isChecked(), true);
    await opcoes.nth(1).press('ArrowRight');
    await esperar(() => opcoes.nth(2).isChecked(), true);
    igual(await demo.first().locator('[data-lavini-density]').first().getAttribute('data-lavini-density'), 'dense');
    await p.keyboard.press('Escape');
  }],
  flutuante('theme-menu', '.lavini-popover'),
  ['theme-toggle', 'ciclo claro e escuro', async ({ demo, igual }) => {
    const alternar = demo.first().locator('.lavini-theme-toggle').first();
    for (const esperado of ['dark', 'light']) {
      await alternar.press('Space');
      igual(await alternar.getAttribute('data-mode'), esperado);
    }
  }],
  ['theme-provider', 'densidade local', async ({ demo, igual }) => {
    const raiz = demo.first().locator('[data-lavini-density]').first();
    const mudar = demo.first().getByRole('button', { name: /Alterar densidade para/i }).first();
    for (const esperado of ['compact', 'dense', 'comfortable']) {
      await mudar.press('Enter');
      igual(await raiz.getAttribute('data-lavini-density'), esperado);
    }
  }],
  ['theme-provider', 'as tres densidades reduzem medidas sem reduzir areas de toque', async ({ p, demo, igual }) => {
    const comparar = demo.locator('[aria-label="Comparação de densidades"]');
    const medir = () => comparar.locator(':scope > [data-lavini-density]').evaluateAll(els => els.map(el => ({
      nivel: el.dataset.laviniDensity,
      campo: el.querySelector('.lavini-input').getBoundingClientRect().height,
      botao: el.querySelector('button[type=button].lavini-button').getBoundingClientRect().height,
      linha: el.querySelector('tbody tr').getBoundingClientRect().height,
      card: parseFloat(getComputedStyle(el.querySelector('.lavini-card-body')).paddingTop),
      titulo: parseFloat(getComputedStyle(el.querySelector('.lavini-page-header-title')).fontSize),
    })));
    const desktop = await medir();
    igual(desktop.map(x => x.nivel), ['comfortable', 'compact', 'dense']);
    for (const campo of ['campo', 'botao', 'linha', 'card', 'titulo'])
      igual(desktop[0][campo] > desktop[1][campo] && desktop[1][campo] > desktop[2][campo], true);
    await p.setViewportSize({ width: 390, height: 844 });
    const mobile = await medir();
    igual(mobile.every(x => x.campo >= 44 && x.botao >= 44), true);
    await p.setViewportSize({ width: 1200, height: 860 });
  }],
  ['theme-provider', 'dense pode ser substituido localmente e restaurado da preferencia salva', async ({ p, montar, esperar, igual }) => {
    await montar(async () => {
      const { React: { createElement: h }, componentes: { LaviniThemeProvider: Provider, useLaviniTheme: useTheme }, render } = window.lavini;
      const { LaviniButton: Button } = await import('/src/components/button/index.ts');
      const { LaviniThemeScope: Scope } = await import('/src/components/theme-scope/index.ts');
      function Comandos() {
        const { density, setDensity } = useTheme();
        return h(Button, { id: 'alternar-densidade', onClick: () => setDensity('dense') }, density);
      }
      localStorage.setItem('lavini-test-density', JSON.stringify({ density: 'dense' }));
      render(h(Provider, { scoped: true, storageKey: 'lavini-test-density', defaultDensity: 'compact', className: 'densidade-pai' },
        h(Comandos), h(Button, { id: 'denso-herdado' }, 'Denso'),
        h(Button, { density: 'comfortable', id: 'confortavel-local' }, 'Confortavel'),
        h(Scope, { density: 'compact' }, h(Button, { id: 'compacto-local' }, 'Compacto'))));
    });
    await esperar(() => p.locator('.densidade-pai').getAttribute('data-lavini-density'), 'dense');
    const medidas = await p.locator('#denso-herdado, #confortavel-local, #compacto-local').evaluateAll(els => els.map(el => el.getBoundingClientRect().height));
    igual(medidas[1] > medidas[2] && medidas[2] > medidas[0], true);
    igual(await p.evaluate(() => JSON.parse(localStorage.getItem('lavini-test-density')).density), 'dense');
    await p.evaluate(() => localStorage.removeItem('lavini-test-density'));
  }],
  ['theme-provider', 'escopo acompanha o tema em volta até ter escolha própria', async ({ p, montar, esperar }) => {
    await montar(() => {
      const { React: { createElement: h }, componentes: { LaviniThemeProvider: ThemeProvider, useLaviniTheme: useTheme }, render } = window.lavini;
      function Mudar({ id, tema }) {
        const { setTheme } = useTheme();
        return h('button', { id, onClick: () => setTheme(tema) }, id);
      }
      render(h(ThemeProvider, { scoped: true, className: 'fora', defaultThemeName: 'dark', defaultDensity: 'compact' },
        h(Mudar, { id: 'clarear-fora', tema: 'light' }),
        h(ThemeProvider, { scoped: true, className: 'dentro' }, h(Mudar, { id: 'escurecer-dentro', tema: 'dark' }))));
    });
    const temas = () => p.locator('.fora, .dentro').evaluateAll(els => els.map(el => el.dataset.laviniTheme + ' ' + el.dataset.laviniDensity));
    await esperar(temas, ['dark compact', 'dark compact']);
    await p.locator('#clarear-fora').click();
    await esperar(temas, ['light compact', 'light compact']);
    await p.locator('#escurecer-dentro').click();
    await esperar(temas, ['light compact', 'dark compact']);
  }],
  ['theme-script', 'tema antes da hidratação', async ({ demo, esperar }) => {
    await esperar(() => demo.locator('.lavini-theme-script-result').first().getAttribute('data-lavini-theme'), 'dark');
  }],
  ['theme-script', 'dense salvo antes de hidratar', async ({ p, montar, igual }) => {
    const resultado = await montar(() => {
      const { componentes: { laviniGetThemeScript } } = window.lavini;
      const key = 'lavini-test-density-script';
      localStorage.setItem(key, JSON.stringify({ density: 'dense' }));
      const iframe = document.createElement('iframe');
      document.body.append(iframe);
      try {
        iframe.contentWindow.eval(laviniGetThemeScript({ storageKey: key, defaultDensity: 'compact' }));
        return iframe.contentDocument.documentElement.dataset.laviniDensity;
      } finally {
        iframe.remove();
        localStorage.removeItem(key);
      }
    });
    igual(resultado, 'dense');
  }],
  ['theme-scope', 'temas e densidades isolados', async ({ demo, igual }) => {
    igual(await demo.locator('.lavini-theme-scope-pair [data-lavini-theme]').evaluateAll(els => els.map(el => el.dataset.laviniTheme)), ['light', 'dark']);
    igual(await demo.locator('.lavini-theme-scope-sample button').evaluateAll(els =>
      els.map(el => el.closest('[data-lavini-density]').dataset.laviniDensity)), ['compact', 'comfortable']);
  }],
];
