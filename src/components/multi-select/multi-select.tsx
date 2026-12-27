'use client';

import { useControllable } from '../../internal/use-controllable';
import { Picker } from '../select/picker';
import type { Choice, ChoiceProps, MultipleProps } from '../select/model';

export type LaviniMultiSelectOption = Choice;
export type LaviniMultiSelectProps = ChoiceProps & Omit<MultipleProps, 'removeLabel'> & {
  options: readonly LaviniMultiSelectOption[];
  selectAllLabel?: string;
  clearAllLabel?: string;
};

export function LaviniMultiSelect({ options, value, defaultValue = [], onChange, ...props }: LaviniMultiSelectProps) {
  const [selected, change, reset] = useControllable(value, defaultValue, next => onChange?.([...next]));
  return <Picker {...props} multiple items={options} selected={selected} commit={change} resetSelection={reset} />;
}
