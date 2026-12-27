import { useState } from 'react';
import { ChevronLeft, ChevronRight, Images, Scan } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniLightbox } from './lightbox';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniGalleryItem[]', descricao: 'Imagens com src e opcionais id, alt, thumbnailSrc e caption.' },
  { nome: 'trigger', tipo: 'ReactElement', descricao: 'Controle que abre o visor.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange / onClose', tipo: '(open: boolean) => void / () => void', descricao: 'Mudanças de abertura e pedido de fechamento.' },
  { nome: 'index / defaultIndex', tipo: 'number', padrao: '0', descricao: 'Posição controlada ou inicial.' },
  { nome: 'onIndexChange', tipo: '(index: number) => void', descricao: 'Mudança de foto.' },
  { nome: 'showCounter / showThumbnails', tipo: 'boolean', padrao: 'true', descricao: 'Exibe a contagem e a tira de fotos.' },
  { nome: 'loop', tipo: 'boolean', padrao: 'true', descricao: 'Permite ir da última à primeira imagem.' },
  { nome: 'closeLabel / previousLabel / nextLabel', tipo: 'string', descricao: 'Nomes dos controles de fechar e navegar.' },
  { nome: 'imageLabel', tipo: '(index: number) => string', descricao: 'Nome da posição anunciada.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Álbum do clube', nota: 'Use as setas, deslize pela foto ou escolha uma miniatura. Esc fecha o álbum.', render: Album },
  { titulo: 'Abertura controlada', nota: 'Começa na segunda imagem e para nos extremos.', render: Controlado },
];

export function Miniatura() {
  return (
    <div style={{ background: 'var(--lavini-code-surface)', padding: '.75rem', borderRadius: 'var(--lavini-radius-card)', color: 'var(--lavini-ink-on-plum)', textAlign: 'center' }}>
      <div style={{ display: 'flex', gap: '.8rem', alignItems: 'center' }}>
        <ChevronLeft size={18} />
        <img src="/fotos/home-city.webp" alt="" style={{ width: '11rem', borderRadius: 'var(--lavini-radius-photo)', border: '1px solid var(--lavini-ink-on-plum-soft)' }} />
        <ChevronRight size={18} />
      </div>
      <div className="lavini-lightbox-caption" style={{ fontSize: '1.3rem' }}>Ao cair da tarde</div>
      <div className="lavini-lightbox-strip" style={{ padding: '.2rem 0 0' }}>
        {['login-study', 'home-city', 'home-notebook'].map((name, index) => (
          <span key={name} className="lavini-lightbox-thumb" aria-current={index === 1 || undefined}
            style={{ width: '2.9rem', borderRadius: '.65rem', padding: '2px' }}>
            <img src={`/fotos/${name}.webp`} alt="" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Album() {
  return (
    <LaviniLightbox trigger={<LaviniButton data-abrir="click" icon={<Images />}>Ver álbum</LaviniButton>}
      items={[
        { src: '/fotos/login-study.webp', alt: 'Livros na janela florida', caption: 'Leitura à luz da manhã' },
        { src: '/fotos/home-notebook.webp', alt: 'Caderno em cima da mesa', caption: 'Notas à margem' },
        { src: '/fotos/home-city.webp', alt: 'Sol se pondo sobre a cidade', caption: 'Ao cair da tarde' },
      ]} />
  );
}

export function Controlado() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(1);
  return (
    <>
      <LaviniButton variant="secondary" icon={<Scan />} onClick={() => setOpen(true)} data-abrir="click">
        Abrir foto {index + 1}
      </LaviniButton>
      <LaviniLightbox open={open} onClose={() => setOpen(false)} index={index} onIndexChange={setIndex}
        loop={false} showThumbnails={false} items={[
          { src: '/fotos/login-study.webp', alt: 'A janela da sala de leitura' },
          { src: '/fotos/home-city.webp', alt: 'O bairro visto do alto' },
        ]} />
    </>
  );
}
