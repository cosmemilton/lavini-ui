import { LaviniGridContainer } from '../grid-container';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, GraduationCap } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniText } from '../text';
import { LaviniCard } from './card';

export const props: Prop[] = [
  { nome: 'density', tipo: 'LaviniDensity', descricao: 'Densidade local; herda do tema quando omitida.' },
  { nome: 'appearance', tipo: 'default | gallery', padrao: 'default', descricao: 'Cartões de galeria mantêm a altura e a estrutura visual uniformes.' },
  { nome: 'mediaHeight / descriptionLines', tipo: 'CSS height / number', descricao: 'Altura da mídia e limite de linhas da descrição.' },

  { nome: 'layout', tipo: 'vertical | horizontal | cover | deep', padrao: 'vertical', descricao: 'Organização do conteúdo e da foto.' },
  { nome: 'image', tipo: 'string', descricao: 'Endereço da foto. Use imageAlt quando ela acrescentar informação.' },
  { nome: 'imageAlt', tipo: 'string', descricao: 'Descrição da imagem.' },
  { nome: 'badges', tipo: 'ReactNode', descricao: 'Etiquetas que antecedem o título.' },
  { nome: 'title', tipo: 'ReactNode', descricao: 'Título em Cormorant.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Resumo abaixo do título.' },
  { nome: 'arrow', tipo: 'boolean', descricao: 'Acrescenta o círculo com seta junto ao texto.' },
  { nome: 'interactive', tipo: 'boolean', descricao: 'Realça o cartão com o ponteiro e o foco. Forneça um controle acessível.' },
  { nome: 'variant', tipo: 'surface | soft | outline | ghost | solid | gradient', padrao: 'surface', descricao: 'Acabamento da superfície.' },
  { nome: 'tone', tipo: 'LaviniCardTone', descricao: 'Tom das variantes sólida e em degradê.' },
  { nome: 'pattern', tipo: 'none | orbits | connections | bricks | puzzle', padrao: 'none', descricao: 'Textura de fundo.' },
  { nome: 'header, footer, cover, aside', tipo: 'ReactNode', descricao: 'Cabeçalho, rodapé, mídia e bloco lateral.' },
  { nome: 'bodyPadding', tipo: 'CSSProperties[padding]', descricao: 'Recuo do corpo.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Artigo', largura: 'curta', render: Artigo },
  { titulo: 'Publicações recentes', largura: 'media', render: Lista },
  { titulo: 'Capa', largura: 'media', render: Capa },
  { titulo: 'Resumo com fita', largura: 'media', render: Resumo },
  { titulo: 'Meta do trimestre', largura: 'media', render: Meta },
  { titulo: 'Galeria uniforme', largura: 'media', render: Galeria },
];

export function Miniatura() {
  return (
    <div style={{ width: 292 }}>
      <LaviniCard layout="horizontal" image="/fotos/home-cat.webp"
        badges={<LaviniBadge>Curiosidades</LaviniBadge>}
        title="Vida de gato" arrow />
    </div>
  );
}

export function Artigo() {
  return (
    <LaviniCard image="/fotos/login-study.webp"
      badges={<LaviniBadge>Clube de leitura</LaviniBadge>}
      title={<a href="/fotos/login-study.webp">Um canto para <em>ler</em></a>}
      description="Junto à janela, uma mesa, uma pilha de livros e um tempo só nosso."
      interactive arrow />
  );
}

export function Lista() {
  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <LaviniCard layout="horizontal" image="/fotos/home-cat.webp"
        badges={<><LaviniBadge>Artigo</LaviniBadge><LaviniBadge variant="outline">Gatos</LaviniBadge></>}
        title={<a href="/fotos/home-cat.webp">Curiosidades sobre gatos</a>}
        description="Por que o gato amassa a manta, pisca devagar e escolhe o sofá para arranhar?"
        interactive arrow />
      <LaviniCard layout="horizontal" image="/fotos/home-notebook.webp"
        badges={<><LaviniBadge>Trabalho escolar</LaviniBadge><LaviniBadge variant="outline">Sociologia</LaviniBadge></>}
        title={<a href="/fotos/home-city.webp">Dois bairros, uma cidade</a>}
        description="Renda, moradia e transporte no caminho entre a escola e os bairros da cidade."
        interactive arrow />
    </div>
  );
}

export function Capa() {
  return (
    <LaviniCard layout="cover" image="/fotos/home-city.webp"
      badges={<LaviniBadge icon={<GraduationCap />}>Trabalho em destaque</LaviniBadge>}
      title={<a href="/fotos/home-city.webp">Para além da janela da escola</a>} interactive>
      <span>Geografia</span>
    </LaviniCard>
  );
}

export function Resumo() {
  return (
    <LaviniCard layout="deep" title="O clube de leitura"
      description="Contos do mês em uma edição especial do jornal da escola."
      header={<LaviniText variant="kicker" tone="onPlum">Edição de abril</LaviniText>}
      aside={<BookOpen size={56} strokeWidth={1.25} aria-hidden />} />
  );
}

export function Meta() {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <LaviniCard variant="soft" title="Horta da escola"
        description="Colheita de ervas aromáticas para a feira de ciências."
        aside={<LaviniText family="heading" size="lg" tone="plum">18 de 24</LaviniText>}
        footer={<LaviniBadge tone="success" dot>Em cultivo</LaviniBadge>} />
      <LaviniCard variant="gradient" tone="success"
        title="Mudas do viveiro" description="36 novas mudas prontas para o plantio." />
    </div>
  );
}


export function Galeria() {
  return <LaviniGridContainer columns={2} gap="md">
    <LaviniCard appearance="gallery" mediaHeight={148} image="/fotos/home-cat.webp" title="Vida de gato" descriptionLines={2} description="O cotidiano de um gato curioso." />
    <LaviniCard appearance="gallery" mediaHeight={148} image="/fotos/home-notebook.webp" title="Caderno" descriptionLines={2} description="Ideias e anotações organizadas." />
  </LaviniGridContainer>;
}
