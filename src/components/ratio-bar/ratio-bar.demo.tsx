import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniRatioBar } from './ratio-bar';

export const props: Prop[] = [
  { nome: 'segments', tipo: 'LaviniRatioBarSegment[]', obrigatoria: true, descricao: 'Blocos com value e, se necessário, id, label, valueLabel, tone, min e max.' },
  { nome: 'handleIndex', tipo: 'number', descricao: 'Índice do bloco à esquerda da alça. Requer onChange.' },
  { nome: 'onChange', tipo: '(values: number[]) => void', descricao: 'Recebe os novos valores brutos na ordem dos blocos.' },
  { nome: 'handleLabel', tipo: 'string', padrao: 'Divisão', descricao: 'Nome acessível da alça.' },
  { nome: 'step', tipo: 'number', padrao: '1% do par', descricao: 'Passo das setas e do arraste. PageUp e PageDown movem dez passos.' },
  { nome: 'valueText', tipo: '(values: number[]) => string', descricao: 'Leitura da divisão ao focar ou arrastar.' },
  { nome: 'disabled', tipo: 'boolean', descricao: 'Impede mudanças.' },
  { nome: 'height', tipo: 'number | string', padrao: '64', descricao: 'Altura da barra em pixels ou em unidades CSS.' },
  { nome: 'tableLabel, nameLabel, amountLabel', tipo: 'string', descricao: 'Título e cabeçalhos da tabela acessível.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Tempo de oficina', nota: 'Arraste a pérola ou use as setas. A roda final ocupa sempre 15 minutos.', largura: 'media', render: Oficina },
  { titulo: 'Divisão da horta', largura: 'media', render: Horta },
  { titulo: 'Limites coincidentes', nota: 'A soma dos mínimos já ocupa o espaço disponível.', largura: 'curta', render: Reservas },
];

export function Miniatura() {
  return <LaviniRatioBar height={30} style={{ width: 280 }}
    segments={[{ label: 'Prosa', value: 36 }, { label: 'Verso', value: 24 }]}
    handleIndex={0} onChange={() => {}} />;
}

export function Oficina() {
  const [minutes, setMinutes] = useState([45, 30, 15]);
  return <LaviniRatioBar segments={['Leitura', 'Escrita', 'Roda'].map((label, index) => ({
    label, value: minutes[index], valueLabel: minutes[index] + ' min', min: 15,
  }))} handleIndex={0} handleLabel="Tempo para leitura e escrita" step={5} onChange={setMinutes} />;
}

export function Horta() {
  return <LaviniRatioBar height={24} tableLabel="Canteiros por cultivo" segments={[
    { label: 'Hortaliças', value: 12, valueLabel: '12 canteiros' },
    { label: 'Flores', value: 5, valueLabel: '5 canteiros' },
    { label: 'Ervas', value: 3, valueLabel: '3 canteiros' },
  ]} />;
}

export function Reservas() {
  const [seats, setSeats] = useState([12, 8]);
  return <LaviniRatioBar handleIndex={0} step={1} onChange={setSeats}
    valueText={([a, b]) => a + ' vagas de manhã e ' + b + ' à tarde'}
    segments={[
      { label: 'Manhã', min: 12, value: seats[0] },
      { label: 'Tarde', min: 8, value: seats[1] },
    ]} />;
}
