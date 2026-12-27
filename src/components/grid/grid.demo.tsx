import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, Compass, Leaf, MapPin } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniIcon } from '../icon';
import { LaviniInput } from '../input';
import { LaviniText } from '../text';
import { LaviniGrid } from './grid';

export const props: Prop[] = [
  { nome: 'size, span', tipo: "LaviniResponsive<number | 'auto' | 'grow'>", descricao: 'Colunas ocupadas. Na linha flexível, auto acompanha o conteúdo e grow preenche a sobra.' },
  { nome: 'container', tipo: 'boolean', padrao: 'false', descricao: 'Organiza os filhos com as opções de LaviniGridContainer.' },
  { nome: 'columns', tipo: 'LaviniResponsive<number>', padrao: '12', descricao: 'Número de colunas em cada faixa de tela.' },
  { nome: 'gap, rowGap, columnGap', tipo: 'LaviniResponsive<LaviniSpace>', padrao: 'md', descricao: 'Espaçamento geral ou por eixo. Aceita xs, sm, md, lg, xl e medidas em CSS.' },
  { nome: 'row', tipo: 'boolean', padrao: 'false', descricao: 'Distribui os itens em uma linha com quebra.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Mural da feira de ciências', nota: 'As fotos ocupam oito colunas no computador e seis na tela estreita.', largura: 'media', render: Mural },
  { titulo: 'Busca no acervo', nota: 'O campo cresce entre a indicação de área e a ação.', largura: 'media', render: Busca },
];

export function Miniatura() {
  return (
    <LaviniGrid container columns={3} gap="sm" className="lavini-grid-mural" data-small>
      <LaviniGrid size={2}><img src="/fotos/home-city.webp" alt="Vista da cidade" /></LaviniGrid>
      <LaviniGrid className="lavini-grid-tile"><LaviniIcon size={31}><Compass /></LaviniIcon></LaviniGrid>
      <LaviniGrid className="lavini-grid-tile"><LaviniIcon size={31}><Leaf /></LaviniIcon></LaviniGrid>
      <LaviniGrid size={2}><img src="/fotos/login-study.webp" alt="Ramo de flores à janela" /></LaviniGrid>
    </LaviniGrid>
  );
}

export function Mural() {
  return (
    <LaviniGrid container columns={12} gap={{ base: 'sm', sm: 'md' }} className="lavini-grid-mural">
      <LaviniGrid size={{ base: 6, sm: 8 }}>
        <img src="/fotos/home-city.webp" alt="Bairro arborizado visto do alto" />
      </LaviniGrid>
      <LaviniGrid size={{ base: 6, sm: 4 }} className="lavini-grid-tile">
        <LaviniIcon size={36}><Compass /></LaviniIcon>
        <LaviniText as="h3" variant="title">Mapa do <em>bairro</em></LaviniText>
        <LaviniBadge variant="outline">Geografia</LaviniBadge>
      </LaviniGrid>
      <LaviniGrid size={{ base: 6, sm: 4 }} className="lavini-grid-tile">
        <LaviniIcon size={36}><Leaf /></LaviniIcon>
        <LaviniText as="h3" variant="title">Estudo das <em>flores</em></LaviniText>
        <LaviniBadge variant="outline">Botânica</LaviniBadge>
      </LaviniGrid>
      <LaviniGrid size={{ base: 6, sm: 8 }}>
        <img src="/fotos/login-study.webp" alt="Flores de jacarandá sobre a mesa" />
      </LaviniGrid>
    </LaviniGrid>
  );
}

export function Busca() {
  return (
    <LaviniGrid container row gap="sm" style={{ alignItems: 'center' }}>
      <LaviniGrid size="auto" className="lavini-grid-shelf"><LaviniBadge icon={<BookOpen />}>Acervo</LaviniBadge></LaviniGrid>
      <LaviniGrid size="grow" style={{ minWidth: '8.5rem' }}>
        <LaviniInput aria-label="Bairro" reserveMessage={false} startIcon={<MapPin />} placeholder="Bairro" />
      </LaviniGrid>
      <LaviniGrid size="auto"><LaviniButton>Buscar</LaviniButton></LaviniGrid>
    </LaviniGrid>
  );
}
