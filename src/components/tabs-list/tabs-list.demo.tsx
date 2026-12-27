import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniTabs, LaviniTabsTrigger, LaviniTabsContent } from '../tabs';
import { LaviniText } from '../text';
import { LaviniTabsList } from './tabs-list';

export const props: Prop[] = [
  { nome: 'showScrollButtons', tipo: 'boolean', padrao: 'true', descricao: 'Exibe as setas quando a lista ultrapassa o espaço.' },
  { nome: 'previousLabel / nextLabel', tipo: 'string', descricao: 'Nomes acessíveis das setas de rolagem.' },
  { nome: 'aria-label', tipo: 'string', padrao: "'Seções'", descricao: 'Identifica a lista para leitores de tela.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Régua com rolagem', nota: 'As bordas suaves indicam que há mais disciplinas. Home e End vão às extremidades.', largura: 'curta', render: Disciplinas },
  { titulo: 'Pastas sem setas', nota: 'Arraste a régua pelo toque ou navegue com as setas do teclado.', largura: 'curta', render: Pastas },
];

export function Miniatura() {
  return (
    <div style={{ width: '100%', maxWidth: 292 }}>
      <Disciplinas />
    </div>
  );
}

export function Disciplinas() {
  const areas = [
    ['História', 'Memórias da nossa rua'], ['Biologia', 'Um jardim para as abelhas'],
    ['Geografia', 'O rio e a cidade'], ['Literatura', 'Contos de assombração'],
    ['Artes', 'Aquarelas do pátio'], ['Física', 'O som do recreio'], ['Química', 'Tintas de flores'],
  ];
  return (
    <LaviniTabs defaultValue="História">
      <LaviniTabsList aria-label="Disciplinas">
        {areas.map(([area]) => <LaviniTabsTrigger key={area} value={area}>{area}</LaviniTabsTrigger>)}
      </LaviniTabsList>
      {areas.map(([area, titulo]) => (
        <LaviniTabsContent key={area} value={area}>
          <LaviniText variant="title" size="md">{titulo}</LaviniText>
        </LaviniTabsContent>
      ))}
    </LaviniTabs>
  );
}

export function Pastas() {
  const pastas = ['Poesia', 'Crônicas', 'Contos', 'Resenhas', 'Entrevistas', 'Cordel'];
  return (
    <LaviniTabs variant="folder" defaultValue="Poesia">
      <LaviniTabsList aria-label="Gêneros" showScrollButtons={false}>
        {pastas.map(pasta => <LaviniTabsTrigger key={pasta} value={pasta}>{pasta}</LaviniTabsTrigger>)}
      </LaviniTabsList>
      {pastas.map(pasta => (
        <LaviniTabsContent key={pasta} value={pasta}><LaviniText tone="soft">Seleção do clube de leitura · {pasta}</LaviniText></LaviniTabsContent>
      ))}
    </LaviniTabs>
  );
}
