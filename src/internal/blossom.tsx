import type { ComponentProps } from 'react';
import { cx } from './cx';

const petal = 'M12 11.2C10 9.6 8.5 7.3 8.9 4.9 9.2 3.1 10.5 2.2 12 2.2s2.8.9 3.1 2.7C15.5 7.3 14 9.6 12 11.2Z';

type SymbolProps = ComponentProps<'svg'> & { size?: number | string };

/** Corola de progresso. O texto acessível fica no controle que a contém. */
export function Blossom({ petals = 5, center = true, spinning, size = '1em', className, ...props }:
  SymbolProps & { petals?: number; center?: boolean; spinning?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"
      className={cx('lavini-blossom', className)} data-spinning={spinning || undefined} {...props}>
      {[0, 1, 2, 3, 4].map(i => (
        <path key={i} d={petal} transform={`rotate(${72 * i} 12 12)`}
          opacity={i < Math.floor(petals) ? 1 : .19} className="lavini-blossom-petal"
          style={spinning ? { animationDelay: `${i * 160 - 800}ms` } : undefined} />
      ))}
      {center && <circle cx="12" cy="12" r="1.65" />}
    </svg>
  );
}

/** Botão de flor fechado para pontas de galhos e etapas pendentes. */
export function Bud({ size = '1em', className, ...props }: SymbolProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"
      className={cx('lavini-bud', className)} {...props}>
      <path d="M12 22C4 19 4 8 12 2c8 6 8 17 0 20Z" />
      <path d="M12 22C5 21 2 16 2 10c6 1 10 6 10 12Zm0 0c0-6 4-11 10-12 0 6-3 11-10 12Z" opacity=".63" />
    </svg>
  );
}
