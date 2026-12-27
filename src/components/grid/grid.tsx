import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../internal/cx';
import { responsive, type LaviniResponsive } from '../box/layout';
import { LaviniGridContainer, type GridOptions } from '../grid-container/grid-container';

export type LaviniGridSize = number | 'auto' | 'grow';
export type LaviniGridProps = ComponentPropsWithRef<'div'> & GridOptions & {
  container?: boolean;
  size?: LaviniResponsive<LaviniGridSize>;
  span?: LaviniResponsive<LaviniGridSize>;
};

function columns(size: LaviniGridSize) {
  return typeof size === 'number' ? `span ${Math.max(1, Math.trunc(size))}` : 'auto';
}

function flex(size: LaviniGridSize) {
  if (size === 'auto') return '0 1 auto';
  if (size === 'grow') return '1 1 0';
  const slots = Math.max(1, Math.trunc(size));
  return `0 1 calc((100% + var(--lavini-grid-current-col-gap)) * ${slots} / var(--lavini-grid-current-cols) - var(--lavini-grid-current-col-gap))`;
}

export function LaviniGrid({
  container = false, span, size = span, className, style,
  variant, preset, row, autoFill, autoFit, columns: count, templateColumns, minColumnWidth,
  gap, columnGap, rowGap, spacing, columnSpacing, rowSpacing, ...props
}: LaviniGridProps) {
  const item = {
    ...props,
    className: cx('lavini-grid', className),
    style: {
      ...responsive('grid-span', size, columns),
      ...responsive('grid-flex', size, flex),
      ...style,
    },
  };
  if (!container) return <div {...item} />;
  return (
    <LaviniGridContainer {...item} variant={variant} preset={preset} row={row} autoFit={autoFit}
      autoFill={autoFill} columns={count} templateColumns={templateColumns}
      minColumnWidth={minColumnWidth} gap={gap} columnGap={columnGap} rowGap={rowGap}
      spacing={spacing} columnSpacing={columnSpacing} rowSpacing={rowSpacing} />
  );
}
