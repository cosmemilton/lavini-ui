import { cloneElement, isValidElement, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { badgeColors, type LaviniBadgeTone } from './tone';

export type LaviniBadgeProps = ComponentProps<'span'> & {
  asChild?: boolean;
  tone?: LaviniBadgeTone;
  variant?: 'solid' | 'outline' | 'soft';
  dot?: boolean;
  icon?: ReactNode;
  count?: number | string;
};

/** Etiqueta de uma linha. Com asChild o único filho recebe a aparência e os adornos. */
export function LaviniBadge({
  children, asChild, tone = 'default', variant = 'solid', dot, icon, count, className, style, ...props
}: LaviniBadgeProps) {
  const child = asChild && isValidElement<ComponentProps<'span'>>(children) ? children : null;
  const label = child ? child.props.children : children;
  const root = {
    ...props,
    'data-variant': variant,
    'data-tone': tone,
    className: cx('lavini-badge', asChild && 'lavini-focusable', child?.props.className, className),
    style: { ...badgeColors(tone), ...child?.props.style, ...style },
  };
  const content = (
    <>
      {dot && <span aria-hidden="true" className="lavini-badge-dot" />}
      {icon && <span aria-hidden="true" className="lavini-badge-icon">{icon}</span>}
      {label != null && <span className="lavini-badge-label" title={typeof label === 'string' ? label : undefined}>{label}</span>}
      {count != null && <span className="lavini-badge-count">{count}</span>}
    </>
  );
  return child ? cloneElement(child, root, content) : <span {...root}>{content}</span>;
}
