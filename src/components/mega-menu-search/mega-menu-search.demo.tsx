import { useState } from 'react';
import { BookOpen, FileText, Leaf, MapPin, Microscope, Trees } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { Collection } from '../mega-menu/collection';
import { LaviniMegaMenuSearch } from './mega-menu-search';

export const props: Prop[] = [
  { nome: 'groups', tipo: 'LaviniMegaMenuGroup[]', obrigatoria: true, descricao: 'Grupos com id, label, icon opcional e items. A busca considera label, description e keywords de cada item.' },
  { nome: 'query / defaultQuery', tipo: 'string', padrao: "''", descricao: 'Consulta controlada ou inicial. A busca ignora acentos e maiúsculas.' },
  { nome: 'onQueryChange', tipo: '(query: string) => void', descricao: 'Recebe o texto digitado.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Recebe mudanças de abertura.' },
  { nome: 'onSelect', tipo: '(item: LaviniMegaMenuLink) => void', descricao: 'Recebe o resultado selecionado.' },
  { nome: 'keyboardShortcut', tipo: 'string', descricao: 'Tecla combinada com Ctrl ou LaviniCommand para focar o campo.' },
  { nome: 'maxResults', tipo: 'number', descricao: 'Total de resultados após o filtro.' },
  { nome: 'columns', tipo: '1 | 2 | 3 | 4', padrao: '1', descricao: 'Limite de colunas de sugestões.' },
  { nome: 'panelWidth', tipo: 'string | number', descricao: 'Largura preferida do painel. Acompanha o campo por padrão.' },
  { nome: 'align', tipo: 'start | center | end', padrao: 'start', descricao: 'Alinhamento do painel com o campo.' },
  { nome: 'size', tipo: 'sm | md | lg', padrao: 'lg', descricao: 'Tamanho do campo e das sugestões.' },
  { nome: 'type', tipo: 'search | text', padrao: 'search', descricao: 'Tipo do campo nativo.' },
  { nome: 'title', tipo: 'string', padrao: 'Sugestões de busca', descricao: 'Nome da lista e também do campo se aria-label não for informado.' },
  { nome: 'placeholder / buttonLabel', tipo: 'string / ReactNode', padrao: 'Buscar', descricao: 'Convite no campo e texto do botão.' },
  { nome: 'footer / emptyMessage', tipo: 'ReactNode', descricao: 'Complemento do painel e mensagem sem resultados.' },
  { nome: 'inputClassName / panelClassName', tipo: 'string', descricao: 'Classes do campo nativo e do painel.' },
  { nome: 'linkComponent', tipo: 'ComponentType<LaviniMegaMenuAnchorProps>', descricao: 'Integra links dos resultados ao roteador.' },
  { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desabilita entrada, atalho e gatilho.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Busca por assunto', largura: 'media', render: Assunto },
  { titulo: 'Seleção no clube', largura: 'curta', render: Clube },
];

const acervo = [
  { id: 'textos', label: 'Artigos', items: [
    { label: 'Diário de campo', icon: <FileText />, description: 'Um ipê no pátio', keywords: ['caderno', 'botânica'] },
    { label: 'Árvores da rua', icon: <Trees />, description: 'Ipês em flor' },
  ] },
  { id: 'pesquisa', label: 'Trabalhos', items: [
    { label: 'Herbário de ipês', icon: <Leaf />, description: 'Folhas e sementes', keywords: ['biologia'] },
    { label: 'O bairro dos ipês', icon: <MapPin />, description: 'Mapas e fotografias' },
    { label: 'Feira de ciências', icon: <Microscope />, disabled: true, description: 'Em preparação' },
  ] },
];

export function Assunto() {
  const [titulo, escolher] = useState('');
  return (
    <div style={{ maxWidth: 560, margin: 'auto' }}>
      <LaviniMegaMenuSearch groups={acervo} columns={2} defaultQuery="ipe" keyboardShortcut="k"
        data-abrir="focus" aria-label="Buscar no acervo" placeholder="Buscar no acervo"
        onSelect={item => escolher(item.label)} />
      <output>{titulo}</output>
    </div>
  );
}

export function Clube() {
  const [busca, editar] = useState('');
  return (
    <LaviniMegaMenuSearch query={busca} onQueryChange={editar} onSelect={item => editar(item.label)}
      size="md" title="Buscar leitura" placeholder="Buscar leitura" maxResults={3} data-abrir="focus"
      footer="Use as setas para percorrer a estante." groups={[
        { id: 'livros', label: 'Estante', icon: <BookOpen />, items: [
          { label: 'Contos da mata' }, { label: 'O jardim de papel' }, { label: 'Cartas ao vento' },
        ] },
      ]} />
  );
}

export function Miniatura() {
  return (
    <div style={{ width: 288, display: 'grid', gap: 10 }}>
      <LaviniMegaMenuSearch size="md" groups={acervo} defaultQuery="ipe" />
      <div className="lavini-popover lavini-mega-menu-search-panel" data-size="sm" role="listbox" aria-label="Sugestões">
        <div className="lavini-mega-menu-scroll" style={{ padding: '6px 10px' }}>
          <Collection groups={[{ ...acervo[1], items: [{ label: 'Herbário de ipês', icon: <Leaf />, badge: 'Novo' }] }]}
            results={{ prefix: 'mini-', active: -1, onPoint: () => {}, highlight: () => <>Herbário de <em>ipê</em>s</> }} />
        </div>
      </div>
    </div>
  );
}
