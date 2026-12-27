'use client';

import { useId, type ReactNode } from 'react';
import { Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { LaviniChartFrame, type LaviniChartLegendItem } from '../chart-frame';
import { ChartReader } from '../chart-frame/reader';
import { formatNumber, makeTrack, timeAxis, TimeLabels, Trace, usePlot,
  type PlotProps, type LaviniLineChartCurve } from '../chart-frame/plot';

export type { LaviniLineChartCurve };
export type LaviniLineChartDataPoint = { label: string; value: number };
export type LaviniLineChartProps = Omit<PlotProps, 'color'> & {
  data: readonly LaviniLineChartDataPoint[];
  curve?: LaviniLineChartCurve;
  legend?: boolean | readonly LaviniChartLegendItem[];
  showLabels?: boolean;
  valueFormat?: (value: number, point?: LaviniLineChartDataPoint) => ReactNode;
  tooltipFormat?: (point: LaviniLineChartDataPoint) => string;
};

export function LaviniLineChart({
  data, title, curve = 'smooth', height = 250, showLabels = true, showGrid = true,
  legend, className, frameClassName, empty, valueFormat = formatNumber, tooltipFormat,
  accessibleTableLabel, categoryLabel = 'Período', valueLabel = 'Valor', ...props
}: LaviniLineChartProps) {
  const id = useId();
  const { width, ref } = usePlot();
  const h = Math.max(96, height);
  const points = data.filter(point => Number.isFinite(point.value));
  const labels = points.map(point => point.label);
  const series = { values: points.map(p => p.value), area: true };
  const floor = h - (showLabels ? 30 : 10);
  const initial = makeTrack(series, 10, floor - 10);
  const lastY = initial.y(series.values.at(-1) ?? 0);
  const headroom = lastY >= 46 ? 10 : 10 + (46 - lastY) * (floor - 10) / (floor - lastY);
  const track = headroom === 10 ? initial : makeTrack(series, headroom, floor - headroom);
  const axis = timeAxis([track], width, labels, showLabels);
  const rows = points.map(point => ({ label: point.label, value: valueFormat(point.value, point) }));
  const items = points.map((p, i) => ({
    label: p.label, value: tooltipFormat?.(p) ?? rows[i].value, x: axis.x(i) / width, y: track.y(p.value) / h,
  }));
  const last = points.length - 1;
  const label = typeof title === 'string' ? title : valueLabel;
  return (
    <LaviniChartFrame {...props} title={title} empty={empty || last < 0}
      className={cx('lavini-line-chart', className, frameClassName)}
      legend={legend === true ? [{ label, marker: 'line' }] : legend || undefined}
      table={{ caption: accessibleTableLabel ?? title ?? valueLabel, rows, columns: [
        { key: 'label', label: categoryLabel }, { key: 'value', label: valueLabel },
      ] }}>
      <ChartReader items={items} label={label}>
        {active => <>
          <svg ref={ref} className="lavini-chart-frame-svg" aria-hidden="true" height={h} viewBox={'0 0 ' + width + ' ' + h}>
            {active != null && <line className="lavini-chart-frame-cursor" x1={axis.x(active)}
              x2={axis.x(active)} y1={track.top - 8} y2={track.top + track.height} />}
            <Trace {...{ track, axis, id, active, curve, showGrid, showLabels }} lastBud />
            {showLabels && <TimeLabels labels={labels} width={width} {...axis} y={h - 5} />}
            {last >= 0 && <Bud size={24} x={axis.x(last) - 12} y={track.y(points[last].value) - 14}
              className="lavini-line-chart-bud" />}
          </svg>
          {active == null && last >= 0 &&
            <div className="lavini-line-chart-value" style={{
              top: track.y(points[last].value) - 17,
              right: last === 0 ? '50%' : Math.max(0, width - axis.x(last) - 14),
              translate: last === 0 ? '50% -100%' : '0 -100%',
            }}>{rows[last].value}</div>}
        </>}
      </ChartReader>
    </LaviniChartFrame>
  );
}
