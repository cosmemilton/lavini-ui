import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';

export type LaviniWorkbenchProps = ComponentProps<'section'> & {
  header?: ReactNode;
  toolbar?: ReactNode;
  inspector?: ReactNode;
  inspectorOpen?: boolean;
  inspectorWidth?: string | number;
  inspectorSticky?: boolean;
  inspectorOffset?: string | number;
  inspectorMaxHeight?: string | number;
  height?: string | number;
  footer?: ReactNode;
};

/** O atributo hidden preserva os controles nativos e o estado dos componentes. */
export function LaviniWorkbench({
  header, toolbar, children, inspector, inspectorOpen = true, inspectorWidth = '20rem',
  inspectorSticky = false, inspectorOffset = '1rem', inspectorMaxHeight, footer,
  className, style, height, ...props
}: LaviniWorkbenchProps) {
  return (
    <section className={cx('lavini-workbench', className)} data-contained={height != null || undefined}
      style={{ height, ...style }} {...props}>
      {(header != null || toolbar != null) && <header className="lavini-workbench-bar">
        {header != null && <div className="lavini-workbench-heading">{header}</div>}
        {toolbar != null && <div className="lavini-workbench-tools">{toolbar}</div>}
      </header>}
      <div className="lavini-workbench-layout">
        <div className="lavini-workbench-sheet">{children}</div>
        {inspector != null && <div className="lavini-workbench-inspector" hidden={!inspectorOpen}
          data-sticky={inspectorSticky || undefined} data-limited={inspectorMaxHeight != null || undefined}
          style={{ width: inspectorWidth, top: inspectorSticky ? inspectorOffset : undefined, maxHeight: inspectorMaxHeight }}>
          {inspector}
        </div>}
      </div>
      {footer != null && <footer className="lavini-workbench-footer">{footer}</footer>}
    </section>
  );
}
