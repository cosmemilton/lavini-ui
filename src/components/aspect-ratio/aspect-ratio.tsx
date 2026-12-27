'use client';

import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniBadge } from '../badge';

const radii = {
  none: 0,
  tile: 'var(--lavini-radius-tile)',
  photo: 'var(--lavini-radius-photo)',
  card: 'var(--lavini-radius-card)',
  panel: 'var(--lavini-radius-panel)',
  pill: 'var(--lavini-radius-pill)',
};

export type LaviniAspectRatioProps = ComponentPropsWithRef<'div'> & {
  ratio?: number;
  surface?: 'none' | 'glass' | 'tint' | 'deep';
  radius?: keyof typeof radii | CSSProperties['borderRadius'];
  center?: boolean;
  label?: ReactNode;
};

export function LaviniAspectRatio({
  ratio = 16 / 9, surface = 'none', radius = 'photo', center = false, label, className, style,
  children, ...props
}: LaviniAspectRatioProps) {
  const borderRadius = Object.hasOwn(radii, radius) ? radii[radius as keyof typeof radii] : radius;
  const aspectRatio = Number.isFinite(ratio) && ratio > 0 ? String(ratio) : '16 / 9';

  return (
    <div {...props} className={cx('lavini-aspect-ratio', className)} data-surface={surface}
      data-center={center || undefined} style={{ aspectRatio, borderRadius, ...style }}>
      <div className="lavini-aspect-ratio-content">{children}</div>
      {label != null && <LaviniBadge className="lavini-aspect-ratio-label">{label}</LaviniBadge>}
    </div>
  );
}
