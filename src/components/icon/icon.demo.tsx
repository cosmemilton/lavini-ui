import type { Exemplo, Prop } from '@catalogo/tipos';
import { addIcon } from '@iconify/react';
import { BookOpen, FileText, GraduationCap, Leaf, Mail, PenLine, Search } from 'lucide-react';
import { LaviniIcon } from './icon';

// Registra um desenho local, para a demonstração funcionar também sem rede.
addIcon('escola:livro', {
  width: 24, height: 24,
  body: '<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>',
});

export const props: Prop[] = [
  { nome: 'name', tipo: 'string', descricao: 'Nome de um símbolo do Iconify. Sem addIcon, o desenho vem da internet.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'SVG local, no lugar do nome.' },
  { nome: 'size', tipo: 'string | number', descricao: 'Tamanho em CSS ou pixels. Herda o tamanho do contexto.' },
  { nome: 'color', tipo: 'string', descricao: 'Cor CSS. Herda a cor do controle ou usa ameixa.' },
  { nome: 'title', tipo: 'string', descricao: 'Nome acessível quando o ícone comunica informação sozinho.' },
  { nome: 'shadow', tipo: 'boolean', descricao: 'Pétala lilás atrás do traço.' },
  { nome: 'loading', tipo: 'boolean', descricao: 'Reserva o espaço com a flor apagada.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Traço e pétala', render: Traco },
  { titulo: 'Tamanho contextual e cor', render: Contexto },
  { titulo: 'Por nome', nota: 'O exemplo usa um desenho local registrado em @iconify/react.', render: PorNome },
];

export function Miniatura() {
  return (
    <div style={{ display: 'flex', gap: '1.75rem' }}>
      <LaviniIcon size={44} shadow><BookOpen /></LaviniIcon>
      <LaviniIcon size={44} shadow><GraduationCap /></LaviniIcon>
      <LaviniIcon size={44} shadow><PenLine /></LaviniIcon>
    </div>
  );
}

export function Traco() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem' }}>
      <LaviniIcon title="Buscar" size={28}><Search /></LaviniIcon>
      <LaviniIcon title="Artigos" size={28}><FileText /></LaviniIcon>
      <LaviniIcon title="Leituras" size={28} shadow><BookOpen /></LaviniIcon>
      <LaviniIcon title="Trabalhos" size={28} shadow><GraduationCap /></LaviniIcon>
    </div>
  );
}

export function Contexto() {
  return (
    <div style={{ display: 'grid', gap: '.65rem' }}>
      <span style={{ display: 'flex', gap: '.65rem', alignItems: 'center' }}>
        <LaviniIcon><Mail /></LaviniIcon> Correio da turma
      </span>
      <span style={{ display: 'flex', gap: '.65rem', alignItems: 'center', fontSize: 'var(--lavini-text-lg)' }}>
        <LaviniIcon color="var(--lavini-success-ink)"><Leaf /></LaviniIcon> Herbário da escola
      </span>
    </div>
  );
}

export function PorNome() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem' }}>
      <LaviniIcon size={32} loading title="Carregando" />
      <LaviniIcon size={32} name="escola:livro" title="Livro" />
    </div>
  );
}
