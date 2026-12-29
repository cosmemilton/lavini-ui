import type { Exemplo, Prop } from '@catalogo/tipos';
import { useState } from 'react';
import { BookOpen, FileText, GraduationCap, Leaf, NotebookPen, Sparkle, Users } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniDialog } from '../dialog';
import { LaviniCard } from '../card';
import { LaviniNavigationMenu } from '../navigation-menu';
import { LaviniSidebar } from '../sidebar';
import { LaviniText } from '../text';
import { LaviniTopbar, LaviniTopbarBrand } from '../topbar';
import { LaviniAppShell } from './app-shell';

export const props: Prop[] = [
  { nome: 'topbar, sidebar, footer', tipo: 'LaviniAppShellSlot', descricao: 'Conteúdos ou funções que recebem os controles da gaveta. Em um topo personalizado, inclua mobileMenuButton.' },
  { nome: 'height', tipo: 'string | number', padrao: '100dvh', descricao: 'Altura da aplicação. Informe ao usar em uma área contida.' },
  { nome: 'sidebarWidth, collapsedSidebarWidth', tipo: 'string | number', padrao: '19rem, 5.25rem', descricao: 'Larguras da lateral aberta e recolhida.' },
  { nome: 'mobileBreakpoint', tipo: 'number', padrao: '760', descricao: 'Largura disponível em pixels a partir da qual a lateral vira gaveta.' },
  { nome: 'mobileSidebarOpen, defaultMobileSidebarOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial da gaveta.' },
  { nome: 'onMobileSidebarOpenChange', tipo: '(open: boolean) => void', descricao: 'Avisa ao abrir ou fechar.' },
  { nome: 'mobileMenuLabel, mobileCloseLabel, skipLinkLabel', tipo: 'string', descricao: 'Nomes acessíveis dos controles e do atalho para pular a navegação.' },
  { nome: 'backdrop', tipo: 'aurora | grid | plain', padrao: 'aurora', descricao: 'Fundo com fitas, grade ou cor lisa.' },
  { nome: 'chrome', tipo: 'floating | flush', padrao: 'floating', descricao: 'Margens da moldura ou encaixe nas bordas.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Densidade da composição.' },
  { nome: 'contentPadding', tipo: 'none | sm | md | lg | number', padrao: 'md', descricao: 'Recuo do conteúdo.' },
  { nome: 'contentId, contentKey', tipo: 'string', descricao: 'Destino do atalho e chave para reiniciar a rolagem ao trocar de página.' },
  { nome: 'contentClassName, mainClassName', tipo: 'string', descricao: 'Classes do conteúdo e da área rolável.' },
];

const grupos = [
  { id: 'artigos', label: 'Artigos', icon: <FileText />, items: [
    { label: 'Curiosidades', href: '#curiosidades', icon: <Sparkle /> },
    { label: 'Horta escolar', href: '#horta', icon: <Leaf /> },
  ] },
  { id: 'trabalhos', label: 'Trabalhos escolares', icon: <GraduationCap />, items: [
    { label: 'Ciências', href: '#ciencias' }, { label: 'História', href: '#historia' },
  ] },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Página do jornal', largura: 'cheia', render: Jornal },
  { titulo: 'Redação em espaço reduzido', nota: 'A gaveta acompanha a largura da bancada.', largura: 'media', render: Redacao },
];

function Equipe() {
  return <LaviniDialog title="Clube de leitura" description="A próxima reunião será na sexta, às 16h."
    trigger={<LaviniButton iconOnly shape="square" variant="soft" icon={<Users />} aria-label="Equipe" />} />;
}

export function Miniatura() {
  return (
    <div style={{ width: 300, borderRadius: 'var(--lavini-radius-card)', overflow: 'hidden' }}>
      <LaviniAppShell height={188} density="compact" contentPadding="sm"
        topbar={() => <LaviniTopbar start={<LaviniTopbarBrand icon={<BookOpen />}>Ipê em flor</LaviniTopbarBrand>} end={<Equipe />} />}
        footer="Clube de leitura">
        <LaviniText variant="kicker" style={{ marginTop: '.55rem' }}>Jornal da escola</LaviniText>
        <LaviniText variant="title" size="sm">Nosso <em>herbário</em></LaviniText>
      </LaviniAppShell>
    </div>
  );
}

export function Jornal() {
  const marca = <LaviniTopbarBrand icon={<BookOpen />} subtitle="Jornal escolar">Ipê em flor</LaviniTopbarBrand>;
  return (
    <LaviniAppShell height="clamp(35rem, 51rem - 21vw, 46rem)" sidebarWidth="21.5rem"
      topbar={({ mobileMenuButton, mobile }) => (
        <LaviniTopbar
          start={<>{mobile && <span data-abrir="click">{mobileMenuButton}</span>}{marca}</>}
          center={!mobile ? <LaviniNavigationMenu size="lg" activeHref="#inicio" items={[
            { label: 'Início', href: '#inicio' }, { label: 'Artigos', href: '#artigos' }, { label: 'Trabalhos escolares', href: '#trabalhos' },
          ]} /> : undefined}
          end={<Equipe />} />
      )}
      sidebar={<LaviniSidebar standalone autoCollapse={false} groups={grupos} activePathname="#curiosidades"
        brand={{ title: 'Categorias', icon: <NotebookPen /> }} />}
      footer={({ mobile }) => <>{!mobile && marca}<a href="#inicio">Início</a><a href="#artigos">Artigos</a><a href="#trabalhos">Trabalhos escolares</a></>}>
      <div style={{ display: 'grid', gap: '1rem' }}>
        <LaviniText variant="kicker">Publicações recentes</LaviniText>
        <LaviniCard layout="horizontal" image="/fotos/home-cat.webp" title="O sono dos gatos"
          description="O que o ronronar revela sobre o descanso dos felinos." />
        <LaviniCard layout="horizontal" image="/fotos/home-notebook.webp" title="Caderno de campo"
          description="Registros da nossa primeira visita ao jardim botânico." />
      </div>
    </LaviniAppShell>
  );
}

export function Redacao() {
  const [open, setOpen] = useState(false);
  return (
    <LaviniAppShell height={390} backdrop="grid" mobileSidebarOpen={open} onMobileSidebarOpenChange={setOpen}
      topbar={({ mobileMenuButton }) => <LaviniTopbar start={<span data-abrir="click">{mobileMenuButton}</span>} title="Redação" end={<Equipe />} />}
      sidebar={<LaviniSidebar standalone tone="neutral" groups={grupos} autoCollapse={false}
        brand={{ title: 'Edições' }} activePathname="#horta" />}>
      <LaviniCard layout="cover" image="/fotos/home-city.webp" title="O bairro que a gente vê" description="Geografia" />
    </LaviniAppShell>
  );
}
