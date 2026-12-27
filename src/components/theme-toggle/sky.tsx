'use client';

import type { ReactNode } from 'react';
import type { LaviniThemeConfig, LaviniThemeMode } from '../theme-provider';

export type LaviniThemeChoiceProps = {
  themes?: readonly (LaviniThemeConfig | string)[];
  getThemeLabel?: (theme: LaviniThemeConfig) => string;
  getThemeIcon?: (theme: LaviniThemeConfig) => ReactNode;
  labelVisibility?: 'visible' | 'hidden' | 'auto';
};

/** Filtra e ordena apenas paletas registradas no provedor. */
export function choices(registered: readonly LaviniThemeConfig[], options: LaviniThemeChoiceProps['themes']) {
  if (!options) return registered;
  const names = new Set<string>();
  const list: LaviniThemeConfig[] = [];
  for (const option of options) {
    const name = typeof option === 'string' ? option : option.name;
    const theme = registered.find(item => item.name === name);
    if (!theme || names.has(name)) continue;
    list.push(typeof option === 'string' ? theme : option);
    names.add(name);
  }
  return list.length ? list : registered;
}

/** Ícones com o mesmo centro e o mesmo peso de traço nas duas apresentações. */
export function SkyIcon({ mode }: { mode: LaviniThemeMode }) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" aria-hidden="true">
      {mode === 'light' ? (
        <>
          <circle cx="12" cy="12" r="4.75" />
          <path d="M12 1.6v2.2M12 20.2v2.2M1.6 12h2.2M20.2 12h2.2M4.65 4.65l1.55 1.55m11.6 11.6 1.55 1.55M4.65 19.35l1.55-1.55M17.8 6.2l1.55-1.55" />
        </>
      ) : mode === 'dark' ? (
        <>
          <path d="M11 2.5A9.65 9.65 0 1 0 21.5 13 7.8 7.8 0 0 1 11 2.5Z" />
          <path d="M18.2 2.6q.2 3 3.2 3.2-3 .2-3.2 3.2Q18 6 15 5.8q3-.2 3.2-3.2" fill="currentColor" strokeWidth=".9" />
        </>
      ) : (
        <>
          <rect x="2" y="3.7" width="20" height="13.6" rx="3" />
          <path d="M8.5 21h7M12 17.3V21M12 7a3.5 3.5 0 0 1 0 7Z" fill="currentColor" strokeWidth="1.2" />
        </>
      )}
    </svg>
  );
}

/** As duas ondas formam o horizonte contínuo da chave e das miniaturas. */
export function Sky({ mode }: { mode: LaviniThemeMode }) {
  return (
    <span aria-hidden="true" className="lavini-theme-toggle-sky" data-lavini-theme={mode === 'light' ? 'light' : 'dark'} data-sky={mode}>
      <span data-lavini-theme="light" className="lavini-theme-toggle-dawn" />
      <svg viewBox="0 0 120 56" preserveAspectRatio="none">
        <g className="lavini-theme-toggle-stars">
          <path d="M30 7q.4 5 5 5-4.6.4-5 5-.4-4.6-5-5 4.6 0 5-5Zm32 11q.3 3.3 3.5 3.5Q62.3 22 62 25q-.3-3-3.5-3.5Q61.7 21.3 62 18Z" />
          <circle cx="16" cy="24" r="1.6" /><circle cx="45" cy="19" r="1.4" />
          <circle cx="54" cy="9" r="1" /><circle cx="98" cy="12" r="1.5" />
          <circle cx="108" cy="20" r="1" />
        </g>
        <path fill="currentColor" opacity=".18" d="M0 48C26 40 34 16 64 29S106 42 120 24V56H0Z" />
        <path fill="currentColor" opacity=".35" d="M0 33C27 24 40 61 83 35Q108 23 120 26V56H0Z" />
        <path fill="currentColor" opacity=".6" d="M0 39C47 65 80 35 120 42V56H0Z" />
      </svg>
    </span>
  );
}