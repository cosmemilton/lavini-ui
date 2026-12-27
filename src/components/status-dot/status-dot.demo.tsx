import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniText } from '../text';
import { LaviniStatusDot } from './status-dot';

export const props: Prop[] = [
  { nome: 'tone', tipo: 'default | primary | plum | secondary | neutral | success | warning | danger | info', padrao: 'default', descricao: 'Combina forma e cor semântica.' },
  { nome: 'size', tipo: 'sm | md | lg', padrao: 'md', descricao: 'Escala do sinal e da legenda.' },
  { nome: 'pulse', tipo: 'boolean', descricao: 'Anima o halo, respeitando a preferência por movimento reduzido.' },
  { nome: 'label', tipo: 'string', descricao: 'Nome só para leitores de tela. Omita quando o texto já indicar o estado.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Texto visível ao lado do ponto.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Presença', largura: 'curta', render: Presenca },
  { titulo: 'Edição do jornal', largura: 'media', render: Edicao },
  { titulo: 'Tamanhos', largura: 'curta', render: Tamanhos },
];

export function Miniatura() {
  return (
    <div style={{ display: 'grid', gap: '.55rem' }}>
      <LaviniText variant="kicker">Sala de leitura</LaviniText>
      <LaviniStatusDot tone="success" pulse>Ao vivo</LaviniStatusDot>
      <LaviniStatusDot tone="warning">Em pausa</LaviniStatusDot>
      <LaviniStatusDot>Fora do ar</LaviniStatusDot>
    </div>
  );
}

export function Presenca() {
  return (
    <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
      <LaviniStatusDot tone="success" pulse>Disponível</LaviniStatusDot>
      <LaviniStatusDot tone="warning">Ausente</LaviniStatusDot>
      <LaviniStatusDot>Offline</LaviniStatusDot>
    </div>
  );
}

export function Edicao() {
  return (
    <div style={{ display: 'grid', gap: '.9rem', gridTemplateColumns: 'repeat(auto-fit, minmax(8.5rem, 1fr))' }}>
      <LaviniStatusDot tone="primary">Em pauta</LaviniStatusDot>
      <LaviniStatusDot tone="info" pulse>Em revisão</LaviniStatusDot>
      <LaviniStatusDot tone="danger">Recusado</LaviniStatusDot>
      <LaviniStatusDot tone="success">Publicado</LaviniStatusDot>
    </div>
  );
}

export function Tamanhos() {
  return (
    <div style={{ display: 'grid', gap: '.75rem' }}>
      <LaviniStatusDot size="sm" label="Offline">Rádio do pátio</LaviniStatusDot>
      <LaviniStatusDot size="md" tone="info" label="Agendado">Leitura de poesia</LaviniStatusDot>
      <LaviniStatusDot size="lg" tone="success" pulse label="Ao vivo">Debate literário</LaviniStatusDot>
    </div>
  );
}
