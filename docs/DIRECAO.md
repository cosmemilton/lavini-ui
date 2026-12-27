# Direção visual e contrato do Lavini UI

Biblioteca React com 127 componentes, desenhados para uma identidade em ameixa, lilás e vidro leitoso. As referências visuais originais são materiais de trabalho locais; não fazem parte da distribuição pública nem são necessárias ao desenvolvimento.

## As seis marcas

1. **Vidro leitoso.** Superfícies em `--lavini-glass`/`--lavini-surface`, contorno `--lavini-line` de 1px, luz interna no
   topo e sombra tingida de ameixa. Cantos grandes e concêntricos: o raio do filho é o do pai menos o recuo.
2. **Ameixa com luz de orquídea.** `--lavini-action`: degradê escuro com brilho no canto superior esquerdo. Reservado
   para a ação principal e para o que está selecionado. Só uma área forte por composição.
3. **Título em Cormorant.** `--lavini-display-*`, entrelinha curta, espaçamento negativo (-.02em a -.04em). Uma
   palavra pode vir em itálico na cor `--lavini-emphasis`. Cormorant nunca abaixo de 1.25rem; o resto é Manrope.
   Números grandes também são Cormorant com `font-variant-numeric: lining-nums`.
4. **Fio.** Linha de 1.5px que antecede uma etiqueta em versalete espaçado (`.lavini-kicker`), sublinha o item ativo
   (3px, pontas redondas) ou fica curta sob um assunto. É o detalhe que organiza, no lugar de caixas.
5. **Galho.** Conector fino com cotovelo arredondado que liga pai e filho, como nas categorias do blog. Use quando
   existe hierarquia ou sequência de verdade: árvore, etapas, linha do tempo, submenu, conteúdo expandido.
6. **Flor.** Corola de cinco pétalas arredondadas (`src/internal/blossom.tsx`). Significa progresso, escolha ou
   conclusão: carregando, força de senha, rádio marcado, etapa concluída. Nunca decoração solta.

Apoio: **azulejo** (quadrado `--lavini-radius-tile` com `--lavini-tint-soft` e ícone ameixa), **círculo-seta** (2.2rem,
`--lavini-tint`, seta ou divisa dentro), **etiqueta-pílula** (cheia `--lavini-tint` ou só contorno), **fita**
(`.lavini-ribbon`, onda clara; só em superfícies profundas ou grandes) e **foto embutida** (`--lavini-radius-photo`).

## Pesos de superfície

- Vidro: cartões, listas, painéis. Sólido (`--lavini-surface-solid`): menus, diálogos e tudo que flutua sobre texto.
- Lilás (`--lavini-tint`): item atual, seleção leve, etiqueta cheia. Texto `--lavini-plum-strong`.
- Ameixa profundo (`--lavini-deep` com `.lavini-ribbon` e `--lavini-ribbon-color: var(--lavini-ribbon)`): cabeçalho de menu de
  usuário, barra de seleção, destaque. No máximo um por composição.

## O que reprova

- Tarja colorida na lateral de cartão ou alerta. Texto com degradê. Brilho neon. Emoji.
- Cinza neutro, preto puro, sombra cinza, branco puro como fundo de página.
- Cartão dentro de cartão dentro de cartão. Borda em tudo. Pílula com texto quebrado em duas linhas.
- Aparência de kit genérico pintado de roxo: se trocar a cor e virar qualquer biblioteca, falta desenho.
- Ornamento sem função, flor em todo canto, fita em componente pequeno.
- Texto cortado, sobreposto, encostado na borda; ícone desalinhado da linha de base; rolagem horizontal em 390px.
- Texto de exemplo vazio ("Lorem", "LaviniItem 1"). Use o mundo do blog: clube de leitura, feira de ciências, herbário,
  horta, jornal da escola. Sem nomes de pessoas reais e sem citar o blog.

## Contrato técnico

React 19, TypeScript estrito, CSS puro com tokens. Nomes de componentes e props em inglês; textos visíveis,
comentários e documentação em português do Brasil. Dependências: só as do `package.json`; não instale nada.

```
src/components/<slug>/<slug>.tsx        componentes e tipos
src/components/<slug>/<slug>.css        classes .lavini-<slug>, .lavini-<slug>-parte
src/components/<slug>/<slug>.demo.tsx   demonstração
src/components/<slug>/index.ts          export público
```

- O TSX **não** importa CSS (o catálogo e o build juntam os arquivos). CSS só com tokens `--lavini-*`; cor solta
  apenas se a direção não tiver token e com comentário. Variações por `data-*`, não por classe extra.
- Consulta de contêiner sempre com nome: `container: lavini-<slug> / inline-size` e `@container lavini-<slug> (...)`. Sem nome, o
  componente responde à largura de quem estiver em volta.
- Entrada `/client`, `/theme` e `/map`: começa com `'use client'`. Entrada `/server`: sem hooks, eventos ou
  `'use client'`; funciona em Server Component.
- Repasse `className`, `style`, `ref` e atributos nativos ao elemento raiz. Aceite modo controlado e não
  controlado onde houver valor. Textos internos têm padrão em pt-BR e podem ser trocados por prop.
- Reaproveite `src/internal` e os componentes prontos (LaviniButton, LaviniIcon, LaviniBadge, LaviniField, LaviniCard, LaviniPopover, LaviniDialog...).
  Não recrie botão, campo, camada flutuante ou armadilha de foco.
- Estados: repouso, hover, foco visível, pressionado, desabilitado, carregando, erro, vazio (os que existirem).
  Foco com contorno `--lavini-focus` de 3px ou anel `--lavini-focus-halo`. Alvo de toque de 44px no celular.
- Teclado e ARIA pelos padrões da WAI-ARIA APG. Contraste AA nos dois temas. Nada depende só de cor.
- Tema escuro vem dos tokens: não escreva regras por tema, salvo ajuste pontual em `[data-lavini-theme='dark']`.
- Movimento curto (`--lavini-fast`, `--lavini-slow`, `--lavini-ease`); `prefers-reduced-motion` já é tratado em `base.css`.
- `tsconfig` com `noUnusedLocals`. Sem `any`. Componentes pequenos; divida o arquivo se passar de ~350 linhas.

### Demonstração

```tsx
import type { Exemplo, Prop } from '@catalogo/tipos';

export const props: Prop[] = [{ nome: 'tone', tipo: "'plum' | 'success'", padrao: "'plum'", descricao: 'Cor.' }];
export const exemplos: Exemplo[] = [
  { titulo: 'Com ação', nota: 'Uma frase opcional.', largura: 'media', render: ComAcao },
];
export function Miniatura() { /* o componente no estado mais reconhecível, cabe em 320×200 */ }
export function ComAcao() { /* de 2 a 5 exemplos que cobrem as capacidades da ficha */ }
```

O catálogo monta o exemplo de uso pronto para colar: `'use client'` quando há estado, evento ou função em propriedade,
importações públicas, dados de apoio e a função. Escreva-a como
quem ensina: curta e legível. Exemplo usa só API pública (`../<slug>` ou o próprio componente), nunca `src/internal`
nem arquivo interno de outra pasta, e não leva margem de folga para a foto: o estúdio abre as camadas em janela de
860px. Quando a cena viva só ilustra, aponte o código real em `codigo` (uma constante com template string).
`node scripts/exemplos.mjs <lote> --fonte` compila todos os exemplos como em um projeto novo.
`Miniatura` é inerte e aparece no cartão do catálogo: componentes que flutuam mostram ali o painel já aberto,
posicionado dentro do quadro. Em exemplos com camada flutuante, marque o gatilho com
`data-abrir="click" | "hover" | "contextmenu" | "focus"` para o estúdio fotografar aberto.

## Conferência

- `node scripts/tipos.mjs <slug...>` mostra erros de tipo só das pastas pedidas.
- `node scripts/foto.mjs <slug...> [--tema dia|noite|ambos] [--largura 1200|390] [--so-miniatura]` fotografa
  demonstração, miniatura e estados abertos, e roda a auditoria (console, contraste, nomes acessíveis, vazamento).
  Devolve os caminhos dos PNGs: **abra as imagens e olhe**. Os servidores já estão no ar; não suba outros.

Modele em voltas: fotografe, compare com a ficha e a direção visual, anote o que destoa, corrija, fotografe de
novo. Só está pronto quando dia, noite e 390px estiverem limpos na auditoria e bonitos na foto.
