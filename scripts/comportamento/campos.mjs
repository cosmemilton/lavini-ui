const opcoes = ['a', 'b', 'c'].map(value => ({ value, label: value, disabled: value === 'b' }));
const grupos = {
  'radio-group': ['LaviniRadioGroup', { options: opcoes }],
  'signal-list': ['LaviniSignalList', { items: opcoes.map(({ value: id, ...rest }) => ({ id, ...rest })) }],
  'choice-card-group': ['LaviniChoiceCardGroup', { options: opcoes.map(({ label: title, ...rest }) => ({ title, ...rest })) }],
};
const campos = {
  ...grupos,
  'choice-card': ['LaviniChoiceCard', { title: 'Leitura', value: 'c', multiple: true }],
  'option-row': ['LaviniOptionRow', { title: 'Leitura', value: 'c' }],
  checkbox: ['LaviniCheckbox', { value: 'c' }],
  switch: ['LaviniSwitch', { value: 'c' }],
  'input-group': ['LaviniInputGroup', { suffix: 'cm' }],
  'input-otp': ['LaviniInputOTP', {}],
  'native-input': ['LaviniNativeInput', { type: 'number' }],
  'native-select': ['LaviniNativeSelect', { options: [{ label: 'Escolha', value: '' }, ...opcoes] }],
  textarea: ['LaviniTextarea', {}],
};

// Exercita as variantes que as demos não colocam dentro de um formulário.
async function formulario({ montar, p }, slug, props = {}) {
  const [nome, parametros] = campos[slug];
  await montar(([nome, parametros]) => {
    const { React: { createElement: h }, componentes, render } = window.lavini;
    render(h('form', { onSubmit: e => {
      e.preventDefault();
      e.currentTarget.dataset.enviado = 'sim';
    } },
    h('button', { type: 'button' }, 'Antes'),
    h(componentes[nome], { name: 'amostra', ...parametros }),
    h('button', { type: 'submit' }, 'Depois'),
    h('button', { type: 'reset' }, 'Restaurar')));
  }, [nome, { ...(!parametros.title && { label: 'Leitura' }), ...parametros, ...props }]);
  return p.locator('#ensaio form');
}
const valores = form => form.evaluate(f => new FormData(f).getAll('amostra'));
const valido = form => form.evaluate(f => f.checkValidity());
const entradas = form => form.locator('[name=amostra]');
const casos = [];

for (const [slug, [, parametros]] of Object.entries(campos)) {
  const marcar = !!parametros.value;
  const codigo = slug === 'input-otp';
  const lista = slug in grupos || slug === 'native-select';
  const novo = codigo ? '012345' : lista || marcar ? 'c' : '23';
  const inicial = codigo ? '123456' : lista ? 'a' : '7';
  async function editar(form) {
    const controles = entradas(form);
    if (slug in grupos) await controles.last().press('Space');
    else if (marcar) await controles.press('Space');
    else if (slug === 'native-select') await controles.selectOption(novo);
    else await controles.fill(novo);
  }
  casos.push(
    [slug, 'required bloqueia envio vazio', async ctx => {
      const form = await formulario(ctx, slug, { required: true });
      ctx.igual(await form.evaluate(f => {
        f.requestSubmit();
        return [f.matches(':invalid'), !!f.dataset.enviado];
      }), [true, false]);
    }],
    [slug, 'FormData recebe o valor editado', async ctx => {
      const form = await formulario(ctx, slug, { required: true });
      await editar(form);
      ctx.igual(await valores(form), [novo]);
      ctx.igual(await valido(form), true);
    }],
    [slug, 'reset restaura valor inicial', async ctx => {
      const form = await formulario(ctx, slug, marcar ? { defaultChecked: true } : { defaultValue: inicial });
      await editar(form);
      ctx.igual(await valores(form), marcar ? [] : [novo]);
      await form.getByRole('button', { name: 'Restaurar' }).press('Enter');
      await ctx.esperar(() => valores(form), [marcar ? novo : inicial]);
      if (slug === 'textarea') await ctx.esperar(() => form.locator('.lavini-textarea-count .lavini-sr-only').textContent(), '1 caractere');
    }],
    [slug, 'erro descreve o controle inválido', async ctx => {
      const form = await formulario(ctx, slug, {
        ...(slug.startsWith('native-') && { id: 'amostra-erro' }), error: 'Revise a escolha',
      });
      const erros = await entradas(form).evaluateAll(controles => controles.map(c => {
        const ids = c.getAttribute('aria-describedby')?.split(/\s+/) ?? [];
        return [c.getAttribute('aria-invalid'), ids.some(id => document.getElementById(id)?.innerText.includes('Revise a escolha'))];
      }));
      ctx.igual(erros, Array(slug in grupos ? 3 : 1).fill(['true', true]));
    }],
  );
  if (codigo || slug === 'choice-card-group' || slug === 'textarea') {
    casos.push([slug, 'reset cancelado preserva edição', async ctx => {
      const form = await formulario(ctx, slug, { defaultValue: inicial });
      await editar(form);
      await form.evaluate(f => f.addEventListener('reset', e => e.preventDefault(), { once: true }));
      await form.getByRole('button', { name: 'Restaurar' }).press('Enter');
      await ctx.p.evaluate(() => new Promise(requestAnimationFrame));
      ctx.igual(await valores(form), [novo]);
    }]);
  }
}

for (const slug of Object.keys(grupos)) {
  casos.push(
    [slug, 'Tab visita só o rádio marcado', async ctx => {
      const form = await formulario(ctx, slug, { defaultValue: 'c' });
      await form.locator('button').first().press('Tab');
      ctx.igual(await form.locator(':focus').inputValue(), 'c');
      await ctx.p.keyboard.press('Tab');
      ctx.igual(await form.locator(':focus').textContent(), 'Depois');
    }],
    [slug, 'setas pulam desabilitados e marcam', async ctx => {
      const form = await formulario(ctx, slug, { defaultValue: 'a' });
      await entradas(form).first().focus();
      for (const [tecla, valor] of [['ArrowRight', 'c'], ['ArrowDown', 'a'], ['ArrowUp', 'c'], ['ArrowLeft', 'a']]) {
        await ctx.p.keyboard.press(tecla);
        ctx.igual(await form.locator(':checked:focus').inputValue(), valor);
        ctx.igual(await valores(form), [valor]);
      }
    }],
  );
}

export default [
  ...casos,
  ...['native-input', 'native-select'].map(slug => [slug, 'sem id descreve o erro diretamente', async ctx => {
    const form = await formulario(ctx, slug, { error: 'Revise a escolha' });
    ctx.igual(await entradas(form).getAttribute('aria-description'), 'Revise a escolha');
    ctx.igual(await entradas(form).getAttribute('aria-invalid'), 'true');
  }]),
  ...['native-input', 'native-select'].map(slug => [slug, 'validacao nativa longa exibe duas linhas', async ctx => {
    const texto = 'Informe um valor válido para o cadastro. Confira o documento original e verifique se os dados informados estão completos antes de tentar novamente.';
    const form = await formulario(ctx, slug, { id: 'validacao-nativa-longa', required: true, reserveMessage: 2, validationMessage: texto });
    await form.evaluate(el => { el.style.width = '260px'; el.requestSubmit(); });
    const controle = entradas(form);
    await ctx.esperar(() => controle.evaluate(el => el.matches(':user-invalid')), true);
    const mensagem = form.locator('.lavini-field-message-text');
    const info = await mensagem.evaluate(el => ({
      clamp: getComputedStyle(el).webkitLineClamp,
      altura: el.clientHeight, linha: parseFloat(getComputedStyle(el).lineHeight),
      scroll: el.scrollHeight, title: el.querySelector('.lavini-native-input-validation').title,
    }));
    ctx.igual(info.clamp, '2');
    ctx.igual(info.altura <= 2 * info.linha + 1 && info.scroll > info.altura, true);
    ctx.igual(info.title, texto);
    ctx.igual(await controle.evaluate(el => document.getElementById(el.getAttribute('aria-describedby'))?.textContent.includes('Confira o documento original')), true);
    if (slug === 'native-select') await controle.selectOption('c'); else await controle.fill('23');
    ctx.igual(await valido(form), true);
    await form.locator('.lavini-native-input-validation').waitFor({ state: 'hidden' });
  }]),
  ['choice-card-group', 'múltipla exige uma e envia na ordem', async ctx => {
    const form = await formulario(ctx, 'choice-card-group', { required: true, multiple: true });
    ctx.igual(await valido(form), false);
    await entradas(form).last().press('Space');
    ctx.igual(await valido(form), true);
    await ctx.p.keyboard.press('ArrowLeft');
    ctx.igual(await valores(form), ['c']);
    await ctx.p.keyboard.press('Space');
    ctx.igual(await valores(form), ['a', 'c']);
  }],
  ['input-otp', 'cola código inteiro com zero inicial', async ({ demo, esperar }) => {
    const codigo = demo.locator('[name=codigo]');
    await codigo.focus();
    await codigo.evaluate(el => {
      const clipboardData = new DataTransfer();
      clipboardData.setData('text/plain', '012-345');
      el.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }));
    });
    await esperar(() => codigo.inputValue(), '012345');
    await esperar(() => codigo.locator('..').locator('[data-cell]').allTextContents(), [...'012345']);
  }],
  ['input-otp', 'código parcial não valida', async ({ demo, igual }) => {
    igual(await demo.locator('[name=chave]').evaluate(el => el.validity.patternMismatch), true);
  }],
  ['form', 'envia campos e exclui desabilitados', async ({ demo, igual }) => {
    const livro = demo.locator('[name=livro]');
    await livro.fill('Poesia');
    igual(await livro.evaluate(el => {
      el.form.elements.autor.disabled = true;
      return [...new FormData(el.form)];
    }), [['livro', 'Poesia']]);
  }],
  ['form-actions', 'envio externo usa o formulário indicado', async ({ demo, igual }) => {
    const campo = demo.locator('[name=livro]');
    await campo.fill('Poesia');
    igual(await campo.evaluate(el => {
      let enviado;
      el.form.addEventListener('submit', e => {
        e.preventDefault();
        enviado = new FormData(e.target).get('livro');
      }, { once: true });
      el.form.parentElement.querySelector('button[type=submit][form]').click();
      return enviado;
    }), 'Poesia');
  }],
  ['password-strength', 'medidor acompanha a senha', async ({ demo, esperar }) => {
    const senha = demo.locator('[type=password]');
    const nivel = () => demo.getByRole('meter').first().getAttribute('aria-valuenow');
    await senha.fill('Az1!');
    await esperar(nivel, '1');
    await senha.fill('JardimDeLivros7!');
    await esperar(nivel, '4');
  }],
  ['signal-bars', 'sinal fraco acende uma barra', async ({ p, montar, esperar }) => {
    await montar(() => {
      const { React, componentes, render } = window.lavini;
      render(React.createElement(componentes.LaviniSignalBars, { label: 'Sinal fraco', value: 1 }));
    });
    await esperar(() => p.locator('#ensaio').getByRole('img', { name: 'Sinal fraco' }).locator('[data-lit=true]').count(), 1);
  }],
];
