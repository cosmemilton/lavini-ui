'use client';

import { useId, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniChartFrame } from '../chart-frame';
import { ChartReader } from '../chart-frame/reader';
import { formatNumber, makeTrack, timeAxis, TimeLabels, Trace, usePlot,
  type PlotProps, type LaviniLineChartCurve } from '../chart-frame/plot';

export type LaviniComparisonLineChartDataPoint = {
  id: string | number;
  label: string;
  description?: string;
  left: number | null;
  right: number | null;
};

export type LaviniComparisonLineChartAxis = {
  label: string;
  valueFormat?: (value: number) => ReactNode;
  tickFormat?: (value: number) => string;
  domain?: readonly [number, number];
  area?: boolean;
};

export type LaviniComparisonLineChartProps = Omit<PlotProps, 'valueLabel'> & {
  data: readonly LaviniComparisonLineChartDataPoint[];
  leftAxis: LaviniComparisonLineChartAxis;
  rightAxis: LaviniComparisonLineChartAxis;
  curve?: LaviniLineChartCurve;
  xLabels?: 'compact' | 'responsive';
  missingLabel?: string;
};

export function LaviniComparisonLineChart({
  data, leftAxis, rightAxis, title, curve = 'linear', height = 344, showGrid = true,
  xLabels = 'responsive', categoryLabel = 'Data', missingLabel = 'Sem medição',
  legendPosition = 'header', empty, accessibleTableLabel, className, frameClassName, ...props
}: LaviniComparisonLineChartProps) {
  const id = useId();
  const { width, ref } = usePlot();
  const h = Math.max(116, height);
  const gap = h < 190 ? 22 : 38;
  const panel = (h - gap - 40) / 2;
  const tracks = [
    makeTrack({ ...leftAxis, values: data.map(p => p.left) }, 10, panel),
    makeTrack({ ...rightAxis, values: data.map(p => p.right) }, 10 + panel + gap, panel),
  ];
  const labels = data.map(p => p.label);
  const axis = timeAxis(tracks, width, labels);
  function format(value: number | null, side: LaviniComparisonLineChartAxis) {
    return value == null || !Number.isFinite(value) ? missingLabel : (side.valueFormat ?? formatNumber)(value);
  }
  const rows = data.map(point => ({
    label: point.description ?? point.label,
    left: format(point.left, leftAxis),
    right: format(point.right, rightAxis),
  }));
  const items = rows.map((row, i) => ({
    label: row.label,
    value: <>
      <span>{leftAxis.label} · {row.left}</span>
      <span>{rightAxis.label} · {row.right}</span>
    </>,
    x: axis.x(i) / width,
    y: .5,
  }));
  const name = leftAxis.label + ' e ' + rightAxis.label;
  return (
    <LaviniChartFrame {...props} title={title}
      className={cx('lavini-comparison-line-chart', className, frameClassName)}
      empty={empty || !data.some(p => Number.isFinite(p.left) || Number.isFinite(p.right))}
      legendPosition={legendPosition}
      legend={[{ label: leftAxis.label, marker: 'line' }, { label: rightAxis.label, marker: 'dashed' }]}
      table={{ caption: accessibleTableLabel ?? title ?? name, rows, columns: [
        { key: 'label', label: categoryLabel }, { key: 'left', label: leftAxis.label },
        { key: 'right', label: rightAxis.label },
      ] }}>
      <ChartReader label={name} items={items} sideTip>
        {active => (
          <svg ref={ref} aria-hidden="true" className="lavini-chart-frame-svg" height={h}
            viewBox={'0 0 ' + width + ' ' + h}>
            {active != null && <line x1={axis.x(active)} x2={axis.x(active)}
              y1={4} y2={h - 30} className="lavini-chart-frame-cursor" />}
            {tracks.map((track, i) => <Trace key={i} track={track} axis={axis} curve={curve}
              id={id + '-' + i} dashed={i === 1} showGrid={showGrid} active={active} />)}
            <TimeLabels labels={labels} width={width} {...axis} y={h - 5}
              limit={xLabels === 'compact' ? 4 : 8} />
          </svg>
        )}
      </ChartReader>
    </LaviniChartFrame>
  );
}
