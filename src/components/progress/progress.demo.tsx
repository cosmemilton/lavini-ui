import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniProgress } from './progress';

export const props: Prop[] = [
  { nome: 'value', tipo: 'number | null', descricao: 'Valor atual. Sem valor, a duração fica indeterminada.' },
  { nome: 'min / max', tipo: 'number', padrao: '0 / 100', descricao: 'Início e fim do intervalo.' },
  { nome: 'label', tipo: 'string', padrao: 'Progresso', descricao: 'Nome acessível do indicador.' },
  { nome: 'srOnlyLabel', tipo: 'boolean', descricao: 'Oculta o rótulo visualmente.' },
  { nome: 'showValue', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o percentual.' },
  { nome: 'valueFormat', tipo: '(context: LaviniProgressValueContext) => ReactNode', descricao: 'Recebe value, min, max, fraction e percent.' },
  { nome: 'barThickness', tipo: "'xs' | 'sm' | 'md' | 'lg' | number", descricao: 'Altura de 4, 8, 12 ou 16 px ou medida exata em pixels.' },
  { nome: 'tone', tipo: "'primary' | 'inherit'", padrao: "'primary'", descricao: 'Usa ameixa ou acompanha a cor local.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Meta do clube', largura: 'media', render: Meta },
  { titulo: 'Tempo de espera em aberto', largura: 'media', render: Espera },
  { titulo: 'Sobre ameixa', largura: 'media', render: Revisao },
];

export function Meta() {
  const [books, setBooks] = useState(7);
  return (
    <div style={{ display: 'grid', gap: '1.25rem', width: '100%', justifyItems: 'start' }}>
      <LaviniProgress label="Livros lidos" value={books} max={12} showValue
        valueFormat={({ value, max }) => `${value} de ${max}`} />
      <LaviniButton variant="secondary" size="sm" onClick={() => setBooks(books === 12 ? 0 : books + 1)}>
        {books === 12 ? 'Nova meta' : 'Concluir livro'}
      </LaviniButton>
    </div>
  );
}

export function Espera() {
  return <LaviniProgress label="Preparando a próxima edição…" barThickness="xs" />;
}

export function Revisao() {
  return (
    <div style={{ boxSizing: 'border-box', background: 'var(--lavini-deep)', color: 'var(--lavini-ink-on-plum)', padding: '1.5rem',
      borderRadius: 'var(--lavini-radius-card)', width: '100%' }}>
      <LaviniProgress label="Textos revisados" value={78} showValue tone="inherit" barThickness={6} />
    </div>
  );
}

export function Miniatura() {
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '17rem' }}>
      <LaviniProgress label="Meta de leitura" value={65} showValue />
      <LaviniProgress label="Carregando o livro…" barThickness="xs" />
    </div>
  );
}
