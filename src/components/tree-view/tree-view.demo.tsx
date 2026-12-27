import { useState } from 'react';
import { BookOpen, Copy, GraduationCap, Newspaper, Sparkle, Sprout } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniTreeView, type LaviniTreeNode } from './index';

export const props: Prop[] = [
  { nome: 'data', tipo: 'LaviniTreeNode[]', obrigatoria: true, descricao: 'Árvore controlada. Use id único, name, children e permissionId para habilitar marcação.' },
  { nome: 'expandedByDefault', tipo: 'boolean', padrao: 'false', descricao: 'Abre todos os ramos inicialmente.' },
  { nome: 'expandedIds / onExpandedChange', tipo: 'Set<string> / função', descricao: 'Controle externo dos ramos abertos.' },
  { nome: 'solitaryMode / onSolitaryModeChange', tipo: 'boolean / função', descricao: 'Mantém aberto um ramo por nível.' },
  { nome: 'searchable', tipo: 'boolean', padrao: 'true', descricao: 'Busca por nome, ignorando acentos e maiúsculas.' },
  { nome: 'externalSearch / onExternalSearchChange', tipo: 'string / função', descricao: 'Termo de busca controlado.' },
  { nome: 'selectionMode', tipo: 'boolean', padrao: 'false', descricao: 'Permite marcar o ramo inteiro ou folhas individuais.' },
  { nome: 'selectedIds / defaultSelectedIds', tipo: 'Set<number>', descricao: 'Permissões marcadas, controladas ou iniciais.' },
  { nome: 'onSelectionChange / onSelectedIdsChange', tipo: 'função', descricao: 'Recebe cada permissão e seu estado ou o conjunto atualizado de uma vez.' },
  { nome: 'draggable / isDraggable', tipo: 'boolean / função', descricao: 'Ativa a ordenação por arraste ou Alt e setas fora da busca.' },
  { nome: 'dropMode / canDrop', tipo: "'all' | 'inside' | 'between' / função", descricao: 'Escolhe os destinos permitidos.' },
  { nome: 'onMove / onReorder', tipo: 'função', descricao: 'Recebe os detalhes do deslocamento ou a árvore reordenada.' },
  { nome: 'onAdd / onEdit / onDelete', tipo: 'função', descricao: 'Recebe o id do pai ao adicionar ou o nó ao editar ou remover.' },
  { nome: 'maxDepth', tipo: 'number', descricao: 'Limita adição e movimento. A raiz fica no nível 1.' },
  { nome: 'nodeActions', tipo: '(node) => LaviniTreeNodeAction[]', descricao: 'Ações extras entre editar e remover.' },
  { nome: 'branchIcon / branchOpenIcon / leafIcon', tipo: 'ReactNode', descricao: 'Ícones padrão para ramos fechados, abertos e folhas. O ícone do nó tem prioridade.' },
  { nome: 'showHeader / showExpandCollapse / showSolitaryToggle', tipo: 'boolean', padrao: 'true', descricao: 'Mostra a barra e seus controles.' },
  { nome: 'showBorder / showBreadcrumb / showFooter', tipo: 'boolean', padrao: 'false', descricao: 'Moldura, caminho e contagem.' },
  { nome: 'controlsSlot / onTreeControlsReady', tipo: 'ReactNode / função', descricao: 'Controles próprios e acesso às ações de expandir e recolher.' },
  { nome: 'headerText', tipo: 'object', descricao: 'Rótulos da árvore e de suas ações.' },
];

export function Miniatura() {
  return (
    <LaviniTreeView showHeader={false} expandedByDefault data={[
      { id: 'artigos', name: 'Artigos', icon: <Newspaper />,
        children: [{ id: 'curiosidades', name: 'Curiosidades', icon: <Sparkle /> }] },
      { id: 'trabalhos', name: 'Trabalhos escolares', icon: <GraduationCap /> },
    ]} />
  );
}

export function Categorias() {
  return (
    <LaviniTreeView expandedByDefault data={[
      { id: 'artigos', name: 'Artigos', children: [
        { id: 'leituras', name: 'Leituras', icon: <BookOpen /> },
        { id: 'curiosidades', name: 'Curiosidades', icon: <Sparkle /> },
      ] },
      { id: 'trabalhos', name: 'Trabalhos escolares', children: [
        { id: 'ciencias', name: 'Ciências', children: [
          { id: 'herbario', name: 'Herbário', icon: <Sprout /> },
        ] },
      ] },
    ]} />
  );
}

export function Acesso() {
  return (
    <LaviniTreeView selectionMode expandedByDefault showHeader={false} showFooter
      defaultSelectedIds={new Set([11, 13])} data={[
        { id: 'edicao', name: 'Jornal da escola', children: [
          { id: 'pautas', name: 'Propor pautas', permissionId: 11 },
          { id: 'revisar', name: 'Revisar textos', permissionId: 12 },
          { id: 'imagens', name: 'Enviar fotografias', permissionId: 13 },
        ] },
      ]} />
  );
}

export function Ordem() {
  const [data, setData] = useState<LaviniTreeNode[]>([
    { id: 'oficinas', name: 'Oficinas', children: [
      { id: 'arte', name: 'Aquarela' },
      { id: 'livros', name: 'Encadernação' },
    ] },
    { id: 'feira', name: 'Feira de ciências', children: [] },
  ]);
  return (
    <LaviniTreeView draggable data={data} onReorder={setData} expandedByDefault maxDepth={2}
      showHeader={false} showBreadcrumb nodeActions={node => node.children ? [] : [
        { label: 'Duplicar', icon: <Copy />, onClick: item => setData([
          ...data, { id: crypto.randomUUID(), name: item.name + ' (cópia)' },
        ]) },
      ]} />
  );
}

export const exemplos: Exemplo[] = [
  { titulo: 'Categorias', nota: 'Experimente buscar “herbario” ou abrir um ramo por vez.', largura: 'media', render: Categorias },
  { titulo: 'Permissões da equipe', nota: 'Use as setas para navegar e Espaço para marcar.', largura: 'curta', render: Acesso },
  { titulo: 'Programação', nota: 'Arraste os itens ou use Alt e setas. Esquerda e direita mudam o nível.', largura: 'media', render: Ordem },
];
