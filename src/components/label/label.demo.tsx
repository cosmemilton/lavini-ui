import type { Exemplo, Prop } from '@catalogo/tipos';
import { Leaf } from 'lucide-react';
import { LaviniInput } from '../input';
import { LaviniLabel } from './label';

export const props: Prop[] = [
  { nome: 'htmlFor', tipo: 'string', descricao: 'Identificador do controle associado.' },
  { nome: 'required', tipo: 'boolean', descricao: 'Desenha a flor e informa a obrigatoriedade.' },
  { nome: 'optional', tipo: 'boolean', descricao: 'Acrescenta a nota em itálico.' },
  { nome: 'optionalLabel', tipo: 'string', padrao: "'opcional'", descricao: 'Texto da nota.' },
  { nome: 'requiredLabel', tipo: 'string', padrao: "'Obrigatório'", descricao: 'Nome acessível da flor.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Ficha do herbário', render: Herbario },
  { titulo: 'Rótulo externo', nota: 'Clique no rótulo para focar o campo.', largura: 'curta', render: Especie },
];

export function Miniatura() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <LaviniLabel required>Nome da espécie</LaviniLabel>
      <LaviniLabel optional>Nome popular</LaviniLabel>
    </div>
  );
}

export function Herbario() {
  return (
    <div style={{ display: 'flex', gap: '1rem 2rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <LaviniLabel>Local da coleta</LaviniLabel>
      <LaviniLabel required>Espécie</LaviniLabel>
      <LaviniLabel optional>Notas de campo</LaviniLabel>
    </div>
  );
}

export function Especie() {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <LaviniLabel htmlFor="especie-herbario" required>Nome da espécie</LaviniLabel>
      <LaviniInput id="especie-herbario" required defaultValue="Jacarandá" startIcon={<Leaf />} reserveMessage={false} />
    </div>
  );
}
