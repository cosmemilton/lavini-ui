'use client';

import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LaviniButton } from '../button';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { useNow } from '../../internal/use-now';
import { addDays, clamp, day, grid, local, move, shiftMonth } from './dates';

export type LaviniCalendarRange = { start: Date; end?: Date };
export type LaviniCalendarEvent = { date: Date; label: string };

type Selection<T> = {
  value?: T | null;
  defaultValue?: T | null;
  onSelect?: (value: T) => void;
};

export type LaviniCalendarProps = Omit<ComponentProps<'div'>, 'children' | 'onSelect' | 'defaultValue'> & {
  month?: number;
  year?: number;
  defaultMonth?: Date;
  onMonthChange?: (first: Date) => void;
  weekStartsOn?: 0 | 1;
  today?: Date;
  min?: Date;
  max?: Date;
  disabled?: boolean;
  isDateDisabled?: (date: Date) => boolean;
  events?: readonly LaviniCalendarEvent[];
  locale?: string;
  previousLabel?: string;
  nextLabel?: string;
  size?: 'sm' | 'md';
} & (({ mode?: 'single' } & Selection<Date>) | ({ mode: 'range' } & Selection<LaviniCalendarRange>));

export function LaviniCalendar({
  mode, value, defaultValue = null, onSelect, month, year, defaultMonth, onMonthChange,
  weekStartsOn = 1, today, min, max, disabled, isDateDisabled, events = [],
  locale = 'pt-BR', previousLabel = 'Mês anterior', nextLabel = 'Próximo mês', size = 'md',
  className, ...props
}: LaviniCalendarProps) {
  const heading = useId();
  const [selected, setSelected] = useControllable<Date | LaviniCalendarRange | null>(value, defaultValue);
  const start = selected instanceof Date ? local(selected) : selected && local(selected.start);
  const end = selected && !(selected instanceof Date) && selected.end ? local(selected.end) : null;
  const lower = min && local(min);
  const upper = max && local(max);
  const now = useNow('day');
  const reference = today ?? now;
  const current = reference && local(reference);
  const [cursor, setCursor] = useState(() => clamp(local(defaultMonth ?? start ?? today ?? new Date()), lower, upper));
  const first = day(year ?? cursor.getFullYear(), month ?? cursor.getMonth());
  const next = shiftMonth(first, 1);
  const last = addDays(next, -1);
  const fixed = (month !== undefined || year !== undefined) && !onMonthChange;
  const within = (date: Date) => date >= first && date < next;
  const available = (date: Date) => (!lower || date >= lower) && (!upper || date <= upper);
  const focusDate = clamp(within(cursor) ? cursor : start && within(start) ? start : first, lower, upper);
  const gridRef = useRef<HTMLTableElement>(null);
  const focusPending = useRef<number | null>(null);
  const weeks = grid(first, weekStartsOn);
  const monthName = first.toLocaleDateString(locale, { month: 'long' });
  const longDate = new Intl.DateTimeFormat(locale, { dateStyle: 'full' });
  const longDay = new Intl.DateTimeFormat(locale, { weekday: 'long' });
  const shortDay = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const dateEvents = new Map<number, string[]>();
  for (const event of events) {
    const stamp = +local(event.date);
    dateEvents.set(stamp, [...(dateEvents.get(stamp) ?? []), event.label]);
  }

  useLayoutEffect(() => {
    if (focusPending.current === null) return;
    const target = gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${focusPending.current}"]`);
    if (target) {
      focusPending.current = null;
      target.focus();
    }
  });

  function navigate(date: Date, focus: boolean) {
    const target = clamp(date, lower, upper);
    if (!within(target) && fixed) return;
    if (focus) focusPending.current = +target;
    setCursor(target);
    if (!within(target)) onMonthChange?.(day(target.getFullYear(), target.getMonth()));
  }

  function keyDown(event: KeyboardEvent<HTMLButtonElement>, date: Date) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = move(date, event.key, event.shiftKey, weekStartsOn);
    if (!target) return;
    event.preventDefault();
    navigate(target, true);
  }

  function select(date: Date) {
    setCursor(date);
    if (mode === 'range') {
      const range = !start || end ? { start: date }
        : date < start ? { start: date, end: start } : { start, end: date };
      setSelected(range);
      onSelect?.(range);
    } else {
      setSelected(date);
      onSelect?.(date);
    }
  }

  function renderDay(date: Date) {
    const stamp = +date;
    if (!within(date)) return <td key={stamp} />;
    const inactive = !available(date) || isDateDisabled?.(date);
    const todayCell = current !== undefined && stamp === +current;
    const endpoint = Boolean((start && stamp === +start) || (end && stamp === +end));
    const inside = Boolean(start && end && date >= start && date <= end);
    const labels = dateEvents.get(stamp) ?? [];
    return (
      <td key={stamp} aria-selected={endpoint || inside}
        data-left={inside && start && date > start || undefined}
        data-right={inside && end && date < end || undefined}>
        <LaviniButton unstyled className="lavini-calendar-day" data-day={stamp}
          disabled={disabled} aria-disabled={inactive || undefined}
          aria-label={[longDate.format(date), ...labels].join(', ')}
          aria-current={todayCell ? 'date' : undefined} data-endpoint={endpoint || undefined}
          title={labels.length ? labels.join(', ') : undefined}
          tabIndex={stamp === +focusDate ? 0 : -1} onKeyDown={e => keyDown(e, date)}
          onClick={() => { if (!inactive) select(date); }}>
          {date.getDate()}
          {labels.length > 0 && <span aria-hidden="true" className="lavini-calendar-events">
            {labels.slice(0, 3).map((_, index) => <span key={index} />)}
          </span>}
        </LaviniButton>
      </td>
    );
  }

  return (
    <div {...props} className={cx('lavini-calendar', className)} data-size={size} data-disabled={disabled || undefined}>
      <div className="lavini-calendar-header">
        <LaviniButton variant="soft" size="sm" shape="circle" iconOnly icon={<ChevronLeft />} aria-label={previousLabel}
          disabled={disabled || fixed || Boolean(lower && lower >= first)}
          onClick={() => navigate(shiftMonth(clamp(focusDate, first, last), -1), false)} />
        <div className="lavini-calendar-month" id={heading} aria-live="polite" aria-atomic="true">
          <em>{monthName}</em> {first.getFullYear()}
        </div>
        <LaviniButton variant="soft" size="sm" shape="circle" iconOnly icon={<ChevronRight />} aria-label={nextLabel}
          disabled={disabled || fixed || Boolean(upper && upper < next)}
          onClick={() => navigate(shiftMonth(clamp(focusDate, first, last), 1), false)} />
      </div>
      <table ref={gridRef} role="grid" aria-labelledby={heading} aria-multiselectable={mode === 'range' || undefined}>
        <thead>
          <tr>{weeks[0].map(date => (
            <th key={+date} scope="col" abbr={longDay.format(date)}>
              {shortDay.format(date).replace(/\.$/, '')}
            </th>
          ))}</tr>
        </thead>
        <tbody>
          {weeks.map(week => <tr key={+week[0]}>{week.map(renderDay)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}
