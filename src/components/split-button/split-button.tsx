'use client';

import type { ComponentProps, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton, type LaviniButtonProps } from '../button';
import { LaviniDropdownMenu } from '../dropdown-menu';

export type LaviniSplitButtonOption = {
  label: string;
  value: string;
  icon?: ReactNode;
  disabled?: boolean;
};

export type LaviniSplitButtonProps = Omit<ComponentProps<'div'>, 'children' | 'onSelect'> &
  Pick<LaviniButtonProps, 'size' | 'variant' | 'tone' | 'disabled' | 'loading' | 'loadingLabel'> & {
    options: readonly LaviniSplitButtonOption[];
    selected?: string;
    defaultSelected?: string;
    onSelect?: (value: string) => void;
    onAction?: (value: string) => void;
    placeholder?: string;
    menuLabel?: string;
    'data-abrir'?: 'click';
  };

/** A seta muda o modo. O corpo repete a ação escolhida sem reabrir o menu. */
export function LaviniSplitButton({
  options, selected, defaultSelected, onSelect, onAction, placeholder = 'Escolher ação',
  menuLabel = 'Outras ações', size = 'md', tone = 'default', variant = 'primary',
  disabled, loading, loadingLabel, className, 'data-abrir': openAction, ...props
}: LaviniSplitButtonProps) {
  const [value, select] = useControllable(selected,
    defaultSelected ?? options.find(option => !option.disabled)?.value ?? '', onSelect);
  const current = options.find(option => option.value === value);
  return <div role="group" aria-label={current?.label ?? placeholder} {...props}
    className={cx('lavini-split-button', className)} data-variant={variant} data-size={size}>
    <LaviniButton className="lavini-split-button-action" disabled={disabled || !current || current.disabled}
      loading={loading} loadingLabel={loadingLabel} size={size} variant={variant} tone={tone}
      icon={current?.icon} onClick={() => {
        if (current) (onAction ?? onSelect)?.(current.value);
      }}>{current?.label ?? placeholder}</LaviniButton>
    <LaviniDropdownMenu align="end" aria-label={menuLabel}
      trigger={<LaviniButton className="lavini-split-button-toggle" data-abrir={openAction}
        disabled={disabled || loading || !options.length} size={size} tone={tone} shape="circle"
        variant="soft" iconOnly icon={<ChevronDown />} aria-label={menuLabel} />}
      items={options.map(({ value: id, ...option }) => ({
        ...option, id, selection: 'radio', checked: id === value, onSelect: () => select(id),
      }))} />
  </div>;
}
