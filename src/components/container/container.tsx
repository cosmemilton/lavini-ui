import { createElement, type ComponentPropsWithRef, type ElementType } from 'react';
import { cx } from '../../internal/cx';
import { length, responsive, space, type LaviniBreakpoint, type LaviniResponsive, type LaviniSpace } from '../box/layout';

const limits = { sm: '36rem', md: '48rem', lg: '64rem', xl: '80rem' };
export type LaviniMaxWidth = LaviniBreakpoint | (string & {}) | number;

type ContainerOptions = {
  fluid?: boolean;
  maxWidth?: LaviniResponsive<LaviniMaxWidth>;
  padding?: LaviniResponsive<LaviniSpace>;
  paddingInline?: LaviniResponsive<LaviniSpace>;
  paddingBlock?: LaviniResponsive<LaviniSpace>;
};

export type LaviniContainerProps<T extends ElementType = 'div'> = ContainerOptions & { as?: T }
  & Omit<ComponentPropsWithRef<T>, keyof ContainerOptions | 'as'>;

function limit(value: LaviniMaxWidth) {
  return Object.hasOwn(limits, value) ? limits[value as LaviniBreakpoint] : length(value);
}

/** Limita a largura total, já contando os recuos internos. */
export function LaviniContainer<T extends ElementType = 'div'>({
  as, fluid, maxWidth = 'xl', padding, paddingInline = padding, paddingBlock = padding,
  className, style, ...props
}: LaviniContainerProps<T>) {
  return createElement(as ?? 'div', {
    ...props,
    className: cx('lavini-container', className),
    style: {
      ...responsive('container-limit', fluid ? 'none' : maxWidth, limit),
      ...responsive('container-inline', paddingInline, space),
      ...responsive('container-block', paddingBlock, space),
      ...style,
    },
  });
}
