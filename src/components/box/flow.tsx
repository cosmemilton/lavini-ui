import { Children, Fragment, type ComponentPropsWithRef, type ElementType, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniBox, type BoxOptions } from './box';
import { responsive, space, type LaviniResponsive, type LaviniSpace } from './layout';

export type FlowOptions = {
  align?: LaviniResponsive<'start' | 'center' | 'end' | 'stretch' | 'baseline'>;
  justify?: LaviniResponsive<'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'>;
  gap?: LaviniResponsive<LaviniSpace>;
  grow?: LaviniResponsive<number | boolean>;
};

export type FlowProps<T extends ElementType, Extra = unknown> = FlowOptions & BoxOptions & Extra
  & { as?: T } & Omit<ComponentPropsWithRef<T>, keyof (FlowOptions & BoxOptions & Extra) | 'as'>;

export type FlowAxis = LaviniResponsive<'row' | 'column' | 'vertical' | 'horizontal'>;
export type FlowWrap = { wrap?: LaviniResponsive<boolean> };

function divided(children: ReactNode, list: boolean) {
  const Rule = list ? 'li' : 'span';
  return Children.toArray(children).map((child, i) => (
    <Fragment key={typeof child === 'object' && 'key' in child ? child.key : i}>
      {i > 0 && <Rule aria-hidden="true" className="lavini-box-rule" />}
      {child}
    </Fragment>
  ));
}

/** A mesma composição preserva os atributos nativos de Row, Col e Stack. */
export function Flow({
  as, align, justify, gap, grow, axis, wrap, divider, children, style, className, ...props
}: FlowProps<ElementType, FlowWrap & { axis: FlowAxis; divider?: boolean }>) {
  return (
    <LaviniBox {...props} as={as} className={cx('lavini-box-flow', className)}
      style={{
        ...responsive('flow-axis', axis, v => v === 'vertical' ? 'column' : v === 'horizontal' ? 'row' : v),
        ...responsive('flow-align', align, v => v === 'start' || v === 'end' ? 'flex-' + v : v),
        ...responsive('flow-justify', justify, v =>
          v === 'start' || v === 'end' ? 'flex-' + v : v === 'center' ? v : 'space-' + v),
        ...responsive('flow-wrap', wrap, v => v ? 'wrap' : 'nowrap'),
        ...responsive('flow-gap', gap, space),
        ...responsive('flow-grow', grow, v => String(Number(v))),
        ...style,
      }}>
      {divider ? divided(children, as === 'ul' || as === 'ol') : children}
    </LaviniBox>
  );
}
