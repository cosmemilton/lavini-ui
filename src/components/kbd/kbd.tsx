import { cloneElement, Fragment, isValidElement, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';

export type LaviniKbdProps = ComponentProps<'kbd'> & { asChild?: boolean };

export function LaviniKbd({ children, className, asChild, style, ...props }: LaviniKbdProps) {
  const child = asChild && isValidElement<ComponentProps<'kbd'>>(children) ? children : null;
  const root = {
    ...props,
    className: cx('lavini-kbd', child?.props.className, className),
    style: { ...child?.props.style, ...style },
  };
  return child ? cloneElement(child, root) : <kbd {...root}>{children}</kbd>;
}

export type LaviniKbdComboProps = Omit<ComponentProps<'kbd'>, 'children'> & {
  keys: readonly ReactNode[];
  plusLabel?: string;
};

/** Um atalho completo, com uma tecla por entrada. */
export function LaviniKbdCombo({ keys, plusLabel = 'mais', className, ...props }: LaviniKbdComboProps) {
  return (
    <kbd className={cx('lavini-kbd-combo', className)} {...props}>
      {keys.map((key, i) => (
        <Fragment key={i}>
          {i > 0 && <>
            <span className="lavini-sr-only"> {plusLabel} </span>
            <span aria-hidden="true" className="lavini-kbd-plus">+</span>
          </>}
          <LaviniKbd>{key}</LaviniKbd>
        </Fragment>
      ))}
    </kbd>
  );
}
