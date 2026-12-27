import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCard } from '../card';
import { LaviniText } from '../text';
import { LaviniScrollArea } from './scroll-area';

export const props: Prop[] = [
  { nome: 'height', tipo: 'number | string', padrao: '18rem', descricao: 'Altura em pixels ou em uma unidade CSS.' },
  { nome: 'aria-label', tipo: 'string', padrao: 'Área de rolagem', descricao: 'Nome da região. Use aria-labelledby se já houver um título visível.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Arquivo do jornal', largura: 'curta', render: Arquivo, nota: 'Use Tab para focar a lista e as setas para percorrê-la.' },
  { titulo: 'Diário de campo', largura: 'media', render: Diario },
];

function Edicoes() {
  const edicoes = [
    ['home-cat.webp', 'Os gatos do pátio', 'Junho'],
    ['login-study.webp', 'Janelas de leitura', 'Maio'],
    ['home-city.webp', 'A cidade do alto', 'Abril'],
    ['home-notebook.webp', 'O primeiro verso', 'Março'],
    ['gato-arranhando.webp', 'Marcas no tronco', 'Fevereiro'],
  ];
  return edicoes.map(([foto, titulo, mes]) => (
    <div key={mes} className="lavini-scroll-area-demo-story">
      <img src={'/fotos/' + foto} alt="" />
      <div>
        <LaviniText tone="plum" size="xs" weight="semibold">{mes}</LaviniText>
        <LaviniText variant="title" size="sm">{titulo}</LaviniText>
      </div>
    </div>
  ));
}

export function Miniatura() {
  return (
    <div style={{ width: 292 }} inert>
      <LaviniCard bodyPadding=".95rem"><LaviniScrollArea height={151}><Edicoes /></LaviniScrollArea></LaviniCard>
    </div>
  );
}

export function Arquivo() {
  return (
    <LaviniCard>
      <LaviniText as="h3" variant="kicker" style={{ marginBottom: '1.25rem' }}>Edições anteriores</LaviniText>
      <LaviniScrollArea height="18rem" aria-label="Edições anteriores"><Edicoes /></LaviniScrollArea>
    </LaviniCard>
  );
}

export function Diario() {
  return (
    <LaviniCard title={<>O sol no <em>canteiro</em></>}>
      <LaviniScrollArea height={158} aria-label="Diário de campo">
        <LaviniText>Na segunda-feira, antes da aula, marcamos com giz as pontas das sombras na horta. A mangueira cobria quase todas as mudas de alface.</LaviniText>
        <LaviniText style={{ marginBlock: '1rem' }}>Voltamos no recreio. O sol já batia nas folhas e a sombra seguia pelo caminho de pedras, tão curta que cabia num passo.</LaviniText>
        <LaviniText>Na hora da saída, quase não deu para ver as marcas da manhã. A turma decidiu repetir o teste amanhã, desta vez com pedrinhas no lugar do giz.</LaviniText>
      </LaviniScrollArea>
    </LaviniCard>
  );
}
