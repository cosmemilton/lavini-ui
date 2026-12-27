import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniMultiSelect } from './multi-select';

export const props: Prop[] = [
  { nome: 'options', tipo: 'LaviniMultiSelectOption[]', obrigatoria: true, descricao: 'Informe value e label para cada opção. disabled bloqueia escolhas individuais.' },
  { nome: 'value / defaultValue', tipo: 'string[]', descricao: 'Chaves selecionadas, controladas ou iniciais.' },
  { nome: 'onChange', tipo: '(value: string[]) => void', descricao: 'Recebe o conjunto completo após alternar, marcar tudo ou limpar.' },
  { nome: 'name / form', tipo: 'string', descricao: 'Envia as chaves separadas por vírgula.' },
  { nome: 'formatSummary', tipo: '(count: number, total: number) => string', descricao: 'Formata a proporção no botão.' },
  { nome: 'selectAllLabel / clearAllLabel', tipo: 'string', descricao: 'Textos das ações em conjunto.' },
  { nome: 'label / placeholder / helperText / error', tipo: 'string', descricao: 'Rótulo, convite à escolha, instrução e erro.' },
  { nome: 'required / success / disabled', tipo: 'boolean', descricao: 'Exige, confirma ou bloqueia a escolha.' },
  { nome: 'width', tipo: 'string | number', descricao: 'Largura em pixels ou unidade CSS.' },
];

const canteiros = [
  { value: 'alecrim', label: 'Alecrim' },
  { value: 'hortela', label: 'Hortelã' },
  { value: 'manjericao', label: 'Manjericão' },
  { value: 'cebolinha', label: 'Cebolinha' },
  { value: 'salsa', label: 'Salsa' },
  { value: 'coentro', label: 'Coentro' },
  { value: 'erva-doce', label: 'Erva-doce' },
  { value: 'tomilho', label: 'Tomilho' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Canteiros para regar', nota: 'Enter e Espaço alternam a opção. Ctrl+A marca todas e Ctrl+Shift+A limpa.', largura: 'curta', render: Rega },
  { titulo: 'Contagem e validação', largura: 'curta', render: Colheita },
];

export function Rega() {
  return <LaviniMultiSelect label="Roteiro da manhã" name="canteiros" options={canteiros}
    defaultValue={['alecrim', 'manjericao', 'cebolinha']} data-abrir="click" />;
}

export function Colheita() {
  const [plants, setPlants] = useState<string[]>([]);
  return <LaviniMultiSelect label="Colheita de sábado" options={canteiros} required
    value={plants} onChange={setPlants} placeholder="Escolha as ervas"
    formatSummary={(count, total) => count + ' de ' + total + ' canteiros'}
    error={plants.length === 0 && 'Escolha ao menos um canteiro.'}
    success={plants.length > 0} helperText="Roteiro pronto para a colheita." />;
}

export function Miniatura() {
  return <LaviniMultiSelect inline width="18rem" density="compact" aria-label="Horta"
    options={canteiros.slice(0, 2)} defaultValue={['hortela']} />;
}
