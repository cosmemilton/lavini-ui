import type { Prop } from '@catalogo/tipos';

export const boxProps: Prop[] = [
  { nome: 'as', tipo: 'ElementType', padrao: 'div', descricao: 'Elemento semântico que recebe os atributos e a referência.' },
  { nome: 'surface', tipo: 'none | glass | tint | deep', padrao: 'none', descricao: 'Sem fundo, vidro, lilás ou ameixa com fita.' },
  { nome: 'radius', tipo: 'none | tile | photo | card | panel | pill | number', descricao: 'Raio do tema ou em pixels. Superfícies têm raio de cartão.' },
  { nome: 'elevation', tipo: 'none | card | pill | float', descricao: 'Sombra tingida. O vidro já traz a sombra de cartão.' },
  { nome: 'border, borderColor', tipo: 'none | thin | thick | number, string', descricao: 'Espessura e cor CSS do contorno. O vidro usa um fio por padrão.' },
  { nome: 'width, minWidth, maxWidth', tipo: 'LaviniResponsive<string | number>', descricao: 'Larguras em pixels ou unidades CSS. Aceitam { base, sm, md, lg, xl }.' },
  { nome: 'height, minHeight, maxHeight', tipo: 'LaviniResponsive<string | number>', descricao: 'Alturas em pixels ou unidades CSS por faixa.' },
  { nome: 'fullWidth', tipo: 'boolean', descricao: 'Ocupa toda a largura disponível, respeitando os limites.' },
  { nome: 'padding, paddingBlock, paddingInline', tipo: 'LaviniSpace', descricao: 'Recuo interno em xs, sm, md, lg, xl, pixels ou medida CSS.' },
  { nome: 'margin, marginBlock, marginInline', tipo: 'LaviniSpace', descricao: 'Espaço externo geral ou em cada eixo.' },
  { nome: 'overflow, overflowX, overflowY', tipo: 'CSSProperties[overflow]', descricao: 'Controla o conteúdo que excede os limites.' },
  { nome: 'hiddenFrom, visibleFrom', tipo: 'sm | md | lg | xl', descricao: 'Oculta ou revela a partir de 36, 48, 64 ou 80rem.' },
  { nome: 'position, top', tipo: 'static | relative | sticky, string | number', descricao: 'Posicionamento e distância do topo.' },
  { nome: 'zIndex', tipo: 'number | float | modal | toast', descricao: 'Ordem de sobreposição ou camada do tema.' },
];

export const flowProps: Prop[] = [
  { nome: 'gap', tipo: 'LaviniResponsive<LaviniSpace>', padrao: 'md', descricao: 'Intervalo entre filhos em xs, sm, md, lg, xl, pixels ou medida CSS.' },
  { nome: 'align', tipo: 'LaviniResponsive<start | center | end | stretch | baseline>', padrao: 'stretch', descricao: 'Alinhamento no eixo transversal.' },
  { nome: 'justify', tipo: 'LaviniResponsive<start | center | end | between | around | evenly>', padrao: 'start', descricao: 'Distribuição no eixo principal.' },
  { nome: 'grow', tipo: 'LaviniResponsive<boolean | number>', padrao: '0', descricao: 'Participação no espaço livre do flex pai.' },
  ...boxProps,
];

export const wrapProp: Prop = { nome: 'wrap', tipo: 'LaviniResponsive<boolean>', padrao: 'false', descricao: 'Permite que os filhos passem para a linha ou coluna seguinte.' };
