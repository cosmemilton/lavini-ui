import type { LaviniDensity } from '../theme-provider/config';
import { createElement, type ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import type { LaviniResponsive, LaviniSpace } from '../box/layout';
import { LaviniContainer, type LaviniMaxWidth } from '../container';
import { LaviniStack } from '../stack';

type PageElement = 'main' | 'article' | 'div' | 'section';

export type LaviniPageProps<T extends PageElement = 'main'> = ComponentProps<T> & {
  as?: T;
  density?: LaviniDensity;
  fullWidth?: boolean;
  gap?: LaviniResponsive<LaviniSpace>;
  maxWidth?: LaviniResponsive<LaviniMaxWidth>;
  padding?: LaviniResponsive<LaviniSpace>;
  scrollable?: boolean;
  ribbons?: boolean;
};

export function LaviniPage<T extends PageElement = 'main'>({
  as, density, fullWidth, maxWidth = 'xl',
  gap = { base: 'lg', md: 'xl' }, padding = { base: 'md', sm: 'lg', lg: 'xl' },
  scrollable, ribbons = true, className, children, tabIndex, ...props
}: LaviniPageProps<T>) {
  return createElement(as ?? 'main', {
    ...props,
    className: cx('lavini-page', ribbons && 'lavini-ribbon', scrollable && 'lavini-focusable', className),
    'data-lavini-density': density,
    'data-scrollable': scrollable || undefined,
    tabIndex: tabIndex ?? (scrollable ? 0 : undefined),
  },
    <LaviniContainer maxWidth={maxWidth} fluid={fullWidth} padding={padding} className="lavini-page-inner">
      <LaviniStack gap={gap}>{children}</LaviniStack>
    </LaviniContainer>,
  );
}
