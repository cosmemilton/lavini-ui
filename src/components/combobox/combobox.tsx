'use client';

import { useControllable } from '../../internal/use-controllable';
import { Picker } from '../select/picker';
import type { Choice, ChoiceProps, SearchProps } from '../select/model';

export type LaviniComboboxItem = Choice;
export type LaviniComboboxProps = ChoiceProps & SearchProps & {
  value?: string;
  defaultValue?: string;
  initialValue?: string;
  onChange?: (item: LaviniComboboxItem | null) => void;
};

export function LaviniCombobox({
  items, value, defaultValue, initialValue = '', onChange, clearable = true, ...props
}: LaviniComboboxProps) {
  const [current, change, reset] = useControllable(value, defaultValue ?? initialValue,
    key => onChange?.(items.find(item => item.value === key) ?? null));
  return <Picker {...props} editable items={items} clearable={clearable} resetSelection={reset}
    selected={current ? [current] : []} commit={values => change(values[0] ?? '')} />;
}
