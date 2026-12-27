import type { ElementType } from 'react';
import { cx } from '../../internal/cx';
import { Flow, type FlowAxis, type FlowProps, type FlowWrap } from '../box/flow';

export type LaviniStackProps<T extends ElementType = 'div'> = FlowProps<T, FlowWrap & {
  direction?: FlowAxis;
  divider?: boolean;
}>;

export function LaviniStack<T extends ElementType = 'div'>({
  direction = 'column', className, ...props
}: LaviniStackProps<T>) {
  return <Flow {...props} className={cx('lavini-stack', className)} axis={direction} />;
}
