'use client';

import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import type { LaviniFeedbackTone } from '../toast-notice/feedback';

export type LaviniToastOptions = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: string;
  description?: string;
  tone?: LaviniFeedbackTone;
  duration?: number;
  action?: ReactNode;
  closeLabel?: string;
  onDismiss?: () => void;
};

export type LaviniToastController = {
  toast: (options: LaviniToastOptions) => number;
  dismiss: (id: number) => void;
  clear: () => void;
};

type Queue = LaviniToastController & {
  update: (id: number, options: LaviniToastOptions) => void;
  withdraw: (id: number) => void;
};

export const ToastContext = createContext<Queue | null>(null);

export function useToastQueue() {
  const queue = useContext(ToastContext);
  if (!queue) throw new Error('Use ToastProvider ao redor da área que exibe avisos.');
  return queue;
}

export function useLaviniToast(): LaviniToastController {
  return useToastQueue();
}
