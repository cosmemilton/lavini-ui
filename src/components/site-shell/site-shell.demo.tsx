import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniSiteShell, LaviniSiteBrand, LaviniSiteHeader, LaviniSiteFooter, LaviniSiteRegion } from './site-shell';
import { LaviniText } from '../text';
import { LaviniBlossom } from '../icon';

export const props: Prop[] = [
  { nome: 'header / footer', tipo: 'ReactNode', descricao: 'Regiões opcionais. Use LaviniSiteHeader e LaviniSiteFooter ou outros componentes.' },
  { nome: 'backdrop', tipo: 'waves | gradient | none', padrao: 'waves', descricao: 'Fundo reutilizável com ondas, gradiente ou sem decoração.' },
  { nome: 'decoration', tipo: 'ReactNode', descricao: 'Imagem ou arte decorativa da aplicação, inacessível ao leitor de tela.' },
  { nome: 'contentWidth', tipo: 'string', padrao: '75rem', descricao: 'Largura máxima compartilhada com LaviniSiteRegion.' },
  { nome: 'mainAs / skipLink', tipo: 'main | section | div / boolean', descricao: 'Para incorporar em uma página existente, use section ou div e desative o atalho.' },
  { nome: 'contentId / skipLabel', tipo: 'string', descricao: 'Identificador e texto do atalho para o conteúdo.' },
];
export const exemplos: Exemplo[] = [{ titulo: 'Site editorial', largura: 'cheia', render: Editorial }];
export function Editorial() {
  const links = [{ href: '#inicio-exemplo', label: 'Início' }, { href: '#colecao-exemplo', label: 'Coleção' }];
  const brand = <LaviniSiteBrand href="#inicio-exemplo" name="Estúdio" subtitle="Coleção" icon={<LaviniBlossom size="1.9rem" />} />;
  return <LaviniSiteShell mainAs="section" contentId="site-demo-content" skipLink={false} contentWidth="64rem" style={{ minHeight: '26rem' }}
    header={<LaviniSiteHeader brand={brand} links={links} activeHref="#inicio-exemplo" />}
    footer={<LaviniSiteFooter brand={brand} links={links} />}>
    <LaviniSiteRegion id="inicio-exemplo" marginBlock="1.5rem .6rem"><LaviniText as="h2" variant="title" size="lg" spacing="tight">Objetos de amanhã.</LaviniText></LaviniSiteRegion>
    <LaviniSiteRegion id="colecao-exemplo" marginBlock="0 1.5rem"><LaviniText tone="soft">Uma coleção feita para o cotidiano.</LaviniText></LaviniSiteRegion>
  </LaviniSiteShell>;
}
export function Miniatura() {
  const brand = <LaviniSiteBrand href="#demo" name="Estúdio" icon={<LaviniBlossom />} />;
  return <LaviniSiteShell mainAs="div" skipLink={false}
    style={{ maxWidth: 300, minHeight: 188, borderRadius: 'var(--lavini-radius-card)', overflow: 'hidden' }}
    header={<LaviniSiteHeader brand={brand} />}
    footer={<LaviniSiteFooter brand={<LaviniText tone="inherit" size="sm">Coleção editorial</LaviniText>} />}>
    <LaviniSiteRegion marginBlock=".55rem .5rem">
      <LaviniText variant="title" size="sm" spacing="tight" as="h2">Bem-vindo.</LaviniText>
      <LaviniText size="xs" tone="soft">Objetos de amanhã.</LaviniText>
    </LaviniSiteRegion>
  </LaviniSiteShell>;
}
