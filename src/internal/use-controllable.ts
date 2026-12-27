'use client';

import { useCallback, useState } from 'react';

/** Mantém o valor local até receber value. Avisa apenas em mudanças reais. */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [local, setLocal] = useState(() => defaultValue);
  const current = value === undefined ? local : value;
  const change = useCallback((next: T) => {
    if (Object.is(current, next)) return;
    if (value === undefined) setLocal(() => next);
    onChange?.(next);
  }, [current, value, onChange]);
  // Redefinir o formulário não representa uma edição nem deve emitir onChange.
  function reset() {
    if (value === undefined) setLocal(() => defaultValue);
  }
  return [current, change, reset] as const;
}
