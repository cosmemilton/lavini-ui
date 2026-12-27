import type { ElementType } from 'react';
import { cx } from '../../internal/cx';
import { Flow, type FlowProps, type FlowWrap } from '../box/flow';

export type LaviniRowProps<T extends ElementType = 'div'> = FlowProps<T, FlowWrap>;

/** A linha mantém os filhos juntos até que wrap seja ativado. */
export function LaviniRow<T extends ElementType = 'div'>({ className, ...props }: LaviniRowProps<T>) {
  return <Flow {...props} className={cx('lavini-row', className)} axis="row" />;
}
