import type { ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniChartFrame, type LaviniChartFrameProps } from '../chart-frame';
import { seriesColor } from '../chart-frame/chart-frame';
import { ChartReader } from '../chart-frame/reader';

export type LaviniDonutChartDataPoint = {
  id: string | number;
  label: string;
  value: number;
  tone?: string;
  color?: string;
};

export type LaviniDonutChartProps = Omit<LaviniChartFrameProps, 'legend' | 'table' | 'readings' | 'children' | 'empty'> & {
  data: readonly LaviniDonutChartDataPoint[];
  variant?: 'continuous' | 'segmented';
  totalLabel?: string;
  valueFormat?: (value: number) => string;
  accessibleTableLabel?: ReactNode;
  categoryLabel?: string;
  valueLabel?: string;
  percentLabel?: string;
};

const tau = Math.PI * 2;
const center = 120;
const radius = 98;
const width = 30;
const outer = radius + width / 2;
const inner = radius - width / 2;

function xy(angle: number, r: number) {
  return [center + r * Math.sin(angle), center - r * Math.cos(angle)].join(' ');
}

// Em fatias menores que uma ponta, o raio recua sem roubar área da vizinha.
function segment(start: number, end: number, rounded: boolean) {
  const gap = Math.min((end - start) / 6, (rounded ? 2.5 : 1) / inner);
  const a = start + gap;
  const b = end - gap;
  const corner = rounded ? Math.min(width / 2, (b - a) * inner / 2.1) : 0;
  const outerTurn = corner / outer;
  const innerTurn = corner / inner;
  const bigOuter = b - a - outerTurn * 2 > Math.PI ? 1 : 0;
  const bigInner = b - a - innerTurn * 2 > Math.PI ? 1 : 0;
  return [
    `M ${xy(a + outerTurn, outer)}`,
    `A ${outer} ${outer} 0 ${bigOuter} 1 ${xy(b - outerTurn, outer)}`,
    `Q ${xy(b, outer)} ${xy(b, outer - corner)}`,
    `L ${xy(b, inner + corner)}`,
    `Q ${xy(b, inner)} ${xy(b - innerTurn, inner)}`,
    `A ${inner} ${inner} 0 ${bigInner} 0 ${xy(a + innerTurn, inner)}`,
    `Q ${xy(a, inner)} ${xy(a, inner + corner)}`,
    `L ${xy(a, outer - corner)}`,
    `Q ${xy(a, outer)} ${xy(a + outerTurn, outer)} Z`,
  ].join(' ');
}

export function LaviniDonutChart({
  data, variant = 'continuous', height = 246, totalLabel = 'Total', className, title,
  accessibleTableLabel, categoryLabel = 'Categoria', valueLabel = 'Valor', percentLabel = 'Parcela',
  valueFormat = value => value.toLocaleString('pt-BR'), legendPosition = 'footer', legendLayout = 'inline',
  ...props
}: LaviniDonutChartProps) {
  const valid = data.filter(item => Number.isFinite(item.value) && item.value >= 0);
  const total = valid.reduce((sum, item) => sum + item.value, 0);
  const totalText = valueFormat(total);
  let angle = 0;
  const pieces = valid.map(({ id, value, label, tone, color }, i) => {
    const start = angle;
    const share = total ? value / total : 0;
    angle += tau * share;
    const middle = (start + angle) / 2;
    const percent = share.toLocaleString('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
    const absolute = valueFormat(value);
    return {
      id, label, color: seriesColor(i, color ?? tone), share, start, end: angle, absolute, percent,
      x: .5 + .4 * Math.sin(middle), y: .5 - .4 * Math.cos(middle),
      value: absolute + ' · ' + percent,
    };
  });

  return (
    <LaviniChartFrame {...props} className={cx('lavini-donut-chart', className)} title={title}
      empty={total === 0} legendPosition={legendPosition} legendLayout={legendLayout}
      legend={pieces.map(piece => ({
        id: piece.id, label: piece.label, color: piece.color,
        value: <>{piece.absolute} <span className="lavini-donut-chart-share">{piece.percent}</span></>,
      }))}
      table={{
        caption: accessibleTableLabel ?? title ?? totalLabel,
        columns: [{ key: 'category', label: categoryLabel }, { key: 'value', label: valueLabel },
          { key: 'share', label: percentLabel }],
        rows: pieces.map(piece => ({ category: piece.label, value: piece.absolute, share: piece.percent })),
      }}>
      <ChartReader className="lavini-donut-chart-ring" style={{ maxWidth: height }} items={pieces} mode="radial"
        label={typeof title === 'string' ? title : totalLabel}>
        <svg viewBox="0 0 240 240" aria-hidden="true">
          {pieces.map(({ id, color, share, start, end }, i) => share <= 0 ? null : share === 1
            ? <circle key={id} data-lavini-point={i} cx={center} cy={center} r={radius}
                stroke={color} fill="none" strokeWidth={width} />
            : <path key={id} data-lavini-point={i} fill={color} d={segment(start, end, variant === 'segmented')} />
          )}
        </svg>
        <div className="lavini-donut-chart-center" aria-hidden="true">
          <strong className="lavini-donut-chart-total"
            style={{ fontSize: 'max(1.25rem, ' + Math.min(24, 106 / totalText.length) + 'cqi)' }}>
            {totalText}
          </strong>
          <span>{totalLabel}</span>
        </div>
      </ChartReader>
    </LaviniChartFrame>
  );
}
