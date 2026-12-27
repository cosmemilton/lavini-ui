import { createElement, type ElementType, type ComponentPropsWithRef } from 'react';
import { cx } from '../../internal/cx';

export type LaviniTextVariant = 'title' | 'body' | 'kicker' | 'note';
export type LaviniTextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type LaviniTextTone = 'default' | 'strong' | 'soft' | 'plum' | 'emphasis' | 'onPlum' | 'inherit'
  | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

type Typography = {
  variant?: LaviniTextVariant;
  tone?: LaviniTextTone;
  family?: 'heading' | 'sans' | 'mono';
  size?: LaviniTextSize;
  weight?: number | 'normal' | 'medium' | 'semibold' | 'bold';
  tracking?: 'tight' | 'normal' | 'wide';
  emphasis?: 'default' | 'editorial';
  spacing?: 'tight' | 'normal' | 'relaxed';
  align?: 'start' | 'center' | 'end' | 'left' | 'right' | 'justify';
  inline?: boolean;
  wrap?: 'normal' | 'pretty' | 'balance' | 'anywhere';
  whiteSpace?: 'normal' | 'pre-wrap' | 'nowrap';
  truncate?: boolean | number;
};

export type LaviniTextProps<T extends ElementType = 'p'> = Typography & { as?: T }
  & Omit<ComponentPropsWithRef<T>, keyof Typography | 'as'>;

const tags = { title: 'h2', body: 'p', kicker: 'span', note: 'small' };
const weights = { normal: 400, medium: 500, semibold: 650, bold: 750 };

/** Semântica independente da escala tipográfica. Use em para destacar uma palavra. */
export function LaviniText<T extends ElementType = 'p'>({
  as, variant = 'body', tone, family, size, weight, tracking, emphasis, spacing, align, inline, wrap,
  whiteSpace, truncate, className, style, ...props
}: LaviniTextProps<T>) {
  const lines = truncate === true ? 1 : truncate ? Math.floor(truncate) : 0;
  return createElement(as ?? tags[variant], {
    ...props,
    className: cx('lavini-text', variant === 'kicker' && 'lavini-kicker', className),
    'data-variant': variant,
    'data-tone': tone,
    'data-family': family ?? (variant === 'title' ? 'heading' : undefined),
    'data-size': size,
    'data-tracking': tracking,
    'data-emphasis': emphasis,
    'data-spacing': spacing,
    'data-inline': inline || undefined,
    'data-truncate': lines > 1 ? 'multi' : lines === 1 ? 'single' : undefined,
    style: {
      fontWeight: typeof weight === 'string' ? weights[weight] : weight,
      textAlign: align,
      textWrap: wrap === 'anywhere' ? undefined : wrap,
      overflowWrap: wrap === 'anywhere' ? 'anywhere' : undefined,
      whiteSpace,
      WebkitLineClamp: lines > 1 ? lines : undefined,
      ...style,
    },
  });
}
