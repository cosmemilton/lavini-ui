'use client';

import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import { LayerPortal } from '../../internal/layer-portal';

export type LaviniPortalPosition = `${'top' | 'bottom'}-${'left' | 'center' | 'right'}`;
export type LaviniPortalProps = ComponentProps<'div'> & {
  container?: HTMLElement | ShadowRoot;
  source?: Element | null;
  disabled?: boolean;
  position?: LaviniPortalPosition;
  offset?: number | string;
};

/** Sem posição, apenas transporta o conteúdo. Com posição, fixa uma cápsula na janela. */
export function LaviniPortal({ container, source, disabled, position, offset, children, className, style, ...props }: LaviniPortalProps) {
  const inset = typeof offset === 'number' ? offset + 'px' : offset;
  const node = (
    <div className={cx('lavini-portal', className)} data-position={position}
      style={{ ...(inset && { '--lavini-portal-offset': inset }), ...style }} {...props}>
      {children}
    </div>
  );
  return disabled ? node : <LayerPortal root={container} source={source}>{node}</LayerPortal>;
}
