'use client';

import { useCallback, useState, type ReactNode } from 'react';
import type { LaviniChartFrameProps } from './chart-frame';

export type PlotProps = Omit<LaviniChartFrameProps, 'height' | 'table' | 'children' | 'readings' | 'legend'> & {
  height?: number;
  frameClassName?: string;
  accessibleTableLabel?: ReactNode;
  categoryLabel?: string;
  valueLabel?: string;
  showGrid?: boolean;
};

export type LaviniLineChartCurve = 'smooth' | 'linear';

export function usePlot() {
  const [width, setWidth] = useState(580);
  const ref = useCallback((node: SVGSVGElement | null) => {
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width) setWidth(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, width };
}

const number = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 6 });
const compact = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 });
export function formatNumber(n: number) {
  return number.format(n);
}
export function shortNumber(n: number) {
  return Math.abs(n) >= 10000 ? compact.format(n) : formatNumber(n);
}

export function scale(values: readonly (number | null)[], domain: readonly number[] = [], count = 4) {
  let min = 0, max = 0;
  for (const n of [...values, ...domain]) {
    if (n == null || !Number.isFinite(n)) continue;
    min = Math.min(n, min);
    max = Math.max(n, max);
  }
  if (min === max) max = 1;
  const rough = (max - min) / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(f => f * power >= rough) ?? 10) * power;
  const start = Math.floor(min / step), end = Math.ceil(max / step);
  const ticks = Array.from({ length: end - start + 1 }, (_, i) => Number(((start + i) * step).toPrecision(12)));
  return {
    ticks,
    at: (v: number) => (end - v / step) / (end - start),
  };
}

export function labelsFor(labels: readonly string[], span: number, limit = 8) {
  const widest = Math.max(32, ...labels.map(s => s.length * 7.4 + 11));
  if (labels.length < 2) return labels.length ? [0] : [];
  const count = Math.min(limit, Math.max(2, Math.floor(span / widest) + 1));
  const step = Math.ceil((labels.length - 1) / (count - 1));
  const selected = Array.from({ length: Math.floor((labels.length - 1) / step) + 1 }, (_, i) => i * step);
  const last = labels.length - 1;
  const end = selected.at(-1) ?? 0;
  if (end !== last) {
    if (step > 1 && (last - end) * span / last < widest) selected.pop();
    selected.push(last);
  }
  return selected;
}

export function xFor(index: number, count: number, left: number, span: number) {
  return left + span * (count < 2 ? .5 : index / (count - 1));
}

export function TimeLabels({ labels, width, left, span, y, limit }: {
  labels: readonly string[]; width: number; left: number; span: number; y: number; limit?: number;
}) {
  return labelsFor(labels, span, limit).map(i => {
    const x = xFor(i, labels.length, left, span);
    const half = labels[i].length * 3.85;
    const anchor = x < half ? 'start' : width - x < half ? 'end' : 'middle';
    return <text key={i} x={x} y={y} textAnchor={anchor}>{labels[i]}</text>;
  });
}

export type Track = {
  values: readonly (number | null)[];
  domain?: readonly number[];
  tickFormat?: (n: number) => string;
  area?: boolean;
};

export function makeTrack({ values, domain, tickFormat = shortNumber, area }: Track,
  top: number, height: number) {
  const { ticks, at } = scale(values, domain, height < 140 ? 2 : height < 195 ? 3 : 4);
  const y = (v: number) => top + at(v) * height;
  return {
    values, y, area, top, height,
    ticks: ticks.map(t => ({ value: t, text: tickFormat(t), y: y(t) })),
  };
}

export function timeAxis(tracks: ReturnType<typeof makeTrack>[], width: number, labels: string[], show = true) {
  const tickWidth = Math.max(...tracks.flatMap(t => t.ticks.map(v => v.text.length))) * 7.7;
  const left = show ? Math.max(28, tickWidth + 12, Math.min(56, (labels[0]?.length ?? 0) * 4)) : 10;
  const right = show ? Math.min(56, Math.max(16, (labels.at(-1)?.length ?? 0) * 4)) : 10;
  const span = Math.max(0, width - left - right);
  const x = (i: number) => xFor(i, labels.length, left, span);
  return { left, span, x };
}

// Cada sequência termina na lacuna. Os controles horizontais evitam ultrapassar os extremos observados.
function paths(values: Track['values'], x: (i: number) => number, y: (v: number) => number,
  curve: LaviniLineChartCurve) {
  const parts: { d: string; from: number; to: number }[] = [];
  let previous: number | null = null;
  values.forEach((value, i) => {
    if (value != null && Number.isFinite(value)) {
      const last = parts.at(-1);
      if (previous == null || !last) {
        parts.push({ d: 'M' + x(i) + ' ' + y(value), from: x(i), to: x(i) });
      } else {
        const mid = (x(i) + last.to) / 2;
        last.d += (curve === 'smooth' ? ' C' + mid + ' ' + y(previous) + ' ' + mid + ' ' + y(value) + ' ' : ' L')
          + x(i) + ' ' + y(value);
        last.to = x(i);
      }
      previous = value;
    } else previous = null;
  });
  return parts;
}

export function Trace({ track, axis, id, active, curve, dashed, showGrid = true, showLabels = true,
  lastBud = false }: {
  track: ReturnType<typeof makeTrack>; axis: ReturnType<typeof timeAxis>; id: string;
  active: number | null; curve: LaviniLineChartCurve; dashed?: boolean; showGrid?: boolean;
  showLabels?: boolean; lastBud?: boolean;
}) {
  const { values, y, area, ticks, top, height } = track;
  const { left, span, x } = axis;
  const color = dashed ? 'var(--lavini-chart-2)' : 'var(--lavini-chart-1)';
  const parts = paths(values, x, y, curve);
  return <>
    {ticks.map(tick => <g key={tick.value}>
      {(showGrid || tick.value === 0) &&
        <line x1={left} x2={left + span} y1={tick.y} y2={tick.y}
          className={tick.value ? 'lavini-chart-frame-grid' : 'lavini-chart-frame-base'} />}
      {showLabels && <text x={left - 11} y={tick.y + 4} textAnchor="end">{tick.text}</text>}
    </g>)}
    {area && <>
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={top} y2={top + height}>
        <stop stopColor={color} stopOpacity=".24" />
        <stop offset="1" stopColor={color} stopOpacity=".018" />
      </linearGradient></defs>
      {parts.map(({ d, from, to }, i) => <path key={i}
        d={d + ' L' + to + ' ' + y(0) + ' H' + from + ' Z'} fill={'url(#' + id + ')'} />)}
    </>}
    <path d={parts.map(p => p.d).join(' ')} stroke={color} fill="none"
      strokeWidth={2} strokeDasharray={dashed ? '6 5' : undefined} strokeLinecap="round" strokeLinejoin="round" />
    {values.map((value, i) => {
      if (value == null || !Number.isFinite(value) || (lastBud && i === values.length - 1)) return null;
      if (i !== active && span / (values.length - 1) < 13 && values[i - 1] != null && values[i + 1] != null) return null;
      return <circle key={i} cx={x(i)} cy={y(value)} r={i === active ? 5 : 3}
        strokeWidth={2} stroke={color} fill={i === active ? color : 'var(--lavini-surface-solid)'} />;
    })}
  </>;
}
