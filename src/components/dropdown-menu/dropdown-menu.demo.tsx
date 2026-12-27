'use client';

import { useState } from 'react';
import { BookOpen, CheckCheck, ChevronDown, Copy, Folder, FolderOpen, Pencil, Star } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniDropdownMenu } from './dropdown-menu';
import { MenuContents } from './menu-item';

export const props: Prop[] = [
  { nome: 'trigger', tipo: 'ReactElement | (controls) => ReactElement', obrigatoria: true, descricao: 'Âncora do menu. Os controles incluem open, toggle, ref e onKeyDown.' },
  { nome: 'items', tipo: 'LaviniDropdownMenuItem[]', obrigatoria: true, descricao: 'Itens, grupos, atalhos, seleções e submenus em children.' },
  { nome: 'header', tipo: 'ReactNode', descricao: 'Conteúdo antes das opções.' },
  { nome: 'align', tipo: "'start' | 'center' | 'end'", padrao: "'start'", descricao: 'Alinhamento em relação ao gatilho.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Acompanha a abertura e o fechamento.' },
  { nome: 'keyboardNavigation', tipo: 'boolean', padrao: 'true', descricao: 'Navega com setas, Home, End e busca por letra.' },
  { nome: 'dismissOnEscape', tipo: 'boolean', padrao: 'true', descricao: 'Fecha com Escape e devolve o foco.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Organizar a leitura', nota: 'Abra uma coleção com a seta para a direita. Escape volta ao menu anterior.', render: Colecoes },
  { titulo: 'Preferências do leitor', nota: 'As opções permanecem abertas durante a seleção.', render: Preferencias },
];

export function Miniatura() {
  return <div className="lavini-dropdown-menu lavini-dropdown-menu-preview">
    <MenuContents items={[
      { id: 'editar', group: 'Caderno', label: 'Editar', icon: <Pencil />, shortcut: 'E' },
      { id: 'mover', label: 'Mover para', icon: <Folder />, children: [{ id: 'arte', label: 'Arte' }] },
      { id: 'favorito', label: 'Favorito', icon: <Star />, checked: true },
    ]} />
  </div>;
}

export function Colecoes() {
  const [pasta, definir] = useState('Meu caderno');
  const [favorito, marcar] = useState(true);
  return <LaviniDropdownMenu align="center" aria-label="Organizar leitura"
    trigger={({ ref, toggle, onKeyDown }) => (
      <LaviniButton ref={ref} data-abrir="click" onClick={toggle} onKeyDown={onKeyDown}
        icon={<BookOpen />} trailingIcon={<ChevronDown />}>{pasta}</LaviniButton>
    )}
    items={[
      { id: 'copiar', group: 'Texto', label: 'Copiar título', icon: <Copy />, shortcut: 'C',
        onSelect: () => void navigator.clipboard?.writeText(pasta).catch(() => {}) },
      { id: 'editar', label: 'Editar original', icon: <Pencil />, disabled: true },
      { id: 'mover', group: 'Coleção', label: 'Mover para', icon: <Folder />, children:
        ['Contos', 'Poemas', 'Meu caderno'].map(label => ({
          id: label, label, icon: <FolderOpen />, onSelect: () => definir(label),
        })) },
      { id: 'favorito', label: 'Favorito', icon: <Star />, checked: favorito, onCheckedChange: marcar, keepOpen: true },
    ]} />;
}

export function Preferencias() {
  const [vistos, mostrar] = useState(false);
  const [salvos, filtrar] = useState(true);
  return <LaviniDropdownMenu align="center" trigger={<LaviniButton data-abrir="click" variant="secondary"
    trailingIcon={<ChevronDown />}>Mostrar na estante</LaviniButton>} items={[
      { id: 'salvos', label: 'Favoritos', group: 'Estante', icon: <Star />, checked: salvos, onCheckedChange: filtrar, keepOpen: true },
      { id: 'lidos', label: 'Já lidos', icon: <CheckCheck />, checked: vistos, onCheckedChange: mostrar, keepOpen: true },
    ]} />;
}
