'use client';

import { useControllable } from '../../internal/use-controllable';
import { Picker } from './picker';
import type { Choice, ChoiceProps, SelectExtras } from './model';

export type LaviniSelectOption = Choice;
export type LaviniSelectProps = ChoiceProps & SelectExtras & {
  options: readonly LaviniSelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
};

export function LaviniSelect({ options, value, defaultValue = '', onChange, ...props }: LaviniSelectProps) {
  const [current, change, reset] = useControllable(value, defaultValue, onChange);
  return <Picker {...props} items={options} selected={current ? [current] : []} resetSelection={reset}
    commit={values => change(values[0] ?? '')} />;
}
