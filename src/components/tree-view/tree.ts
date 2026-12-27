import type { ReactNode } from 'react';

export type LaviniTreeNode = {
  id: string;
  name: string;
  slug?: string;
  code?: string;
  icon?: ReactNode;
  children?: LaviniTreeNode[];
  parentId?: string | null;
  order?: number;
  active?: boolean;
  description?: string;
  permissionId?: number;
};
export type LaviniTreeNodeAction = {
  label: string;
  icon: ReactNode;
  onClick: (node: LaviniTreeNode) => void;
  disabled?: boolean;
};
export type LaviniTreeDropMode = 'all' | 'inside' | 'between';
export type LaviniTreeMoveDetails = {
  node: LaviniTreeNode;
  target: LaviniTreeNode;
  position: 'before' | 'inside' | 'after';
  newParentId: string | null;
  newOrder: number;
  depth: number;
};
export type LaviniTreeControls = { expandAll: () => void; collapseAll: () => void };

export const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function permissions(node: LaviniTreeNode): number[] {
  const own = node.permissionId == null ? [] : [node.permissionId];
  return own.concat(node.children?.flatMap(permissions) ?? []);
}

export function indexTree(nodes: LaviniTreeNode[]) {
  const map = new Map<string, { node: LaviniTreeNode; path: LaviniTreeNode[] }>();
  function visit(items: LaviniTreeNode[], path: LaviniTreeNode[]) {
    for (const node of items) {
      map.set(node.id, { node, path });
      if (node.children) visit(node.children, [...path, node]);
    }
  }
  visit(nodes, []);
  return map;
}

/** Um único ramo em cada nível, com preferência pelo que acabou de abrir. */
export function solitaryPath(nodes: LaviniTreeNode[], expanded: Set<string>, prefer?: LaviniTreeNode[]) {
  const keep = new Set<string>();
  let level: LaviniTreeNode[] | undefined = nodes;
  while (level?.length) {
    const branch: LaviniTreeNode | undefined = level.find(item => prefer?.includes(item))
      ?? level.find(item => expanded.has(item.id));
    if (!branch) break;
    keep.add(branch.id);
    level = branch.children;
  }
  return keep;
}

function height(node: LaviniTreeNode): number {
  return 1 + Math.max(0, ...node.children?.map(height) ?? []);
}

/** A posição é calculada na lista após a retirada da origem. */
export function destination(
  nodes: LaviniTreeNode[], index: ReturnType<typeof indexTree>, id: string, targetId: string,
  position: LaviniTreeMoveDetails['position'], maxDepth: number,
) {
  const from = index.get(id);
  const to = index.get(targetId);
  if (!from || !to || id === targetId || to.path.includes(from.node)) return;
  const parent = position === 'inside' ? to.node : to.path.at(-1);
  const depth = to.path.length + (position === 'inside' ? 2 : 1);
  if (depth + height(from.node) - 1 > maxDepth) return;
  const siblings = parent ? parent.children ?? [] : nodes;
  const others = siblings.filter(item => item !== from.node);
  const newOrder = position === 'inside' ? others.length
    : others.indexOf(to.node) + (position === 'after' ? 1 : 0);
  if (siblings.indexOf(from.node) === newOrder) return;
  return { node: from.node, target: to.node, position, newParentId: parent?.id ?? null, newOrder, depth };
}

export function reorder(nodes: LaviniTreeNode[], move: LaviniTreeMoveDetails, parentId: string | null = null): LaviniTreeNode[] {
  const items = nodes.filter(item => item.id !== move.node.id);
  if (parentId === move.newParentId) items.splice(move.newOrder, 0, move.node);
  return items.map((item, order) => {
    const branch = item.children || item.id === move.newParentId;
    const children = branch ? reorder(item.children ?? [], move, item.id) : undefined;
    return { ...item, order, parentId, children };
  });
}
