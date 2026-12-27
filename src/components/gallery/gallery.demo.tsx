import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniGallery, type LaviniGalleryItem } from './gallery';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniGalleryItem[]', descricao: 'Fotos com src e opcionais alt, id, caption e thumbnailSrc.' },
  { nome: 'columns', tipo: 'LaviniGalleryColumns', descricao: 'Colunas por largura do contêiner em base, sm, md, lg e xl.' },
  { nome: 'ratio', tipo: 'number', padrao: '1.5', descricao: 'Razão entre largura e altura das células.' },
  { nome: 'gap', tipo: 'number | string', padrao: "'.6rem'", descricao: 'Espaço entre células em pixels ou unidade CSS.' },
  { nome: 'radius', tipo: "'none' | 'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Arredondamento das miniaturas.' },
  { nome: 'enableLightbox', tipo: 'boolean', padrao: 'true', descricao: 'Permite abrir a imagem inteira no visor.' },
  { nome: 'emptyMessage', tipo: 'ReactNode', descricao: 'Conteúdo para uma coleção vazia.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Visor aberto de forma controlada ou inicial.' },
  { nome: 'index / defaultIndex', tipo: 'number', padrao: '0', descricao: 'Posição controlada ou inicial.' },
  { nome: 'onOpenChange / onIndexChange', tipo: '(open: boolean) => void / (index: number) => void', descricao: 'Mudanças no visor.' },
  { nome: 'onItemClick', tipo: '(item: LaviniGalleryItem, index: number) => void', descricao: 'Ação ao escolher uma miniatura.' },
  { nome: 'loop / showCounter / showThumbnails', tipo: 'boolean', padrao: 'true', descricao: 'Navegação circular, contador e tira no visor.' },
  { nome: 'thumbnailClassName', tipo: 'string', descricao: 'Classe de cada miniatura.' },
  { nome: 'thumbnailProps', tipo: '(item, index) => ButtonHTMLAttributes', descricao: 'Atributos de cada gatilho.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Da sala para a rua', nota: 'Escolha uma foto para abri-la por inteiro.', largura: 'media', render: Mosaico },
  { titulo: 'Sem ampliação', nota: 'Duas colunas com fotos quadradas e cantos maiores.', largura: 'curta', render: Dupla },
];

export function Miniatura() {
  return (
    <div style={{ width: '18rem', maxWidth: '100%' }}>
      <LaviniGallery gap={6} columns={{ base: 3 }} ratio={1.2} enableLightbox={false}
        items={[{ src: '/fotos/login-study.webp' }, { src: '/fotos/home-cat.webp' }, { src: '/fotos/home-city.webp' }]} />
    </div>
  );
}

export function Mosaico() {
  const items: LaviniGalleryItem[] = [
    { src: '/fotos/login-study.webp', alt: 'Livros junto à janela', caption: 'A luz da manhã' },
    { src: '/fotos/home-cat.webp', alt: 'Gato deitado na manta lilás', caption: 'Companhia' },
    { src: '/fotos/home-notebook.webp', alt: 'Caneta sobre o caderno', caption: 'Rascunhos' },
    { src: '/fotos/aldeia-haras-via.jpg', alt: 'Caminho arborizado', caption: 'Na estrada' },
    { src: '/fotos/home-city.webp', alt: 'Sol no horizonte da cidade', caption: 'Entardecer' },
  ];
  return <LaviniGallery items={items} ratio={1.2} thumbnailProps={(_, i) => i === 0 ? { 'data-abrir': 'click' } : {}} />;
}

export function Dupla() {
  return (
    <LaviniGallery ratio={1} radius="lg" enableLightbox={false} gap={12} items={[
      { src: '/fotos/gato-amassando-paozinho.webp', alt: 'Gato amassando a manta', caption: 'Patas na manta' },
      { src: '/fotos/gato-piscando-devagar.webp', alt: 'Gato preto piscando', caption: 'Um piscar lento' },
    ]} />
  );
}
