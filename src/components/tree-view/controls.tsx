'use client';

import type { ReactNode } from 'react';
import { ChevronsDownUp, ChevronsUpDown, Plus, Search } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import type { LaviniTreeControls } from './tree';

export const labels = {
  name: 'Categorias', expandAll: 'Expandir tudo', collapseAll: 'Recolher tudo',
  addRoot: 'Adicionar raiz', search: 'Buscar categoria', solitaryMode: 'Modo Solitário',
  empty: 'Nenhuma categoria encontrada.', add: 'Adicionar em', edit: 'Editar', remove: 'Remover',
  check: 'Marcar', expand: 'Expandir', collapse: 'Recolher', inactive: 'Inativo',
  selected: 'Selecionados', total: 'Total', drag: 'Use Alt e as setas para mover o item.',
};

type HeaderProps = LaviniTreeControls & {
  text: typeof labels;
  search: string;
  setSearch: (query: string) => void;
  solitary: boolean;
  setSolitary: (value: boolean) => void;
  searchable?: boolean;
  showExpandCollapse?: boolean;
  showSolitaryToggle?: boolean;
  controlsSlot?: ReactNode;
  onAdd?: (parentId: string | null) => void;
};

export function TreeHeader({
  text, search, setSearch, solitary, setSolitary, searchable, showExpandCollapse,
  showSolitaryToggle, controlsSlot, onAdd, expandAll, collapseAll,
}: HeaderProps) {
  return (
    <div className="lavini-tree-view-header">
      {searchable && <LaviniInput type="search" reserveMessage={false} startIcon={<Search />} aria-label={text.search}
        placeholder={text.search} value={search} onChange={event => setSearch(event.target.value)}
        clearable onClear={() => setSearch('')} />}
      <div className="lavini-tree-view-controls">
        {showSolitaryToggle && (
          <LaviniButton unstyled role="switch" aria-checked={solitary} className="lavini-tree-view-switch"
            onClick={() => setSolitary(!solitary)}>
            <span aria-hidden="true" className="lavini-tree-view-track" />
            {text.solitaryMode}
          </LaviniButton>
        )}
        {showExpandCollapse && <>
          <LaviniButton size="sm" variant="ghost" iconOnly icon={<ChevronsUpDown />} aria-label={text.expandAll}
            title={text.expandAll} onClick={expandAll} />
          <LaviniButton size="sm" variant="ghost" iconOnly icon={<ChevronsDownUp />} aria-label={text.collapseAll}
            title={text.collapseAll} onClick={collapseAll} />
        </>}
        {controlsSlot}
        {onAdd && <LaviniButton size="sm" variant="soft" iconOnly icon={<Plus />} aria-label={text.addRoot}
          title={text.addRoot} onClick={() => onAdd(null)} />}
      </div>
    </div>
  );
}
