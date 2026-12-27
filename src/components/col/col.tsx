import type { ElementType } from 'react';
import { cx } from '../../internal/cx';
import { Flow, type FlowProps } from '../box/flow';

export type LaviniColProps<T extends ElementType = 'div'> = FlowProps<T>;

export function LaviniCol<T extends ElementType = 'div'>({ className, ...props }: LaviniColProps<T>) {
  return <Flow {...props} className={cx('lavini-col', className)} axis="column" />;
}
