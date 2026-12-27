import { useState } from 'react';
import { Mail, Search } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniInputGroup } from './input-group';

export const props: Prop[] = [
  { nome: 'prefix / suffix', tipo: 'ReactNode', descricao: 'Ícone, domínio ou unidade fixa. O formulário envia só o valor editável.' },
  { nome: 'startButton / endButton', tipo: 'ReactNode', descricao: 'Ações embutidas nas extremidades.' },
  { nome: 'label / helperText / error', tipo: 'ReactNode', descricao: 'Rótulo, orientação e erro do LaviniInput. Inclua a unidade no rótulo.' },
  { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura do conjunto.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Verba da feira', largura: 'curta', render: Verba },
  { titulo: 'Busca com ação embutida', largura: 'curta', render: Busca },
  { titulo: 'Domínio da escola', largura: 'curta', render: Dominio },
];

export function Miniatura() {
  return (
    <LaviniInputGroup width={288} aria-label="Busca no acervo" prefix={<Search />} placeholder="No acervo"
      endButton={<LaviniButton size="sm">Buscar</LaviniButton>} reserveMessage={false} />
  );
}

export function Verba() {
  return (
    <LaviniInputGroup name="custo" label="Custo por muda em reais" prefix="R$" suffix="/ muda"
      inputMode="decimal" defaultValue="12,50" required helperText="Inclua o valor do vaso." />
  );
}

export function Busca() {
  const [query, setQuery] = useState('');
  const titles = ['As flores do ipê', 'Sementes do pátio', 'O tempo do ipê'];
  const matches = titles.filter(title => title.toLowerCase().includes(query));
  return (
    <form onSubmit={event => {
      event.preventDefault();
      setQuery(String(new FormData(event.currentTarget).get('termo')).trim().toLowerCase());
    }}>
      <LaviniInputGroup prefix={<Search />} type="search" name="termo" size="lg"
        aria-label="Buscar no herbário" placeholder="No herbário" defaultValue="ipê"
        endButton={<LaviniButton type="submit" size="lg">Buscar</LaviniButton>}
        helperText={query && (matches.join(' · ') || 'Nenhum título encontrado.')} />
    </form>
  );
}

export function Dominio() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <LaviniInputGroup label="E-mail da redação" startIcon={<Mail />} suffix="@escola.edu.br"
        name="redacao" defaultValue="jornal" disabled reserveMessage={false} />
      <LaviniInputGroup label="Novo endereço" suffix="@escola.edu.br" name="novo"
        defaultValue="clube de leitura" error="Use letras e pontos, sem espaços." />
    </div>
  );
}
