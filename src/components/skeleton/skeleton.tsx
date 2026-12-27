import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import { LaviniCard } from '../card';
import { length } from '../box/layout';

export type LaviniSkeletonProps = Omit<ComponentProps<'div'>, 'children'> & {
  variant?: 'text' | 'photo' | 'circle' | 'card';
  animated?: boolean;
  lines?: number;
  width?: string | number;
  height?: string | number;
};

function Publication({ height }: Pick<LaviniSkeletonProps, 'height'>) {
  return (
    <LaviniCard bodyPadding=".5rem">
      <div className="lavini-skeleton-story" style={{ height: height == null ? undefined : `calc(${length(height)} - 1rem - 2px)` }}>
        <span className="lavini-skeleton-fill lavini-skeleton-photo" />
        <div className="lavini-skeleton-copy">
          <span className="lavini-skeleton-fill lavini-skeleton-tag" />
          <span className="lavini-skeleton-fill lavini-skeleton-headline" />
          <span className="lavini-skeleton-fill lavini-skeleton-summary" />
        </div>
        <span className="lavini-skeleton-fill lavini-skeleton-arrow" />
      </div>
    </LaviniCard>
  );
}

export function LaviniSkeleton({
  variant = 'text', animated = true, lines = 1, width, height, style, className, ...rest
}: LaviniSkeletonProps) {
  const count = Math.min(20, Math.max(1, Math.trunc(lines) || 1));
  const text = variant === 'text';
  return (
    <div {...rest} className={cx('lavini-skeleton', className)} aria-hidden="true"
      data-variant={variant} data-animated={animated || undefined}
      style={{ width: width ?? (variant === 'circle' ? height : undefined), height: text ? undefined : height, ...style }}>
      {variant === 'card' ? <Publication height={height} /> : text ? (
        Array.from({ length: count }, (_, i) =>
          <span key={i} className="lavini-skeleton-fill" style={{ height }} />)
      ) : <span className="lavini-skeleton-fill" />}
    </div>
  );
}
