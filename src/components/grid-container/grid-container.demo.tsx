import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, Library, NotebookPen } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniCard } from '../card';
import { LaviniGrid } from '../grid';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniInput } from '../input';
import { LaviniText } from '../text';
import { LaviniGridContainer } from './grid-container';

export const props: Prop[] = [
  { nome: 'as', tipo: 'article | div | footer | form | section', padrao: 'div', descricao: 'Elemento da grade.' },
  { nome: 'columns', tipo: 'LaviniResponsive<number>', padrao: '12', descricao: 'Número de colunas de largura igual.' },
  { nome: 'gap, rowGap, columnGap', tipo: 'LaviniResponsive<LaviniSpace>', padrao: 'md', descricao: 'Espaço geral e por eixo. Também aceitam os nomes spacing, rowSpacing e columnSpacing.' },
  { nome: 'preset', tipo: 'filters | form | metrics', descricao: 'Ajuste automático com mínimos de 13, 18 ou 11rem.' },
  { nome: 'templateColumns', tipo: 'LaviniResponsive<string>', descricao: 'Lista de trilhas em CSS com prioridade sobre a distribuição automática.' },
  { nome: 'minColumnWidth', tipo: 'LaviniResponsive<number | string>', descricao: 'Largura mínima no encaixe automático.' },
  { nome: 'autoFit, autoFill', tipo: 'boolean', descricao: 'Encaixam o máximo de colunas. Apenas autoFill reserva as vazias.' },
  { nome: 'row', tipo: 'boolean', descricao: 'Ativa o fluxo flexível com quebra de linha.' },
  { nome: 'variant', tipo: 'columns | row | autoFit | autoFill', descricao: 'Escolhe o modo de distribuição explicitamente.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Doze colunas', nota: 'As guias lilás estão visíveis só no exemplo. As duas matérias têm larguras complementares.', largura: 'media', render: Guias },
  { titulo: 'Encaixe automático', nota: 'Cada indicador ocupa pelo menos 11rem quando há espaço.', largura: 'media', render: Indicadores },
  { titulo: 'Ficha de leitura', nota: 'O título ganha mais espaço que a data a partir de 36rem.', largura: 'media', render: Ficha },
];

function GuiasDeColuna() {
  return (
    <LaviniGridContainer gap="sm" className="lavini-grid-container-guides" aria-hidden>
      {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
    </LaviniGridContainer>
  );
}

export function Miniatura() {
  return (
    <LaviniGridContainer gap="sm" className="lavini-grid-container-proof" data-small>
      <GuiasDeColuna />
      <LaviniGrid size={7}><img src="/fotos/home-notebook.webp" alt="Caderno de redação" /></LaviniGrid>
      <LaviniGrid size={5} className="lavini-grid-container-sheet">
        <LaviniText variant="title" size="sm" align="center">Jornal da <em>escola</em></LaviniText>
      </LaviniGrid>
    </LaviniGridContainer>
  );
}

export function Guias() {
  return (
    <LaviniGridContainer gap="sm" className="lavini-grid-container-proof">
      <GuiasDeColuna />
      <LaviniGrid size={{ base: 12, sm: 8 }}>
        <LaviniCard layout="horizontal" image="/fotos/home-notebook.webp" style={{ background: 'var(--lavini-surface)' }}
          badges={<LaviniBadge>Jornal</LaviniBadge>} title="Diário de uma repórter" />
      </LaviniGrid>
      <LaviniGrid size={{ base: 12, sm: 4 }} className="lavini-grid-container-sheet">
        <LaviniText variant="kicker">Oficina</LaviniText>
        <LaviniText variant="title" as="h3">Entre <em>poemas</em></LaviniText>
      </LaviniGrid>
    </LaviniGridContainer>
  );
}

export function Indicadores() {
  return (
    <LaviniGridContainer preset="metrics" autoFit minColumnWidth="11rem">
      <div className="lavini-grid-container-metric">
        <LaviniIconBadge><BookOpen /></LaviniIconBadge><LaviniText variant="title">32 livros</LaviniText>
      </div>
      <div className="lavini-grid-container-metric">
        <LaviniIconBadge><NotebookPen /></LaviniIconBadge><LaviniText variant="title">18 resenhas</LaviniText>
      </div>
      <div className="lavini-grid-container-metric">
        <LaviniIconBadge><Library /></LaviniIconBadge><LaviniText variant="title">6 turmas</LaviniText>
      </div>
    </LaviniGridContainer>
  );
}

export function Ficha() {
  return (
    <LaviniGridContainer as="form" preset="form" templateColumns={{ sm: '2fr 1fr' }}>
      <LaviniInput label="Título da obra" reserveMessage={false} placeholder="As folhas do pátio" />
      <LaviniInput label="Data do encontro" reserveMessage={false} type="date" />
    </LaviniGridContainer>
  );
}
