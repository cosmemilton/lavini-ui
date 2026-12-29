import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { Search } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniCard } from '../card';
import { LaviniInput } from '../input';
import { LaviniPageHeader } from '../page-header';
import { LaviniSectionHeader } from '../section-header';
import { LaviniText } from '../text';
import { useLaviniTheme } from '../theme-provider';
import { LaviniToolbar, LaviniToolbarGroup } from '../toolbar';
import { LaviniPage } from './page';

const artigos = [
  { tema: 'Curiosidades', titulo: 'Vida de gato', foto: 'home-cat', resumo: 'O que significa aquele piscar de olhos demorado?' },
  { tema: 'Leitura', titulo: 'À beira da janela', foto: 'login-study', resumo: 'Um livro e um canto só nosso para ler depois da aula.' },
  { tema: 'Curiosidades', titulo: 'De cima do morro', foto: 'home-city', resumo: 'Como muda o caminho da escola quando a gente vê o bairro do alto?' },
];

/** A foto acompanha o tema: sol no claro, lâmpadas acesas no escuro. */
function Escola() {
  const hora = useLaviniTheme().resolvedTheme === 'dark' ? 'noite' : 'dia';
  return <img alt="" className="lavini-page-example-school" src={`/fotos/casa-${hora}.webp`} />;
}

export const props: Prop[] = [
  { nome: 'as', tipo: 'main | article | section | div', padrao: 'main', descricao: 'Use uma única região principal por documento.' },
  { nome: 'maxWidth', tipo: 'LaviniResponsive<LaviniMaxWidth>', padrao: 'xl', descricao: 'Limite da coluna central, de sm a xl ou medida CSS.' },
  { nome: 'fullWidth', tipo: 'boolean', descricao: 'Estende a coluna por toda a largura disponível.' },
  { nome: 'gap', tipo: 'LaviniResponsive<LaviniSpace>', descricao: 'Espaço entre blocos, de lg a xl por padrão.' },
  { nome: 'padding', tipo: 'LaviniResponsive<LaviniSpace>', descricao: 'Recuo de md a xl por padrão. Aceita números em pixels e medidas CSS.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Densidade dos elementos da página.' },
  { nome: 'ribbons', tipo: 'boolean', padrao: 'true', descricao: 'Ondas translúcidas sobre o fundo.' },
  { nome: 'scrollable', tipo: 'boolean', descricao: 'Habilita rolagem e foco pelo teclado. Defina a altura da área.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Página de artigos', largura: 'cheia', render: Artigos },
  { titulo: 'Coluna com rolagem', largura: 'media', render: Acervo },
];

export function Miniatura() {
  return (
    <LaviniPage as="div" className="lavini-page-example lavini-page-example-mini" gap="sm" padding="md">
      <Escola />
      <LaviniText as="h2" variant="title" size="lg">Artigos</LaviniText>
      <LaviniCard layout="horizontal" image="/fotos/home-cat.webp" title="Vida de gato" />
    </LaviniPage>
  );
}

export function Artigos() {
  const [tema, escolher] = useState('Todos');
  const [busca, buscar] = useState('');
  const lista = artigos.filter(a => (tema === 'Todos' || a.tema === tema)
    && a.titulo.toLocaleLowerCase('pt-BR').includes(busca.trim().toLocaleLowerCase('pt-BR')));
  return (
    <LaviniPage as="section" className="lavini-page-example" fullWidth>
      <Escola />
      <LaviniPageHeader title="Artigos" description="Curiosidades e leituras da turma." />
      <LaviniToolbar inset={false}>
        <LaviniToolbarGroup role="group" aria-label="Assunto">
          {['Todos', 'Curiosidades', 'Leitura'].map(item =>
            <LaviniButton key={item} size="sm" variant="secondary" active={tema === item}
              onClick={() => escolher(item)}>{item}</LaviniButton>)}
        </LaviniToolbarGroup>
        <div className="lavini-page-example-search">
          <LaviniInput aria-label="Buscar artigos" startIcon={<Search />} reserveMessage={false}
            placeholder="Buscar artigos" clearable value={busca} onChange={event => buscar(event.target.value)} />
        </div>
      </LaviniToolbar>
      <div className="lavini-page-example-results" aria-live="polite">
        {lista.map(a => <LaviniCard key={a.foto} image={'/fotos/' + a.foto + '.webp'}
          badges={<LaviniBadge>{a.tema}</LaviniBadge>} title={a.titulo} description={a.resumo} />)}
        {!lista.length && <LaviniText>Nenhum artigo encontrado. Tente outro assunto ou título.</LaviniText>}
      </div>
    </LaviniPage>
  );
}

export function Acervo() {
  return (
    <LaviniPage as="section" aria-label="Seleção de leitura" className="lavini-page-example" maxWidth="sm"
      padding="lg" gap="md" scrollable style={{ height: 275 }} density="compact" ribbons={false}>
      <LaviniSectionHeader title="Para ler depois" />
      {artigos.map(a => <LaviniCard layout="horizontal" key={a.foto} image={'/fotos/' + a.foto + '.webp'}
        badges={<LaviniBadge>{a.tema}</LaviniBadge>} title={a.titulo} />)}
    </LaviniPage>
  );
}
