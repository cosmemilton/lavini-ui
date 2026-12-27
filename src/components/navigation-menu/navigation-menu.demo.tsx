import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniNavigationMenu } from './navigation-menu';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniNavigationItem[]', obrigatoria: true, descricao: 'Destinos com href, label e count opcional.' },
  { nome: 'activeHref', tipo: 'string', descricao: 'Endereço da página atual.' },
  { nome: 'defaultActiveHref', tipo: 'string', descricao: 'Seleção inicial no modo não controlado.' },
  { nome: 'onActiveHrefChange', tipo: '(href: string) => void', descricao: 'Recebe o destino escolhido.' },
  { nome: 'size', tipo: 'md | lg', padrao: 'md', descricao: 'Tamanho da letra.' },
  { nome: 'maxVisible', tipo: 'number', descricao: 'Limite antes de agrupar links. A largura também limita a lista.' },
  { nome: 'moreLabel', tipo: 'string', padrao: 'Mais', descricao: 'Nome do menu de destinos adicionais.' },
  { nome: 'linkComponent', tipo: 'ComponentType<LaviniNavigationLinkProps>', descricao: 'LaviniLink do roteador que repassa ref e atributos nativos.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Navegação principal', largura: 'media', render: Principal },
  { titulo: 'Com contadores', largura: 'media', render: Secoes },
  { titulo: 'Mais destinos', largura: 'curta', render: Destinos },
];

export function Miniatura() {
  return <LaviniNavigationMenu style={{ width: '19rem' }} activeHref="#artigos"
    items={[{ href: '#inicio', label: 'Início' }, { href: '#artigos', label: 'Artigos', count: 8 },
      { href: '#feira', label: 'Feira' }]} />;
}

export function Principal() {
  return <LaviniNavigationMenu size="lg" defaultActiveHref="#inicio" items={[
    { href: '#inicio', label: 'Início' }, { href: '#artigos', label: 'Artigos' },
    { href: '#trabalhos', label: 'Trabalhos escolares' },
  ]} />;
}

export function Secoes() {
  return <LaviniNavigationMenu defaultActiveHref="#leituras" items={[
    { href: '#leituras', label: 'Leituras', count: 12 },
    { href: '#ensaios', label: 'Ensaios', count: 5 },
    { href: '#resenhas', label: 'Resenhas', count: 3 },
  ]} />;
}

export function Destinos() {
  return <LaviniNavigationMenu defaultActiveHref="#horta" maxVisible={2} moreProps={{ 'data-abrir': 'click' }} items={[
    { href: '#horta', label: 'Horta' }, { href: '#feira', label: 'Feira' },
    { href: '#herbario', label: 'Herbário', count: 4 }, { href: '#oficinas', label: 'Oficinas', count: 8 },
  ]} />;
}
