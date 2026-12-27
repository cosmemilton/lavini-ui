import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCard } from '../card';
import { LaviniText } from '../text';
import { LaviniLink } from './link';

export const props: Prop[] = [
  { nome: 'variant="plain"', tipo: 'plain', descricao: 'Âncora sem decoração, para títulos e regiões de navegação compostas.' },

  { nome: 'href', tipo: 'string', obrigatoria: true, descricao: 'Endereço de destino.' },
  { nome: 'variant', tipo: 'inline | standalone | subtle | card | button', padrao: 'inline', descricao: 'Apresentação do link.' },
  { nome: 'active', tipo: 'boolean', descricao: 'Sublinha e identifica a página atual.' },
  { nome: 'tone', tipo: 'LaviniLinkTone', padrao: 'default', descricao: 'Cor semântica do link.' },
  { nome: 'external', tipo: 'boolean', descricao: 'Mostra a seta diagonal e avisa leitores de tela. Automático em endereços web absolutos e target="_blank".' },
  { nome: 'externalLabel', tipo: 'string', descricao: 'Aviso para tecnologias assistivas.' },
  { nome: 'linkComponent', tipo: 'ElementType', descricao: 'Âncora da aplicação ou do roteador.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'No texto', largura: 'curta', render: NoTexto },
  { titulo: 'Navegação', largura: 'curta', render: Navegacao },
  { titulo: 'Cartão e botão', largura: 'curta', render: Destaques },
  { titulo: 'Âncora simples', largura: 'media', render: Simples },
];

export function Miniatura() {
  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 8 }}>
      <LaviniText variant="kicker">Clube de leitura</LaviniText>
      <LaviniLink href="/fotos/login-study.webp" variant="standalone">Conheça a biblioteca</LaviniLink>
      <LaviniLink href="/fotos/home-notebook.webp" target="_blank">Diário de leituras</LaviniLink>
    </div>
  );
}

export function NoTexto() {
  return (
    <LaviniText>
      O <LaviniLink href="/fotos/home-cat.webp">gato da escola</LaviniLink> está na capa do jornal.
      Veja também o <LaviniLink href="/fotos/gato-piscando-devagar.webp" target="_blank">ensaio fotográfico</LaviniLink>.
    </LaviniText>
  );
}

export function Navegacao() {
  return (
    <nav aria-label="Seções do jornal" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
      <LaviniLink href="#/c/link" variant="subtle" active>Início</LaviniLink>
      <LaviniLink href="/fotos/home-notebook.webp" variant="subtle">Artigos</LaviniLink>
      <LaviniLink href="/fotos/login-study.webp" variant="standalone">Acervo</LaviniLink>
    </nav>
  );
}

export function Destaques() {
  return (
    <div style={{ display: 'grid', gap: '1.4rem', justifyItems: 'start' }}>
      <LaviniLink href="/fotos/home-city.webp" variant="card">
        <LaviniCard image="/fotos/home-city.webp" layout="horizontal" title="As cores da cidade" interactive arrow />
      </LaviniLink>
      <LaviniLink href="/fotos/home-city.webp" variant="button" download>Baixar fotografia</LaviniLink>
    </div>
  );
}


export function Simples() {
  return <LaviniLink href="#simples" variant="plain" tone="inherit" external={false}>Voltar para o conteúdo</LaviniLink>;
}
