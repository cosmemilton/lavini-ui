import type { ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniInput, type LaviniInputProps } from '../input';

export type LaviniInputGroupProps = Omit<LaviniInputProps, 'prefix'> & {
  prefix?: ReactNode;
  suffix?: ReactNode;
};

/** Mantém a unidade fora do valor enviado. Identifique-a também no rótulo do campo. */
export function LaviniInputGroup({
  prefix, suffix, startButton, endButton, className, ...props
}: LaviniInputGroupProps) {
  return (
    <LaviniInput {...props} className={cx('lavini-input-group', className)}
      startButton={<>
        {startButton}
        {prefix != null && <span className="lavini-input-group-prefix">{prefix}</span>}
      </>}
      endButton={<>
        {suffix != null && <span className="lavini-input-group-suffix">{suffix}</span>}
        {endButton}
      </>}
    />
  );
}
