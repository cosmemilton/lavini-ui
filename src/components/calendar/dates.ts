// Meio-dia local mantém o dia de calendário mesmo na mudança de horário de verão.
export function day(year: number, month: number, date = 1) {
  const result = new Date(0);
  result.setFullYear(year, month, date);
  result.setHours(12, 0, 0, 0);
  return result;
}

export function local(date: Date) {
  return day(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, count: number) {
  return day(date.getFullYear(), date.getMonth(), date.getDate() + count);
}

export function shiftMonth(date: Date, count: number) {
  const year = date.getFullYear();
  const month = date.getMonth() + count;
  const last = day(year, month + 1, 0);
  return day(year, month, Math.min(last.getDate(), date.getDate()));
}

export function clamp(date: Date, min?: Date, max?: Date) {
  if (min && date < min) return min;
  if (max && date > max) return max;
  return date;
}

export function grid(first: Date, weekStartsOn: number) {
  const offset = (first.getDay() + 7 - weekStartsOn) % 7;
  const length = addDays(shiftMonth(first, 1), -1).getDate();
  return Array.from({ length: Math.ceil((length + offset) / 7) }, (_, row) =>
    Array.from({ length: 7 }, (_, column) => addDays(first, row * 7 + column - offset)));
}

export function move(date: Date, key: string, byYear: boolean, weekStartsOn: number) {
  const weekday = (date.getDay() + 7 - weekStartsOn) % 7;
  switch (key) {
    case 'ArrowLeft': return addDays(date, -1);
    case 'ArrowRight': return addDays(date, 1);
    case 'ArrowUp': return addDays(date, -7);
    case 'ArrowDown': return addDays(date, 7);
    case 'Home': return addDays(date, -weekday);
    case 'End': return addDays(date, 6 - weekday);
    case 'PageUp': return shiftMonth(date, byYear ? -12 : -1);
    case 'PageDown': return shiftMonth(date, byYear ? 12 : 1);
  }
}
