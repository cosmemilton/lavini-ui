import type { LaviniDensity } from '../theme-provider/config';
import { createElement, type ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import { responsive, space, type LaviniResponsive, type LaviniSpace } from '../box/layout';
import { LaviniSeparator } from '../separator';

type ToolbarElement = 'div' | 'footer' | 'form' | 'header' | 'section';
type Options = {
  align?: 'center' | 'start' | 'end' | 'stretch';
  justify?: 'start' | 'end' | 'between';
  gap?: LaviniResponsive<LaviniSpace>;
  density?: LaviniDensity;
  compact?: boolean;
  wrap?: boolean;
  inset?: boolean;
};

export type LaviniToolbarProps<T extends ToolbarElement = 'div'> = Options & { as?: T }
  & Omit<ComponentProps<T>, keyof Options | 'as'>;

/** Agrupamento visual. Os controles mantêm a ordem nativa de tabulação. */
export function LaviniToolbar<T extends ToolbarElement = 'div'>({
  as, align = 'center', justify = 'between', compact, density = compact ? 'compact' : undefined,
  wrap = true, inset = true, gap = 'md', className, style, ...props
}: LaviniToolbarProps<T>) {
  return createElement(as ?? 'div', {
    ...props,
    className: cx('lavini-toolbar', className),
    'data-align': align,
    'data-justify': justify,
    'data-lavini-density': density,
    'data-wrap': wrap || undefined,
    'data-inset': inset || undefined,
    style: { ...responsive('toolbar-gap', gap, space), ...style },
  });
}

export type LaviniToolbarGroupProps = ComponentProps<'div'> & {
  divider?: boolean;
};

export function LaviniToolbarGroup({ divider, className, children, ...props }: LaviniToolbarGroupProps) {
  return (
    <div {...props} className={cx('lavini-toolbar-group', className)}>
      {divider && <LaviniSeparator aria-hidden="true" orientation="vertical" length="1.75rem" spacing={0} />}
      {children}
    </div>
  );
}
