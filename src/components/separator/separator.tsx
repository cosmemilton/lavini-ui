import type { ComponentProps } from 'react';
import { Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { length, space, type LaviniSpace } from '../box/layout';

export type LaviniSeparatorProps = ComponentProps<'div'> & {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'line' | 'branch';
  length?: string | number;
  spacing?: LaviniSpace;
};

function Twig() {
  return (
    <svg className="lavini-separator-twig" viewBox="0 0 180 16" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 4 C55 4 101 14 130 13 Q160 13 180 6" fill="none" stroke="currentColor"
        strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function LaviniSeparator({
  orientation = 'horizontal', variant = 'line', length: size, spacing = 'md',
  className, style, children, role = 'separator', ...rest
}: LaviniSeparatorProps) {
  const vertical = orientation === 'vertical';
  const branch = variant === 'branch';
  const line = branch && !vertical ? <Twig /> : <span className="lavini-separator-line" />;
  const label = children ?? (branch ? <Bud size="1.25rem" /> : null);
  const dimensions = vertical
    ? { blockSize: size == null ? undefined : length(size), alignSelf: size == null ? 'stretch' : 'center', marginInline: space(spacing) }
    : { inlineSize: size == null ? undefined : length(size), marginBlock: space(spacing) };

  return (
    <div className={cx('lavini-separator', className)} role={role}
      aria-label={role === 'separator' && typeof children === 'string' ? children : undefined}
      aria-orientation={role === 'separator' ? orientation : undefined}
      data-orientation={orientation} data-variant={variant}
      style={{ ...dimensions, ...style }} {...rest}>
      {line}
      {label != null && <><span className="lavini-separator-label">{label}</span>{line}</>}
    </div>
  );
}
