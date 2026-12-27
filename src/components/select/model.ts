import type { ComponentProps, ReactNode } from 'react';
import type { LaviniFieldProps } from '../field';

export type Choice = {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  keywords?: string | readonly string[];
  disabled?: boolean;
};

export type ChoiceProps = Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue' | 'children'> &
  Pick<LaviniFieldProps, 'label' | 'density' | 'error' | 'success' | 'required' | 'requiredLabel' | 'reserveMessage'> & {
    name?: string;
    form?: string;
    width?: string | number;
    disabled?: boolean;
    placeholder?: string;
    helperText?: ReactNode;
    loading?: boolean;
    loadingLabel?: string;
    emptyMessage?: ReactNode;
    emptyState?: ReactNode;
    clearLabel?: string;
    onClear?: () => void;
    inline?: boolean;
    dropdownSizing?: 'input' | 'content';
    'data-abrir'?: string;
  };

export type SearchProps = {
  items: readonly Choice[];
  onSearch?: (query: string) => void;
  defaultQuery?: string;
  onCreate?: (query: string) => void;
  createLabel?: (query: string) => string;
  clearable?: boolean;
  selectedDisplay?: 'label' | 'full';
};

export type SelectExtras = {
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  startButton?: ReactNode;
  endButton?: ReactNode;
  showOptionIcons?: boolean;
  renderSelected?: (option: Choice) => string;
  clearable?: boolean;
};

export type MultipleProps = {
  value?: readonly string[];
  defaultValue?: readonly string[];
  onChange?: (value: string[]) => void;
  removeLabel?: (label: string) => string;
  formatSummary?: (count: number, total: number) => string;
};

export type PickerProps = ChoiceProps & Omit<SearchProps, 'items'> & SelectExtras &
  Pick<MultipleProps, 'removeLabel' | 'formatSummary'> & {
    items: readonly Choice[];
    selected: readonly string[];
    commit: (values: string[]) => void;
    resetSelection: () => void;
    multiple?: boolean;
    editable?: boolean;
    selectAllLabel?: string;
    clearAllLabel?: string;
  };

export function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function matches(item: Choice, query: string) {
  const words = item.keywords;
  return [item.label, item.description, ...(typeof words === 'string' ? [words] : words ?? [])]
    .some(part => part && normalize(part).includes(query));
}
