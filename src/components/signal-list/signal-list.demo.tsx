import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniSignalList } from './signal-list';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniSignalListItem[]', obrigatoria: true, descricao: 'Cada item tem id e label. Aceita signal (0 a 100), locked, description, meta e disabled.' },
  { nome: 'label', tipo: 'string', descricao: 'Legenda visível da lista. Sem ela, informe aria-label ou aria-labelledby.' },
  { nome: 'name / form', tipo: 'string', descricao: 'Nome compartilhado pelos rádios e identificador do formulário. Sem name o grupo gera um nome único.' },
  { nome: 'value / defaultValue', tipo: 'string | null', descricao: 'Identificador controlado ou inicial da escolha.' },
  { nome: 'onChange', tipo: '(id: string, item: LaviniSignalListItem) => void', descricao: 'Recebe o identificador e o item selecionado.' },
  { nome: 'signalLabel', tipo: '(signal: number, item: LaviniSignalListItem) => string', descricao: 'Texto acessível das hastes. Sem ele, são decorativas.' },
  { nome: 'lockedLabel', tipo: 'string', padrao: "'Protegida'", descricao: 'Nome acessível do cadeado.' },
  { nome: 'selectedLabel', tipo: 'string', padrao: "'Conectada'", descricao: 'Etiqueta da escolha atual.' },
  { nome: 'emptyState', tipo: 'ReactNode', padrao: "'Nenhuma rede encontrada.'", descricao: 'Conteúdo da lista vazia.' },
  { nome: 'required / disabled', tipo: 'boolean', descricao: 'Exige uma opção ou desabilita todos os rádios.' },
  { nome: 'error', tipo: 'string', descricao: 'Mensagem de erro associada aos rádios.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Rede da escola', largura: 'media', render: Redes },
  { titulo: 'Dispositivos da horta', largura: 'curta', render: Dispositivos },
  { titulo: 'Sem redes disponíveis', largura: 'curta', render: Vazia },
];

export function Miniatura() {
  return (
    <LaviniSignalList name="mini-rede" aria-label="Redes" defaultValue="sala" style={{ maxWidth: 290 }}
      items={[
        { id: 'sala', label: 'Sala de leitura', signal: 98, locked: true },
        { id: 'patio', label: 'Pátio', signal: 53 },
      ]} />
  );
}

export function Redes() {
  return (
    <LaviniSignalList name="rede" label="Redes disponíveis" defaultValue="biblioteca" required
      signalLabel={signal => `Sinal de ${signal}%`}
      items={[
        { id: 'biblioteca', label: 'Biblioteca', locked: true, signal: 98, description: 'Acesso de estudantes' },
        { id: 'jornal', label: 'Jornal da escola', locked: true, signal: 70, meta: '5 GHz' },
        { id: 'feira', label: 'Feira de ciências', signal: 41, description: 'Rede aberta a visitantes' },
        { id: 'sala', label: 'Sala de música', signal: 15, disabled: true, description: 'Em manutenção' },
      ]} />
  );
}

export function Dispositivos() {
  const [sensor, setSensor] = useState<string | null>(null);
  return (
    <LaviniSignalList label="Sensores" name="sensor" selectedLabel="Selecionado"
      value={sensor} onChange={id => setSensor(id)} required
      error={sensor ? undefined : 'Selecione um sensor para iniciar a leitura.'}
      items={[
        { id: 'estufa', label: 'Estufa', signal: 94, description: 'Temperatura do ar' },
        { id: 'solo', label: 'Canteiro de ervas', signal: 67, description: 'Umidade do solo' },
        { id: 'cisterna', label: 'Cisterna', description: 'Medidor com fio' },
      ]} />
  );
}

export function Vazia() {
  return <LaviniSignalList label="Visita ao museu" items={[]} />;
}
