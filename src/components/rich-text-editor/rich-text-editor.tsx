'use client';

import {
  useEffect, useImperativeHandle, useLayoutEffect, useRef, useState,
  type ComponentProps, type CSSProperties, type KeyboardEvent, type ReactNode, type Ref,
} from 'react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LaviniDialog } from '../dialog';
import { LaviniInput } from '../input';
import { cleanHtml, insertLink, linkAt, restoreRange, safeLink, selectedRange } from './html';
import {
  activeCommands, defaults, shortcut, Toolbar,
  type LaviniRichTextCommand, type LaviniRichTextLabels, type LaviniRichTextToolbarItem,
} from './toolbar';

export type LaviniRichTextEditorHandle = {
  focus: () => void;
  getHTML: () => string;
  execute: (command: LaviniRichTextCommand) => void;
  clear: () => void;
};

export type LaviniRichTextEditorProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  value?: string;
  defaultValue?: string;
  onChange?: (html: string) => void;
  ariaLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  minHeight?: CSSProperties['minHeight'];
  pastePlainText?: boolean;
  toolbar?: false | readonly LaviniRichTextToolbarItem[];
  toolbarStart?: ReactNode;
  toolbarEnd?: ReactNode;
  labels?: LaviniRichTextLabels;
  onLinkRequest?: () => string | null;
  editorApiRef?: Ref<LaviniRichTextEditorHandle>;
};

function read(editor: HTMLElement) {
  return editor.innerHTML === '<br>' ? '' : cleanHtml(editor.ownerDocument, editor.innerHTML);
}

/** O DOM editável preserva a seleção e o histórico nativo entre alterações de valor. */
export function LaviniRichTextEditor({
  value, defaultValue = '', onChange, ariaLabel, placeholder = 'Comece a escrever…',
  disabled = false, readOnly = false, minHeight = '10rem', pastePlainText = true,
  toolbar = defaults, toolbarStart, toolbarEnd, labels = {}, onLinkRequest, editorApiRef,
  className, ...props
}: LaviniRichTextEditorProps) {
  const [html, change] = useControllable(value, defaultValue, onChange);
  const [active, setActive] = useState<Partial<Record<LaviniRichTextCommand, boolean>>>({});
  const [address, setAddress] = useState<string | null>(null);
  const [editingLink, setEditingLink] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const url = useRef<HTMLInputElement>(null);
  const saved = useRef<Range | null>(null);
  const current = useRef<string | undefined>(undefined);
  const locked = readOnly || disabled;

  useLayoutEffect(() => {
    const editor = body.current;
    if (!editor || current.current === html) return;
    const next = cleanHtml(editor.ownerDocument, html);
    if (read(editor) !== next) {
      editor.innerHTML = next;
      saved.current = null;
      setActive({});
    }
    current.current = html;
  });

  function track() {
    const editor = body.current;
    if (!editor) return;
    const range = selectedRange(editor);
    if (!range) return;
    saved.current = range.cloneRange();
    setActive(activeCommands(editor.ownerDocument, range));
  }

  useEffect(() => {
    const doc = body.current?.ownerDocument;
    if (!doc || locked) return;
    doc.addEventListener('selectionchange', track);
    return () => doc.removeEventListener('selectionchange', track);
  }, [locked]);

  function commit() {
    const editor = body.current;
    if (!editor || locked) return;
    const next = read(editor);
    if (current.current !== next) {
      current.current = next;
      change(next);
    }
    track();
  }

  function focus() {
    const editor = body.current;
    if (!editor || disabled || (editor === editor.ownerDocument.activeElement && selectedRange(editor))) return;
    restoreRange(editor, saved.current);
  }

  function finishLink(href: string | null) {
    setAddress(null);
    const range = saved.current;
    // O diálogo precisa devolver o foco antes de restaurarmos a seleção.
    requestAnimationFrame(() => {
      const editor = body.current;
      if (!editor?.isContentEditable) return;
      if (href === null) restoreRange(editor, range);
      else {
        insertLink(editor, range, href.trim());
        commit();
      }
    });
  }

  function execute(command: LaviniRichTextCommand) {
    const editor = body.current;
    if (!editor || locked) return;
    focus();
    const doc = editor.ownerDocument;
    const range = selectedRange(editor);
    if (!range) return;
    saved.current = range.cloneRange();
    if (command === 'link') {
      if (onLinkRequest) finishLink(onLinkRequest());
      else {
        const link = linkAt(range);
        setEditingLink(Boolean(link));
        setAddress(link?.getAttribute('href') ?? '');
      }
      return;
    }
    // O comando nativo mantém desfazer/refazer na mesma pilha da digitação.
    if (command === 'heading' || command === 'quote') {
      const tag = command === 'heading' ? 'h2' : 'blockquote';
      doc.execCommand('formatBlock', false, activeCommands(doc, range)[command] ? 'p' : tag);
    } else if (command === 'orderedList' || command === 'unorderedList') {
      doc.execCommand(command === 'orderedList' ? 'insertOrderedList' : 'insertUnorderedList');
    } else {
      doc.execCommand(command);
    }
    commit();
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (locked || event.defaultPrevented || event.nativeEvent.isComposing) return;
    if (event.altKey && event.key === 'F10' && bar.current) {
      event.preventDefault();
      bar.current.querySelector<HTMLButtonElement>('[data-command][tabindex="0"]')?.focus();
      return;
    }
    const command = shortcut(event);
    if (command) {
      event.preventDefault();
      execute(command);
    }
  }

  useImperativeHandle(editorApiRef, () => ({
    focus, execute,
    getHTML: () => body.current ? read(body.current) : '',
    clear() {
      const editor = body.current;
      if (!editor || locked) return;
      editor.focus();
      editor.ownerDocument.getSelection()?.selectAllChildren(editor);
      editor.ownerDocument.execCommand('delete');
      commit();
    },
  }));

  return (
    <div {...props} className={cx('lavini-rich-text-editor', className)}
      data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
      {toolbar && Boolean(toolbar.length || toolbarStart || toolbarEnd) && (
        <Toolbar ref={bar} active={active} items={toolbar} labels={labels} run={execute} leave={focus}
          start={toolbarStart} end={toolbarEnd} disabled={locked} />
      )}
      <div className="lavini-rich-text-editor-sheet">
        <div ref={body} role="textbox" className="lavini-rich-text-editor-body" style={{ minHeight }}
          aria-label={ariaLabel ?? props['aria-label'] ?? 'Texto'} aria-labelledby={props['aria-labelledby']}
          aria-describedby={props['aria-describedby']} aria-invalid={props['aria-invalid']}
          aria-multiline="true" aria-readonly={readOnly} aria-disabled={disabled}
          aria-placeholder={placeholder} data-empty={!html || undefined} tabIndex={disabled ? -1 : 0} contentEditable={!locked}
          onInput={commit} onKeyDown={keyDown}
          onClick={event => { if (disabled) event.preventDefault(); }}
          onDrop={event => event.preventDefault()}
          onPaste={event => {
            event.preventDefault();
            if (locked) return;
            const doc = event.currentTarget.ownerDocument;
            const rich = !pastePlainText && event.clipboardData.getData('text/html');
            if (rich) doc.execCommand('insertHTML', false, cleanHtml(doc, rich));
            else doc.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
            commit();
          }} />
      </div>
      <LaviniDialog title={labels.linkTitle ?? 'Editar link'} open={address !== null && !locked} size="sm"
        initialFocusRef={url} closeLabel={labels.close} onClose={() => finishLink(null)}
        footer={<>
          {editingLink && <LaviniButton size="sm" variant="ghost" onClick={() => finishLink('')}>
            {labels.remove ?? 'Remover link'}
          </LaviniButton>}
          <LaviniButton size="sm" variant="ghost" onClick={() => finishLink(null)}>{labels.cancel ?? 'Cancelar'}</LaviniButton>
          <LaviniButton size="sm" disabled={!address || !safeLink(address)} onClick={() => finishLink(address)}>
            {labels.apply ?? 'Aplicar'}
          </LaviniButton>
        </>}>
        <LaviniInput ref={url} label={labels.address ?? 'Endereço'} value={address ?? ''} inputMode="url"
          placeholder="https://" reserveMessage={false} onChange={event => setAddress(event.target.value)}
          onKeyDown={event => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            if (address && safeLink(address)) finishLink(address);
          }} />
      </LaviniDialog>
    </div>
  );
}
