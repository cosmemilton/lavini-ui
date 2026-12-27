'use client';

import { useMemo, useSyncExternalStore } from 'react';

function subscribe(notify: () => void) {
  const timer = window.setInterval(notify, 15_000);
  return () => window.clearInterval(timer);
}

const minute = () => new Date().setSeconds(0, 0);
const day = () => new Date().setHours(0, 0, 0, 0);

/**
 * Relógio do navegador em minutos ou dias inteiros. É undefined no servidor e na hidratação:
 * em página estática, a hora de lá pode ser a de outro dia.
 */
export function useNow(unit: 'minute' | 'day'): Date | undefined {
  const stamp = useSyncExternalStore(subscribe, unit === 'day' ? day : minute, () => undefined);
  return useMemo(() => (stamp === undefined ? undefined : new Date(stamp)), [stamp]);
}
