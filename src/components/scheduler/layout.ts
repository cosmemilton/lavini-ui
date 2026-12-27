import type { LaviniSchedulerEvent } from './scheduler';

export function local(date: Date | string) {
  if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) return new Date(date + 'T00:00:00');
  return new Date(date);
}

export function at(day: Date, minute = 0, offset = 0) {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate() + offset, 0, minute);
}

export function time(date: Date) {
  return String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
}

export function daysOfWeek(date: Date, firstDay: number, hideWeekends: boolean) {
  const offset = (date.getDay() - firstDay + 7) % 7;
  return Array.from({ length: 7 }, (_, i) => at(date, 0, i - offset))
    .filter(day => !hideWeekends || day.getDay() % 6 !== 0);
}

export function minutes(day: Date, date: Date) {
  if (date < day) return 0;
  if (date >= at(day, 1440)) return 1440;
  return date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60;
}

type Block = { event: LaviniSchedulerEvent; from: number; to: number; column: number; count: number };

export function layout(day: Date, events: readonly LaviniSchedulerEvent[], min: number, max: number) {
  const blocks: Block[] = [];
  for (const event of events) {
    const from = Math.max(min, minutes(day, local(event.start)));
    const to = Math.min(max, minutes(day, local(event.end)));
    if (from < to) blocks.push({ event, from, to, column: 0, count: 1 });
  }
  blocks.sort((a, b) => a.from - b.from || b.to - a.to);

  // Uma mesma largura por grupo de sobreposições, inclusive nas cadeias A–B–C.
  const ends: number[] = [];
  let last = -1;
  let start = 0;
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.from >= last) {
      ends.length = 0;
      start = i;
    }
    const free = ends.findIndex(end => end <= block.from);
    block.column = free < 0 ? ends.length : free;
    ends[block.column] = block.to;
    last = Math.max(last, block.to);
    if (!blocks[i + 1] || blocks[i + 1].from >= last) {
      for (let j = start; j <= i; j++) blocks[j].count = ends.length;
    }
  }
  return blocks;
}
