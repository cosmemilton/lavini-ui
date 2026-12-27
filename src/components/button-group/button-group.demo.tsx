import { useState } from 'react';
import { AlignCenter, AlignLeft, AlignRight, Columns2, Grid2x2, List, Redo2, Undo2 } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniButtonGroup } from './button-group';

export const props: Prop[] = [
  { nome: 'orientation', tipo: 'horizontal | vertical', padrao: 'horizontal', descricao: 'Eixo da cápsula e direção dos fios.' },
  { nome: 'fullWidth', tipo: 'boolean', descricao: 'Ocupa a largura disponível e divide o espaço entre as ações.' },
  { nome: 'gap', tipo: 'number | string', padrao: '0', descricao: 'Distância adicional entre controles, em pixels ou medida CSS.' },
  { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível que identifica a finalidade do grupo.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Modo de leitura', largura: 'curta', render: Leitura },
  { titulo: 'Alinhamento da legenda', largura: 'curta', render: Alinhamento },
  { titulo: 'Histórico da edição', largura: 'curta', render: Historico },
];

export function Miniatura() {
  return (
    <LaviniButtonGroup aria-label="Exibição">
      <LaviniButton active icon={<List />}>Lista</LaviniButton>
      <LaviniButton icon={<Grid2x2 />}>Grade</LaviniButton>
    </LaviniButtonGroup>
  );
}

export function Leitura() {
  const [modo, definirModo] = useState('Lista');
  return (
    <LaviniButtonGroup fullWidth aria-label="Exibição dos artigos">
      <LaviniButton active={modo === 'Lista'} onClick={() => definirModo('Lista')} icon={<List />}>Lista</LaviniButton>
      <LaviniButton active={modo === 'Grade'} onClick={() => definirModo('Grade')} icon={<Grid2x2 />}>Grade</LaviniButton>
      <LaviniButton active={modo === 'Dupla'} onClick={() => definirModo('Dupla')} icon={<Columns2 />}>Dupla</LaviniButton>
    </LaviniButtonGroup>
  );
}

export function Alinhamento() {
  const [atual, selecionar] = useState('Centro');
  return (
    <LaviniButtonGroup orientation="vertical" aria-label="Alinhamento">
      <LaviniButton icon={<AlignLeft />} active={atual === 'Esquerda'} onClick={() => selecionar('Esquerda')}>Esquerda</LaviniButton>
      <LaviniButton icon={<AlignCenter />} active={atual === 'Centro'} onClick={() => selecionar('Centro')}>Centro</LaviniButton>
      <LaviniButton icon={<AlignRight />} active={atual === 'Direita'} onClick={() => selecionar('Direita')}>Direita</LaviniButton>
    </LaviniButtonGroup>
  );
}

export function Historico() {
  const [alterado, alterar] = useState(true);
  return (
    <LaviniButtonGroup gap={6} aria-label="Histórico">
      <LaviniButton disabled={!alterado} onClick={() => alterar(false)} iconOnly icon={<Undo2 />}>Desfazer</LaviniButton>
      <LaviniButton disabled={alterado} onClick={() => alterar(true)} iconOnly icon={<Redo2 />}>Refazer</LaviniButton>
    </LaviniButtonGroup>
  );
}
