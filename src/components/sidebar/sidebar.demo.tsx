import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, CalendarDays, FileText, GraduationCap, NotebookPen, Sparkle } from 'lucide-react';
import { LaviniCard } from '../card';
import { LaviniText } from '../text';
import { LaviniButton } from '../button';
import { LaviniDialog } from '../dialog';
import { LaviniSidebar, type LaviniSidebarGroup } from './sidebar';

export const props: Prop[] = [
  { nome: 'groups', tipo: 'LaviniSidebarGroup[]', obrigatoria: true, descricao: 'Grupos com id, rótulo, ícone e destinos. direct abre o primeiro link diretamente.' },
  { nome: 'brand', tipo: 'LaviniSidebarBrand', descricao: 'Marca com título, subtítulo e ícone. Sem ícone, usa a inicial do título ou de fallbackTitle.' },
  { nome: 'activePathname, isActive', tipo: 'string, (context) => boolean', descricao: 'Rota atual e regra opcional de comparação com cada item.' },
  { nome: 'openGroupId, defaultOpenGroupId', tipo: 'string | null', descricao: 'Grupo aberto, controlado ou inicial. null recolhe todos.' },
  { nome: 'onOpenGroupChange', tipo: '(id: string | null) => void', descricao: 'Avisa a troca do grupo aberto.' },
  { nome: 'collapsed, defaultCollapsed', tipo: 'boolean', descricao: 'Mostra somente os azulejos. Passe o ponteiro na marca para espiar o menu.' },
  { nome: 'onCollapsedChange', tipo: '(collapsed: boolean) => void', descricao: 'Avisa ao recolher ou expandir.' },
  { nome: 'standalone', tipo: 'boolean', padrao: 'false', descricao: 'Usa só a coluna de navegação. Com children, acompanha a página em duas colunas.' },
  { nome: 'autoCollapse, autoCollapseBelow', tipo: 'boolean, number', padrao: 'true, 768', descricao: 'Recolhe em telas estreitas. Limiar em pixels.' },
  { nome: 'rail', tipo: 'connectors | edge | chip', padrao: 'connectors', descricao: 'Ramos, linha na borda ou trilho com pastilhas.' },
  { nome: 'tone', tipo: 'surface | brand | neutral', padrao: 'surface', descricao: 'Vidro, ameixa com fita ou superfície sólida.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Densidade da coluna.' },
  { nome: 'belowGroups, belowGroupsDivider', tipo: 'ReactNode, boolean', descricao: 'Complemento rolável abaixo dos grupos e fio separador.' },
  { nome: 'footer', tipo: 'ReactNode', descricao: 'Conteúdo preso ao pé da coluna.' },
  { nome: 'width, collapsedWidth, contentPadding', tipo: 'string | number', descricao: 'Larguras aberta e recolhida e recuo do conteúdo.' },
  { nome: 'height, minHeight', tipo: 'string | number', descricao: 'Altura contida e altura mínima.' },
  { nome: 'groupItemsMaxHeight, lastGroupItemsMaxHeight', tipo: 'string | number', descricao: 'Limite da lista de cada grupo e ajuste do último.' },
  { nome: 'linkComponent', tipo: 'LaviniSidebarLinkComponent', descricao: 'LaviniLink do roteador da aplicação.' },
  { nome: 'sidebarClassName, contentClassName', tipo: 'string', descricao: 'Classes da navegação e do conteúdo.' },
  { nome: 'navLabel, expandLabel, collapseLabel', tipo: 'string', descricao: 'Nomes acessíveis da navegação e dos controles.' },
];

const grupos: LaviniSidebarGroup[] = [
  { id: 'artigos', label: 'Artigos', icon: <FileText />, items: [
    { label: 'Curiosidades', href: '#curiosidades', icon: <Sparkle /> },
    { label: 'Leituras', href: '#leituras', icon: <BookOpen /> },
  ] },
  { id: 'trabalhos', label: 'Trabalhos escolares', icon: <GraduationCap />, items: [
    { label: 'Geografia', href: '#geografia' }, { label: 'Ciências', href: '#ciencias' },
  ] },
  { id: 'agenda', label: 'Agenda', icon: <CalendarDays />, direct: true,
    items: [{ label: 'Agenda', href: '#agenda' }] },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Categorias do jornal', largura: 'curta', render: Categorias },
  { titulo: 'Menu com fita e rodapé', largura: 'curta', render: Agenda },
  { titulo: 'Ao lado da página', nota: 'Passe o ponteiro sobre a marca para consultar o menu. Clique para deixá-lo aberto.', largura: 'media', render: Pagina },
];

export function Miniatura() {
  return <LaviniSidebar standalone autoCollapse={false} width={290} density="compact"
    brand={{ icon: <BookOpen />, title: 'Jornal da escola' }}
    groups={[{ ...grupos[0], items: grupos[0].items.slice(0, 1) }]} activePathname="#curiosidades" />;
}

export function Categorias() {
  return <LaviniSidebar standalone autoCollapse={false} groups={grupos} activePathname="#curiosidades"
    brand={{ icon: <BookOpen />, title: 'Ipê em flor', subtitle: 'Jornal escolar' }} />;
}

export function Agenda() {
  return (
    <LaviniSidebar standalone autoCollapse={false} groups={grupos} tone="brand" rail="chip"
      brand={{ title: 'Redação', icon: <NotebookPen /> }} activePathname="#geografia"
      belowGroups="Próxima edição em 12 de abril" belowGroupsDivider
      footer={<LaviniDialog title="Encontro da redação" description="Quinta-feira às 14h, no auditório."
        trigger={<LaviniButton icon={<CalendarDays />} iconOnly shape="circle" variant="soft" aria-label="Ver encontro" />} />} />
  );
}

export function Pagina() {
  return (
    <LaviniSidebar defaultCollapsed autoCollapse={false} groups={grupos} activePathname="#leituras"
      brand={{ title: 'Redação' }} rail="edge" width="17rem" contentPadding=".75rem">
      <LaviniText variant="kicker">Leituras</LaviniText>
      <div style={{ marginTop: '1rem' }}>
        <LaviniCard layout="horizontal" image="/fotos/home-notebook.webp" title="Um conto por semana"
          description="O clube de leitura se reúne às quintas na biblioteca." />
      </div>
    </LaviniSidebar>
  );
}
