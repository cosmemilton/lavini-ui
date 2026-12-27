import type { ComponentPropsWithRef, CSSProperties } from 'react';
import { cx } from '../../internal/cx';
import { space, type LaviniSpace } from '../box/layout';

export type LaviniCanvasProps = ComponentPropsWithRef<'div'> & {
  pattern?: 'dots' | 'grid' | 'none';
  align?: 'center' | 'start';
  contentWidth?: CSSProperties['width'];
  minHeight?: CSSProperties['minHeight'];
  padding?: LaviniSpace;
  framed?: boolean;
};

export function LaviniCanvas({
  pattern = 'dots', align = 'center', contentWidth = '100%', minHeight = '18rem',
  padding = 'clamp(1rem, 4vw, 2rem)', framed = true, className, style, children, ...props
}: LaviniCanvasProps) {
  return (
    <div {...props} className={cx('lavini-canvas', className)} data-pattern={pattern}
      data-align={align} data-framed={framed || undefined}
      style={{ minHeight, padding: space(padding), ...style }}>
      <div className="lavini-canvas-sheet" style={{ width: contentWidth }}>{children}</div>
    </div>
  );
}
