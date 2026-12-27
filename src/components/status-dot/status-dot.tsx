import type { ComponentProps } from 'react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { badgeColors, type LaviniBadgeTone } from '../badge/tone';

export type LaviniStatusDotSize = 'sm' | 'md' | 'lg';
export type LaviniStatusDotProps = ComponentProps<'span'> & {
  label?: string;
  tone?: LaviniBadgeTone;
  pulse?: boolean;
  size?: LaviniStatusDotSize;
};

/** Sem label, só o sinal é decorativo. O texto ao lado pode ser composto com children. */
export function LaviniStatusDot({
  label, tone = 'default', pulse, size = 'md', className, style, children, ...props
}: LaviniStatusDotProps) {
  const neutral = tone === 'default' || tone === 'secondary';
  return (
    <span className={cx('lavini-status-dot', className)} style={{ ...badgeColors(neutral ? 'neutral' : tone), ...style }}
      data-size={size} data-pulse={pulse || undefined} data-tone={tone} {...props}>
      <span className="lavini-status-dot-halo" aria-hidden="true">
        <Blossom size="100%" center={false} />
        <span className="lavini-status-dot-core" />
      </span>
      {label && <span className="lavini-sr-only">{label}</span>}
      {children != null && <span className="lavini-status-dot-text">{children}</span>}
    </span>
  );
}
