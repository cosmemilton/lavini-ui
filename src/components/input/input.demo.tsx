import { useState } from 'react';
import { LockKeyhole, Mail, Search } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniInput } from './input';

export const props: Prop[] = [
  { nome: 'appearance', tipo: 'default | floating', padrao: 'default', descricao: 'Campo elevado com área ampla e botão embutido, indicado para buscas.' },

  { nome: 'label / labelHint', tipo: 'ReactNode', descricao: 'Rótulo e dica do LaviniField.' },
  { nome: 'error / helperText', tipo: 'ReactNode', descricao: 'Erro ou orientação sob o controle.' },
  { nome: 'success', tipo: 'boolean', descricao: 'Exibe marca de sucesso e realça o texto de apoio.' },
  { nome: 'startIcon / endIcon', tipo: 'ReactNode', descricao: 'Ícones decorativos alinhados ao texto.' },
  { nome: 'startButton / endButton', tipo: 'ReactNode', descricao: 'Ações auxiliares nas pontas.' },
  { nome: 'numeric', tipo: "boolean | 'integer' | 'decimal'", descricao: 'Número com passos nativos e controles de ajuste.' },
  { nome: 'clearable / clearLabel', tipo: 'boolean / string', descricao: 'Adiciona a ação de limpar e define seu nome.' },
  { nome: 'onClear', tipo: '() => void', descricao: 'Avisa após a limpeza.' },
  { nome: 'width', tipo: 'string | number', descricao: 'Largura da composição.' },
  { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura do campo.' },
  { nome: 'density', tipo: "'comfortable' | 'compact' | 'dense'", descricao: 'Densidade local.' },
  { nome: 'reserveMessage', tipo: 'boolean | 1 | 2', padrao: 'true', descricao: 'true ou 1 reserva uma linha; 2 reserva duas; false não reserva. Erros de validação exibem até duas linhas.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Acesso ao jornal', largura: 'curta', render: Acesso },
  { titulo: 'Contagem de exemplares', largura: 'curta', render: Contagem },
  { titulo: 'Busca com ação embutida', largura: 'curta', render: Busca },
  { titulo: 'Retorno e densidade compacta', largura: 'curta', render: Retorno },
  { titulo: 'Busca elevada', largura: 'media', render: BuscaElevada },
];

export function Miniatura() {
  return (
    <div style={{ display: 'grid', width: 278, gap: 12 }}>
      <LaviniInput type="email" aria-label="E-mail" placeholder="E-mail" startIcon={<Mail />} reserveMessage={false} />
      <LaviniInput type="password" aria-label="Senha" placeholder="Senha" startIcon={<LockKeyhole />} reserveMessage={false} />
    </div>
  );
}

export function Acesso() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <LaviniInput label="E-mail" type="email" startIcon={<Mail />} autoComplete="email"
        defaultValue="jornal@escola.edu.br" clearable reserveMessage={false} />
      <LaviniInput label="Senha" type="password" placeholder="Sua senha" autoComplete="current-password"
        startIcon={<LockKeyhole />} reserveMessage={false} />
    </div>
  );
}

export function Contagem() {
  const [count, setCount] = useState('24');
  return (
    <LaviniInput label="Exemplares" labelHint="por turma" numeric="integer" min={1} max={60}
      value={count} onChange={event => setCount(event.target.value)}
      helperText="Escolha de 1 a 60 exemplares." />
  );
}

export function Busca() {
  return (
    <LaviniInput type="search" size="lg" startIcon={<Search />} placeholder="Buscar matérias"
      aria-label="Buscar matérias" endButton={<LaviniButton>Buscar</LaviniButton>} reserveMessage={false} />
  );
}

export function Retorno() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <LaviniInput density="compact" label="Título" error="Escolha um título para a matéria." required />
      <LaviniInput density="compact" label="Seção" success defaultValue="Ciências" helperText="Seção disponível." />
      <LaviniInput density="compact" label="Edição" disabled defaultValue="Outubro" reserveMessage={false} />
    </div>
  );
}


export function BuscaElevada() {
  return <LaviniInput type="search" aria-label="Buscar livros" placeholder="Buscar livros" appearance="floating" size="lg" reserveMessage={false}
    endButton={<LaviniButton size="lg" type="button">Buscar</LaviniButton>} />;
}
