import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, Search, Users, PenLine } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniDialog } from '../dialog';
import { LaviniInput } from '../input';
import { LaviniNavigationMenu } from '../navigation-menu';
import { LaviniTopbar, LaviniTopbarBrand } from './topbar';

export const props: Prop[] = [
  { nome: 'start, center, end', tipo: 'ReactNode', descricao: 'Início, miolo e ponta da barra. O miolo também aceita children.' },
  { nome: 'title', tipo: 'ReactNode', descricao: 'Título em Cormorant após o início.' },
  { nome: 'layout', tipo: 'balanced | search | start', padrao: 'balanced', descricao: 'Centro alinhado ao eixo da página ou espaço restante para a busca e outros controles.' },
  { nome: 'mobileLayout', tipo: 'stack | inline | column', padrao: 'stack', descricao: 'Em pouco espaço, passa o centro para baixo, mantém a linha ou empilha as regiões.' },
  { nome: 'startAlign, centerAlign, endAlign', tipo: 'start | center | end | stretch', descricao: 'Distribuição horizontal de cada grupo.' },
  { nome: 'tone', tipo: 'glass | surface | plain', padrao: 'glass', descricao: 'Vidro, superfície ou fundo transparente.' },
  { nome: 'height', tipo: 'string | number', descricao: 'Altura mínima, respeitando a leitura dos conteúdos.' },
  { nome: 'bordered', tipo: 'boolean', descricao: 'Contorno, visível por padrão nas variantes com fundo.' },
  { nome: 'sticky', tipo: 'boolean', padrao: 'false', descricao: 'Acompanha o topo da região de rolagem.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Espaço entre os elementos.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Jornal da escola', largura: 'cheia', render: Jornal },
  { titulo: 'Pesquisa na biblioteca', largura: 'cheia', render: Biblioteca },
  { titulo: 'Barra compacta', largura: 'media', render: Oficina },
];

export function Miniatura() {
  return (
    <div style={{ width: 292 }}>
      <LaviniTopbar start={<LaviniTopbarBrand icon={<BookOpen />} subtitle="Jornal escolar">Ipê em flor</LaviniTopbarBrand>}
        center={<LaviniNavigationMenu items={[{ label: 'Início', href: '#inicio' }, { label: 'Artigos', href: '#artigos' }]} activeHref="#inicio" />}
        end={<LaviniButton variant="soft" shape="square" icon={<Users />} iconOnly aria-label="Equipe" />} />
    </div>
  );
}

export function Jornal() {
  return (
    <LaviniTopbar
      start={<LaviniTopbarBrand icon={<BookOpen />} subtitle="Jornal escolar">Ipê em flor</LaviniTopbarBrand>}
      center={<LaviniNavigationMenu size="lg" activeHref="#inicio" items={[
        { label: 'Início', href: '#inicio' }, { label: 'Artigos', href: '#artigos' },
        { label: 'Trabalhos escolares', href: '#trabalhos' },
      ]} />}
      end={
        <LaviniDialog title="Clube de leitura" description="Encontros às quartas, na biblioteca da escola."
          trigger={<LaviniButton variant="soft" shape="square" icon={<Users />} iconOnly aria-label="Equipe" />} />
      } />
  );
}

export function Biblioteca() {
  return (
    <LaviniTopbar layout="search" tone="surface" title="Biblioteca"
      center={<LaviniInput type="search" aria-label="Buscar obras" startIcon={<Search />}
        placeholder="Título ou autoria" clearable reserveMessage={false} />}
      end={<LaviniDialog title="Minhas leituras" description="Dois empréstimos com devolução em 15 de abril."
        trigger={<LaviniButton iconOnly variant="soft" shape="square" icon={<BookOpen />} aria-label="Minhas leituras" />} />} />
  );
}

export function Oficina() {
  return (
    <LaviniTopbar layout="start" density="compact" title="Oficina de escrita"
      end={<LaviniDialog title="Novo conto" trigger={<LaviniButton icon={<PenLine />} size="sm">Escrever</LaviniButton>}>
        <LaviniInput label="Título" reserveMessage={false} />
      </LaviniDialog>} />
  );
}
