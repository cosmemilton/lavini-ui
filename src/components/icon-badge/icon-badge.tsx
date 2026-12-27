import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { badgeColors, type LaviniBadgeTone } from '../badge/tone';

export type LaviniIconBadgeProps = ComponentProps<'span'> & {
  icon?: ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: LaviniBadgeTone;
  shape?: 'tile' | 'circle' | 'flower';
  count?: number | string;
};

/** Azulejo sem comportamento interativo, com contador opcional. */
export function LaviniIconBadge({
  icon, size = 'md', shape = 'tile', tone = 'default', count, children, className, style, ...props
}: LaviniIconBadgeProps) {
  return (
    <span {...props} className={cx('lavini-icon-badge', className)}
      data-size={size} data-shape={shape} data-tone={tone}
      style={{ ...badgeColors(tone), ...style }}>
      {shape === 'flower' && (
        <svg aria-hidden="true" viewBox="0 0 60 60" className="lavini-icon-badge-corolla">
          {[0, 1, 2, 3, 4].map(i => (
            <path key={i} d="M30 44C9 29 11 0 30 0S51 29 30 44Z"
              transform={`rotate(${72 * i} 30 30)`} />
          ))}
        </svg>
      )}
      <span className="lavini-icon-badge-glyph">{icon ?? children}</span>
      {count != null && <span className="lavini-icon-badge-count">{count}</span>}
    </span>
  );
}
