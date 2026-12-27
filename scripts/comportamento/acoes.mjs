import { camadas } from './camadas.mjs';
import menus from './menus-acoes.mjs';

const avisos = p => p.locator('.lavini-toast-provider:not([data-preview]) .lavini-toast-notice');

function pausa(modo) {
  return ['toast-notice', 'relógio pausa e retoma por ' + modo, async ({ p, demo, igual, esperar }) => {
    const gatilho = demo.first().locator('[data-abrir]');
    const aviso = avisos(p);
    const timer = aviso.locator('.lavini-toast-notice-timer');
    const estado = () => timer.evaluate(el => el.style.animationPlayState);
    // Simular o tempo preserva o orçamento de execução e testa o saldo real.
    if (modo === 'cursor') await p.clock.install({ time: new Date(2026, 0, 1) });
    await p.clock.pauseAt(new Date(2026, 0, 1, modo === 'cursor' ? 1 : 2));
    try {
      await gatilho.press('Enter');
      await esperar(estado, 'running');
      await p.clock.fastForward(3000);
      if (modo === 'cursor') await aviso.hover();
      else await aviso.locator('button').first().focus();
      await esperar(estado, 'paused');
      await p.clock.fastForward(10000);
      igual(await aviso.isVisible(), true);
      if (modo === 'cursor') await p.mouse.move(1, 1);
      else await gatilho.focus();
      await esperar(estado, 'running');
      await p.clock.fastForward(4900);
      igual(await aviso.isVisible(), true);
      await p.clock.fastForward(200);
      await esperar(() => aviso.locator('..').getAttribute('data-closing'), 'true');
      await p.clock.fastForward(200);
      await esperar(() => aviso.count(), 0);
    } finally { await p.clock.resume(); }
  }];
}

export default [
  ...['alert-dialog', 'confirm-dialog', 'drawer', 'command', 'progress-modal'].flatMap(camadas),
  ...menus,
  ['alert', 'dispensa e reabre pelo teclado', async ({ demo, igual }) => {
    const fechar = demo.locator('.lavini-alert button[aria-label]').first();
    await fechar.press('Space');
    igual(await fechar.count(), 0);
    await demo.getByRole('button', { name: 'Ver local da feira' }).press('Enter');
    igual(await fechar.isVisible(), true);
  }],
  ['empty', 'limpar busca restaura o resultado', async ({ demo, igual }) => {
    await demo.getByRole('button', { name: 'Limpar busca' }).press('Enter');
    igual(await demo.getByRole('link', { name: 'Ver fotografia' }).isVisible(), true);
  }],
  ['link', 'Enter segue destino atual', async ({ demo, p, esperar, igual }) => {
    await demo.locator('a[aria-current=page]').press('Enter');
    await esperar(() => new URL(p.url()).hash, '#/c/link');
    igual(await demo.locator('a[target=_blank] .lavini-sr-only').count(), 1);
  }],
  ['log-view', 'região viva acompanha as etapas', async ({ demo, igual, esperar }) => {
    const lista = demo.locator('ol[aria-live=polite]');
    const acao = demo.getByRole('button', { name: 'Simular próxima etapa' });
    for (let n = 1; n <= 4; n++) {
      await acao.press('Enter');
      igual(await lista.locator('.lavini-log-view-row[data-status=done]').count(), n);
    }
    await esperar(() => lista.evaluate(el => el.scrollHeight - el.scrollTop <= el.clientHeight + 1), true);
    igual(await acao.isDisabled(), true);
  }],
  ['portal-panel', 'Escape recolhe sem perder o foco', async ({ demo, p, igual }) => {
    await demo.first().locator('[data-abrir]').press('Enter');
    const painel = p.locator('.lavini-portal-panel:not([data-preview])');
    const busca = painel.getByRole('textbox');
    await busca.fill('foto');
    igual(await painel.locator('[aria-live] p').count(), 1);
    await busca.press('Escape');
    igual(await painel.locator('[aria-expanded=false]:focus').count(), 1);
    igual(await busca.isVisible(), false);
    await p.keyboard.press('Space');
    igual(await busca.inputValue(), 'foto');
  }],
  ['progress-modal', 'processo em curso mantém o diálogo', async ({ demo, p, esperar }) => {
    await demo.nth(1).locator('[data-abrir]').press('Enter');
    const painel = p.getByRole('dialog');
    await painel.getByRole('timer').waitFor();
    await p.keyboard.press('Escape');
    await esperar(() => painel.getAttribute('data-state'), 'open');
  }],
  ['confirm-dialog', 'envio bloqueia confirmação duplicada', async ({ demo, p, esperar }) => {
    await demo.first().locator('[data-abrir]').press('Enter');
    const painel = p.getByRole('dialog');
    await painel.getByRole('button', { name: 'Enviar' }).press('Enter');
    await esperar(() => painel.getAttribute('aria-busy'), 'true');
    await esperar(() => painel.locator('button:enabled').count(), 0);
  }],
  ['split-button', 'envio bloqueia as duas ações', async ({ demo, esperar }) => {
    const grupo = demo.first().getByRole('group');
    await grupo.locator('button').first().press('Enter');
    await esperar(() => grupo.locator('button:disabled').count(), 2);
  }],
  ['command', 'atalho abre a busca', async ({ p, esperar }) => {
    await p.keyboard.press('Control+k');
    await esperar(() => p.locator('[role=combobox]:focus').count(), 1);
  }],
  ['command', 'navegação e seleção de comando', async ({ p, demo, esperar }) => {
    const campo = p.getByRole('combobox');
    for (const [tecla, indice] of [['ArrowDown', 1], ['End', 3], ['ArrowUp', 2], ['Home', 0]]) {
      await campo.press(tecla);
      await esperar(() => campo.evaluate(el => {
        const atual = document.getElementById(el.getAttribute('aria-activedescendant'));
        return atual?.ariaSelected === 'true' ? [...document.querySelectorAll('[role=listbox] [role=option]')].indexOf(atual) : -1;
      }), indice);
    }
    await campo.fill('agenda');
    await esperar(() => p.getByRole('option').count(), 1);
    await campo.press('Enter');
    await esperar(() => demo.first().getByRole('button', { name: /Agenda/ }).count(), 1);
  }],
  ['button-group', 'Tab e Espaço alternam o botão pressionado', async ({ p, demo, igual }) => {
    const itens = demo.first().getByRole('button');
    await itens.first().focus();
    await p.keyboard.press('Tab');
    await p.keyboard.press('Space');
    igual(await itens.evaluateAll(lista => lista.map(el => [el.ariaPressed, el.dataset.active === 'true'])),
      [['false', false], ['true', true], ['false', false]]);
  }],
  ['button-group', 'desabilitado ignora ativação', async ({ demo, igual }) => {
    const itens = demo.nth(2).getByRole('button');
    const ativo = () => itens.evaluateAll(lista => lista.findIndex(el => !el.disabled));
    const inicial = await ativo();
    await itens.nth(1 - inicial).evaluate(el => el.click());
    igual(await ativo(), inicial);
    await itens.nth(inicial).press('Enter');
    igual(await ativo(), 1 - inicial);
  }],
  ['progress', 'valor anunciado acompanha o progresso', async ({ demo, igual }) => {
    const barra = demo.first().getByRole('progressbar');
    const antes = Number(await barra.getAttribute('aria-valuenow'));
    await demo.first().getByRole('button').press('Enter');
    igual(await barra.getAttribute('aria-valuenow'), String(antes + 1));
    igual(await demo.nth(1).getByRole('progressbar').getAttribute('aria-valuenow'), null);
  }],
  ['toast-provider', 'fila respeita o limite', async ({ demo, p, esperar }) => {
    await demo.first().locator('[data-abrir]').press('Enter');
    await esperar(() => avisos(p).count(), 3);
  }],
  ['toast-provider', 'deduplica disparos simultâneos', async ({ demo, p, esperar }) => {
    await demo.nth(1).locator('[data-abrir]').press('Enter');
    const fila = p.locator('.lavini-toast-provider[data-position="top-center"] .lavini-toast-notice');
    await esperar(() => fila.count(), 1);
    await fila.locator('button').press('Enter');
    await esperar(() => fila.count(), 0);
  }],
  pausa('cursor'), pausa('foco'),
  ['toast-notice', 'sucesso em região viva atômica', async ({ demo, p, esperar }) => {
    await demo.first().locator('[data-abrir]').press('Enter');
    await esperar(() => avisos(p).locator('[role=status][aria-atomic=true]').innerText().then(t => t.includes('Crônica arquivada')), true);
  }],
  ['toast-notice', 'Escape devolve o foco à origem', async ({ demo, p, esperar }) => {
    await avisos(p).locator('button').first().press('Escape');
    await avisos(p).waitFor({ state: 'hidden' });
    await esperar(() => demo.first().locator('[data-abrir]:focus').count(), 1);
  }],
  ['toast-notice', 'erro anunciado e dispensa pelo botão', async ({ demo, p, esperar }) => {
    await demo.nth(1).locator('[data-abrir]').press('Enter');
    const aviso = avisos(p);
    await esperar(() => aviso.getByRole('alert').count(), 1);
    await aviso.locator('button').last().press('Enter');
    await aviso.waitFor({ state: 'hidden' });
    await esperar(() => demo.nth(1).locator('[data-abrir]:focus').count(), 1);
  }],
];
