import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import { space, type LaviniSpace } from '../box/layout';
import { LaviniContainer } from '../container';

export type LaviniSiteRegionProps = ComponentProps<'section'> & { as?: 'section' | 'div' | 'header' | 'footer' | 'article'; marginBlock?: LaviniSpace; };
export function LaviniSiteRegion({ as = 'section', marginBlock, className, style, ...props }: LaviniSiteRegionProps) {
  return <LaviniContainer {...props} as={as} maxWidth="var(--lavini-site-width, min(90%, 75rem))" padding={0}
    style={{ marginBlock: marginBlock == null ? undefined : space(marginBlock), ...style }} className={cx('lavini-site-region', className)} />;
}
