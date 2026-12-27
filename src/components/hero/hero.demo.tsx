import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniHero, LaviniFeatureCard } from './hero';
import { LaviniLink } from '../link';
import { LaviniText } from '../text';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título principal da seção.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Texto introdutório.' },
  { nome: 'actions', tipo: 'ReactNode', descricao: 'Ações, busca ou outros controles.' },
  { nome: 'aside', tipo: 'ReactNode', descricao: 'Área opcional ao lado; empilha em telas estreitas.' },
];
export const exemplos: Exemplo[] = [{ titulo: 'Apresentação com destaque', largura: 'cheia', render: Apresentacao }];
export function Apresentacao() {
  return <LaviniHero title={<>Objetos para <em>viver</em>.</>} description="Uma coleção para tornar o cotidiano mais bonito."
    actions={<LaviniLink href="#colecao" variant="standalone">Conhecer coleção</LaviniLink>}
    aside={<LaviniFeatureCard id="colecao" title="Coleção" label="Em destaque" description="Design e natureza"
      image="/fotos/home-city.webp" href="#colecao" preview={<LaviniText tone="onPlum">Conheça o catálogo</LaviniText>} />} />;
}
export function Miniatura() {
  return <LaviniHero title="Novas ideias" description="Um espaço para criar." />;
}
