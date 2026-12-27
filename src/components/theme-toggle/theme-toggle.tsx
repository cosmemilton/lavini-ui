'use client';

import type { ComponentProps } from 'react';
import { LaviniButton } from '../button';
import { cx } from '../../internal/cx';
import { strings } from '../../internal/strings';
import { useLaviniTheme } from '../theme-provider';
import { choices, Sky, SkyIcon, type LaviniThemeChoiceProps } from './sky';

export type LaviniThemeToggleProps = Omit<ComponentProps<'button'>, 'children'> & LaviniThemeChoiceProps & {
  presentation?: 'wide' | 'compact';
  align?: 'start' | 'center' | 'end';
  label?: string;
};

/** Alterna as opções na ordem fornecida, inclusive por teclado. */
export function LaviniThemeToggle({
  themes, presentation = 'wide', getThemeLabel, getThemeIcon, label = strings.theme,
  labelVisibility = 'auto', align = 'center', className, disabled, onClick, ...props
}: LaviniThemeToggleProps) {
  const { theme, themes: registered, setTheme } = useLaviniTheme();
  const list = choices(registered, themes);
  const current = list.findIndex(item => item.name === theme.name);
  const active = list[current] ?? theme;
  const next = list[(current + 1) % list.length];
  const icon = getThemeIcon?.(active) ?? <SkyIcon mode={active.base} />;
  const name = getThemeLabel?.(active) ?? active.label;
  const compact = presentation === 'compact';

  return (
    <LaviniButton unstyled className={cx('lavini-theme-toggle', className)} data-presentation={presentation}
      data-mode={active.base} data-align={align} aria-label={`${label} · ${name} → ${getThemeLabel?.(next) ?? next.label}`}
      {...props} disabled={disabled || (list.length === 1 && current === 0)}
      onClick={event => {
        onClick?.(event);
        if (!event.defaultPrevented) setTheme(next.name);
      }}>
      <span className="lavini-theme-toggle-track" aria-hidden="true">
        {!compact && <Sky mode={active.base} />}
        <span className="lavini-theme-toggle-knob">
          <span key={active.name}>{icon}</span>
        </span>
      </span>
      {labelVisibility === 'visible' && <span aria-live="polite">{name}</span>}
    </LaviniButton>
  );
}