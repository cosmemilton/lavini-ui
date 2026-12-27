'use client';

import { Ellipsis } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';
import { LinkMenu } from '../navigation-menu/link-menu';
import type { LaviniBreadcrumbProps } from './breadcrumb';

export function Fold({ items, linkComponent, label, buttonProps }: Pick<LaviniBreadcrumbProps, 'items' | 'linkComponent'> & {
  label: string;
  buttonProps?: LaviniBreadcrumbProps['moreProps'];
}) {
  return <LinkMenu items={items} label={label} linkComponent={linkComponent}
    trigger={<LaviniButton {...buttonProps} aria-label={label} variant="ghost" shape="circle"
      size="sm" icon={<Ellipsis />} iconOnly className={cx('lavini-breadcrumb-more', buttonProps?.className)} />} />;
}
