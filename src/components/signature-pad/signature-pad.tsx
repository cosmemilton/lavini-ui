'use client';

import { useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentProps, PointerEvent, Ref } from 'react';
import { Eraser, PenLine, Undo2, X } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniIcon } from '../icon';
import { cx } from '../../internal/cx';
import { useFormReset } from '../../internal/use-form-reset';
import { addPoint, isBlank, paint, paintStroke, png, startDrawing, svg } from './ink';
import type { Drawing, LaviniSignatureStroke, Stroke } from './ink';

export type { LaviniSignatureStroke } from './ink';

export type LaviniSignaturePadHandle = {
  clear(): void;
  undo(): void;
  isEmpty(): boolean;
  toDataURL(): string;
  toSVG(): string;
};

export type LaviniSignaturePadProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  apiRef?: Ref<LaviniSignaturePadHandle>;
  ariaLabel?: string;
  clearLabel?: string;
  undoLabel?: string;
  defaultValue?: string | null;
  defaultStrokes?: readonly LaviniSignatureStroke[];
  value?: string | null;
  disabled?: boolean;
  height?: string | number;
  name?: string;
  form?: string;
  onChange?: (dataUrl: string | null) => void;
  placeholder?: string;
  strokeColor?: string;
};

export function LaviniSignaturePad({
  apiRef, ariaLabel = 'Assinatura', clearLabel = 'Limpar assinatura', undoLabel = 'Desfazer último traço',
  defaultValue = null, defaultStrokes = [], value, disabled, height = 180, name, form, onChange,
  placeholder = 'Assine aqui', strokeColor, className, ...props
}: LaviniSignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const initial = value === undefined ? defaultValue : value;
  const [drawing, setDrawing] = useState(() => startDrawing(initial, value === undefined ? defaultStrokes : []));
  const [url, setUrl] = useState(initial);
  const [writing, setWriting] = useState(false);
  const active = useRef<{ id: number; stroke: Stroke } | null>(null);
  const image = useRef<HTMLImageElement | undefined>(undefined);
  const ink = useRef('');

  useFormReset(canvasRef, form, () => {
    if (value !== undefined) return;
    setDrawing(startDrawing(defaultValue, defaultStrokes));
    setUrl(defaultValue);
  });

  // Um valor externo substitui os traços. A devolução do próprio PNG preserva os vetores.
  useLayoutEffect(() => {
    if (value === undefined || value === url) return;
    setDrawing(startDrawing(value, []));
    setUrl(value);
  }, [value, url]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current!;
    active.current = null;
    setWriting(false);
    ink.current = getComputedStyle(canvas).color;
    const background = drawing.image;
    if (image.current?.src !== background) image.current = undefined;
    function redraw() {
      const box = canvas.getBoundingClientRect();
      if (!box.width || !box.height) return;
      canvas.width = Math.round(box.width * window.devicePixelRatio);
      canvas.height = Math.round(box.height * window.devicePixelRatio);
      paint(canvas, drawing, ink.current, image.current);
      if (value === undefined && drawing.strokes.length && (!background || image.current)) setUrl(png(canvas));
      if (active.current) paintStroke(canvas, active.current.stroke, ink.current, 0, false);
    }
    let pending: HTMLImageElement | undefined;
    if (background && /^data:image\//i.test(background) && !image.current) {
      pending = new Image();
      pending.onload = () => {
        image.current = pending;
        redraw();
      };
      pending.src = background;
    }
    redraw();
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    window.addEventListener('resize', redraw);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', redraw);
      if (pending) pending.onload = null;
    };
  }, [drawing, strokeColor, value, disabled]);

  function cancel() {
    active.current = null;
    setWriting(false);
    paint(canvasRef.current!, drawing, ink.current, image.current);
  }

  function commit(next: Drawing) {
    active.current = null;
    setWriting(false);
    const canvas = canvasRef.current!;
    paint(canvas, next, ink.current, next.image ? image.current : undefined);
    const data = isBlank(next) ? null : png(canvas);
    setDrawing(next);
    setUrl(data);
    onChange?.(data);
  }

  function clear() {
    if (!isBlank(drawing) || active.current) commit(startDrawing(null, []));
  }

  function undo() {
    if (drawing.strokes.length) commit({ ...drawing, strokes: drawing.strokes.slice(0, -1) });
    else clear();
  }

  useImperativeHandle(apiRef, () => ({
    clear, undo, isEmpty: () => isBlank(drawing),
    toDataURL: () => png(canvasRef.current!),
    toSVG: () => svg(canvasRef.current!, drawing, ink.current, image.current),
  }));

  function trace(event: PointerEvent<HTMLCanvasElement>, finish = false) {
    const pointer = active.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const start = Math.max(0, pointer.stroke.points.length - 1);
    const samples = event.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const point of samples.length ? samples : [event]) {
      addPoint(pointer.stroke, point.clientX - rect.left, point.clientY - rect.top, point.timeStamp);
    }
    if (finish) commit({ ...drawing, strokes: [...drawing.strokes, pointer.stroke] });
    else paintStroke(canvas, pointer.stroke, ink.current, start, false);
  }

  function begin(event: PointerEvent<HTMLCanvasElement>) {
    if (disabled || active.current || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const { width, height: h } = event.currentTarget.getBoundingClientRect();
    active.current = { id: event.pointerId, stroke: { width, height: h, points: [] } };
    setWriting(true);
    trace(event);
  }

  const blank = isBlank(drawing);
  return (
    <div {...props} className={cx('lavini-signature-pad', className)} data-disabled={disabled || undefined}>
      <div className="lavini-signature-pad-sheet" data-lavini-theme="light" style={{ height }}>
        <div className="lavini-signature-pad-baseline" aria-hidden="true"><X /></div>
        {blank && !writing && <span className="lavini-signature-pad-prompt" aria-hidden="true">{placeholder}</span>}
        <canvas ref={canvasRef} role="img" aria-label={ariaLabel} style={{ color: strokeColor }}
          onPointerDown={begin} onPointerMove={event => trace(event)}
          onPointerUp={event => trace(event, true)}
          onLostPointerCapture={event => { if (active.current?.id === event.pointerId) cancel(); }} />
      </div>
      <div className="lavini-signature-pad-footer">
        <span className="lavini-signature-pad-label"><LaviniIcon><PenLine /></LaviniIcon>{ariaLabel}</span>
        <LaviniButton size="sm" variant="soft" shape="circle" iconOnly icon={<Undo2 />}
          disabled={disabled || blank} aria-label={undoLabel} title={undoLabel} onClick={undo} />
        <LaviniButton size="sm" variant="soft" shape="circle" iconOnly icon={<Eraser />}
          disabled={disabled || blank} aria-label={clearLabel} title={clearLabel} onClick={clear} />
      </div>
      {name && <input type="hidden" name={name} form={form} disabled={disabled} value={url ?? ''} />}
    </div>
  );
}
