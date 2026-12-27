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
    await demo.first().getByRole('button').filter({ hasText: /compact|confort/i }).first().press('Enter');
    igual(await raiz.getAttribute('data-lavini-density'), 'compact');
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
  ['theme-scope', 'temas e densidades isolados', async ({ demo, igual }) => {
    igual(await demo.locator('.lavini-theme-scope-pair [data-lavini-theme]').evaluateAll(els => els.map(el => el.dataset.laviniTheme)), ['light', 'dark']);
    igual(await demo.locator('.lavini-theme-scope-sample button').evaluateAll(els =>
      els.map(el => el.closest('[data-lavini-density]').dataset.laviniDensity)), ['compact', 'comfortable']);
  }],
];
