import type { LaviniDensity } from '../theme-provider/config';
import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniCard, type LaviniCardProps } from '../card';
import { LaviniIcon } from '../icon';
import { cx } from '../../internal/cx';
import { Blossom } from '../../internal/blossom';
import { ChartReader } from '../chart-frame/reader';

export type LaviniMetricCardVariant = 'surface' | 'soft' | 'solid' | 'gradient';
export type LaviniMetricCardAccent = 'top' | 'left' | 'none';
export type LaviniMetricTrend = { value: number; formattedValue?: ReactNode; label: ReactNode };
export type LaviniMetricPoint = { label: string; value: number; formattedValue?: string };
export type LaviniMetricCardProps = Omit<LaviniCardProps, 'children' | 'title' | 'variant' | 'layout' | 'header' | 'arrow' |
  'cover' | 'aside' | 'image' | 'imageAlt' | 'badges' | 'pattern'> & {
  title: ReactNode;
  value: ReactNode;
  unit?: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  trend?: LaviniMetricTrend;
  series?: readonly LaviniMetricPoint[];
  seriesLabel?: string;
  periodLabel?: string;
  valueLabel?: string;
  loading?: boolean;
  loadingLabel?: string;
  density?: LaviniDensity;
  variant?: LaviniMetricCardVariant;
  accent?: LaviniMetricCardAccent;
};

function Sparkline({
  data, title, periodLabel, valueLabel,
}: { data: readonly LaviniMetricPoint[]; title: string; periodLabel: string; valueLabel: string }) {
  const points = data.filter(point => Number.isFinite(point.value));
  if (points.length === 0) return null;
  const values = points.map(p => p.value);
  const low = Math.min(...values);
  const span = Math.max(...values) - low;
  const items = points.map(({ label, value, formattedValue }, i) => ({
    label, value: formattedValue ?? value.toLocaleString('pt-BR'),
    x: points.length === 1 ? .5 : i / (points.length - 1),
    y: span === 0 ? .5 : .84 - .68 * ((value - low) / span),
  }));
  const last = items[items.length - 1];
  const line = items.map(({ x, y }, i) => {
    if (!i) return `M${x * 100} ${y * 100}`;
    const prev = items[i - 1];
    const mid = (prev.x + x) * 50;
    return `C${mid} ${prev.y * 100} ${mid} ${y * 100} ${x * 100} ${y * 100}`;
  }).join(' ');

  return (
    <>
      <ChartReader label={title} items={items} className="lavini-metric-card-spark">
        <svg viewBox="0 0 100 100" aria-hidden="true" preserveAspectRatio="none">
          {items.length > 1 && <path className="lavini-metric-card-area" d={line + ' L100 100 H0 Z'} />}
          <path d={line} fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="lavini-metric-card-point" style={{ left: last.x * 100 + '%', top: last.y * 100 + '%' }} />
      </ChartReader>
      <table className="lavini-sr-only">
        <caption>{title}</caption>
        <thead><tr><th scope="col">{periodLabel}</th><th scope="col">{valueLabel}</th></tr></thead>
        <tbody>{items.map((item, i) => (
          <tr key={i}><th scope="row">{item.label}</th><td>{item.value}</td></tr>
        ))}</tbody>
      </table>
    </>
  );
}

function Trend({ trend }: { trend: LaviniMetricTrend }) {
  const { value, label, formattedValue } = trend;
  const up = value > 0;
  const Direction = up ? ArrowUpRight : ArrowDownRight;
  return (
    <div className="lavini-metric-card-trend">
      <LaviniBadge tone={value === 0 ? 'neutral' : up ? 'success' : 'danger'} variant="soft"
        icon={value !== 0 ? <Direction /> : undefined}>
        {formattedValue ?? value.toLocaleString('pt-BR', { signDisplay: 'exceptZero' }) + '%'}
      </LaviniBadge>
      {label}
    </div>
  );
}

export function LaviniMetricCard({
  title, value, unit, trend, description, meta, icon, loading, loadingLabel = 'Carregando indicador',
  series, seriesLabel = 'Evolução do indicador', periodLabel = 'Período', valueLabel = 'Valor',
  className, variant = 'surface', tone = 'default', accent = 'left', density, bodyPadding, footer, ...props
}: LaviniMetricCardProps) {
  const saturated = variant === 'solid' || variant === 'gradient';
  const semantic = tone !== 'default' && tone !== 'plum' && tone !== 'primary';
  return (
    <LaviniCard {...props} className={cx('lavini-metric-card', className)} density={density} data-accent={accent}
      variant={variant} tone={tone} layout={variant === 'gradient' ? 'deep' : 'vertical'}
      bodyPadding={bodyPadding ?? 'calc(1.4 * var(--lavini-gap))'} aria-busy={loading || undefined} footer={!loading && footer}>
      <div className="lavini-metric-card-heading">
        <h3 className="lavini-kicker" style={{ color: !saturated && semantic ? 'var(--lavini-' + tone + '-ink)' : undefined }}>
          {title}
        </h3>
        {icon && <span className="lavini-metric-card-icon"><LaviniIcon size={23}>{icon}</LaviniIcon></span>}
      </div>
      {loading ? (
        <div className="lavini-metric-card-loading" role="status"><Blossom spinning size={28} />{loadingLabel}</div>
      ) : (
        <>
          <div className="lavini-metric-card-line">
            <span className="lavini-metric-card-number">{value}</span>
            {unit && <span className="lavini-metric-card-unit">{unit}</span>}
            {meta}
          </div>
          {trend && <Trend trend={trend} />}
          {description && <div className="lavini-metric-card-description">{description}</div>}
          {series && <Sparkline data={series} title={seriesLabel} periodLabel={periodLabel} valueLabel={valueLabel} />}
        </>
      )}
    </LaviniCard>
  );
}
