'use client';

import {
  FloatingFocusManager, FloatingNode, FloatingOverlay, FloatingTree, useFloatingTree,
  useMergeRefs, type FloatingFocusManagerProps,
} from '@floating-ui/react';
import {
  cloneElement, createContext, useContext, type ComponentProps, type HTMLProps,
  type ReactElement, type ReactNode,
} from 'react';
import { Bud } from './blossom';
import { cx } from './cx';
import { LayerPortal } from './layer-portal';
import type { Layer } from './use-layer';

const Depth = createContext(0);

/** Compartilha a árvore entre camadas aninhadas para que Escape feche a mais interna. */
export function LayerTree({ children }: { children: ReactNode }) {
  return useFloatingTree() ? children : <FloatingTree>{children}</FloatingTree>;
}

/** Aplica os eventos e compõe a ref do único elemento, sem criar outro botão. */
export function LayerTrigger({ layer, children }: { layer: Layer; children: ReactElement }) {
  const child = children as ReactElement<HTMLProps<HTMLElement>>;
  const ref = useMergeRefs([child.props.ref, layer.refs.setReference]);
  return cloneElement(child, { ...layer.getReferenceProps(child.props), ref });
}

/** O botão encosta no gatilho. O fio termina na borda externa do painel. */
export function Stem({ layer }: { layer?: Layer }) {
  const { x, y } = layer?.middlewareData.arrow ?? {};
  const gap = layer?.gap ?? 20;
  const axis = gap / 2;
  const bud = Math.min(8, gap);
  const start = bud - .5;
  return (
    <span ref={layer?.stem} className="lavini-stem" aria-hidden="true"
      data-side={layer?.placement.split('-')[0] ?? 'bottom'}
      style={{ left: layer ? x : `calc(50% - ${axis}px)`, top: y, width: gap, height: gap }}>
      <svg width={gap} height={gap} fill="none">
        <path d={`M${axis} ${start}Q${axis + .65} ${(gap + start) / 2} ${axis} ${gap}`}
          stroke="var(--lavini-line-control)" strokeWidth="1.5" />
        <Bud x={axis - bud / 2} y={0} size={bud} viewBox="2 2 20 20" />
      </svg>
    </span>
  );
}

/** Comportamento de foco e opções de transporte do painel. */
export type LayerPanelProps = ComponentProps<'div'> & Pick<FloatingFocusManagerProps,
  'initialFocus' | 'returnFocus' | 'modal' | 'closeOnFocusOut'> & {
  layer: Layer;
  portal?: boolean;
  portalRoot?: HTMLElement | ShadowRoot;
  stem?: boolean;
  manageFocus?: boolean;
  overlayProps?: ComponentProps<'div'>;
};

/** Posiciona, anima e gerencia o foco. Painéis centralizados recebem véu e bloqueio da rolagem. */
export function LayerPanel({
  layer, portal = true, portalRoot, stem = !layer.centered, modal = layer.centered, overlayProps,
  manageFocus = true, initialFocus, returnFocus = true, closeOnFocusOut = !modal,
  ref, style, className, children, ...props
}: LayerPanelProps) {
  const { context, refs, centered, isMounted, status, nodeId } = layer;
  const panelRef = useMergeRefs([ref, refs.setFloating]);
  const depth = useContext(Depth);
  if (!isMounted) return null;
  const zIndex = depth || centered ? `calc(var(--lavini-z-modal) + ${depth})` : 'var(--lavini-z-float)';
  const panel = (
    <div {...layer.getFloatingProps(props)} ref={panelRef}
      data-state={status} data-side={centered ? 'center' : layer.placement.split('-')[0]}
      className={cx('lavini-layer', className)}
      style={{ ...(!centered && { ...layer.floatingStyles, zIndex }), ...style }}>
      {stem && <Stem layer={layer} />}
      {children}
    </div>
  );
  const managed = manageFocus ? (
    <FloatingFocusManager context={context} modal={modal} initialFocus={initialFocus}
      returnFocus={returnFocus} closeOnFocusOut={closeOnFocusOut} restoreFocus>
      {panel}
    </FloatingFocusManager>
  ) : panel;
  const body = (
    <FloatingNode id={nodeId}>
      <Depth value={depth + 1}>
        {centered ? (
          <FloatingOverlay lockScroll {...overlayProps} data-state={status}
            className={cx('lavini-overlay', overlayProps?.className)} style={{ zIndex, ...overlayProps?.style }}>
            {managed}
          </FloatingOverlay>
        ) : managed}
      </Depth>
    </FloatingNode>
  );
  return portal
    ? <LayerPortal source={layer.elements.domReference} root={portalRoot}>{body}</LayerPortal>
    : body;
}
