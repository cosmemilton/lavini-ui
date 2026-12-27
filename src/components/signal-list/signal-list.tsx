'use client';

import { useId, type ComponentProps, type ReactNode } from 'react';
import { LockKeyhole } from 'lucide-react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { LaviniBadge } from '../badge';
import { LaviniCard } from '../card';
import { LaviniField, laviniFieldMessageId } from '../field';
import { LaviniSignalBars } from '../signal-bars';

export type LaviniSignalListItem = {
  id: string;
  label: string;
  signal?: number;
  locked?: boolean;
  description?: ReactNode;
  meta?: ReactNode;
  disabled?: boolean;
};

export type LaviniSignalListProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  items: readonly LaviniSignalListItem[];
  name?: string;
  form?: string;
  label?: string;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (id: string, item: LaviniSignalListItem) => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  emptyState?: ReactNode;
  lockedLabel?: string;
  selectedLabel?: string;
  signalLabel?: (signal: number, item: LaviniSignalListItem) => string;
};

/** A conexão é uma seleção exclusiva. O rádio nativo fornece o teclado e o valor do formulário. */
export function LaviniSignalList({
  items, name, form, label, value, defaultValue, onChange, disabled, required, error,
  emptyState = 'Nenhuma rede encontrada.', lockedLabel = 'Protegida', selectedLabel = 'Conectada',
  signalLabel, className, ...props
}: LaviniSignalListProps) {
  const id = useId();
  const describedBy = cx(props['aria-describedby'], error && laviniFieldMessageId(id)) || undefined;

  return (
    <div {...props} className={cx('lavini-signal-list', className)} role="radiogroup"
      aria-labelledby={label ? `${id}-label` : props['aria-labelledby']}
      aria-describedby={describedBy} aria-invalid={error ? true : props['aria-invalid']}
      aria-required={required} aria-disabled={disabled}>
      {label && <span className="lavini-kicker lavini-signal-list-label" id={`${id}-label`}>{label}</span>}
      <LaviniField htmlFor={id} error={error} reserveMessage={false}>
        <LaviniCard bodyPadding=".5rem">
          {items.length === 0 && <div className="lavini-signal-list-empty">{emptyState}</div>}
          {items.map((item) => (
            <label className="lavini-signal-list-row" key={item.id}>
              <input className="lavini-signal-list-input" type="radio" name={name ?? id} form={form} value={item.id}
                disabled={disabled || item.disabled} required={required}
                aria-invalid={error ? true : undefined} aria-describedby={describedBy}
                checked={value === undefined ? undefined : value === item.id}
                defaultChecked={value === undefined ? defaultValue === item.id : undefined}
                onChange={() => onChange?.(item.id, item)} />
              <span className="lavini-signal-list-mark"><Blossom size={20} /></span>
              <span className="lavini-signal-list-copy">
                <span className="lavini-signal-list-name">
                  {item.label}
                  {item.locked && (
                    <span className="lavini-signal-list-lock">
                      <LockKeyhole size="1em" aria-hidden="true" />
                      <span className="lavini-sr-only">{lockedLabel}</span>
                    </span>
                  )}
                </span>
                {item.description != null && (
                  <span className="lavini-signal-list-description">{item.description}</span>
                )}
              </span>
              {item.meta != null && <span className="lavini-signal-list-meta">{item.meta}</span>}
              <LaviniBadge className="lavini-signal-list-current" aria-hidden="true">{selectedLabel}</LaviniBadge>
              {item.signal !== undefined && (
                <LaviniSignalBars value={item.signal} label={signalLabel?.(item.signal, item)} />
              )}
            </label>
          ))}
        </LaviniCard>
      </LaviniField>
    </div>
  );
}
