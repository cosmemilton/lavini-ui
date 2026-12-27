import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { badgeColors, type LaviniBadgeTone } from '../badge/tone';
import { LaviniCard } from '../card';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniTimelineVariant = 'default' | 'connected';

export type LaviniTimelineItem = {
  id?: string | number;
  label?: ReactNode;
  marker?: ReactNode;
  tone?: LaviniBadgeTone;
  title?: ReactNode;
  description?: ReactNode;
  content?: ReactNode;
  trailing?: ReactNode;
};

export type LaviniTimelineProps = Omit<ComponentProps<'ol'>, 'children'> & {
  items: readonly LaviniTimelineItem[];
  labelWidth?: string | number;
  tone?: LaviniBadgeTone;
  variant?: LaviniTimelineVariant;
  alternate?: boolean;
};

/** A ordem de leitura não muda quando os cartões alternam de lado. */
export function LaviniTimeline({
  items, tone = 'plum', variant = 'default', labelWidth = '7rem', alternate,
  className, style, ...props
}: LaviniTimelineProps) {
  const labels = items.some(item => item.label != null);
  return (
    <ol {...props} className={cx('lavini-timeline', className)} data-variant={variant}
      data-alternate={alternate || undefined} data-labels={labels || undefined}
      style={{ '--lavini-timeline-label': typeof labelWidth === 'number' ? labelWidth + 'px' : labelWidth,
        ...style } as CSSProperties}>
      {items.map(({ id, label, marker, tone: color = tone, title, description, content, trailing }, index) =>
        <li key={id ?? index} className="lavini-timeline-event">
          {label != null && <div className="lavini-timeline-label">{label}</div>}
          <span className="lavini-timeline-rail" aria-hidden="true">
            {marker != null
              ? <LaviniIconBadge size="sm" shape="circle" tone={color} icon={marker} />
              : <span className="lavini-timeline-dot" style={badgeColors(color)} />}
          </span>
          <LaviniCard className="lavini-timeline-card" bodyPadding=".95rem clamp(.9rem, 4cqi, 1.2rem)"
            header={(title != null || trailing != null) &&
              <div className="lavini-timeline-heading">
                {title != null && <h3 className="lavini-timeline-title">{title}</h3>}
                {trailing}
              </div>}
            description={description}>
            {content}
          </LaviniCard>
        </li>)}
    </ol>
  );
}
