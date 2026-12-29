const seletores = {
  select: 'LaviniSelect', 'multi-select': 'LaviniMultiSelect',
  combobox: 'LaviniCombobox', 'combobox-multi': 'LaviniComboboxMulti',
};
const casos = [];
const ler = form => form.evaluate(f => new FormData(f).get('escolha'));

for (const [slug, componente] of Object.entries(seletores)) {
  const pesquisa = slug.startsWith('combobox');
  const multiplo = slug.includes('multi');
  async function iniciar({ montar, p }, props = {}) {
    await montar(([nome, pesquisa, props]) => {
      const { React: { createElement: h }, componentes, render } = window.lavini;
      const itens = [
        { value: 'a', label: 'Árvore' }, { value: 'b', label: 'Bambu', disabled: true },
        { value: 'c', label: 'Caju' }, { value: 'd', label: 'Dália' },
      ];
      render(h('form', { onSubmit: e => { e.preventDefault(); e.currentTarget.dataset.enviado = 'sim'; } },
        h(componentes[nome], { label: 'Plantas', name: 'escolha', [pesquisa ? 'items' : 'options']: itens, ...props })));
    }, [componente, pesquisa, props]);
    const form = p.locator('#ensaio form');
    const controle = form.getByRole('combobox');
    const ativa = () => controle.evaluate(el => {
      const opcao = document.getElementById(el.getAttribute('aria-activedescendant'));
      if (!opcao || !opcao.matches('[role=option][data-active]')) return null;
      return opcao.textContent.trim();
    });
    return { form, controle, ativa };
  }
  casos.push(
    [slug, 'setas mantêm foco e pulam indisponível', async ctx => {
      const { controle, ativa } = await iniciar(ctx);
      await controle.press(pesquisa ? 'ArrowDown' : 'Enter');
      ctx.igual(await controle.getAttribute('aria-expanded'), 'true');
      if (!pesquisa) await ctx.p.keyboard.press('ArrowDown');
      await ctx.esperar(ativa, 'Caju');
      await ctx.p.keyboard.press('ArrowUp');
      await ctx.esperar(ativa, 'Árvore');
      await ctx.p.keyboard.press('Escape');
      ctx.igual(await controle.getAttribute('aria-expanded'), 'false');
      ctx.igual(await controle.evaluate(el => document.activeElement === el && !el.hasAttribute('aria-activedescendant')), true);
    }],
    [slug, 'Enter atualiza seleção e FormData', async ctx => {
      const { form, controle, ativa } = await iniciar(ctx);
      await controle.press(pesquisa ? 'ArrowDown' : 'End');
      await ctx.esperar(ativa, pesquisa ? 'Caju' : 'Dália');
      await ctx.p.keyboard.press('Enter');
      ctx.igual(await ler(form), pesquisa ? 'c' : 'd');
      ctx.igual(await controle.getAttribute('aria-expanded'), String(multiplo));
      if (!multiplo) await controle.press('ArrowDown');
      const lista = ctx.p.getByRole('listbox', { name: 'Plantas' });
      await ctx.esperar(() => lista.getByRole('option', { selected: true }).allTextContents(), [pesquisa ? 'Caju' : 'Dália']);
      if (multiplo) {
        await ctx.p.keyboard.press('ArrowUp');
        await ctx.p.keyboard.press(pesquisa ? 'Enter' : 'Space');
        ctx.igual(await ler(form), pesquisa ? 'c,a' : 'd,c');
      }
    }],
    [slug, 'required impede envio vazio e aponta o erro', async ctx => {
      const { form, controle } = await iniciar(ctx, { required: true });
      ctx.igual(await form.evaluate(f => {
        f.requestSubmit();
        return [f.matches(':invalid'), !!f.dataset.enviado];
      }), [true, false]);
      await ctx.esperar(() => controle.evaluate(el => [
        document.activeElement === el, el.getAttribute('aria-invalid'),
        !!document.getElementById(el.getAttribute('aria-describedby'))?.innerText.trim(),
      ]), [true, 'true', true]);
    }],
    [slug, 'reset restaura seleção inicial', async ctx => {
      const { form, controle, ativa } = await iniciar(ctx, { defaultValue: multiplo ? ['a'] : 'a' });
      await controle.press(pesquisa ? 'ArrowDown' : 'End');
      await ctx.esperar(ativa, pesquisa ? 'Caju' : 'Dália');
      await ctx.p.keyboard.press('Enter');
      ctx.igual(await ler(form) !== 'a', true);
      await form.evaluate(f => f.reset());
      await ctx.esperar(() => ler(form), 'a');
    }],
  );
  if (pesquisa) {
    casos.push([slug, 'filtra sem capturar Home e End', async ctx => {
      const { controle, ativa } = await iniciar(ctx);
      await controle.fill('da');
      await ctx.esperar(ativa, 'Dália');
      for (const [tecla, posicao] of [['Home', 0], ['End', 2]]) {
        await ctx.p.keyboard.press(tecla);
        ctx.igual(await controle.evaluate(el => el.selectionStart), posicao);
      }
    }]);
  } else {
    casos.push([slug, 'extremos e busca por letra', async ctx => {
      const { controle, ativa } = await iniciar(ctx);
      for (const [tecla, rotulo] of [['End', 'Dália'], ['Home', 'Árvore'], ['c', 'Caju']]) {
        await controle.press(tecla);
        await ctx.esperar(ativa, rotulo);
      }
    }]);
  }
}

async function calendario({ montar, p }) {
  await montar(() => {
    const { React, componentes, render } = window.lavini;
    render(React.createElement(componentes.LaviniCalendar, { defaultValue: new Date(2026, 11, 16) }));
  });
  const grade = p.locator('#ensaio [role=grid]');
  await grade.locator('[tabindex="0"]').focus();
  return grade;
}

async function slider({ montar, p }) {
  await montar(() => {
    const { React: { createElement: h }, componentes, render } = window.lavini;
    render(h('form', null, h(componentes.LaviniSlider, { name: 'escolha', label: 'Volume', step: 5, defaultValue: 25 }),
      h('button', { type: 'reset' }, 'Restaurar')));
  });
  return p.locator('#ensaio form');
}

async function arquivos({ montar, p }, nome, tipo, tamanho = 2) {
  await montar(() => {
    const { React: { createElement: h }, componentes, render } = window.lavini;
    render(h('form', null, h(componentes.LaviniFileUpload, {
      name: 'folhas', accept: 'text/plain', maxSize: 4,
      defaultValue: [new File(['1'], 'inicial.txt', { type: 'text/plain' })],
      onReject: rejeicoes => { document.querySelector('#ensaio form').dataset.motivo = rejeicoes[0].reason; },
    }), h('button', { type: 'reset' }, 'Restaurar')));
  });
  const form = p.locator('#ensaio form');
  await form.locator('input[type=file]:not([name])').setInputFiles({ name: nome, mimeType: tipo, buffer: Buffer.alloc(tamanho) });
  return form;
}
const anexos = form => form.evaluate(f => new FormData(f).getAll('folhas').map(x => x.name));

async function assinatura({ p, montar }) {
  await montar(() => {
    const { React: { createElement: h }, componentes, render } = window.lavini;
    render(h('form', null, h(componentes.LaviniSignaturePad, { name: 'escolha' })));
  });
  const form = p.locator('#ensaio form');
  const quadro = form.locator('canvas');
  await quadro.scrollIntoViewIfNeeded();
  const { x, y } = await quadro.boundingBox();
  const desenhar = async lado => {
    await p.mouse.move(x + lado, y + 45);
    await p.mouse.down();
    await p.mouse.move(x + lado + 35, y + 90, { steps: 3 });
    await p.mouse.up();
  };
  await desenhar(40);
  return { form, desenhar };
}

export default [
  ...casos,
  ...Object.entries(seletores).map(([slug, nome]) => [
    slug, 'lista fecha quando o campo sai da região de rolagem', async ({ p, montar, esperar, igual }) => {
      await montar(([nome, pesquisa]) => {
        const { React: { createElement: h }, componentes, render } = window.lavini;
        render(h('div', { id: 'rolagem-campo', style: { position: 'fixed', top: 200, left: 80, width: 390,
          height: 120, overflow: 'auto', transform: 'translateZ(0)', zIndex: 1 } },
          h('div', { style: { height: 25 } }, 'Acima'),
          h(componentes[nome], { label: 'Escolha', [pesquisa ? 'items' : 'options']: [{ value: 'a', label: 'Árvore' }] }),
          h('div', { style: { height: 600 } }, 'Abaixo')));
      }, [nome, slug.startsWith('combobox')]);
      const rolagem = p.locator('#rolagem-campo');
      const campo = rolagem.getByRole('combobox');
      await campo.click();
      await esperar(() => campo.getAttribute('aria-expanded'), 'true');
      const lista = p.locator('[id=' + JSON.stringify(await campo.getAttribute('aria-controls')) + ']');
      await lista.waitFor();
      await rolagem.evaluate(el => { el.scrollTop = 140; });
      await esperar(() => campo.getAttribute('aria-expanded'), 'false');
      await lista.waitFor({ state: 'hidden' });
      igual(await rolagem.evaluate(el => el.scrollTop), 140);
      await rolagem.evaluate(el => { el.scrollTop = 0; });
      igual(await campo.getAttribute('aria-expanded'), 'false');
      igual(await campo.evaluate(el => el === document.activeElement), true);
    },
  ]),
  ['calendar', 'sem today, marca o dia do navegador', async ({ p, montar, esperar }) => {
    await montar(() => {
      const { React, componentes, render } = window.lavini;
      render(React.createElement(componentes.LaviniCalendar, { className: 'relogio' }));
    });
    await esperar(() => p.locator('.relogio [aria-current=date]').allTextContents(), [String(new Date().getDate())]);
  }],
  ['calendar', 'setas, semana e um dia no Tab', async ctx => {
    const grade = await calendario(ctx);
    for (const [tecla, dia] of [['ArrowDown', 23], ['ArrowUp', 16], ['ArrowLeft', 15], ['ArrowRight', 16], ['Home', 14], ['End', 20]]) {
      await ctx.p.keyboard.press(tecla);
      ctx.igual(await grade.locator('[tabindex="0"]').allTextContents(), [String(dia)]);
      ctx.igual(await grade.locator(':focus').textContent(), String(dia));
    }
    await ctx.p.keyboard.press('Enter');
    ctx.igual(await grade.locator('[aria-selected=true] button').allTextContents(), ['20']);
  }],
  ['calendar', 'PageDown e Shift+PageUp mudam mês e ano', async ctx => {
    const grade = await calendario(ctx);
    for (const [tecla, data] of [['PageDown', [2027, 0, 16]], ['Shift+PageUp', [2026, 0, 16]]]) {
      await ctx.p.keyboard.press(tecla);
      ctx.igual(await grade.locator(':focus').evaluate(el => {
        const d = new Date(Number(el.dataset.day));
        return [d.getFullYear(), d.getMonth(), d.getDate()];
      }), data);
    }
  }],
  ['slider', 'passo, limites, valor mostrado e enviado', async ctx => {
    const form = await slider(ctx);
    for (const [tecla, valor] of [['ArrowRight', 30], ['ArrowDown', 25], ['End', 100], ['Home', 0]]) {
      await form.getByRole('slider').press(tecla);
      ctx.igual(await ler(form), String(valor));
      ctx.igual(await form.locator('.lavini-slider-value').textContent(), String(valor));
    }
  }],
  ['slider', 'reset restaura valor e marcador', async ctx => {
    const form = await slider(ctx);
    await form.getByRole('slider').press('End');
    await form.evaluate(f => f.reset());
    await ctx.esperar(() => ler(form), '25');
    ctx.igual(await form.locator('.lavini-slider-value').textContent(), '25');
  }],
  ['slider', 'reset cancelado mantém marcador', async ctx => {
    const form = await slider(ctx);
    await form.getByRole('slider').press('End');
    await form.evaluate(f => f.addEventListener('reset', e => e.preventDefault(), { once: true }));
    await form.getByRole('button', { name: 'Restaurar' }).press('Enter');
    await ctx.p.evaluate(() => new Promise(requestAnimationFrame));
    ctx.igual(await ler(form), '100');
    ctx.igual(await form.locator('.lavini-slider-value').textContent(), '100');
  }],
  ['file-upload', 'aceita e envia arquivo no limite', async ctx => {
    const form = await arquivos(ctx, 'folha.txt', 'text/plain', 4);
    await ctx.esperar(() => anexos(form), ['inicial.txt', 'folha.txt']);
  }],
  ...[['tipo', 'type', 'image/png', 2], ['tamanho', 'size', 'text/plain', 5]].map(([caso, motivo, tipo, bytes]) =>
    ['file-upload', 'recusa por ' + caso, async ctx => {
      const form = await arquivos(ctx, 'folha', tipo, bytes);
      ctx.igual(await form.getAttribute('data-motivo'), motivo);
      ctx.igual(await anexos(form), ['inicial.txt']);
    }]),
  ['file-upload', 'reset restaura lista e FormData', async ctx => {
    const form = await arquivos(ctx, 'folha.txt', 'text/plain');
    await ctx.esperar(() => anexos(form), ['inicial.txt', 'folha.txt']);
    await form.getByRole('button', { name: 'Restaurar' }).press('Enter');
    await ctx.esperar(() => anexos(form), ['inicial.txt']);
    ctx.igual(await form.locator('.lavini-file-upload-name').allTextContents(), ['inicial.txt']);
  }],
  ['file-upload', 'reset cancelado mantém anexos', async ctx => {
    const form = await arquivos(ctx, 'folha.txt', 'text/plain');
    await ctx.esperar(() => anexos(form), ['inicial.txt', 'folha.txt']);
    await form.evaluate(f => {
      f.addEventListener('reset', e => e.preventDefault(), { once: true });
      f.reset();
    });
    ctx.igual(await anexos(form), ['inicial.txt', 'folha.txt']);
  }],
  ['rich-text-editor', 'cola só texto sem estilos externos', async ({ demo, igual }) => {
    const editor = demo.locator('[role=textbox][contenteditable=true]').first();
    await editor.fill('');
    await editor.evaluate(el => {
      const clipboardData = new DataTransfer();
      clipboardData.setData('text/html', '<span style="color:red">Caju</span>');
      clipboardData.setData('text/plain', 'Caju');
      el.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }));
    });
    igual(await editor.innerText(), 'Caju');
    igual(await editor.locator('[style]').count(), 0);
  }],
  ['rich-text-editor', 'Alt+F10, setas e Escape na barra', async ({ p, demo, igual }) => {
    const editor = demo.locator('[role=textbox][contenteditable=true]').first();
    const barra = demo.getByRole('toolbar').first();
    const botoes = barra.locator('[data-command]');
    await editor.press('Alt+F10');
    for (const [tecla, i] of [['Home', 0], ['ArrowRight', 1], ['End', -1], ['ArrowLeft', -2]]) {
      await p.keyboard.press(tecla);
      igual(await botoes.nth(i).evaluate(el => el === document.activeElement && el.tabIndex === 0), true);
      igual(await barra.locator('[data-command][tabindex="0"]').count(), 1);
    }
    await p.keyboard.press('Escape');
    igual(await editor.evaluate(el => el === document.activeElement), true);
  }],
  ['signature-pad', 'desenha e envia PNG', async ctx => {
    const { form } = await assinatura(ctx);
    ctx.igual((await ler(form)).startsWith('data:image/png;base64,'), true);
  }],
  ['signature-pad', 'desfaz só o último traço', async ctx => {
    const { form, desenhar } = await assinatura(ctx);
    const antes = await ler(form);
    await desenhar(160);
    ctx.igual(await ler(form) !== antes, true);
    await form.getByRole('button', { name: /Desfazer/ }).press('Enter');
    ctx.igual(await ler(form) === antes, true);
  }],
  ['signature-pad', 'limpa a assinatura', async ctx => {
    const { form } = await assinatura(ctx);
    await form.getByRole('button', { name: /Limpar/ }).press('Enter');
    ctx.igual(await ler(form), '');
    ctx.igual(await form.getByRole('button', { name: /Desfazer/ }).isDisabled(), true);
  }],
  ['signature-pad', 'reset apaga traço e dado enviado', async ctx => {
    const { form } = await assinatura(ctx);
    ctx.igual(Boolean(await ler(form)), true);
    await form.evaluate(f => f.reset());
    await ctx.esperar(async () => (await ler(form))?.length, 0);
    ctx.igual(await form.getByRole('button', { name: /Desfazer/ }).isDisabled(), true);
  }],
];
