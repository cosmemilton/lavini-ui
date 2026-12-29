'use client';

import {
  arrow, autoUpdate, flip, hide, offset, safePolygon, shift, size, useClick, useDismiss,
  useFloating, useFloatingNodeId, useFocus, useHover, useInteractions, useRole,
  useTransitionStatus, type Placement, type UseDismissProps, type UseRoleProps,
} from '@floating-ui/react';
import { useEffect, useRef } from 'react';
import { useControllable } from './use-controllable';

/** Opções comuns de abertura, semântica e posicionamento. */
export type LayerOptions = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  mode?: 'click' | 'hover' | 'manual';
  role?: UseRoleProps['role'];
  placement?: Placement;
  gap?: number;
  centered?: boolean;
  dismissOnEscape?: boolean;
  dismissOnOutsidePress?: UseDismissProps['outsidePress'];
};

/** Estado e interações da camada. Use centered para dispensar a âncora. */
export function useLayer({
  open: controlled, defaultOpen = false, onOpenChange, mode = 'click', role = 'dialog',
  placement = 'bottom-start', gap = 20, centered = false,
  dismissOnEscape = true, dismissOnOutsidePress = true,
}: LayerOptions = {}) {
  const [open, setOpen] = useControllable(controlled, defaultOpen, onOpenChange);
  const nodeId = useFloatingNodeId();
  const stem = useRef<HTMLSpanElement>(null);
  const notifiedHidden = useRef(false);
  const floating = useFloating<HTMLElement>({
    nodeId, open, onOpenChange: setOpen, placement, strategy: 'fixed', transform: false,
    whileElementsMounted: centered ? undefined : autoUpdate,
    middleware: centered ? [] : [
      // Se os dois lados do eixo pedido não couberem, tente o eixo perpendicular.
      offset(gap), flip({ padding: 12, fallbackAxisSideDirection: 'end' }), shift({ padding: 12 }),
      size({
        padding: 12,
        apply({ availableHeight, availableWidth, elements, rects, placement }) {
          const { style } = elements.floating;
          const edge = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }[placement.split('-')[0]];
          const border = getComputedStyle(elements.floating).getPropertyValue(`border-${edge}-width`);
          style.setProperty('--lavini-stem-border', border);
          style.setProperty('--lavini-layer-height', `${Math.max(0, availableHeight)}px`);
          style.setProperty('--lavini-layer-width', `${Math.max(0, availableWidth)}px`);
          style.setProperty('--lavini-anchor-width', `${rects.reference.width}px`);
        },
      }),
      arrow({ element: stem, padding: 16 }),
      hide({ strategy: 'referenceHidden' }),
    ],
  });
  const { context, isPositioned, middlewareData } = floating;
  const referenceHidden = middlewareData.hide?.referenceHidden;
  // O portal não pode continuar interativo se a âncora sair completamente
  // da região visível de um ancestral com rolagem.
  useEffect(() => {
    if (!open || !isPositioned || !referenceHidden) {
      notifiedHidden.current = false;
    } else if (!notifiedHidden.current) {
      notifiedHidden.current = true;
      setOpen(false);
    }
  }, [open, isPositioned, referenceHidden, setOpen]);
  const interactions = [
    useRole(context, { role }),
    useClick(context, { enabled: mode === 'click' }),
    useHover(context, { enabled: mode === 'hover', delay: { open: 160, close: 100 }, handleClose: safePolygon() }),
    useFocus(context, { enabled: mode === 'hover' }),
    useDismiss(context, {
      escapeKey: dismissOnEscape, outsidePress: dismissOnOutsidePress,
      bubbles: { escapeKey: false, outsidePress: true },
    }),
  ];
  const events = useInteractions(interactions);
  const transition = useTransitionStatus(context, { duration: { open: 320, close: 160 } });
  return { ...floating, ...events, ...transition, centered, open, setOpen, nodeId, stem, gap, interactions };
}

/** Objeto partilhado entre gatilho, painel e itens. */
export type Layer = ReturnType<typeof useLayer>;
