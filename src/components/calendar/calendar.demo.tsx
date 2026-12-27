import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCalendar, type LaviniCalendarRange } from './calendar';
import { LaviniText } from '../text';

export const props: Prop[] = [
  { nome: 'value / defaultValue', tipo: 'Date | LaviniCalendarRange | null', descricao: 'Seleção controlada ou inicial.' },
  { nome: 'mode', tipo: "'single' | 'range'", padrao: "'single'", descricao: 'Uma data ou um período com start e end opcional.' },
  { nome: 'onSelect', tipo: '(value) => void', descricao: 'Recebe uma data ou, em modo de intervalo, o período a cada escolha.' },
  { nome: 'month / year', tipo: 'number', descricao: 'Mês e ano visíveis controlados. Janeiro é 0 e dezembro é 11.' },
  { nome: 'defaultMonth', tipo: 'Date', descricao: 'Abre neste mês, mesmo com uma data selecionada em outro. Informe-o em página estática, para não abrir no mês da publicação.' },
  { nome: 'onMonthChange', tipo: '(first: Date) => void', descricao: 'Recebe o primeiro dia do mês solicitado.' },
  { nome: 'weekStartsOn', tipo: '0 | 1', padrao: '1', descricao: 'Começa no domingo (0) ou na segunda (1).' },
  { nome: 'today', tipo: 'Date', descricao: 'Dia de referência sublinhado. Usa a data local por padrão.' },
  { nome: 'min / max', tipo: 'Date', descricao: 'Limites inclusivos para navegação e escolha.' },
  { nome: 'disabled / isDateDisabled', tipo: 'boolean / (date: Date) => boolean', descricao: 'Bloqueia a grade inteira ou apenas certas datas.' },
  { nome: 'events', tipo: 'LaviniCalendarEvent[]', descricao: 'Cada evento tem date e label. O dia anuncia todas as descrições.' },
  { nome: 'locale', tipo: 'string', padrao: "'pt-BR'", descricao: 'Idioma dos meses, dias e datas acessíveis.' },
  { nome: 'previousLabel / nextLabel', tipo: 'string', descricao: 'Rótulos dos botões de navegação.' },
  { nome: 'size', tipo: "'sm' | 'md'", padrao: "'md'", descricao: 'Grade compacta ou padrão.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Encontros do clube de leitura', largura: 'curta', render: Encontros,
    nota: 'Os pontos marcam os encontros. Escolha uma data para ler a programação.' },
  { titulo: 'Semana da ciência', largura: 'curta', render: Semana,
    nota: 'Escolha o início e depois o fim do período. Uma nova escolha reinicia o intervalo.' },
  { titulo: 'Reservas do laboratório', largura: 'curta', render: Reservas,
    nota: 'O laboratório abre em dias úteis. Use as setas para mudar de dia e Page Up ou Page Down para mudar de mês.' },
];

export function Miniatura() {
  return <LaviniCalendar size="sm" mode="range" today={new Date(2027, 1, 9)}
    defaultValue={{ start: new Date(2027, 1, 16), end: new Date(2027, 1, 20) }}
    events={[{ date: new Date(2027, 1, 11), label: 'Roda de poesia' }]} />;
}

export function Encontros() {
  const [dia, setDia] = useState(new Date(2027, 3, 15));
  const encontros = [
    { date: new Date(2027, 3, 6), label: 'Escolha do livro' },
    { date: new Date(2027, 3, 15), label: 'Roda de leitura' },
    { date: new Date(2027, 3, 22), label: 'Oficina de escrita' },
    { date: new Date(2027, 3, 22), label: 'Recital' },
    { date: new Date(2027, 3, 30), label: 'Troca de livros' },
  ];
  const agenda = encontros.filter(evento => evento.date.toDateString() === dia.toDateString());
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '25rem' }}>
      <LaviniCalendar today={new Date(2027, 3, 9)} value={dia} onSelect={setDia} events={encontros} />
      <LaviniText as="output" tone="plum" align="center" size="sm">
        {dia.toLocaleDateString('pt-BR')} · {agenda.map(evento => evento.label).join(' e ') || 'Sem encontros'}
      </LaviniText>
    </div>
  );
}

export function Semana() {
  const [periodo, setPeriodo] = useState<LaviniCalendarRange>({
    start: new Date(2027, 4, 13), end: new Date(2027, 4, 19),
  });
  return (
    <LaviniCalendar mode="range" weekStartsOn={0} today={new Date(2027, 4, 7)}
      value={periodo} onSelect={setPeriodo} />
  );
}

export function Reservas() {
  const [mes, setMes] = useState(new Date(2027, 2, 1));
  return (
    <LaviniCalendar
      month={mes.getMonth()} year={mes.getFullYear()} onMonthChange={setMes}
      today={new Date(2027, 2, 8)}
      min={new Date(2027, 2, 8)} max={new Date(2027, 3, 23)}
      isDateDisabled={dia => dia.getDay() === 0 || dia.getDay() === 6}
      defaultValue={new Date(2027, 2, 18)}
    />
  );
}
