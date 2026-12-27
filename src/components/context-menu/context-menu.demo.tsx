'use client';

import { useState } from 'react';
import { Archive, BookOpen, Bookmark, BookmarkCheck, Star, Trash2, Undo2 } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniCard } from '../card';
import { Stem } from '../../internal/layer';
import { MenuContents } from '../dropdown-menu/menu-item';
import { LaviniContextMenu } from './context-menu';

export const props: Prop[] = [
  { nome: 'target', tipo: 'ReactNode', descricao: 'Alvo do clique secundário. Também aceita children.' },
  { nome: 'items', tipo: 'LaviniDropdownMenuItem[]', obrigatoria: true, descricao: 'Mesmas ações, seleções e submenus do LaviniDropdownMenu.' },
  { nome: 'menuLabel', tipo: 'string', padrao: "'Ações do item'", descricao: 'Nome acessível do menu.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Informa a mudança de abertura.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Na biblioteca', nota: 'Clique com o botão direito ou use Shift + F10 sobre o cartão.', render: Biblioteca },
  { titulo: 'Na coleção', nota: 'Abra o menu sobre a etiqueta para mudar a coleção.', render: Colecao },
];

export function Miniatura() {
  return <div className="lavini-dropdown-menu lavini-dropdown-menu-preview lavini-context-menu-panel lavini-context-menu-preview">
    <Stem />
    <MenuContents items={[
      { id: 'salvar', label: 'Ler depois', icon: <Bookmark /> },
      { id: 'arquivar', label: 'Arquivar', icon: <Archive /> },
      { id: 'remover', label: 'Remover', icon: <Trash2 />, tone: 'danger' },
    ]} />
  </div>;
}

export function Biblioteca() {
  const [grupo, definir] = useState('Leituras');
  return <LaviniContextMenu menuLabel="Ações do artigo" style={{ width: 'min(23rem, 100%)' }}
    target={<LaviniCard layout="horizontal" image="/fotos/home-cat.webp"
      title="A vida dos gatos"
      description={<LaviniBadge data-abrir="contextmenu">{grupo}</LaviniBadge>} />}
    items={[
      { id: 'salvar', label: 'Ler depois', icon: <Bookmark />, onSelect: () => definir('Ler depois') },
      { id: 'arquivar', label: 'Arquivar', icon: <Archive />, onSelect: () => definir('Arquivo') },
      grupo === 'Lixeira'
        ? { id: 'voltar', label: 'Restaurar', icon: <Undo2 />, onSelect: () => definir('Leituras') }
        : { id: 'remover', label: 'Mover para a lixeira', icon: <Trash2 />, tone: 'danger', onSelect: () => definir('Lixeira') },
    ]} />;
}

export function Colecao() {
  const [nome, definir] = useState('Favoritos');
  return <LaviniContextMenu data-abrir="contextmenu" style={{ padding: '0 1rem 1.8rem' }} items={[
    { id: 'lidos', label: 'Já lidos', icon: <BookmarkCheck />, onSelect: () => definir('Já lidos') },
    { id: 'favoritos', label: 'Favoritos', icon: <Star />, onSelect: () => definir('Favoritos') },
  ]}><LaviniBadge icon={<BookOpen />}>{nome}</LaviniBadge></LaviniContextMenu>;
}
