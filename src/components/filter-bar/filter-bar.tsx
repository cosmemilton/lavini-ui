import type { LaviniDensity } from '../theme-provider/config';
import { createElement, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniButton, type LaviniButtonProps } from '../button';

type Tag = 'div' | 'footer' | 'form' | 'header' | 'section';

type Options<T extends Tag> = {
  as?: T;
  align?: 'center' | 'start' | 'end' | 'stretch';
  justify?: 'start' | 'end' | 'between';
  gap?: CSSProperties['gap'];
  compact?: boolean;
  density?: LaviniDensity;
  inset?: boolean;
  withinCard?: boolean;
  wrap?: boolean;
  search?: ReactNode;
  summary?: ReactNode;
  summaryRule?: boolean;
  summaryGap?: CSSProperties['gap'];
  marginBlock?: CSSProperties['marginBlock'];
  clear?: ReactNode;
};

export type LaviniFilterBarProps<T extends Tag = 'div'> = Options<T> & Omit<ComponentPropsWithRef<T>, keyof Options<T>>;

export type LaviniFilterOptionProps = LaviniButtonProps & { count?: ReactNode; appearance?: 'default' | 'pill' };

/** Aceita filtros livres ou FilterOption. O formulário da aplicação mantém os valores. */
export function LaviniFilterBar<T extends Tag = 'div'>({
  as, align = 'center', justify = 'start', gap, compact, density, inset, withinCard, wrap = true,
  search, summary, summaryRule, summaryGap, marginBlock, clear, children, className, style, ...props
}: LaviniFilterBarProps<T>) {
  return createElement(as ?? 'div', {
    ...props,
    className: cx('lavini-filter-bar', className),
    'data-lavini-density': density ?? (compact ? 'compact' : undefined),
    'data-align': align,
    'data-justify': justify,
    'data-inset': inset || undefined,
    'data-within-card': withinCard || undefined,
    'data-wrap': wrap,
    style: { gap, marginBlock, ...style },
  },
    <div className="lavini-filter-bar-controls">
      {children}
      {search != null && <div className="lavini-filter-bar-search">{search}</div>}
    </div>,
    (summary != null || clear != null) && (
      <div className="lavini-filter-bar-summary" data-rule={summaryRule || undefined} data-clear={clear != null || undefined} style={{ gap: summaryGap }}>
        <span aria-live="polite">{summary}</span>
        {clear}
      </div>
    ),
  );
}

/** O contador faz parte do nome acessível do botão. */
export function LaviniFilterOption({
  active = false, size = 'sm', count, appearance = 'default', children, className, ...props
}: LaviniFilterOptionProps) {
  return (
    <LaviniButton variant={active ? 'primary' : 'secondary'} aria-pressed={active}
      size={size} unstyled={appearance === 'pill'} data-appearance={appearance} data-active={active || undefined} {...props} className={cx('lavini-filter-bar-option', className)}>
      {children}
      {count != null && <span className="lavini-filter-bar-count">{count}</span>}
    </LaviniButton>
  );
}
