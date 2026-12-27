'use client';

import { useId, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniChartFrame, type LaviniChartLegendItem } from '../chart-frame';
import { seriesColor } from '../chart-frame/chart-frame';
import { ChartReader } from '../chart-frame/reader';
import { formatNumber, labelsFor, usePlot, type PlotProps } from '../chart-frame/plot';

export type LaviniBarThickness = 'xs' | 'sm' | 'md' | 'lg' | number;
export type LaviniBarChartDataPoint = { label: string; value: number; color?: string; tone?: string };
export type LaviniBarChartProps = PlotProps & {
  data: readonly LaviniBarChartDataPoint[];
  orientation?: 'horizontal' | 'vertical';
  barThickness?: LaviniBarThickness;
  legend?: boolean | readonly LaviniChartLegendItem[];
  showValues?: boolean;
  palette?: 'single' | 'categorical';
  valueFormat?: (value: number, point: LaviniBarChartDataPoint) => ReactNode;
  tooltipFormat?: (point: LaviniBarChartDataPoint) => string;
};

function thickness(size?: LaviniBarThickness) {
  if (typeof size === 'number') return Number.isFinite(size) && size > 0 ? size : 12;
  return { xs: 4, sm: 8, md: 12, lg: 16 }[size ?? 'md'];
}

function Paint({ id, color, horizontal }: { id: string; color: string; horizontal: boolean }) {
  return <defs>
    <linearGradient id={id} x1={horizontal ? '100%' : '0'} y1="0" x2="0" y2={horizontal ? '0' : '100%'}>
      <stop stopColor={'color-mix(in srgb, ' + color + ' 72%, var(--lavini-surface-solid))'} />
      <stop offset="1" stopColor={color} />
    </linearGradient>
  </defs>;
}

export function LaviniBarChart({
  data, title, height = 240, orientation = 'vertical', barThickness,
  palette = 'single', legend, showGrid = true, showValues, valueFormat = formatNumber,
  tooltipFormat, accessibleTableLabel, categoryLabel = 'Categoria', valueLabel = 'Quantidade',
  frameClassName, className, empty, ...props
}: LaviniBarChartProps) {
  const base = useId();
  const { ref, width } = usePlot();
  const horizontal = orientation === 'horizontal';
  const h = Math.max(96, height);
  const points = data.filter(p => Number.isFinite(p.value) && p.value >= 0);
  const maximum = Math.max(0, ...points.map(p => p.value));
  const peak = points.findIndex(p => p.value === maximum);
  const slot = width / Math.max(1, points.length);
  const bar = Math.max(0, Math.min(54, slot * .54, slot - 2));
  const bottom = h - 31;
  const labels = labelsFor(points.map(p => p.label), width - slot, points.length);
  const size = thickness(barThickness);
  const rows = points.map(p => ({ label: p.label, value: valueFormat(p.value, p) }));
  const bars = points.map((p, i) => {
    const ratio = maximum ? p.value / maximum : 0;
    return {
      id: base + '-' + i,
      label: p.label, value: tooltipFormat?.(p) ?? rows[i].value,
      color: seriesColor(palette === 'single' ? 0 : i, p.color ?? p.tone),
      ratio,
      x: horizontal ? undefined : (i + .5) / points.length,
      y: horizontal ? (i + .5) / points.length : (bottom - (bottom - 32) * ratio) / h,
    };
  });
  return (
    <LaviniChartFrame {...props} title={title} empty={empty || points.length === 0}
      className={cx('lavini-bar-chart', className, frameClassName)}
      legend={legend === true ? rows.map((row, i) => ({ ...row, color: bars[i].color })) : legend || undefined}
      table={{ caption: accessibleTableLabel ?? title ?? valueLabel, rows, columns: [
        { key: 'label', label: categoryLabel }, { key: 'value', label: valueLabel },
      ] }}>
      <ChartReader items={bars} label={typeof title === 'string' ? title : valueLabel}
        mode={horizontal ? 'vertical' : 'horizontal'}>
        {active => horizontal ? (
          <div className="lavini-bar-chart-rows">
            {bars.map(({ id, color, label, ratio }, i) =>
              <div key={id} data-active={active === i || undefined}>
                <div className="lavini-bar-chart-label">
                  <span>{label}</span>
                  {(showValues || peak === i) && <span data-peak={peak === i || undefined}>{rows[i].value}</span>}
                </div>
                <svg aria-hidden="true" width="100%" height={size}>
                  <Paint id={id} color={color} horizontal />
                  {showGrid && <rect width="100%" height={size} rx={size / 2} fill="var(--lavini-chart-grid)" />}
                  <rect width={ratio * 100 + '%'} height={size} rx={size / 2} fill={'url(#' + id + ')'} />
                </svg>
              </div>)}
          </div>
        ) : (
          <svg ref={ref} className="lavini-chart-frame-svg" aria-hidden="true" height={h}
            viewBox={'0 0 ' + width + ' ' + h}>
            {showGrid && [0, .25, .5, .75].map(r => {
              const y = 32 + r * (bottom - 32);
              return <line key={r} x2={width} y1={y} y2={y} className="lavini-chart-frame-grid" />;
            })}
            {bars.map(({ id, color, label, y }, i) => {
              const center = (i + .5) * slot;
              const x = center - bar / 2, top = y * h;
              const r = Math.min(13, bar / 2, bottom - top);
              return <g key={id} data-active={active === i || undefined}>
                <Paint id={id} color={color} horizontal={false} />
                <path fill={'url(#' + id + ')'}
                  d={`M${x} ${bottom}V${top + r}Q${x} ${top} ${x + r} ${top}H${x + bar - r}Q${x + bar} ${top} ${x + bar} ${top + r}V${bottom}Z`} />
                {(peak === i || showValues) && <text textAnchor="middle" x={center} y={top - 10}
                  className={peak === i ? 'lavini-chart-frame-number' : undefined}>{rows[i].value}</text>}
                {labels.includes(i) && <text x={center} y={h - 6} textAnchor="middle">{label}</text>}
              </g>;
            })}
            <line x2={width} y1={bottom} y2={bottom} className="lavini-chart-frame-base" />
          </svg>
        )}
      </ChartReader>
    </LaviniChartFrame>
  );
}
