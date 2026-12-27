import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniScheduler, type LaviniSchedulerEvent } from './scheduler';

export const props: Prop[] = [
  { nome: 'events', tipo: 'LaviniSchedulerEvent[]', obrigatoria: true, descricao: 'Atividades com id, title, start, end e, se desejar, tone, color, description e data.' },
  { nome: 'date / defaultDate', tipo: 'Date | string', descricao: 'Dia selecionado, controlado ou inicial. Sem ele, abre em hoje. Aceita data ISO no horário local.' },
  { nome: 'view / defaultView', tipo: "'day' | 'week'", padrao: "'week'", descricao: 'Período controlado ou inicial.' },
  { nome: 'now', tipo: 'Date | string', descricao: 'Instante do fio de agora. Sem esta propriedade, acompanha o relógio do navegador.' },
  { nome: 'startHour / endHour', tipo: 'number', padrao: '8 / 18', descricao: 'Início e limite da grade em horas inteiras.' },
  { nome: 'hourHeight', tipo: 'number', padrao: '88', descricao: 'Altura de uma hora em pixels.' },
  { nome: 'slotMinutes', tipo: 'number', padrao: '30', descricao: 'Duração de cada horário disponível.' },
  { nome: 'weekStartsOn', tipo: '0 | 1', padrao: '1', descricao: 'Começa no domingo (0) ou na segunda-feira (1).' },
  { nome: 'hideWeekends', tipo: 'boolean', padrao: 'false', descricao: 'Restringe a semana e a navegação a dias úteis.' },
  { nome: 'showHeader / showNowIndicator', tipo: 'boolean', padrao: 'true', descricao: 'Controla a navegação e a marca do horário atual.' },
  { nome: 'onDateChange', tipo: '(date: Date) => void', descricao: 'Recebe a nova data selecionada.' },
  { nome: 'onViewChange', tipo: '(view: LaviniSchedulerView) => void', descricao: 'Recebe a visualização escolhida.' },
  { nome: 'onEventClick', tipo: '(event: LaviniSchedulerEvent) => void', descricao: 'Substitui a abertura dos detalhes pela ação do aplicativo.' },
  { nome: 'onSlotClick', tipo: '(slot: LaviniSchedulerSlot) => void', descricao: 'Recebe início e fim do horário escolhido. Navegue com as setas ou Home e End.' },
  { nome: 'renderEvent', tipo: '(event: LaviniSchedulerEvent) => ReactNode', descricao: 'Define o conteúdo do botão da atividade.' },
  { nome: 'locale / labels', tipo: 'string / LaviniSchedulerLabels', descricao: 'Formatação de datas e textos da interface.' },
];

export function Miniatura() {
  return <LaviniScheduler defaultView="day" now="2026-05-06T09:16" showHeader={false}
    startHour={8} endHour={10} hourHeight={68}
    events={[
      { id: '1', title: 'Herbário', start: '2026-05-06T08:00', end: '2026-05-06T09:00' },
      { id: '2', title: 'Horta', tone: 'success', start: '2026-05-06T08:00', end: '2026-05-06T09:00' },
      { id: '3', title: 'Leitura', tone: 'warning', start: '2026-05-06T09:23', end: '2026-05-06T10:00' },
    ]} />;
}

export function Oficinas() {
  return <LaviniScheduler aria-label="Oficinas da feira de ciências" defaultView="day"
    defaultDate="2026-05-06" now="2026-05-06T10:13" startHour={8} endHour={12}
    events={[
      { id: 'folhas', title: 'Álbum de folhas', description: 'Herbário da escola',
        start: '2026-05-06T08:00', end: '2026-05-06T09:30' },
      { id: 'mudas', title: 'Cultivo de mudas', description: 'Estufa', tone: 'success',
        start: '2026-05-06T08:30', end: '2026-05-06T10:00' },
      { id: 'sol', title: 'Relógio de sol', description: 'Pátio das mangueiras', tone: 'warning',
        start: '2026-05-06T10:30', end: '2026-05-06T12:30' },
    ]} />;
}

export function Redacao() {
  return <LaviniScheduler aria-label="Pauta do jornal" defaultView="week" hideWeekends
    now="2026-05-06T15:15" startHour={13} endHour={17}
    events={[
      { id: '1', title: 'Pauta', start: '2026-05-04T13:00', end: '2026-05-04T14:00' },
      { id: '2', title: 'Fotos', tone: 'success', start: '2026-05-05T14:00', end: '2026-05-05T15:30' },
      { id: '3', title: 'Entrevista', tone: 'warning', start: '2026-05-06T13:30', end: '2026-05-06T15:00' },
      { id: '4', title: 'Crônica', start: '2026-05-06T15:30', end: '2026-05-06T16:30' },
      { id: '5', title: 'Revisão', tone: 'info', start: '2026-05-07T14:30', end: '2026-05-07T16:00' },
      { id: '6', title: 'Edição', tone: 'success', start: '2026-05-08T13:00', end: '2026-05-08T14:30' },
    ]} />;
}

export function Reservas() {
  const [reservas, alterar] = useState<LaviniSchedulerEvent[]>([
    { id: 'atelie', title: 'Aquarela', start: '2026-05-06T14:00', end: '2026-05-06T15:00' },
  ]);
  return <LaviniScheduler aria-label="Reservas do ateliê" defaultDate="2026-05-06" defaultView="day"
    startHour={13} endHour={16} slotMinutes={60} events={reservas}
    onSlotClick={({ start, end }) => {
      if (reservas.some(item => +new Date(item.start) === +start)) return;
      alterar([...reservas, { id: start.getTime(), title: 'Ensaio', start, end, tone: 'info' }]);
    }}
    renderEvent={event => <><strong>{event.title}</strong><br />Ateliê de artes</>}
    onEventClick={event => alterar(reservas.filter(item => item.id !== event.id))} />;
}

export const exemplos: Exemplo[] = [
  { titulo: 'Oficinas simultâneas', nota: 'Abra um bloco para conferir o horário completo, inclusive quando a atividade termina depois da janela exibida.', largura: 'media', render: Oficinas },
  { titulo: 'Semana do jornal', nota: 'Em telas estreitas, escolha um dia no topo para ler seus compromissos.', largura: 'cheia', render: Redacao },
  { titulo: 'Reservas do ateliê', nota: 'Escolha uma hora livre para reservar. Selecione a reserva para liberar o horário.', largura: 'media', render: Reservas },
];
