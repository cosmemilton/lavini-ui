import type { Exemplo, Prop } from '@catalogo/tipos';
import { MenuContents } from '../dropdown-menu/menu-item';
import { LaviniBreadcrumb } from './breadcrumb';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniBreadcrumbItem[]', obrigatoria: true, descricao: 'Rótulos e destinos da raiz à página atual.' },
  { nome: 'linkComponent', tipo: 'ComponentType<LaviniBreadcrumbLinkProps>', descricao: 'LaviniLink do roteador. Repassa os atributos nativos e a ref.' },
  { nome: 'maxItems', tipo: 'number', padrao: '3', descricao: 'Máximo de posições, incluindo a dobra. Mínimo de três.' },
  { nome: 'moreLabel', tipo: 'string', padrao: 'Níveis intermediários', descricao: 'Nome acessível das reticências.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Trilha curta', largura: 'media', render: Trilha },
  { titulo: 'Níveis intermediários', largura: 'media', render: Dobras },
];

export function Miniatura() {
  return <div style={{ width: '18rem' }}>
    <LaviniBreadcrumb items={[
      { label: 'Início', href: '#inicio' }, { label: 'Projetos', href: '#projetos' },
      { label: 'Herbário', href: '#herbario' }, { label: 'Ipê-roxo' },
    ]} />
    <div className="lavini-dropdown-menu" style={{ margin: '.55rem 0 0 3.2rem', width: '13rem' }}>
      <MenuContents items={[{ id: 'projetos', label: 'Projetos' }, { id: 'herbario', label: 'Herbário' }]} />
    </div>
  </div>;
}

export function Trilha() {
  return <LaviniBreadcrumb items={[
    { label: 'Início', href: '#inicio' }, { label: 'Trabalhos escolares', href: '#trabalhos' },
    { label: 'O bairro em que vivemos' },
  ]} />;
}

export function Dobras() {
  return <LaviniBreadcrumb moreProps={{ 'data-abrir': 'click' }} items={[
    { label: 'Início', href: '#inicio' }, { label: 'Projetos', href: '#projetos' },
    { label: 'Feira de ciências', href: '#feira' }, { label: 'Herbário', href: '#herbario' },
    { label: 'Árvores do pátio' },
  ]} />;
}
