import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, Clock3, FileText, GraduationCap, Leaf } from 'lucide-react';
import { LaviniBadge } from './badge';

export const props: Prop[] = [
  { nome: 'variant', tipo: 'solid | outline | soft', padrao: 'solid', descricao: 'Preenchimento ou contorno da etiqueta.' },
  { nome: 'tone', tipo: 'default | primary | secondary | plum | neutral | success | warning | danger | info', padrao: 'default', descricao: 'Tom da categoria ou situação.' },
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Símbolo à esquerda do rótulo.' },
  { nome: 'dot', tipo: 'boolean', descricao: 'Acrescenta um ponto no tom do texto.' },
  { nome: 'count', tipo: 'number | string', descricao: 'Contador à direita, inclusive zero.' },
  { nome: 'asChild', tipo: 'boolean', descricao: 'Aplica a etiqueta ao elemento filho.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Assunto e categoria', render: Assunto },
  { titulo: 'Situação dos textos', largura: 'media', render: Situacao },
  { titulo: 'Coleções', nota: 'A última etiqueta é um link.', render: Colecoes },
];

export function Miniatura() {
  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: '.85rem' }}>
      <Assunto />
      <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
        <LaviniBadge dot tone="success">Publicado</LaviniBadge>
        <LaviniBadge count={8} variant="soft">Leituras</LaviniBadge>
      </div>
    </div>
  );
}

export function Assunto() {
  return (
    <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}>
      <LaviniBadge icon={<GraduationCap />}>Trabalho escolar</LaviniBadge>
      <LaviniBadge variant="outline">Biologia</LaviniBadge>
    </div>
  );
}

export function Situacao() {
  return (
    <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}>
      <LaviniBadge dot tone="success">Publicado</LaviniBadge>
      <LaviniBadge tone="warning" icon={<Clock3 />}>Em revisão</LaviniBadge>
      <LaviniBadge dot tone="danger">Prazo encerrado</LaviniBadge>
      <LaviniBadge dot tone="secondary">Rascunho</LaviniBadge>
    </div>
  );
}

export function Colecoes() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '.7rem' }}>
      <LaviniBadge icon={<Leaf />} count={12}>Herbário</LaviniBadge>
      <LaviniBadge icon={<FileText />} variant="soft" count={0}>Resenhas</LaviniBadge>
      <LaviniBadge icon={<BookOpen />} variant="outline" asChild>
        <a href="#leituras">Lista de leitura</a>
      </LaviniBadge>
    </div>
  );
}
