import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniSignalBars } from './signal-bars';

export const props: Prop[] = [
  { nome: 'value', tipo: 'number', padrao: '0', descricao: 'Sinal de 0 a 100. Todo sinal positivo finito acende ao menos uma haste.' },
  { nome: 'level', tipo: 'number', descricao: 'Quantidade de hastes acesas. Tem prioridade sobre value.' },
  { nome: 'bars', tipo: 'number', padrao: '5', descricao: 'Total de hastes.' },
  { nome: 'size', tipo: 'string | number', padrao: "'1.75rem'", descricao: 'Altura do conjunto em unidade CSS ou pixels.' },
  { nome: 'label', tipo: 'string', descricao: 'Nome acessível. Omita quando o indicador for decorativo.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Sinal no pátio', largura: 'curta', render: Patio },
  { titulo: 'Escalas por dispositivo', largura: 'curta', render: Equipamentos },
];

export function Miniatura() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'end' }}>
      {[1, 3, 5].map(level => <LaviniSignalBars key={level} level={level} size={46} label={`${level} de 5`} />)}
    </div>
  );
}

export function Patio() {
  return (
    <div style={{ display: 'flex', gap: 16, justifyContent: 'space-around', flexWrap: 'wrap' }}>
      {[0, 12, 60, 100].map(value => (
        <div key={value} style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
          <LaviniSignalBars value={value} size={38} />
          <span style={{ font: 'var(--lavini-display-sm)', color: 'var(--lavini-plum-strong)' }}>{value}%</span>
        </div>
      ))}
    </div>
  );
}

export function Equipamentos() {
  return (
    <div style={{ display: 'grid', gap: 'var(--lavini-gap)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Estação de rádio
        <LaviniSignalBars level={6} bars={8} label="Sinal de seis em oito" size="2.25rem" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Sensor da horta
        <LaviniSignalBars level={2} bars={3} label="Sinal de dois em três" />
      </div>
    </div>
  );
}
