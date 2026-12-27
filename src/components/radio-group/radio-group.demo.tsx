import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniRadioGroup } from './radio-group';

export const props: Prop[] = [
  { nome: 'label', tipo: 'ReactNode', descricao: 'Legenda do grupo. Sem texto, use aria-label ou aria-labelledby.' },
  { nome: 'options', tipo: 'LaviniRadioOption[]', obrigatoria: true, descricao: 'Opções com value e label, além de description e disabled opcionais.' },
  { nome: 'presentation', tipo: "'list' | 'card' | 'inline'", padrao: "'list'", descricao: 'Lista, cartões ou opções lado a lado.' },
  { nome: 'value / defaultValue', tipo: 'string', descricao: 'Escolha controlada ou inicial. Use value nulo para limpar.' },
  { nome: 'onChange', tipo: '(value: string) => void', descricao: 'Recebe a opção marcada.' },
  { nome: 'name', tipo: 'string', descricao: 'Nome comum aos rádios. Gerado por grupo se omitido.' },
  { nome: 'disabled / required', tipo: 'boolean', descricao: 'Desabilita o grupo ou exige uma escolha.' },
  { nome: 'error', tipo: 'string', descricao: 'Mensagem de erro associada aos rádios.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Clube de leitura', largura: 'curta', render: Clube },
  { titulo: 'Escolha em cartões', largura: 'media', render: Cartoes },
  { titulo: 'Opções em linha', largura: 'curta', render: Turno },
];

export function Miniatura() {
  return (
    <LaviniRadioGroup label="Próxima leitura" name="previa" defaultValue="contos" options={[
      { value: 'contos', label: 'Contos brasileiros' },
      { value: 'poesia', label: 'Poemas do sertão' },
    ]} />
  );
}

export function Clube() {
  return (
    <LaviniRadioGroup label="Próxima leitura" name="leitura" defaultValue="poesia" options={[
      { value: 'contos', label: 'Contos brasileiros', description: 'Um conto curto a cada encontro.' },
      { value: 'poesia', label: 'Poemas do sertão', description: 'Leitura em voz alta no pátio.' },
      { value: 'romance', label: 'Romance histórico', description: 'Sem exemplares na biblioteca.', disabled: true },
    ]} />
  );
}

export function Cartoes() {
  const [format, setFormat] = useState('impresso');
  return (
    <LaviniRadioGroup presentation="card" label="Receber o jornal" name="formato"
      value={format} onChange={setFormat} options={[
        { value: 'impresso', label: 'Impresso', description: 'Retire na biblioteca às sextas.' },
        { value: 'digital', label: 'Digital', description: 'Leia no celular ou no computador.' },
        { value: 'audio', label: 'Em áudio', description: 'Ouça a leitura da turma.' },
      ]} />
  );
}

export function Turno() {
  const [shift, setShift] = useState<string | null>(null);
  return (
    <LaviniRadioGroup label="Horário da oficina" presentation="inline" name="turno" required
      value={shift} onChange={setShift} error={shift ? undefined : 'Escolha um turno para a oficina.'}
      options={[
        { value: 'manha', label: 'Manhã' },
        { value: 'tarde', label: 'Tarde' },
        { value: 'noite', label: 'Noite' },
      ]} />
  );
}
