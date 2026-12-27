'use client';

import { cx } from '../../internal/cx';
import { LaviniDialog, type LaviniDialogProps } from '../dialog';

export type LaviniDrawerSide = 'right' | 'left' | 'bottom' | 'top';
export type LaviniDrawerProps = Omit<LaviniDialogProps, 'art' | 'presentation'> & { side?: LaviniDrawerSide };

/** Painel de borda. Só o conteúdo central rola entre o título e as ações. */
export function LaviniDrawer({ side = 'right', children, className, ...props }: LaviniDrawerProps) {
  return (
    <LaviniDialog {...props} presentation="center" className={cx('lavini-drawer', className)} data-drawer-side={side}>
      {controls => (
        <div className="lavini-drawer-body">
          {typeof children === 'function' ? children(controls) : children}
        </div>
      )}
    </LaviniDialog>
  );
}
