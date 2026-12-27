// Instalado antes de React. Conta inscrições feitas pela biblioteca, sem confundir
// a delegação do React e os ouvintes permanentes do servidor de desenvolvimento.
export function observar(slug) {
  if (window !== top) return;
  // Antecipar os imports dinâmicos sem mudar a ordem de execução do catálogo.
  const inicio = new MutationObserver(() => {
    if (!document.head) return;
    inicio.disconnect();
    for (const href of ['/catalogo/foto.tsx', '/catalogo/registro.ts', '/src/components/' + slug + '/' + slug + '.demo.tsx']) {
      const link = document.createElement('link');
      link.rel = 'modulepreload';
      link.href = href;
      document.head.append(link);
    }
  });
  inicio.observe(document, { childList: true, subtree: true });
  const ouvintes = [], relogios = new Map(), repetidos = new Set(), animacoes = new Set();
  const origem = () => new Error().stack.split('\n').slice(3)
    .find(l => /\/src\/(components|internal)\//.test(l))
    ?.split('/src/').pop().replace(/\?.*?:\d+/, '');
  const captura = op => typeof op === 'boolean' ? op : !!op?.capture;
  const eventos = EventTarget.prototype;
  const { addEventListener: ligar, removeEventListener: desligar } = eventos;
  function remover(alvo, tipo, fn, op) {
    const i = ouvintes.findIndex(o => o.alvo === alvo && o.tipo === tipo && o.fn === fn && o.captura === captura(op));
    if (i >= 0) ouvintes.splice(i, 1);
  }
  eventos.addEventListener = function (tipo, fn, op) {
    if ((this === window || this === document || this instanceof MediaQueryList) && fn && !op?.signal?.aborted) {
      const arquivo = origem();
      if (arquivo) {
        const limpar = () => remover(this, tipo, fn, op);
        limpar();
        ouvintes.push({ alvo: this, tipo, fn, captura: captura(op), arquivo });
        if (op?.signal) ligar.call(op.signal, 'abort', limpar, { once: true });
        if (op?.once) ligar.call(this, tipo, limpar, op);
      }
    }
    return ligar.call(this, tipo, fn, op);
  };
  eventos.removeEventListener = function (tipo, fn, op) {
    remover(this, tipo, fn, op);
    return desligar.call(this, tipo, fn, op);
  };
  for (const tipo of ['Interval', 'Timeout']) {
    const criar = window['set' + tipo], cancelar = window['clear' + tipo];
    window['set' + tipo] = function (fn, ms, ...args) {
      const arquivo = origem();
      if (!arquivo || typeof fn !== 'function') return criar(fn, ms, ...args);
      const id = criar(function (...valores) {
        if (tipo === 'Timeout') relogios.delete(id);
        return fn.apply(this, valores);
      }, ms, ...args);
      relogios.set(id, tipo + ' ' + arquivo);
      return id;
    };
    window['clear' + tipo] = id => { relogios.delete(Number(id)); cancelar(id); };
  }
  function verificarIds() {
    const ids = new Set();
    for (const { id } of document.querySelectorAll('[id]')) {
      if (id && ids.has(id)) repetidos.add(id);
      ids.add(id);
    }
  }
  const movimento = matchMedia('(prefers-reduced-motion: reduce)');
  function verificarMovimento() {
    if (!movimento.matches) return;
    for (const a of document.getAnimations()) {
      if (a.playState === 'running' && a.effect?.getTiming().iterations === Infinity)
        animacoes.add(a.animationName ?? a.effect.target?.outerHTML.slice(0, 100));
    }
  }
  const mudancas = new MutationObserver(verificarIds);
  mudancas.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['id'] });
  document.addEventListener('animationstart', () => requestAnimationFrame(verificarMovimento));
  window.auditar = () => {
    verificarIds();
    verificarMovimento();
    return {
      ids: [...repetidos], reduzido: movimento.matches, animacoes: [...animacoes],
      recursos: [...ouvintes.map(o => o.tipo + ' ' + o.arquivo), ...relogios.values()],
    };
  };
}

// Usa os mesmos módulos que o Vite entregou ao catálogo para evitar duas cópias de React.
export async function preparar(slug) {
  // Resolva cada dependencia pelo Vite, pois os hashes de otimizacao podem ser diferentes.
  const [{ React, createRoot, flushSync }, componentes] = await Promise.all([
    import('/scripts/comportamento/react-runtime.ts'),
    import('/src/components/' + slug + '/index.ts'),
  ]);
  let raiz, alvo;
  window.lavini = {
    React, createRoot, componentes,
    render(elemento) {
      if (!raiz) {
        alvo = document.createElement('div');
        alvo.id = 'ensaio';
        alvo.className = 'lavini-root';
        document.body.append(alvo);
        raiz = createRoot(alvo);
      }
      flushSync(() => raiz.render(elemento));
    },
    limpar() {
      raiz?.unmount();
      alvo?.remove();
      raiz = alvo = undefined;
    },
  };
}
