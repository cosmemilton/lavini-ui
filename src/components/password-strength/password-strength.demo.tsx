import { useState } from 'react';
import { LockKeyhole } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniInput } from '../input';
import { LaviniPasswordStrength } from './password-strength';

export const props: Prop[] = [
  { nome: 'value', tipo: 'string', descricao: 'Senha lida localmente, apenas para orientar o preenchimento.' },
  { nome: 'minLength', tipo: 'number', padrao: '8', descricao: 'Abaixo desse tamanho o nível máximo é 1.' },
  { nome: 'score', tipo: '0 | 1 | 2 | 3 | 4', descricao: 'Nível pronto da aplicação. Ignora value.' },
  { nome: 'label / meterLabel', tipo: 'ReactNode / string', descricao: 'Título visível e nome acessível do medidor.' },
  { nome: 'levelLabels', tipo: 'string[]', descricao: 'Nomes dos cinco níveis, do vazio ao mais forte.' },
  { nome: 'size', tipo: "'sm' | 'md'", padrao: "'md'", descricao: 'Flor de 20 ou 40 pixels na escala padrão.' },
  { nome: 'live', tipo: 'boolean', padrao: 'true', descricao: 'Anuncia mudanças de nível.' },
  { nome: 'hintsLabel', tipo: 'ReactNode', padrao: "'Para melhorar'", descricao: 'Introduz os critérios pendentes.' },
  { nome: 'showHints / hints', tipo: 'boolean / string[]', descricao: 'Exibe as sugestões restantes ou uma lista personalizada.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Acesso à redação', largura: 'curta', render: Senha },
  { titulo: 'Da primeira pétala à flor aberta', largura: 'curta', render: Niveis },
  { titulo: 'Critério da escola', largura: 'curta', render: Politica },
];

export function Miniatura() {
  return (
    <div style={{ width: 268 }}>
      <LaviniPasswordStrength value="Herbário7" showHints />
    </div>
  );
}

export function Senha() {
  const [password, setPassword] = useState('');
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <LaviniInput label="Crie uma senha" type="password" value={password} autoComplete="new-password"
        startIcon={<LockKeyhole />} reserveMessage={false}
        onChange={event => setPassword(event.target.value)} />
      <LaviniPasswordStrength value={password} showHints />
    </div>
  );
}

export function Niveis() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {([1, 2, 3, 4] as const).map(score => (
        <LaviniPasswordStrength key={score} score={score} live={false} />
      ))}
    </div>
  );
}

export function Politica() {
  return (
    <LaviniPasswordStrength size="sm" label="Senha do acervo" score={3} showHints
      hints={['Use uma frase com pelo menos 16 caracteres.']} />
  );
}
