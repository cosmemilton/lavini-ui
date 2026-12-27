'use client';

import { useMemo, useRef, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { CopyButton, type CopyOptions } from './copy-button';
import { highlight } from './highlight';

export type LaviniCodeBlockPreProps = Omit<ComponentProps<'pre'>, 'children' | 'dangerouslySetInnerHTML'>;

type Root<Tag extends 'div' | 'code'> = Omit<ComponentProps<Tag>, 'children' | 'onCopy' | 'dangerouslySetInnerHTML'>;

export type LaviniCodeBlockProps = CopyOptions & {
  code: string;
  language?: string;
  filename?: string;
  layout?: 'stacked' | 'side';
  compact?: boolean;
  wrap?: boolean;
  showLanguage?: boolean;
  selectOnCopyError?: boolean;
  footer?: ReactNode;
  maxHeight?: string | number;
  copyable?: boolean;
  preProps?: LaviniCodeBlockPreProps;
} & (({ inline: true } & Root<'code'>) | ({ inline?: false } & Root<'div'>));

export function LaviniCodeBlock({
  code, language = '', filename, layout = 'stacked', compact, wrap, showLanguage = true, selectOnCopyError = false, footer, maxHeight, copyable = true, preProps,
  copyLabel = 'Copiar código', copyText, copiedLabel, copyErrorLabel, copyButtonProps, onCopy, onCopyError,
  className, ...root
}: LaviniCodeBlockProps) {
  const codeRef = useRef<HTMLElement>(null);
  const rendered = useMemo(() => root.inline ? code : highlight(code, language), [code, language, root.inline]);
  const classes = cx('lavini-code-block', className);

  if (root.inline) {
    const { inline, ...props } = root;
    return <code className={classes} data-inline={inline} {...props}>{code}</code>;
  }
  const { inline, ...props } = root;
  const { style, className: preClass, ...pre } = preProps ?? {};
  return (
    <div className={classes} data-inline={inline || undefined} data-layout={layout} data-compact={compact || undefined} data-wrap={wrap || undefined} {...props}>
      {((showLanguage && language) || filename || copyable) && (
        <div className="lavini-code-block-header">
          <div className="lavini-code-block-label">
            {showLanguage && language && <span className="lavini-kicker lavini-code-block-language">{language}</span>}
            {filename && <span className="lavini-code-block-file">{filename}</span>}
          </div>
          {copyable && (
            <CopyButton text={code} showText={layout === 'side'} {...{ copyLabel, copyText, copiedLabel, copyErrorLabel, copyButtonProps, onCopy }}
              onCopyError={error => { if (selectOnCopyError && codeRef.current) codeRef.current.ownerDocument.getSelection()?.selectAllChildren(codeRef.current); onCopyError?.(error); }} />
          )}
        </div>
      )}
      <pre tabIndex={0} className={cx('lavini-code-block-pre', 'lavini-focusable', preClass)}
        style={{ maxHeight, ...style }} {...pre}>
        <code ref={codeRef}>{rendered}</code>
      </pre>
      {footer != null && <div className="lavini-code-block-footer">{footer}</div>}
    </div>
  );
}
