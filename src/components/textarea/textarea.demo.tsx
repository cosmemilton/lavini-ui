import { useState } from 'react';
import { Feather, Leaf, RotateCcw, Trash2 } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniTextarea } from './textarea';

export const props: Prop[] = [
  { nome: 'label / labelHint', tipo: 'ReactNode', descricao: 'Rótulo associado e indicação complementar.' },
  { nome: 'helperText / error', tipo: 'ReactNode', descricao: 'Orientação ou erro associado ao texto.' },
  { nome: 'success', tipo: 'boolean', descricao: 'Mostra um visto no rodapé.' },
  { nome: 'rows / autoGrow', tipo: 'number / boolean', padrao: '3 / true', descricao: 'Altura inicial e crescimento com o conteúdo.' },
  { nome: 'counter / maxLength', tipo: 'boolean / number', descricao: 'Mostra a contagem e o limite nativo, quando definido.' },
  { nome: 'counterLabel', tipo: '(count: number, max?: number) => string', descricao: 'Descrição acessível do contador.' },
  { nome: 'startIcon / endIcon', tipo: 'ReactNode', descricao: 'Adornos no início do texto e no rodapé.' },
  { nome: 'startButton / endButton', tipo: 'ReactNode', descricao: 'Ações no rodapé.' },
  { nome: 'density', tipo: "'comfortable' | 'compact' | 'dense'", descricao: 'Densidade do campo.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Caderno de campo', largura: 'curta', render: Caderno },
  { titulo: 'Anotação com ações', largura: 'curta', render: Anotacao },
  { titulo: 'Revisão do resumo', largura: 'curta', render: Revisao },
];

export function Miniatura() {
  return (
    <div style={{ width: 280 }}>
      <LaviniTextarea aria-label="Diário da horta" rows={2} maxLength={180} startIcon={<Feather />}
        defaultValue="Hoje nasceu a primeira folha de manjericão." reserveMessage={false} />
    </div>
  );
}

export function Caderno() {
  return (
    <LaviniTextarea label="Descrição da espécie" name="descricao" startIcon={<Leaf />} maxLength={260}
      placeholder="Observe a forma e a cor das folhas…" required
      helperText="O espaço cresce à medida que você escreve." />
  );
}

export function Anotacao() {
  const original = 'No fim da tarde, as folhas da dormideira começaram a se fechar.';
  const [text, setText] = useState(original);
  return (
    <LaviniTextarea label="Diário da horta" name="diario" value={text} maxLength={180} rows={2}
      onChange={event => setText(event.target.value)}
      startButton={<LaviniButton icon={<RotateCcw />} size="sm" variant="ghost"
        onClick={() => setText(original)}>Restaurar</LaviniButton>}
      endButton={<LaviniButton iconOnly icon={<Trash2 />} size="sm" variant="soft"
        disabled={!text} aria-label="Limpar anotação" onClick={() => setText('')} />} />
  );
}

export function Revisao() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <LaviniTextarea label="Resumo" name="resumo" rows={2} defaultValue="Cultivo de ervas."
        error="Descreva também os resultados do cultivo." required density="compact" maxLength={120} />
      <LaviniTextarea label="Legenda aprovada" rows={2} readOnly success maxLength={90}
        defaultValue="Manjericão na segunda semana de cultivo." />
    </div>
  );
}
