import type { CSSProperties } from 'react';

export type LaviniBadgeTone = 'default' | 'plum' | 'primary' | 'secondary' | 'success' | 'warning'
  | 'danger' | 'info' | 'neutral';

/** Mesma leitura de tom para a etiqueta e o azulejo. */
export function badgeColors(tone: LaviniBadgeTone) {
  const semantic = tone === 'secondary' ? 'neutral'
    : tone === 'primary' || tone === 'default' || tone === 'plum' ? undefined : tone;
  return {
    '--lavini-badge-ink': semantic ? `var(--lavini-${semantic}-ink)` : 'var(--lavini-plum-strong)',
    '--lavini-badge-line': semantic ? `var(--lavini-${semantic}-line)` : 'var(--lavini-line-strong)',
    '--lavini-badge-soft': semantic ? `var(--lavini-${semantic}-soft)` : 'var(--lavini-tint-soft)',
    '--lavini-badge-solid': semantic ? `var(--lavini-${semantic}-soft)` : 'var(--lavini-tint)',
  } as CSSProperties;
}
