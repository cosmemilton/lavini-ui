'use client';

import type { LaviniDensity } from '../theme-provider/config';

import type { ComponentProps, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { strings } from '../../internal/strings';

export type LaviniButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost';
export type LaviniButtonTone = 'default' | 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'info' | 'neutral';
export type LaviniButtonShape = 'default' | 'pill' | 'square' | 'circle';
export type LaviniButtonPresentation = 'default' | 'icon' | 'arrow';

export type LaviniButtonProps = ComponentProps<'button'> & {
  variant?: LaviniButtonVariant;
  tone?: LaviniButtonTone;
  size?: 'sm' | 'md' | 'lg';
  density?: LaviniDensity;
  shape?: LaviniButtonShape;
  presentation?: LaviniButtonPresentation;
  active?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  iconOnly?: boolean;
  arrow?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  unstyled?: boolean;
};

/** Ação nativa. Para botões de ícone, informe aria-label ou um texto em children. */
export function LaviniButton({
  variant = 'primary', tone = 'default', size = 'md', density, shape = 'default',
  presentation = 'default', active, fullWidth, icon, trailingIcon,
  iconOnly = presentation === 'icon', arrow = presentation === 'arrow',
  loading, loadingLabel = strings.loading, unstyled, disabled, type = 'button',
  className, style, children, 'aria-label': label, ...props
}: LaviniButtonProps) {
  return (
    <button
      type={type}
      className={cx(!unstyled && 'lavini-button', 'lavini-focusable', className)}
      style={unstyled && loading ? { position: 'relative', ...style } : style}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      data-lavini-density={density}
      data-shape={shape}
      data-active={active || undefined}
      data-full-width={fullWidth || undefined}
      data-icon-only={iconOnly || undefined}
      data-arrow={(arrow && !iconOnly) || undefined}
      data-loading={loading || undefined}
      aria-pressed={active}
      {...props}
      aria-label={loading ? loadingLabel : label}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
    >
      <span className="lavini-button-content" style={loading ? { visibility: 'hidden' } : undefined}>
        {icon && <span className="lavini-button-icon" aria-hidden="true">{icon}</span>}
        {iconOnly && icon ? <span className="lavini-sr-only">{children}</span> : children}
        {!iconOnly && (trailingIcon || arrow) && (
          <span className="lavini-button-end" aria-hidden="true">
            {trailingIcon ?? <ArrowRight />}
          </span>
        )}
      </span>
      {loading && <Blossom className="lavini-button-spinner" size="1.45em" spinning />}
    </button>
  );
}
