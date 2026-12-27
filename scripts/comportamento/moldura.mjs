import { menu, emFoco, flutuante, naJanela } from './menus.mjs';
import listas from './listas.mjs';

export default [
  ...menu('user-menu', 'p', 'Preferências'),
  ['user-menu', 'Enter aplica ação e fecha', async ({ p, demo, esperar }) => {
    const botao = demo.locator('[data-abrir]').first();
    await botao.press('Enter');
    await esperar(() => p.evaluate(() => document.activeElement.querySelector('.lavini-dropdown-menu-label')?.textContent), 'Meu perfil');
    await p.keyboard.press('End');
    await esperar(() => p.evaluate(() => document.activeElement.querySelector('.lavini-dropdown-menu-label')?.textContent), 'Sair da conta');
    await p.keyboard.press('Enter');
    await esperar(() => demo.locator('h3').textContent(), 'Entrar');
    await esperar(() => emFoco(botao), true);
  }],
  ['user-menu', 'slim alterna sem fechar', async ({ p, demo, esperar }) => {
    const botao = demo.locator('[data-abrir]').last();
    await botao.press('ArrowDown');
    const item = p.getByRole('menuitemcheckbox');
    await esperar(() => emFoco(item), true);
    await p.keyboard.press('Space');
    await esperar(() => item.getAttribute('aria-checked'), 'false');
    await p.keyboard.press('Escape');
    await esperar(() => emFoco(botao), true);
  }],
  ...menu('breadcrumb', 'f', 'Feira de ciências'),
  ['breadcrumb', 'Espaço segue link e fecha', async ({ demo, p, esperar, igual }) => {
    const botao = demo.locator('[data-abrir]');
    await botao.press('ArrowUp');
    await esperar(() => emFoco(p.getByRole('menuitem').last()), true);
    await p.keyboard.press('Space');
    await esperar(() => new URL(p.url()).hash, '#herbario');
    igual(await botao.getAttribute('aria-expanded'), 'false');
    igual(await demo.last().locator('[aria-current=page]').textContent(), 'Árvores do pátio');
  }],
  ...menu('menubar', 'a', 'Abrir edição'),
  ['menubar', 'barra com uma parada e busca', async ({ demo, p, esperar, igual }) => {
    const itens = demo.first().getByRole('menuitem');
    await itens.first().focus();
    for (const [tecla, i] of [['ArrowRight', 1], ['ArrowRight', 0], ['End', 1], ['Home', 0], ['p', 1]]) {
      await p.keyboard.press(tecla);
      await esperar(() => emFoco(itens.nth(i)), true);
      igual(await itens.evaluateAll(els => els.map(el => el.tabIndex)), i ? [-1, 0, -1] : [0, -1, -1]);
    }
    await p.keyboard.press('Space');
    igual(await itens.nth(1).getAttribute('aria-current'), 'true');
  }],
  ['menubar', 'seta troca o menu aberto', async ({ demo, p, esperar, igual }) => {
    const arquivo = demo.last().getByRole('menuitem', { name: 'Arquivo' });
    const editar = demo.last().getByRole('menuitem', { name: 'Editar', exact: true });
    await arquivo.press('ArrowDown');
    await esperar(() => emFoco(p.locator('.lavini-layer').getByRole('menuitem', { name: 'Novo texto' })), true);
    await p.keyboard.press('ArrowRight');
    await esperar(() => editar.getAttribute('aria-expanded'), 'true');
    igual(await arquivo.getAttribute('aria-expanded'), 'false');
    const rever = p.getByRole('menuitem', { name: 'Rever título' });
    await esperar(() => emFoco(rever), true);
    await p.keyboard.press('End');
    await esperar(() => emFoco(rever), true);
    await p.keyboard.press('Escape');
    await esperar(() => emFoco(editar), true);
  }],
  ...menu('navigation-menu', 'o', 'Oficinas'),
  ['navigation-menu', 'links e menu de excedentes', async ({ demo, p, esperar }) => {
    const itens = demo.last().locator('.lavini-navigation-menu-track .lavini-navigation-menu-link');
    await itens.first().focus();
    for (const [tecla, i] of [['ArrowLeft', -1], ['ArrowRight', 0], ['End', -1], ['Home', 0]]) {
      await p.keyboard.press(tecla);
      await esperar(() => emFoco(itens.nth(i)), true);
    }
  }],
  ['navigation-menu', 'busca por letra na barra', async ({ demo, esperar }) => {
    const links = demo.last().locator('.lavini-navigation-menu-track a');
    await links.first().press('f');
    await esperar(() => emFoco(links.nth(1)), true);
  }],
  ['mega-menu', 'busca por letra entre grupos', async ({ demo, p, esperar }) => {
    const botao = demo.locator('[data-abrir]').first();
    await demo.first().locator('.lavini-mega-menu-tab').first().press('c');
    await esperar(() => emFoco(botao), true);
    await botao.press('ArrowDown');
    try {
      const links = p.locator('.lavini-layer .lavini-mega-menu-option');
      await esperar(() => emFoco(links.first()), true);
      await p.keyboard.press('h');
      await esperar(() => emFoco(links.nth(2)), true);
    } finally {
      await p.keyboard.press('Escape');
      await p.locator('.lavini-layer').waitFor({ state: 'hidden' });
    }
  }],
  ['mega-menu', 'setas entre colunas e extremos', async ({ demo, p, esperar }) => {
    const botao = demo.locator('[data-abrir]').first();
    await botao.press('ArrowDown');
    const opcoes = p.locator('.lavini-layer .lavini-mega-menu-option');
    await esperar(() => emFoco(opcoes.first()), true);
    for (const [tecla, i] of [['ArrowRight', 2], ['ArrowLeft', 0], ['ArrowDown', 1], ['ArrowUp', 0], ['End', 3], ['Home', 0]]) {
      await p.keyboard.press(tecla);
      await esperar(() => emFoco(opcoes.nth(i)), true);
    }
    await p.keyboard.press('Escape');
    await esperar(() => emFoco(botao), true);
  }],
  ['mega-menu', 'ignora a opção desabilitada', async ({ demo, p, esperar, igual }) => {
    const botao = demo.locator('[data-abrir]').last();
    await botao.press('ArrowRight');
    const painel = p.locator('.lavini-layer[data-state=open]');
    const opcoes = painel.locator('.lavini-mega-menu-option');
    await esperar(() => emFoco(opcoes.first()), true);
    await p.keyboard.press('End');
    await esperar(() => emFoco(opcoes.nth(1)), true);
    igual(await opcoes.last().isDisabled(), true);
    await opcoes.last().evaluate(el => el.click());
    igual(await botao.getAttribute('aria-expanded'), 'true');
    await p.keyboard.press('Escape');
    await esperar(() => emFoco(botao), true);
  }],
  flutuante('mega-menu', '.lavini-mega-menu-panel'),
  ['mega-menu-search', 'atalho e opção ativa', async ({ demo, p, esperar, igual }) => {
    const campo = demo.first().getByRole('combobox');
    await p.keyboard.press('Control+k');
    await esperar(() => emFoco(campo), true);
    await campo.fill('');
    for (const [tecla, texto] of [['ArrowDown', 'Diário de campo'], ['ArrowDown', 'Árvores da rua'],
      ['ArrowUp', 'Diário de campo'], ['End', 'O bairro dos ipês'], ['Home', 'Diário de campo']]) {
      await p.keyboard.press(tecla);
      await esperar(() => campo.evaluate(el => {
        const alvo = document.getElementById(el.getAttribute('aria-activedescendant'));
        return [alvo?.getAttribute('aria-selected'), alvo?.querySelector('.lavini-mega-menu-label').textContent];
      }), ['true', texto]);
      igual(await emFoco(campo), true);
    }
    await p.keyboard.press('Escape');
    await esperar(() => campo.getAttribute('aria-expanded'), 'false');
    igual(await campo.getAttribute('aria-activedescendant'), null);
  }],
  ['mega-menu-search', 'filtra sem acentos e escolhe', async ({ p, demo, esperar }) => {
    const campo = demo.first().getByRole('combobox');
    await campo.fill('herbario');
    await esperar(() => p.locator('.lavini-layer').getByRole('option').count(), 1);
    await campo.press('Enter');
    await esperar(() => demo.first().locator('output').textContent(), 'Herbário de ipês');
    await esperar(() => campo.getAttribute('aria-expanded'), 'false');
    await campo.blur();
  }],
  flutuante('mega-menu-search', '.lavini-mega-menu-search-panel'),
  ['sidebar', 'grupo expandido e recolhido', async ({ demo, igual }) => {
    const grupo = demo.first().locator('button[aria-expanded=true]').first();
    const id = await grupo.getAttribute('aria-controls');
    const gatilho = demo.first().locator('[aria-controls="' + id + '"]');
    for (const aberto of [false, true]) {
      await gatilho.press('Space');
      igual(await gatilho.getAttribute('aria-expanded'), String(aberto));
      igual(await gatilho.evaluate(el => !document.getElementById(el.getAttribute('aria-controls')).hidden), aberto);
    }
  }],
  ['sidebar', 'Tooltip por foco e Escape em 390px', async ({ p, demo, esperar }) => {
    await p.setViewportSize({ width: 390, height: 844 });
    const link = demo.locator('.lavini-sidebar[data-narrow] .lavini-sidebar-head').first();
    await link.scrollIntoViewIfNeeded();
    await p.keyboard.press('Tab');
    await link.focus();
    const dica = p.getByRole('tooltip');
    await dica.waitFor();
    await naJanela(dica, esperar);
    await p.keyboard.press('Escape');
    await dica.waitFor({ state: 'hidden' });
    await esperar(() => emFoco(link), true);
  }],
  ['app-shell', 'atalho para conteúdo', async ({ demo, esperar }) => {
    await demo.first().locator('.lavini-app-shell-skip').press('Enter');
    await esperar(() => emFoco(demo.first().locator('.lavini-app-shell-main')), true);
  }],
  ['app-shell', 'menu móvel por teclado', async ({ p, demo, esperar }) => {
    await p.setViewportSize({ width: 390, height: 844 });
    const botao = demo.locator('.lavini-app-shell-trigger').first();
    await botao.press('Enter');
    const gaveta = p.locator('.lavini-app-shell-drawer');
    await esperar(() => gaveta.evaluate(el => el.contains(document.activeElement) ? 'gaveta' : document.activeElement.className), 'gaveta');
    await p.keyboard.press('Escape');
    await gaveta.waitFor({ state: 'hidden' });
    await esperar(() => botao.evaluate(el => el === document.activeElement ? 'gatilho' : document.activeElement.className), 'gatilho');
  }],
  ['disclosure', 'alternar pelo teclado preserva o conteúdo', async ({ demo, igual }) => {
    const item = demo.locator('details').first();
    const inicial = await item.evaluate(el => el.open);
    const conteudo = await item.textContent();
    for (const [tecla, aberto] of [['Enter', !inicial], ['Space', inicial]]) {
      await item.locator('summary').press(tecla);
      igual(await item.evaluate(el => el.open), aberto);
      igual(await item.textContent(), conteudo);
    }
  }],
  ...listas,
  ['topbar', 'foco retorna da janela da equipe', async ({ demo, p, esperar }) => {
    const botao = demo.getByRole('button', { name: 'Equipe' });
    await botao.press('Space');
    const dialogo = p.getByRole('dialog', { name: 'Clube de leitura' });
    await esperar(() => dialogo.evaluate(el => el.contains(document.activeElement)), true);
    await p.keyboard.press('Escape');
    await esperar(() => emFoco(botao), true);
  }],
  ['workbench', 'inspetor conserva a edição ao reabrir', async ({ demo, igual }) => {
    const botao = demo.getByRole('button', { name: 'Propriedades' });
    const campo = demo.getByRole('textbox', { name: 'Título' });
    await campo.fill('Jardim da escola');
    for (const visivel of [false, true]) {
      await botao.press('Enter');
      igual(await botao.getAttribute('aria-expanded'), String(visivel));
      igual(await campo.isVisible(), visivel);
    }
    igual(await campo.inputValue(), 'Jardim da escola');
  }],
  ['list-panel', 'gênero filtra linhas e contagem', async ({ demo, igual, p }) => {
    const tabela = demo.getByRole('table', { name: 'Livros do acervo' });
    await demo.getByRole('button', { name: 'Conto', exact: true }).press('Space');
    const generos = await tabela.locator('tbody td:first-of-type').allTextContents();
    igual([...new Set(generos)], ['Conto']);
    const grupo = demo.filter({ has: p.getByRole('table', { name: 'Livros do acervo' }) });
    igual((await grupo.innerText()).includes(generos.length + ' livro'), true);
  }],
  ['inspector', 'seção conserva valor ao recolher', async ({ demo, igual }) => {
    const campo = demo.locator('details input[type=text]').first();
    const secao = campo.locator('xpath=ancestor::details[1]');
    const titulo = secao.locator('summary').first();
    if (!await campo.isVisible()) await titulo.press('Space');
    await campo.fill('Editar');
    await titulo.press('Space');
    igual(await campo.isVisible(), false);
    await titulo.press('Space');
    igual(await campo.inputValue(), 'Editar');
  }],
];
