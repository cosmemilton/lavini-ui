import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cx } from '../../internal/cx';

export type LaviniFrameProps = ComponentPropsWithRef<'iframe'> & {
  title: string;
  framed?: boolean;
};

export function LaviniFrame({ title, framed = true, className, ...props }: LaviniFrameProps) {
  const document = (
    <iframe {...props} title={title} className={cx('lavini-frame', 'lavini-focusable', className)} />
  );
  return framed ? <FrameMount title={title}>{document}</FrameMount> : document;
}

/** A moldura também recebe uma foto estática na prévia inerte do catálogo. */
export function FrameMount({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="lavini-frame-mount">
      {children}
      <figcaption className="lavini-frame-plaque">{title}</figcaption>
    </figure>
  );
}
