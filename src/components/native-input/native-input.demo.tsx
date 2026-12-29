import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniNativeInput } from './native-input';

export const props: Prop[] = [
  { nome: 'reserveMessage', tipo: 'boolean | 1 | 2', padrao: 'false', descricao: 'Reserva uma ou duas linhas de retorno. Erros longos mostram até duas linhas com reticências.' },
  { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Rótulo ligado ao campo mesmo quando o id é omitido.' },
  { nome: 'type', tipo: 'HTMLInputTypeAttribute', padrao: 'text', descricao: 'Tipo do controle nativo, por exemplo date, time ou number.' },
  { nome: 'name, id', tipo: 'string', descricao: 'Chave no envio e identificador opcional do input.' },
  { nome: 'value, defaultValue', tipo: 'string | number', descricao: 'Valor controlado ou inicial.' },
  { nome: 'onChange', tipo: 'ChangeEventHandler<HTMLInputElement>', descricao: 'Recebe o evento de edição.' },
  { nome: 'min, max, step', tipo: 'string | number', descricao: 'Limites e incremento aceitos pelo navegador.' },
  { nome: 'required, disabled', tipo: 'boolean', descricao: 'Exige o preenchimento ou desabilita o campo.' },
  { nome: 'helperText, error', tipo: 'string', descricao: 'Orientação e mensagem de erro associadas ao campo.' },
  { nome: 'validationMessage', tipo: 'string', descricao: 'Mensagem na folha quando o navegador rejeita o valor.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Densidade do campo.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Data e hora da visita', largura: 'media', render: Visita },
  { titulo: 'Quantidade por pacote', largura: 'curta', render: Pacotes },
  { titulo: 'Limite de vagas', largura: 'curta', render: Vagas },
];

export function Miniatura() {
  return (
    <div style={{ width: 278 }}>
      <LaviniNativeInput name="data" type="date" label="Dia da feira" required defaultValue="2027-04-23" />
    </div>
  );
}

export function Visita() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))', gap: 16 }}>
      <LaviniNativeInput type="date" name="visita" label="Visita à horta" required
        min="2027-04-01" max="2027-04-30" defaultValue="2027-04-23" validationMessage="Escolha um dia de abril." />
      <LaviniNativeInput type="time" name="horario" label="Início do plantio" defaultValue="09:00"
        min="08:00" max="11:00" step={900} validationMessage="Escolha um horário das 8h às 11h." />
    </div>
  );
}

export function Pacotes() {
  return (
    <form onSubmit={event => event.preventDefault()} style={{ display: 'grid', gap: 16 }}>
      <LaviniNativeInput type="number" id="sementes" name="sementes" label="Sementes de girassol"
        min={5} max={50} step={5} required defaultValue={15}
        helperText="Disponíveis em pacotes de cinco sementes."
        validationMessage="Informe um múltiplo de 5 entre 5 e 50." />
      <LaviniButton type="submit" style={{ justifySelf: 'end' }}>Reservar</LaviniButton>
    </form>
  );
}

export function Vagas() {
  const [count, setCount] = useState('34');
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <LaviniNativeInput type="number" name="alunos" id="alunos" label="Estudantes por turma"
        value={count} onChange={event => setCount(event.target.value)} min={1} max={30}
        error={Number(count) > 30 ? 'O viveiro recebe até 30 estudantes por vez.' : undefined} />
      <LaviniNativeInput type="number" name="monitores" label="Monitores" defaultValue={2} disabled density="compact" />
    </div>
  );
}
