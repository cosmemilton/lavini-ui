import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniIcon } from '../icon';
import { LaviniText } from '../text';
import { LaviniSeparator } from './separator';

export const props: Prop[] = [
  { nome: 'orientation', tipo: 'horizontal | vertical', padrao: 'horizontal', descricao: 'Direção do fio.' },
  { nome: 'length', tipo: 'number | string', descricao: 'Largura ou altura do fio. Números em pixels.' },
  { nome: 'spacing', tipo: 'xs | sm | md | lg | xl | number | string', padrao: 'md', descricao: 'Espaço dos dois lados da divisão.' },
  { nome: 'variant', tipo: 'line | branch', padrao: 'line', descricao: 'Fio simples ou galho com botão de flor.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Texto no centro, no lugar do botão quando houver.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Virada de capítulo', largura: 'curta', render: Capitulo },
  { titulo: 'Duas formas de participar', largura: 'curta', render: Convite },
  { titulo: 'Créditos no rodapé', largura: 'media', render: Creditos },
];

export function Miniatura() {
  return (
    <div style={{ width: 260 }}>
      <LaviniSeparator>Interlúdio</LaviniSeparator>
      <LaviniSeparator variant="branch" spacing="lg" />
    </div>
  );
}

export function Capitulo() {
  return (
    <>
      <LaviniText variant="kicker">Caderno de contos</LaviniText>
      <LaviniSeparator />
      <LaviniText wrap="pretty">A última pétala caiu sobre o livro aberto. Era hora de fechar a biblioteca.</LaviniText>
      <LaviniSeparator variant="branch" spacing="lg" />
      <LaviniText variant="title" as="h3" size="md" style={{ marginBottom: '.5rem' }}>No dia <em>seguinte</em></LaviniText>
      <LaviniText tone="soft">Entre as páginas, uma surpresa.</LaviniText>
    </>
  );
}

export function Convite() {
  return (
    <div style={{ textAlign: 'center' }}>
      <LaviniText variant="title" size="md">Leia em voz alta</LaviniText>
      <LaviniSeparator>ou</LaviniSeparator>
      <LaviniText variant="title" size="md">Traga uma <em>gravação</em></LaviniText>
    </div>
  );
}

export function Creditos() {
  return (
    <footer className="lavini-separator-demo-footer lavini-ribbon">
      <LaviniIcon color="inherit" size={22}><BookOpen /></LaviniIcon>
      <LaviniText variant="title" size="sm" tone="onPlum">Entrelinhas</LaviniText>
      <LaviniSeparator orientation="vertical" length="1.75rem" spacing="xs" />
      <LaviniBadge>Edição 8</LaviniBadge>
    </footer>
  );
}
