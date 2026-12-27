import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniCard } from '../card';
import { LaviniText } from '../text';
import { LaviniSkeleton } from './skeleton';

export const props: Prop[] = [
  { nome: 'variant', tipo: 'text | photo | circle | card', padrao: 'text', descricao: 'Silhueta do conteúdo esperado.' },
  { nome: 'lines', tipo: 'number', padrao: '1', descricao: 'Quantidade de linhas de texto, entre 1 e 20.' },
  { nome: 'width, height', tipo: 'number | string', descricao: 'Medidas em pixels ou CSS. No texto, a altura se aplica a cada linha.' },
  { nome: 'animated', tipo: 'boolean', padrao: 'true', descricao: 'Move a luz sobre as silhuetas de acordo com a preferência de movimento.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Primeira leitura pronta, próxima a caminho', largura: 'media', render: Publicacoes },
  { titulo: 'Foto e descrição', largura: 'curta', render: Foto },
  { titulo: 'Assinatura sem movimento', largura: 'curta', render: Assinatura },
];

export function Miniatura() {
  return <LaviniSkeleton variant="card" width={292} />;
}

export function Publicacoes() {
  return (
    <section style={{ display: 'grid', gap: '1.25rem' }}>
      <LaviniText as="h3" variant="kicker">Publicações recentes</LaviniText>
      <LaviniCard layout="horizontal" image="/fotos/home-cat.webp" title="A soneca dos gatos"
        badges={<LaviniBadge>Curiosidades</LaviniBadge>} arrow />
      <span role="status" className="lavini-sr-only">Carregando a próxima publicação.</span>
      <LaviniSkeleton variant="card" />
    </section>
  );
}

export function Foto() {
  return (
    <LaviniCard>
      <span role="status" className="lavini-sr-only">Carregando a ficha do herbário.</span>
      <div style={{ display: 'grid', gap: 'var(--lavini-gap)' }}>
        <LaviniText variant="kicker">Herbário da escola</LaviniText>
        <LaviniSkeleton variant="photo" />
        <LaviniSkeleton width="65%" height="1.5rem" />
        <LaviniSkeleton lines={3} />
      </div>
    </LaviniCard>
  );
}

export function Assinatura() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', alignItems: 'center', gap: 'var(--lavini-gap)' }}>
      <span role="status" className="lavini-sr-only">Carregando a assinatura da reportagem.</span>
      <LaviniSkeleton variant="circle" width={52} animated={false} />
      <LaviniSkeleton lines={2} width="85%" animated={false} />
    </div>
  );
}
