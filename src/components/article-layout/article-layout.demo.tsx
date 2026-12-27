import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniArticleLayout, LaviniArticleSection, LaviniArticlePagination } from './article-layout';
import { LaviniText } from '../text';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título do artigo.' },
  { nome: 'breadcrumbs', tipo: 'LaviniBreadcrumbItem[]', descricao: 'Caminho de navegação.' },
  { nome: 'sections', tipo: 'LaviniArticleAnchor[]', descricao: 'Seções com id e título para índice navegável.' },
  { nome: 'lead / badges', tipo: 'ReactNode', descricao: 'Introdução e metadados opcionais.' },
];
export const exemplos: Exemplo[] = [{ titulo: 'Artigo com índice', largura: 'cheia', render: Artigo }];
export function Artigo() {
  return <LaviniArticleLayout title="Guia de cultivo" lead="Um guia para sua primeira planta."
    breadcrumbs={[{ label: 'Biblioteca', href: '#biblioteca-exemplo' }, { label: 'Guia' }]}
    sections={[{ id: 'cultivo-luz', title: 'Luz' }, { id: 'cultivo-agua', title: 'Água' }]}>
    <LaviniArticleSection id="cultivo-luz" title="Luz" description="Escolha um lugar bem iluminado." />
    <LaviniArticleSection id="cultivo-agua" title="Água"><LaviniText tone="soft">Observe a umidade da terra antes de regar.</LaviniText></LaviniArticleSection>
    <LaviniArticlePagination next={{ href: '#cultivo-agua', title: 'Água' }} />
  </LaviniArticleLayout>;
}
export function Miniatura() {
  return <LaviniArticleLayout title="Primeiros passos" lead="Luz, terra e água." />;
}
