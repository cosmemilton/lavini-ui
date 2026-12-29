import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniNativeSelect } from './native-select';

export const props: Prop[] = [
  { nome: 'reserveMessage', tipo: 'boolean | 1 | 2', padrao: 'false', descricao: 'Reserva uma ou duas linhas de retorno. Erros longos mostram até duas linhas com reticências.' },
  { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome visível ligado ao seletor.' },
  { nome: 'options', tipo: 'LaviniNativeSelectOption[]', obrigatoria: true, descricao: 'Opções com value único, label e disabled opcional.' },
  { nome: 'value, defaultValue', tipo: 'string | string[]', descricao: 'Seleção controlada ou inicial. Passe um vetor para multiple.' },
  { nome: 'name, id', tipo: 'string', descricao: 'Chave do envio e identificador opcional do select.' },
  { nome: 'onChange', tipo: 'ChangeEventHandler<HTMLSelectElement>', descricao: 'Recebe o evento de seleção.' },
  { nome: 'required, disabled', tipo: 'boolean', descricao: 'Exige uma escolha ou bloqueia o controle.' },
  { nome: 'helperText, error', tipo: 'string', descricao: 'Orientação e erro associados ao controle.' },
  { nome: 'validationMessage', tipo: 'string', descricao: 'Texto exibido quando o navegador sinaliza seleção inválida.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Altura e tamanho da letra.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Escolha obrigatória', largura: 'curta', render: Turno },
  { titulo: 'Vagas por oficina', largura: 'curta', render: Oficina },
  { titulo: 'Inscrições encerradas', largura: 'curta', render: Encerrada },
];

export function Miniatura() {
  return (
    <div style={{ width: 278 }}>
      <LaviniNativeSelect label="Seção do jornal" name="secao" options={[
        { value: 'cultura', label: 'Arte e cultura' }, { value: 'meio', label: 'Meio ambiente' },
      ]} />
    </div>
  );
}

export function Turno() {
  return (
    <form onSubmit={event => event.preventDefault()} style={{ display: 'grid', gap: 16 }}>
      <LaviniNativeSelect name="turno" label="Turno da visita" required defaultValue=""
        helperText="As turmas da manhã saem às 8h." options={[
          { value: '', label: 'Selecione o turno' },
          { value: 'manha', label: 'Manhã' },
          { value: 'tarde', label: 'Tarde' },
          { value: 'noite', label: 'Noite · sem vagas', disabled: true },
        ]} />
      <LaviniButton type="submit" style={{ justifySelf: 'end' }}>Continuar</LaviniButton>
    </form>
  );
}

export function Oficina() {
  const [workshop, setWorkshop] = useState('papel');
  return (
    <LaviniNativeSelect id="oficina" name="oficina" label="Oficina de artes" value={workshop}
      onChange={event => setWorkshop(event.target.value)}
      error={workshop === 'papel' ? 'Sem vagas. Escolha outra oficina.' : undefined}
      helperText="Ainda há vagas nesta turma."
      options={[
        { value: 'papel', label: 'Papel artesanal' },
        { value: 'pintura', label: 'Aquarela' },
        { value: 'desenho', label: 'Desenho de observação' },
      ]} />
  );
}

export function Encerrada() {
  return (
    <LaviniNativeSelect name="ciclo" label="Ciclo da horta" density="compact" disabled
      options={[{ value: 'outono', label: 'Plantio de outono' }]} />
  );
}
