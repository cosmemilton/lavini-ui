'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, CopyX } from 'lucide-react';
import { LaviniButton, type LaviniButtonProps } from '../button';

export type CopyOptions = {
  copyLabel?: string;
  copyText?: string;
  copiedLabel?: string;
  copyErrorLabel?: string;
  copyButtonProps?: LaviniButtonProps & { [key: `data-${string}`]: string | number | boolean };
  onCopy?: (text: string) => void;
  onCopyError?: (error: Error) => void;
};

export function CopyButton({
  text, showText = false, copyText = 'Copiar', copyLabel = 'Copiar', copiedLabel = 'Copiado', copyErrorLabel = 'Não foi possível copiar',
  copyButtonProps, onCopy, onCopyError,
}: CopyOptions & { text: string; showText?: boolean }) {
  const [result, setResult] = useState<'ok' | 'error'>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const last = useRef(0);

  useEffect(() => {
    setResult(undefined);
    return () => {
      last.current++;
      clearTimeout(timer.current);
    };
  }, [text]);

  async function copy() {
    const request = ++last.current;
    let failure: Error | undefined;
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      failure = error instanceof Error ? error : new Error(copyErrorLabel);
    }
    if (request !== last.current) return;
    clearTimeout(timer.current);
    setResult(failure ? 'error' : 'ok');
    timer.current = setTimeout(() => setResult(undefined), 2400);
    if (failure) onCopyError?.(failure);
    else onCopy?.(text);
  }

  const label = result === 'ok' ? copiedLabel : result === 'error' ? copyErrorLabel : copyLabel;
  return (
    <>
      <LaviniButton variant="soft" shape={showText ? "pill" : "circle"} size="sm" iconOnly={!showText}
        title={label} aria-label={label} {...copyButtonProps}
        icon={result === 'ok' ? <Check /> : result === 'error' ? <CopyX /> : copyButtonProps?.icon ?? <Copy />}
        onClick={event => {
          copyButtonProps?.onClick?.(event);
          if (!event.defaultPrevented) void copy();
        }}
      >{showText && copyText}</LaviniButton>
      <span className="lavini-sr-only" role="status">{result && label}</span>
    </>
  );
}
