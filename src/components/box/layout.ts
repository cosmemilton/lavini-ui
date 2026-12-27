import type { CSSProperties } from 'react';

export type LaviniBreakpoint = 'sm' | 'md' | 'lg' | 'xl';
export type LaviniResponsive<T> = T | Partial<Record<'base' | LaviniBreakpoint, T>>;

const scale = { xs: .25, sm: .5, md: 1, lg: 1.5, xl: 2 };
export type LaviniGap = keyof typeof scale;
export type LaviniSpace = LaviniGap | (string & {}) | number;

export function length(value: string | number): string {
  return typeof value === 'number' ? `${value}px` : value;
}

export function space(value: LaviniSpace): string {
  if (Object.hasOwn(scale, value)) return `calc(var(--lavini-gap) * ${scale[value as LaviniGap]})`;
  return length(value);
}

/** As faixas de 36, 48, 64 e 80rem são selecionadas no CSS, inclusive antes da hidratação. */
export function responsive<T extends string | number | boolean>(
  name: string,
  value: LaviniResponsive<T> | undefined,
  format: (v: T) => string = String,
): CSSProperties {
  if (value == null) return {};
  const vars: Record<string, string> = {};
  const sizes = typeof value === 'object' ? value : { base: value };
  for (const key of ['base', 'sm', 'md', 'lg', 'xl'] as const) {
    const size = sizes[key];
    if (size != null) vars[`--lavini-${name}${key === 'base' ? '' : '-' + key}`] = format(size);
  }
  return vars;
}
