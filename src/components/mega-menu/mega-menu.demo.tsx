import { useState } from 'react';
import { BookOpen, FileText, Leaf, MapPin, Microscope, NotebookPen, Sparkles } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCard } from '../card';
import { LaviniBadge } from '../badge';
import { Collection } from './collection';
import { LaviniMegaMenu } from './mega-menu';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniMegaMenuItem[]', obrigatoria: true, descricao: 'Cada entrada recebe id e label. Use href ou onSelect para um destino direto, groups e feature para abrir um painel com destaque.' },
  { nome: 'openItem / defaultOpenItem', tipo: 'string | null', padrao: 'null', descricao: 'Identificador do painel controlado ou aberto inicialmente.' },
  { nome: 'onOpenChange', tipo: '(id: string | null) => void', descricao: 'Recebe o identificador do painel ou null ao fechar.' },
  { nome: 'activeHref', tipo: 'string', descricao: 'Assinala o destino atual e seu grupo.' },
  { nome: 'onSelect', tipo: '(item: LaviniMegaMenuLink) => void', descricao: 'Recebe a opção escolhida depois do evento do item.' },
  { nome: 'linkComponent', tipo: 'ComponentType<LaviniMegaMenuAnchorProps>', descricao: 'Integra links ao roteador.' },
  { nome: 'columns', tipo: '1 | 2 | 3 | 4', padrao: '2', descricao: 'Máximo de colunas antes do destaque.' },
  { nome: 'panelWidth', tipo: 'string | number', padrao: '55rem', descricao: 'Largura do painel limitada ao espaço disponível.' },
  { nome: 'align', tipo: 'start | center | end', padrao: 'center', descricao: 'Alinhamento em relação ao gatilho.' },
  { nome: 'orientation', tipo: 'horizontal | vertical', padrao: 'horizontal', descricao: 'Direção da barra e das setas de navegação.' },
  { nome: 'size', tipo: 'sm | md | lg', padrao: 'md', descricao: 'Tamanho dos itens.' },
  { nome: 'variant', tipo: 'surface | glass | ghost', padrao: 'glass', descricao: 'Acabamento da barra.' },
  { nome: 'start / end', tipo: 'ReactNode', descricao: 'Conteúdos nas extremidades da barra.' },
  { nome: 'panelHeader / panelFooter', tipo: 'ReactNode', descricao: 'Complementos antes e depois das colunas.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Cadernos da escola', largura: 'media', render: Cadernos },
  { titulo: 'Navegação lateral', largura: 'curta', render: Lateral },
];

const grupos = [
  { id: 'ler', label: 'Leituras', items: [
    { label: 'Artigos', icon: <FileText />, description: 'Textos da turma', badge: '12', href: '/fotos/home-notebook.webp' },
    { label: 'Curiosidades', icon: <Sparkles />, description: 'Perguntas do dia', href: '/fotos/home-cat.webp' },
  ] },
  { id: 'explorar', label: 'Pesquisa', items: [
    { label: 'Herbário', icon: <Leaf />, description: 'Plantas do pátio', href: '/fotos/login-study.webp' },
    { label: 'Feira de ciências', icon: <Microscope />, description: 'Experiências e relatos', href: '/fotos/home-city.webp' },
  ] },
];

const destaque = (
  <LaviniCard image="/fotos/home-city.webp" layout="cover" interactive
    badges={<LaviniBadge icon={<MapPin />}>Geografia</LaviniBadge>}
    title={<a href="/fotos/home-city.webp">Retratos do bairro</a>} />
);

export function Cadernos() {
  return (
    <LaviniMegaMenu activeHref="/fotos/login-study.webp" items={[
      { id: 'inicio', label: 'Início', href: '/fotos/home-notebook.webp' },
      { id: 'cadernos', label: 'Cadernos', groups: grupos, feature: destaque,
        triggerProps: { 'data-abrir': 'click' } },
      { id: 'arquivo', label: 'Arquivo', href: '/fotos/home-city.webp' },
    ]} />
  );
}

export function Lateral() {
  const [aberto, definirAberto] = useState<string | null>(null);
  const [escolha, escolher] = useState('Contos');
  return (
    <LaviniMegaMenu variant="surface" size="sm" orientation="vertical" align="start"
      columns={1} panelWidth={285} openItem={aberto} onOpenChange={definirAberto}
      style={{ maxWidth: 265 }} onSelect={item => escolher(item.label)}
      end={<output><LaviniBadge variant="outline">{escolha}</LaviniBadge></output>}
      items={[
        { id: 'clube', label: 'Clube de leitura', triggerProps: { 'data-abrir': 'click' }, groups: [
          { id: 'estante', label: 'Estante', items: [
            { label: 'Contos', icon: <BookOpen /> },
            { label: 'Poesia', icon: <NotebookPen /> },
            { label: 'Teatro', icon: <Sparkles />, disabled: true, description: 'Em breve' },
          ] },
        ] },
        { id: 'resenhas', label: 'Resenhas' },
      ]} />
  );
}

export function Miniatura() {
  return (
    <div className="lavini-popover lavini-mega-menu-panel" data-size="sm" style={{ width: 300 }}>
      <div className="lavini-mega-menu-layout" style={{ padding: 10, gap: 4 }}>
        <Collection groups={[{ ...grupos[0], items: [
          { label: 'Artigos', icon: <FileText /> }, { label: 'Contos', icon: <BookOpen /> },
        ] }]} />
        <div className="lavini-mega-menu-mini">{destaque}</div>
      </div>
    </div>
  );
}
