import type { ComponentProps, CSSProperties } from 'react';
import { cx } from '../../internal/cx';

export type LaviniButtonGroupProps = ComponentProps<'div'> & {
  orientation?: 'horizontal' | 'vertical';
  fullWidth?: boolean;
  gap?: CSSProperties['gap'];
};

/** Agrupa controles nativos. A seleção e a ordem de tabulação continuam nos filhos. */
export function LaviniButtonGroup({
  orientation = 'horizontal', fullWidth, gap = 0, className, style, ...props
}: LaviniButtonGroupProps) {
  return (
    <div role="group" {...props} className={cx('lavini-button-group', className)}
      data-orientation={orientation} data-full-width={fullWidth || undefined}
      style={{
        '--lavini-button-group-gap': typeof gap === 'number' ? gap + 'px' : gap,
        ...style,
      } as CSSProperties} />
  );
}
