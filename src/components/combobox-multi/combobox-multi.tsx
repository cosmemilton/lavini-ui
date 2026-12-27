'use client';

import { useControllable } from '../../internal/use-controllable';
import { Picker } from '../select/picker';
import type { Choice, ChoiceProps, MultipleProps, SearchProps } from '../select/model';

export type LaviniComboboxMultiItem = Choice;
export type LaviniComboboxMultiProps = ChoiceProps & MultipleProps & Omit<SearchProps, 'selectedDisplay'>;

export function LaviniComboboxMulti({
  value, defaultValue = [], onChange, clearable = true, ...props
}: LaviniComboboxMultiProps) {
  const [selected, change, reset] = useControllable(value, defaultValue, next => onChange?.([...next]));
  return <Picker {...props} editable multiple clearable={clearable} selected={selected} commit={change} resetSelection={reset} />;
}
