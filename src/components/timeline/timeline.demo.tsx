import { BookOpen, PencilLine, Sprout } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniTimeline } from './timeline';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniTimelineItem[]', obrigatoria: true, descricao: 'Eventos em ordem de leitura, com data, marcador, título, descrição, conteúdo e complemento.' },
  { nome: 'variant', tipo: "'default' | 'connected'", padrao: "'default'", descricao: 'Use connected para aproximar eventos e destacar o fio.' },
  { nome: 'tone', tipo: 'LaviniBadgeTone', padrao: "'plum'", descricao: 'Tom dos marcadores. Cada evento pode usar seu próprio tom.' },
  { nome: 'labelWidth', tipo: 'number | string', padrao: "'7rem'", descricao: 'Largura da coluna de datas em linha. Números indicam pixels.' },
  { nome: 'alternate', tipo: 'boolean', padrao: 'false', descricao: 'Alterna os lados dos cartões se houver espaço.' },
];

export function Miniatura() {
  return (
    <LaviniTimeline variant="connected" labelWidth={57} items={[
      { label: '3 abr', title: 'Semeadura' },
      { label: '9 abr', title: 'Primeiras folhas', tone: 'success' },
    ]} />
  );
}

export function Diario() {
  return (
    <LaviniTimeline items={[
      { label: '3 de abril', marker: <Sprout />, title: 'O primeiro canteiro',
        description: 'Semeamos manjericão e salsa junto ao muro da escola.' },
      { label: '9 de abril', marker: <PencilLine />, title: 'Diário da horta',
        description: 'O manjericão brotou cedo. A salsa ainda não deu sinal.' },
      { label: '15 de abril', marker: <BookOpen />, tone: 'success', title: 'Guia de cultivo',
        trailing: <LaviniBadge tone="success" dot>Publicado</LaviniBadge>,
        description: 'Reunimos os desenhos e as anotações da turma.' },
    ]} />
  );
}

export function Edicao() {
  return (
    <LaviniTimeline variant="connected" labelWidth="5rem" tone="neutral" items={[
      { label: '8h15', title: 'Pauta definida', trailing: <LaviniBadge>Horta</LaviniBadge> },
      { label: '9h40', title: 'Texto em revisão', tone: 'warning' },
      { label: '11h', title: 'Edição pronta', tone: 'success' },
    ]} />
  );
}

export function Estacoes() {
  return (
    <LaviniTimeline alternate items={[
      { label: 'Outono', title: 'Coleta de folhas', description: 'Cores e texturas do pátio.' },
      { label: 'Inverno', title: 'Prensagem', description: 'Folhas entre páginas de jornal.' },
      { label: 'Primavera', title: 'Exposição', content: <LaviniBadge variant="outline">Feira de ciências</LaviniBadge> },
    ]} />
  );
}

export const exemplos: Exemplo[] = [
  { titulo: 'Diário da horta', largura: 'media', render: Diario },
  { titulo: 'Histórico compacto', largura: 'media', render: Edicao },
  { titulo: 'Estações do herbário', nota: 'Os cartões alternam de lado a partir de 42rem.', largura: 'cheia', render: Estacoes },
];
