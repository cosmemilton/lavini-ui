import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniText } from './text';

export const props: Prop[] = [
  { nome: 'emphasis', tipo: 'default | editorial', descricao: 'Versalete maior, com ritmo de leitura editorial.' },

  { nome: 'variant', tipo: 'title | body | kicker | note', padrao: 'body', descricao: 'Papel visual e elemento semântico padrão.' },
  { nome: 'as', tipo: 'ElementType', descricao: 'Elemento HTML ou componente que recebe os atributos.' },
  { nome: 'family', tipo: 'heading | sans | mono', descricao: 'Família independente do papel.' },
  { nome: 'size', tipo: 'xs | sm | md | lg | xl', descricao: 'Escala de corpo ou título, conforme a família.' },
  { nome: 'tone', tipo: 'LaviniTextTone', descricao: 'Cor de leitura, ênfase ou situação.' },
  { nome: 'weight', tipo: 'number | normal | medium | semibold | bold', descricao: 'Peso da letra.' },
  { nome: 'spacing', tipo: 'tight | normal | relaxed', descricao: 'Entrelinha.' },
  { nome: 'tracking', tipo: 'tight | normal | wide', descricao: 'Espaçamento entre letras.' },
  { nome: 'align', tipo: 'start | center | end | left | right | justify', descricao: 'Alinhamento do texto.' },
  { nome: 'inline', tipo: 'boolean', descricao: 'Flui junto ao restante da frase.' },
  { nome: 'wrap', tipo: 'normal | balance | pretty | anywhere', descricao: 'Estratégia de quebra.' },
  { nome: 'whiteSpace', tipo: 'normal | pre-wrap | nowrap', descricao: 'Tratamento de espaços e quebras.' },
  { nome: 'truncate', tipo: 'boolean | number', descricao: 'Limita a uma ou mais linhas com reticências.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Abertura de artigo', nota: 'Destaque uma palavra com em.', largura: 'media', render: Abertura },
  { titulo: 'Notas de campo', largura: 'curta', render: Notas },
  { titulo: 'Uma ou duas linhas', largura: 'curta', render: Resumo },
  { titulo: 'Etiqueta editorial', largura: 'media', render: Editorial },
];

export function Miniatura() {
  return (
    <div style={{ width: 282, display: 'grid', gap: '.75rem' }}>
      <LaviniText variant="kicker" size="xs">Herbário</LaviniText>
      <LaviniText variant="title" size="lg">Um jardim<br />entre <em>páginas</em></LaviniText>
      <LaviniText variant="note">Folhas e flores do pátio da escola.</LaviniText>
    </div>
  );
}

export function Abertura() {
  return (
    <article style={{ display: 'grid', gap: '1rem' }}>
      <LaviniText variant="kicker">Caderno de campo</LaviniText>
      <LaviniText variant="title" as="h1" size="xl">A memória das <em>folhas</em></LaviniText>
      <LaviniText size="lg" tone="soft" wrap="pretty" style={{ maxWidth: '54ch' }}>
        Em outubro, encontramos doze espécies na trilha da escola. Cada folha prensada
        conta um pouco da história do lugar onde cresceu.
      </LaviniText>
      <LaviniText variant="note">Turma do sexto ano · 4 min de leitura</LaviniText>
    </article>
  );
}

export function Notas() {
  return (
    <div style={{ display: 'grid', gap: '.5rem' }}>
      <LaviniText variant="title" as="h3">Jacarandá-<em>mimoso</em></LaviniText>
      <LaviniText family="mono" size="sm" tone="plum">JAC-018 · 12/10</LaviniText>
      <LaviniText spacing="relaxed">
        Na entrada da biblioteca, o chão ficou lilás. A turma registrou a florada no{' '}
        <LaviniText as="span" inline tone="plum" weight="bold">herbário da escola</LaviniText>.
      </LaviniText>
    </div>
  );
}

export function Resumo() {
  const relato = 'No fim do inverno, o jacarandá solta as folhas e a copa inteira fica coberta de flores lilases. A próxima visita será na estação das chuvas.';
  return (
    <div style={{ display: 'grid', gap: '.75rem' }}>
      <LaviniText truncate weight="semibold">{relato}</LaviniText>
      <LaviniText truncate={2} tone="soft">{relato}</LaviniText>
    </div>
  );
}


export function Editorial() {
  return <LaviniText variant="kicker" as="h2" emphasis="editorial">Todos os artigos</LaviniText>;
}
