import { createElement, type ComponentPropsWithRef, type CSSProperties } from 'react';
import { cx } from '../../internal/cx';
import { length, responsive, space, type LaviniResponsive, type LaviniSpace } from '../box/layout';

export type LaviniGridPreset = 'filters' | 'form' | 'metrics';
export type LaviniGridContainerVariant = 'columns' | 'row' | 'autoFit' | 'autoFill';

export type GridOptions = {
  variant?: LaviniGridContainerVariant;
  preset?: LaviniGridPreset;
  columns?: LaviniResponsive<number>;
  templateColumns?: LaviniResponsive<string>;
  minColumnWidth?: LaviniResponsive<number | string>;
  autoFit?: boolean;
  autoFill?: boolean;
  row?: boolean;
  gap?: LaviniResponsive<LaviniSpace>;
  rowGap?: LaviniResponsive<LaviniSpace>;
  columnGap?: LaviniResponsive<LaviniSpace>;
  spacing?: LaviniResponsive<LaviniSpace>;
  rowSpacing?: LaviniResponsive<LaviniSpace>;
  columnSpacing?: LaviniResponsive<LaviniSpace>;
};

type GridElement = 'article' | 'div' | 'footer' | 'form' | 'section';
export type LaviniGridContainerProps<T extends GridElement = 'div'> = GridOptions & { as?: T }
  & Omit<ComponentPropsWithRef<T>, keyof GridOptions | 'as'>;

const presets = { filters: '13rem', form: '18rem', metrics: '11rem' };

export function LaviniGridContainer<T extends GridElement = 'div'>({
  as, variant, preset, row, autoFit, autoFill, columns, templateColumns, minColumnWidth,
  spacing, rowSpacing, columnSpacing, gap = spacing ?? 'md', rowGap = rowSpacing,
  columnGap = columnSpacing, className, style, ...props
}: LaviniGridContainerProps<T>) {
  const Root: GridElement = as ?? 'div';
  const automatic = preset || minColumnWidth != null || autoFit;
  const mode = row ? 'row' : variant ?? (autoFill ? 'autoFill' : automatic ? 'autoFit' : 'columns');
  const minimum = minColumnWidth ?? (preset ? presets[preset] : undefined);

  const vars: CSSProperties = {
    ...responsive('grid-cols', columns, n => String(Math.max(1, Math.trunc(n)))),
    ...responsive('grid-min', minimum, length),
    ...responsive('grid-template', templateColumns),
    ...responsive('grid-gap', gap, space),
    ...responsive('grid-row-gap', rowGap, space),
    ...responsive('grid-col-gap', columnGap, space),
  };
  return createElement(Root, {
    ...props,
    className: cx('lavini-grid-container', className),
    'data-layout': mode,
    style: { ...vars, ...style },
  });
}
