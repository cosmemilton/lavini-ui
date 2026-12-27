import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniInputOTP } from './input-otp';

export const props: Prop[] = [
  { nome: 'length', tipo: 'number', padrao: '6', descricao: 'Quantidade de dígitos exigida para um código preenchido.' },
  { nome: 'groupSize', tipo: 'number', descricao: 'Intervalo entre os traços. Use 0 para não dividir o código.' },
  { nome: 'value / defaultValue', tipo: 'string', descricao: 'Código controlado ou inicial, inclusive com zeros à esquerda.' },
  { nome: 'onChange', tipo: '(value: string) => void', descricao: 'Devolve só os dígitos ao editar ou colar.' },
  { nome: 'label / helperText / error', tipo: 'ReactNode', descricao: 'Rótulo e mensagens associados à entrada nativa.' },
  { nome: 'name / required / disabled', tipo: 'string / boolean / boolean', descricao: 'Atributos nativos do formulário.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Confirmação por e-mail', largura: 'curta', render: Confirmacao },
  { titulo: 'Código de empréstimo', largura: 'curta', render: Emprestimo },
  { titulo: 'Código expirado', largura: 'curta', render: Expirado },
];

export function Miniatura() {
  return (
    <div style={{ width: 282 }}>
      <LaviniInputOTP defaultValue="3729" reserveMessage={false} />
    </div>
  );
}

export function Confirmacao() {
  const [code, setCode] = useState('');
  return (
    <LaviniInputOTP label="Código de acesso" name="codigo" required value={code} onChange={setCode}
      helperText={code.length === 6 ? 'Código completo.' : 'Digite ou cole os seis dígitos do e-mail.'}
      success={code.length === 6} />
  );
}

export function Emprestimo() {
  return (
    <form onSubmit={event => event.preventDefault()}>
      <LaviniInputOTP label="Chave da biblioteca" length={4} name="chave" defaultValue="04" required />
      <LaviniButton variant="secondary" size="sm" type="reset">Restaurar</LaviniButton>
    </form>
  );
}

export function Expirado() {
  return (
    <LaviniInputOTP label="Convite do clube" defaultValue="109725" disabled
      error="O convite expirou. Peça outro código." />
  );
}
