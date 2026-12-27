'use client';

import { useState, type ComponentProps, type CSSProperties, type ReactNode, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Clock3 } from 'lucide-react';
import { Bud } from '../../internal/blossom';
import { useControllable } from '../../internal/use-controllable';
import { useNow } from '../../internal/use-now';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';
import { LaviniPopover } from '../popover';
import { at, daysOfWeek, layout, local, minutes, time } from './layout';

export type LaviniSchedulerView = 'day' | 'week';
export type LaviniSchedulerEvent = {
  id: string | number;
  title: string;
  start: string | Date;
  end: string | Date;
  tone?: 'plum' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  color?: string;
  description?: ReactNode;
  data?: unknown;
};
export type LaviniSchedulerSlot = { start: Date; end: Date };
const defaults = {
  previous: 'Anterior', next: 'Seguinte', view: 'Período', week: 'Semana', day: 'Dia', now: 'Agora',
  slot: 'Agendar', schedule: 'Agenda',
};
export type LaviniSchedulerLabels = Partial<typeof defaults>;
export type LaviniSchedulerProps = Omit<ComponentProps<'section'>, 'children'> & {
  events: readonly LaviniSchedulerEvent[];
  date?: Date | string;
  defaultDate?: Date | string;
  onDateChange?: (date: Date) => void;
  view?: LaviniSchedulerView;
  defaultView?: LaviniSchedulerView;
  onViewChange?: (view: LaviniSchedulerView) => void;
  startHour?: number;
  endHour?: number;
  hourHeight?: number;
  slotMinutes?: number;
  weekStartsOn?: 0 | 1;
  hideWeekends?: boolean;
  showHeader?: boolean;
  showNowIndicator?: boolean;
  now?: Date | string;
  onSlotClick?: (slot: LaviniSchedulerSlot) => void;
  onEventClick?: (event: LaviniSchedulerEvent) => void;
  renderEvent?: (event: LaviniSchedulerEvent) => ReactNode;
  locale?: string;
  labels?: LaviniSchedulerLabels;
};

function Slots({ day, from, to, step, label, onPick }: {
  day: Date; from: number; to: number; step: number; label: string;
  onPick: (slot: LaviniSchedulerSlot) => void;
}) {
  const count = Math.ceil((to - from) / step);
  const [focus, setFocus] = useState(0);
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const sibling = event.currentTarget.parentElement?.children[Math.max(0, Math.min(count - 1, next))];
    if (sibling instanceof HTMLElement) sibling.focus();
  }
  return <div className="lavini-scheduler-slots">
    {Array.from({ length: count }, (_, i) => {
      const minute = from + i * step;
      const start = at(day, minute);
      const end = at(day, Math.min(to, minute + step));
      return <LaviniButton key={i} unstyled className="lavini-scheduler-slot"
        style={{ height: Math.min(step, to - minute) / (to - from) * 100 + '%' }}
        tabIndex={Math.min(focus, count - 1) === i ? 0 : -1}
        aria-label={label + ' ' + time(start)} onFocus={() => setFocus(i)}
        onKeyDown={event => navigate(event, i)} onClick={() => onPick({ start, end })}>
        <span>{time(start)}</span>
      </LaviniButton>;
    })}
  </div>;
}

function Appointment({ event, onEventClick, renderEvent }: Pick<LaviniSchedulerProps, 'onEventClick' | 'renderEvent'> & {
  event: LaviniSchedulerEvent;
}) {
  const range = time(local(event.start)) + ' – ' + time(local(event.end));
  const trigger = <LaviniButton unstyled className="lavini-scheduler-event" data-tone={event.tone ?? 'plum'}
    style={event.color ? { '--lavini-scheduler-color': event.color } as CSSProperties : undefined}
    aria-label={event.title + ', ' + range} onClick={() => onEventClick?.(event)}>
    {renderEvent ? renderEvent(event) : (
      <>
        <span className="lavini-scheduler-copy">
          <strong>{event.title}</strong>
          <span>{range}</span>
          {event.description && <span className="lavini-scheduler-note">{event.description}</span>}
        </span>
        <Clock3 size={16} aria-hidden="true" />
      </>
    )}
  </LaviniButton>;
  if (onEventClick) return trigger;
  return <LaviniPopover trigger={trigger} aria-label={event.title} width="16rem" side="top" dismissOnEscape>
    <div className="lavini-scheduler-detail">
      <strong>{event.title}</strong>
      <span>{range}</span>
      {event.description}
    </div>
  </LaviniPopover>;
}

function period(days: Date[], locale: string) {
  const first = days[0];
  const last = days[days.length - 1];
  const format = new Intl.DateTimeFormat(locale, {
    month: first.getMonth() === last.getMonth() ? 'long' : 'short',
    day: 'numeric', year: 'numeric',
  });
  // O espaço em volta do traço muda entre o Node e o navegador. Igualar evita erro de hidratação.
  return format.formatRangeToParts(first, last).map(({ type, value }, index) =>
    type === 'month' ? <em key={index}>{value}</em> : value.replace(/\s/g, ' '));
}

export function LaviniScheduler({
  events, date, defaultDate, onDateChange, view, defaultView = 'week', onViewChange,
  startHour = 8, endHour = 18, slotMinutes = 30, hourHeight = 88, weekStartsOn = 1,
  hideWeekends = false, showHeader = true, showNowIndicator = true, now,
  onEventClick, onSlotClick, renderEvent, locale = 'pt-BR', labels, className, ...props
}: LaviniSchedulerProps) {
  const text = { ...defaults, ...labels };
  const [anchor, setDate] = useControllable(date === undefined ? undefined : local(date),
    local(defaultDate ?? now ?? new Date()), onDateChange);
  const [mode, setView] = useControllable(view, defaultView, onViewChange);
  const week = mode === 'week';
  const days = week ? daysOfWeek(anchor, weekStartsOn, hideWeekends) : [at(anchor)];
  const selected = days.find(day => +day === +at(anchor)) ?? days[0];
  const from = Math.max(0, Math.min(23, Math.floor(startHour)));
  const to = Math.min(24, Math.max(from + 1, Math.ceil(endHour)));
  const step = Math.max(1, Math.round(slotMinutes));
  const rows = Array.from({ length: to - from }, (_, i) => i + from);
  const clock = useNow('minute');
  const current = !showNowIndicator ? undefined : now != null ? local(now) : clock;
  const unit = Math.max(40, hourHeight);
  const direction = (delta: number) => {
    let target = at(selected, 0, delta * (week ? 7 : 1));
    if (hideWeekends && !week && Number.isFinite(+target)) {
      while (target.getDay() % 6 === 0) target = at(target, 0, delta);
    }
    setDate(target);
  };
  const full = (day: Date) => day.toLocaleDateString(locale, { dateStyle: 'full' });
  return (
    <section aria-label={text.schedule} {...props} className={cx('lavini-scheduler', className)} data-view={mode}>
      {showHeader && <header className="lavini-scheduler-head">
        <div className="lavini-scheduler-nav">
          <LaviniButton shape="circle" variant="soft" size="sm" aria-label={text.previous}
            onClick={() => direction(-1)} iconOnly icon={<ChevronLeft />} />
          <h3 aria-live="polite">{period(days, locale)}</h3>
          <LaviniButton shape="circle" variant="soft" size="sm" aria-label={text.next}
            onClick={() => direction(1)} iconOnly icon={<ChevronRight />} />
        </div>
        <div className="lavini-scheduler-views" role="group" aria-label={text.view}>
          {(['day', 'week'] as const).map(option =>
            <LaviniButton key={option} shape="pill" size="sm" variant={mode === option ? 'primary' : 'ghost'}
              aria-pressed={mode === option} onClick={() => setView(option)}>{text[option]}</LaviniButton>)}
        </div>
      </header>}
      {week && <div className="lavini-scheduler-dates">
        {days.map(day => <LaviniButton key={+day} unstyled className="lavini-scheduler-date" aria-label={full(day)}
          aria-pressed={day === selected} aria-current={current && +day === +at(current) ? 'date' : undefined}
          onClick={() => setDate(day)}>
          {day.toLocaleDateString(locale, { weekday: 'short' }).replace('.', '')}
          <span className="lavini-scheduler-number">{day.getDate()}</span>
        </LaviniButton>)}
      </div>}
      <div className="lavini-scheduler-grid" style={{ '--lavini-scheduler-hour': unit + 'px' } as CSSProperties}>
        <div className="lavini-scheduler-hours" aria-hidden="true">
          {[...rows, to].map(hour => <span key={hour}>{String(hour).padStart(2, '0')}<small>h</small></span>)}
        </div>
        {days.map(day => {
          const minute = current && +day === +at(current) ? minutes(day, current) : undefined;
          return (
            <div key={+day} className="lavini-scheduler-day" data-selected={day === selected}
              role="group" aria-label={full(day)}>
              {onSlotClick && <Slots day={day} from={from * 60} to={to * 60} step={step}
                label={text.slot} onPick={onSlotClick} />}
              {layout(day, events, from * 60, to * 60).map(({ event, from: start, to: end, column, count }) =>
                <div className="lavini-scheduler-block" key={event.id} style={{
                  top: (start / 60 - from) * unit,
                  height: (end - start) / 60 * unit,
                  left: column / count * 100 + '%', width: 100 / count + '%',
                }}>
                  <Appointment event={event} renderEvent={renderEvent} onEventClick={onEventClick} />
                </div>)}
              {current && minute !== undefined && minute >= from * 60 && minute < to * 60 &&
                <div className="lavini-scheduler-now" style={{ top: (minute / 60 - from) * unit }}
                  role="img" aria-label={text.now + ' ' + time(current)}>
                  <Bud size={21} />
                </div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
