import { createElement, type ComponentPropsWithRef, type CSSProperties, type ElementType } from 'react';
import { cx } from '../../internal/cx';
import { length, responsive, space, type LaviniBreakpoint, type LaviniResponsive, type LaviniSpace } from './layout';

type Measure = LaviniResponsive<number | string>;
export type LaviniBoxSurface = 'none' | 'glass' | 'tint' | 'deep';
export type LaviniBoxRadius = 'none' | 'tile' | 'photo' | 'card' | 'panel' | 'pill' | number;
export type LaviniBoxElevation = 'none' | 'card' | 'pill' | 'float';

export type BoxOptions = {
  width?: Measure;
  minWidth?: Measure;
  maxWidth?: Measure;
  height?: Measure;
  minHeight?: Measure;
  maxHeight?: Measure;
  fullWidth?: boolean;
  margin?: LaviniSpace;
  marginInline?: LaviniSpace;
  marginBlock?: LaviniSpace;
  padding?: LaviniSpace;
  paddingInline?: LaviniSpace;
  paddingBlock?: LaviniSpace;
  hiddenFrom?: LaviniBreakpoint;
  visibleFrom?: LaviniBreakpoint;
  overflow?: CSSProperties['overflow'];
  overflowX?: CSSProperties['overflowX'];
  overflowY?: CSSProperties['overflowY'];
  position?: 'static' | 'relative' | 'sticky';
  top?: string | number;
  zIndex?: number | 'float' | 'modal' | 'toast';
  surface?: LaviniBoxSurface;
  radius?: LaviniBoxRadius;
  elevation?: LaviniBoxElevation;
  border?: number | 'none' | 'thin' | 'thick';
  borderColor?: string;
};

export type LaviniBoxProps<T extends ElementType = 'div'> = BoxOptions & { as?: T }
  & Omit<ComponentPropsWithRef<T>, keyof BoxOptions | 'as'>;

function inset(value?: LaviniSpace) {
  return value == null ? undefined : space(value);
}

/** A caixa sem superfície preserva o fundo do elemento escolhido em as. */
export function LaviniBox<T extends ElementType = 'div'>({
  as, width, minWidth, maxWidth, height, minHeight, maxHeight, fullWidth,
  margin, marginInline, marginBlock, padding, paddingInline, paddingBlock,
  hiddenFrom, visibleFrom, overflow, overflowX, overflowY, position, top, zIndex,
  surface = 'none', radius = surface === 'none' ? 'none' : 'card',
  elevation = surface === 'glass' ? 'card' : 'none',
  border = surface === 'glass' ? 'thin' : 'none', borderColor,
  className, style, ...props
}: LaviniBoxProps<T>) {
  const borderWidth = typeof border === 'number' ? border : { none: 0, thin: 1, thick: 2 }[border];
  return createElement(as ?? 'div', {
    ...props,
    className: cx('lavini-box', surface === 'deep' && 'lavini-ribbon', className),
    'data-surface': surface,
    'data-hidden-from': hiddenFrom,
    'data-visible-from': visibleFrom,
    style: {
      ...responsive('box-w', fullWidth ? '100%' : width, length),
      ...responsive('box-min-w', minWidth, length),
      ...responsive('box-max-w', maxWidth, length),
      ...responsive('box-h', height, length),
      ...responsive('box-min-h', minHeight, length),
      ...responsive('box-max-h', maxHeight, length),
      // Propriedades de eixo vazias apagariam o valor geral aplicado antes delas.
      margin: inset(margin),
      ...(marginInline != null && { marginInline: space(marginInline) }),
      ...(marginBlock != null && { marginBlock: space(marginBlock) }),
      padding: inset(padding),
      ...(paddingInline != null && { paddingInline: space(paddingInline) }),
      ...(paddingBlock != null && { paddingBlock: space(paddingBlock) }),
      overflow,
      ...(overflowX != null && { overflowX }),
      ...(overflowY != null && { overflowY }),
      position, top,
      zIndex: typeof zIndex === 'string' ? `var(--lavini-z-${zIndex})` : zIndex,
      borderWidth: borderWidth || undefined,
      borderStyle: borderWidth ? 'solid' : undefined,
      borderColor: borderColor ?? (borderWidth ? 'var(--lavini-line)' : undefined),
      borderRadius: typeof radius === 'number' ? radius : radius === 'none' ? undefined : `var(--lavini-radius-${radius})`,
      boxShadow: elevation === 'none' ? undefined : `var(--lavini-shadow-${elevation})`,
      ...style,
    },
  });
}
