'use client';

import { useEffect, useId, useMemo, useRef, useState, type ComponentProps, type DragEvent,
  type KeyboardEvent, type ReactNode } from 'react';
import { Check, ChevronRight, FileText, Folder, FolderOpen, Minus, Pencil, Plus, Trash2 } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniIconBadge } from '../icon-badge';
import { labels, TreeHeader } from './controls';
import { destination, fold, indexTree, permissions, reorder, solitaryPath, type LaviniTreeControls,
  type LaviniTreeDropMode, type LaviniTreeMoveDetails, type LaviniTreeNode, type LaviniTreeNodeAction } from './tree';

export type LaviniTreeViewProps = Omit<ComponentProps<'div'>, 'children' | 'draggable'> & {
  data: LaviniTreeNode[];
  expandedByDefault?: boolean;
  expandedIds?: Set<string>;
  onExpandedChange?: (ids: Set<string>) => void;
  solitaryMode?: boolean;
  onSolitaryModeChange?: (enabled: boolean) => void;
  showExpandCollapse?: boolean;
  showSolitaryToggle?: boolean;
  onTreeControlsReady?: (controls: LaviniTreeControls) => void;
  controlsSlot?: ReactNode;
  showBorder?: boolean;
  showBreadcrumb?: boolean;
  showFooter?: boolean;
  showHeader?: boolean;
  headerText?: Partial<typeof labels>;
  searchable?: boolean;
  externalSearch?: string;
  onExternalSearchChange?: (value: string) => void;
  branchIcon?: ReactNode;
  branchOpenIcon?: ReactNode;
  leafIcon?: ReactNode;
  onAdd?: (parentId: string | null) => void;
  onEdit?: (node: LaviniTreeNode) => void;
  onDelete?: (node: LaviniTreeNode) => void;
  nodeActions?: (node: LaviniTreeNode) => LaviniTreeNodeAction[];
  maxDepth?: number;
  selectionMode?: boolean;
  selectedIds?: Set<number>;
  defaultSelectedIds?: Set<number>;
  onSelectionChange?: (permissionId: number, checked: boolean) => void;
  onSelectedIdsChange?: (ids: Set<number>) => void;
  draggable?: boolean;
  isDraggable?: (node: LaviniTreeNode) => boolean;
  canDrop?: (details: LaviniTreeMoveDetails) => boolean;
  dropMode?: LaviniTreeDropMode;
  onMove?: (nodeId: string, newParentId: string | null, newOrder: number, details: LaviniTreeMoveDetails) => void;
  onReorder?: (nodes: LaviniTreeNode[]) => void;
};

export function LaviniTreeView({
  data, className, expandedByDefault, expandedIds, onExpandedChange, solitaryMode, onSolitaryModeChange,
  showExpandCollapse = true, showSolitaryToggle = true, onTreeControlsReady, controlsSlot, showBorder = false,
  showBreadcrumb, showFooter, showHeader = true, headerText, searchable = true, externalSearch,
  onExternalSearchChange, branchIcon, branchOpenIcon, leafIcon, onAdd, onEdit, onDelete, nodeActions,
  maxDepth = Infinity, selectionMode, selectedIds, defaultSelectedIds, onSelectionChange, onSelectedIdsChange,
  draggable, isDraggable, canDrop, dropMode = 'all', onMove, onReorder, ...props
}: LaviniTreeViewProps) {
  const text = { ...labels, ...headerText };
  const help = useId();
  const index = useMemo(() => indexTree(data), [data]);
  const branches = useMemo(() => new Set([...index.values()].filter(entry => entry.node.children?.length)
    .map(entry => entry.node.id)), [index]);
  const [expanded, setExpanded] = useControllable(expandedIds, expandedByDefault ? branches : new Set<string>(), onExpandedChange);
  const [solo, setSolo] = useControllable(solitaryMode, false, onSolitaryModeChange);
  const [search, setSearch] = useControllable(externalSearch, '', onExternalSearchChange);
  const [checked, setChecked] = useControllable(selectedIds, defaultSelectedIds ?? new Set<number>(), onSelectedIdsChange);
  const [focus, setFocus] = useState('');
  const [drag, setDrag] = useState('');
  const [drop, setDrop] = useState<LaviniTreeMoveDetails>();
  const refs = useRef(new Map<string, HTMLLIElement>());
  const query = fold(search.trim());

  const matches = useMemo(() => {
    const found = new Set<string>();
    if (query) for (const { node, path } of index.values()) {
      if (fold(node.name).includes(query)) {
        found.add(node.id);
        path.forEach(parent => found.add(parent.id));
      }
    }
    return found;
  }, [query, index]);

  const [filtered, setFiltered] = useState<{ query: string; ids: Set<string> }>();
  const requested = query ? (filtered?.query === query ? filtered.ids : matches) : expanded;
  const open = solo ? solitaryPath(data, requested) : requested;
  const visible = [...index.values()].filter(({ node, path }) =>
    (!query || matches.has(node.id)) && path.every(parent => open.has(parent.id)));
  const active = visible.find(item => item.node.id === focus) ?? visible[0];

  function changeOpen(ids: Set<string>, prefer?: LaviniTreeNode[]) {
    const next = solo ? solitaryPath(data, ids, prefer) : ids;
    if (query) setFiltered({ query, ids: next });
    else setExpanded(next);
  }

  function toggle(node: LaviniTreeNode) {
    const ids = new Set(open);
    if (ids.delete(node.id)) changeOpen(ids);
    else changeOpen(ids.add(node.id), [...index.get(node.id)!.path, node]);
  }

  const currentControls = useRef<LaviniTreeControls>(null);
  useEffect(() => {
    currentControls.current = {
      expandAll: () => changeOpen(new Set(branches)),
      collapseAll: () => changeOpen(new Set()),
    };
  });
  const controls = useMemo(() => ({
    expandAll: () => currentControls.current?.expandAll(),
    collapseAll: () => currentControls.current?.collapseAll(),
  }), []);
  useEffect(() => { onTreeControlsReady?.(controls); }, [controls, onTreeControlsReady]);

  function select(ids: number[], value: boolean) {
    const next = new Set(checked);
    for (const id of ids) {
      if (next.has(id) === value) continue;
      if (value) next.add(id);
      else next.delete(id);
      onSelectionChange?.(id, value);
    }
    setChecked(next);
  }

  function candidate(id: string, target: LaviniTreeNode, position: LaviniTreeMoveDetails['position']) {
    if (dropMode === 'between' && position === 'inside' || dropMode === 'inside' && position !== 'inside') return;
    const move = destination(data, index, id, target.id, position, maxDepth);
    if (move && (canDrop?.(move) ?? true)) return move;
  }

  function moveNode(move?: LaviniTreeMoveDetails) {
    setDrag('');
    setDrop(undefined);
    if (!move) return;
    const { node, newParentId, newOrder, position, target } = move;
    onMove?.(node.id, newParentId, newOrder, move);
    onReorder?.(reorder(data, move));
    if (position === 'inside') changeOpen(new Set(open).add(target.id), [...index.get(target.id)!.path, target]);
    requestAnimationFrame(() => refs.current.get(node.id)?.focus());
  }

  function hover(event: DragEvent<HTMLDivElement>, target: LaviniTreeNode) {
    if (!drag) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientY - rect.top) / rect.height;
    const limit = dropMode === 'between' ? .5 : dropMode === 'inside' ? 0 : .28;
    const move = candidate(drag, target, ratio < limit ? 'before' : ratio >= 1 - limit ? 'after' : 'inside');
    if (move) event.preventDefault();
    setDrop(move);
  }

  function keyboardMove(node: LaviniTreeNode, key: string) {
    const parent = index.get(node.id)!.path.at(-1);
    const siblings = parent?.children ?? data;
    const at = siblings.indexOf(node);
    const target = key === 'ArrowLeft' ? parent : siblings[at + (key === 'ArrowDown' ? 1 : -1)];
    if (target) moveNode(candidate(node.id, target, key === 'ArrowRight' ? 'inside' : key === 'ArrowUp' ? 'before' : 'after'));
  }

  function renderNode(node: LaviniTreeNode): ReactNode {
    const { id, name, children, description } = node;
    if (query && !matches.has(id)) return null;
    const { path } = index.get(id)!;
    const branch = children?.some(item => !query || matches.has(item.id));
    const shown = !!branch && open.has(id);
    const ids = selectionMode ? permissions(node) : [];
    const checkedState = ids.length === 0 ? undefined : ids.every(key => checked.has(key))
      ? true : ids.some(key => checked.has(key)) ? 'mixed' : false;
    const selected = checkedState === true;
    const tabindex = node === active?.node ? 0 : -1;
    const movable = !!draggable && !query && (isDraggable?.(node) ?? true);
    const icon = node.icon ?? (children ? shown ? branchOpenIcon ?? <FolderOpen /> : branchIcon ?? <Folder />
      : leafIcon ?? <FileText />);
    const displayName = name.normalize('NFC');
    const offset = query ? fold(displayName).indexOf(query) : -1;
    const actions: LaviniTreeNodeAction[] = [];
    if (onAdd && path.length + 1 < maxDepth) actions.push({ label: text.add, icon: <Plus />, onClick: () => onAdd(id) });
    if (onEdit) actions.push({ label: text.edit, icon: <Pencil />, onClick: onEdit });
    if (nodeActions) actions.push(...nodeActions(node));
    if (onDelete) actions.push({ label: text.remove, icon: <Trash2 />, onClick: onDelete });

    function onKeyDown(event: KeyboardEvent<HTMLLIElement>) {
      if (event.target !== event.currentTarget) return;
      const { key } = event;
      const at = visible.findIndex(entry => entry.node === node);
      let target: LaviniTreeNode | undefined;
      if (movable && event.altKey && key.startsWith('Arrow')) keyboardMove(node, key);
      else if (key === 'ArrowDown') target = visible[at + 1]?.node;
      else if (key === 'ArrowUp') target = visible[at - 1]?.node;
      else if (key === 'Home') target = visible[0]?.node;
      else if (key === 'End') target = visible.at(-1)?.node;
      else if (key === 'ArrowLeft') {
        if (shown) toggle(node);
        else target = path.at(-1);
      } else if (key === 'ArrowRight') {
        if (shown) target = visible[at + 1]?.node;
        else if (branch) toggle(node);
      } else if (key === ' ' && ids.length) select(ids, !selected);
      else if (key === 'Enter' || key === ' ') {
        if (branch) toggle(node);
        else if (ids.length) select(ids, !selected);
        else return;
      } else if (key.length === 1 && !event.ctrlKey && !event.metaKey) {
        target = visible.slice(at + 1).concat(visible.slice(0, at))
          .find(item => fold(item.node.name).startsWith(fold(key)))?.node;
      } else return;
      event.preventDefault();
      target && refs.current.get(target.id)?.focus();
    }

    return (
      <li key={id} className="lavini-tree-view-item" role="treeitem" tabIndex={tabindex} aria-label={name}
        aria-expanded={branch ? shown : undefined} aria-checked={checkedState}
        aria-describedby={movable ? help : undefined} onKeyDown={onKeyDown}
        ref={el => { if (el) refs.current.set(id, el); else refs.current.delete(id); }}
        onFocus={event => { if (event.target.closest('[role=treeitem]') === event.currentTarget) setFocus(id); }}>
        <div className="lavini-tree-view-row" data-drop={drop?.target === node ? drop.position : undefined}
          draggable={movable} data-dragging={id === drag || undefined}
          onDragStart={event => {
            if (!movable) return;
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('text/plain', id);
            setDrag(id);
          }}
          onDragEnd={() => moveNode()} onDragOver={event => hover(event, node)}
          onDragLeave={event => { if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) setDrop(undefined); }}
          onDrop={event => { event.preventDefault(); if (drop?.target === node) moveNode(drop); }}
          onClick={event => {
            if (event.target instanceof Element && event.target.closest('button')) return;
            refs.current.get(id)?.focus();
            if (branch) toggle(node);
            else if (ids.length) select(ids, !selected);
          }}>
          <div className="lavini-tree-view-main">
            <LaviniIconBadge size={path.length ? 'xs' : 'sm'} icon={icon} aria-hidden="true" />
            <div className="lavini-tree-view-name">
              {offset < 0 ? name : <>{displayName.slice(0, offset)}<mark>{displayName.slice(offset, offset + query.length)}</mark>
                {displayName.slice(offset + query.length)}</>}
              {description && <span className="lavini-tree-view-description">{description}</span>}
            </div>
            {node.active === false && <LaviniBadge tone="neutral">{text.inactive}</LaviniBadge>}
            {checkedState !== undefined &&
              <LaviniButton unstyled tabIndex={-1} className="lavini-tree-view-check" role="checkbox" aria-checked={checkedState}
                aria-label={text.check + ' ' + name} onClick={() => { refs.current.get(id)?.focus(); select(ids, !selected); }}>
                <span aria-hidden="true">{selected ? <Check /> : checkedState === 'mixed' && <Minus />}</span>
              </LaviniButton>}
            {branch && <ChevronRight className="lavini-tree-view-chevron" size={19} aria-hidden="true" />}
          </div>
          {actions.length > 0 && <div className="lavini-tree-view-actions">
            {actions.map(action =>
              <LaviniButton key={action.label} size="sm" variant="ghost" iconOnly icon={action.icon} tabIndex={tabindex}
                aria-label={action.label + ' ' + name} title={action.label} disabled={action.disabled}
                onClick={() => action.onClick(node)} />)}
          </div>}
        </div>
        {shown && <ul role="group" className="lavini-tree-view-children">{children?.map(renderNode)}</ul>}
      </li>
    );
  }

  return (
    <div {...props} className={cx('lavini-tree-view', className)} data-border={showBorder || undefined}>
      {showHeader && <TreeHeader text={text} search={search} setSearch={setSearch}
        searchable={searchable} showExpandCollapse={showExpandCollapse} showSolitaryToggle={showSolitaryToggle}
        controlsSlot={controlsSlot} onAdd={onAdd} {...controls} solitary={solo}
        setSolitary={value => {
          setSolo(value);
          if (value) changeOpen(solitaryPath(data, open));
        }} />}
      {showBreadcrumb && active && <div className="lavini-tree-view-crumb">
        {[...active.path, active.node].map(node => node.name).join(' / ')}
      </div>}
      {draggable && <span className="lavini-sr-only" id={help}>{text.drag}</span>}
      {visible.length ? <ul className="lavini-tree-view-root" role="tree" aria-multiselectable={selectionMode || undefined} aria-label={text.name}>{data.map(renderNode)}</ul>
        : <div role="status" className="lavini-tree-view-empty">{text.empty}</div>}
      {showFooter && <div className="lavini-tree-view-footer">
        {text.total} · {index.size}
        {selectionMode && <LaviniBadge count={checked.size}>{text.selected}</LaviniBadge>}
      </div>}
    </div>
  );
}
