import { lazy, Suspense, type ComponentProps } from 'react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';

// O Iconify só é carregado quando há um nome para resolver.
const NamedIcon = lazy(async () => ({ default: (await import('@iconify/react')).Icon }));

export type LaviniIconProps = ComponentProps<'span'> & {
  name?: string;
  size?: number | string;
  shadow?: boolean;
  loading?: boolean;
};

/** Aceita um nome do Iconify ou um SVG local como filho. */
export function LaviniIcon({
  name, size, color, title, shadow, loading, className, style, children, ...props
}: LaviniIconProps) {
  const label = props['aria-label'] ?? title;
  const placeholder = <Blossom petals={0} center={false} className="lavini-icon-wait" />;
  return (
    <span role={label ? 'img' : undefined} aria-label={label} title={title}
      aria-hidden={!label && !props['aria-labelledby'] || undefined} {...props}
      className={cx('lavini-icon', className)} style={{ color, fontSize: size, ...style }}
      data-shadow={shadow || undefined}>
      {loading ? placeholder : name ? (
        <Suspense fallback={placeholder}>
          <NamedIcon icon={name} fallback={placeholder} width="1em" height="1em" ssr />
        </Suspense>
      ) : children}
    </span>
  );
}
