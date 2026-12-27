'use client';

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LayerPanel, LayerTree } from '../../internal/layer';
import { strings } from '../../internal/strings';
import { useFormReset } from '../../internal/use-form-reset';
import { useLayer } from '../../internal/use-layer';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniField, laviniFieldMessageId } from '../field';
import { matches, normalize, type Choice, type PickerProps } from './model';
import { useNavigation } from './navigation';
import { Options } from './options';

export function Picker(props: PickerProps) {
  return <LayerTree><ChoiceField {...props} /></LayerTree>;
}

function ChoiceField({
  items, selected, commit, resetSelection, multiple = false, editable = false, inline = false,
  name, form, disabled, required, requiredLabel = strings.required, label, placeholder: hint,
  error: message, helperText, success, reserveMessage = false, density, width, loading, loadingLabel = strings.loading,
  startIcon, startButton, endIcon, endButton, showOptionIcons = true,
  clearable, clearLabel = strings.clear, onClear, selectAllLabel = 'Marcar todos', clearAllLabel = strings.clear,
  defaultQuery = '', onSearch, onCreate, createLabel = text => 'Criar “' + text + '”',
  removeLabel = text => 'Remover ' + text, formatSummary, selectedDisplay, renderSelected,
  emptyMessage = 'Nenhuma opção encontrada', emptyState, dropdownSizing = 'input',
  'data-abrir': opener, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy,
  className, style, onBlur, onKeyDown, ...root
}: PickerProps) {
  const id = useId();
  const listId = id + '-options';
  const input = useRef<HTMLInputElement>(null);
  const restoring = useRef(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  const [query, setQuery] = useState(defaultQuery);
  const [expanded, setExpanded] = useState(inline);
  const [invalid, setInvalid] = useState(false);
  const [remembered, setRemembered] = useState<Choice[]>([]);
  const pending = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const isOpen = !disabled && expanded;
  const placeholder = hint ?? (editable ? 'Buscar…' : 'Selecione…');
  const error = message || (invalid && required && !selected.length && !disabled && requiredLabel);
  const compact = multiple && !editable;
  const tags = multiple && editable;
  const showingTags = tags && (focused || isOpen);
  const filtered = normalize(query.trim());
  const options = loading ? [] : !filtered || onSearch ? items : items.filter(item => matches(item, filtered));
  const choices = selected.map(value => items.find(item => item.value === value)
    ?? remembered.find(item => item.value === value) ?? { value, label: value });
  const chosen = choices[0];
  const available = items.filter(item => !item.disabled);
  const prefix = editable ? (multiple ? 'combobox-multi' : 'combobox') : (multiple ? 'multi-select' : 'select');
  const accessibleName = ariaLabel ?? (typeof label === 'string' ? label : placeholder);
  const canCreate = Boolean(onCreate && query.trim() && !options.length && !loading && !emptyState);

  useEffect(() => () => clearTimeout(pending.current), []);
  useFormReset(editable ? input : button, form, () => {
    clearTimeout(pending.current);
    resetSelection();
    setInvalid(false);
    setQuery(defaultQuery);
    setExpanded(inline);
    navigation.focusItem();
  });

  function search(text: string) {
    setQuery(text);
    clearTimeout(pending.current);
    if (onSearch) pending.current = setTimeout(() => onSearch(text), 300);
  }

  function setOpen(next: boolean) {
    setExpanded(next);
    if (!next) {
      navigation.focusItem();
      if (query) search('');
    }
  }

  const layer = useLayer({ mode: 'manual', role: 'combobox', open: isOpen && !inline,
    onOpenChange: setOpen, gap: 8, dismissOnEscape: false });

  function focus() {
    // Ao voltar de uma ação do painel, o foco não deve reabrir a lista.
    restoring.current = true;
    (input.current ?? button.current)?.focus({ preventScroll: true });
    restoring.current = false;
  }
  function choose(item: Choice) {
    if (disabled || item.disabled) return;
    const found = selected.includes(item.value);
    const next = !multiple ? [item.value] : found ? selected.filter(v => v !== item.value) : [...selected, item.value];
    if (onSearch) setRemembered([...choices.filter(c => c.value !== item.value), item]);
    setInvalid(false);
    commit(next);
    if (!multiple) setOpen(false);
    else navigation.focusItem(item.value);
    if (isOpen) focus();
  }
  function clear() {
    commit([]);
    onClear?.();
    focus();
  }
  function clearAvailable() {
    commit(choices.filter(item => item.disabled).map(item => item.value));
    onClear?.();
    focus();
  }
  function selectAll() {
    setInvalid(false);
    commit([...new Set([...selected, ...available.map(item => item.value)])]);
    focus();
  }
  function create() {
    onCreate?.(query.trim());
    if (multiple) search('');
    else setOpen(false);
    focus();
  }

  const navigation = useNavigation({
    options, selected, editable, multiple, open: isOpen, prefix: listId + '-', setOpen,
    choose, selectAll, clear: clearAvailable, create: canCreate ? create : undefined,
    removable: tags && !query ? choices.at(-1) : undefined,
  });

  function blur(event: FocusEvent<HTMLDivElement>) {
    onBlur?.(event);
    if (event.currentTarget.contains(event.relatedTarget) || panel.current?.contains(event.relatedTarget)) return;
    setFocused(false);
    if (isOpen && !inline) setOpen(false);
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const target = event.target;
    if (target === button.current || target === input.current) {
      if (isOpen && event.key === 'Tab' && !event.shiftKey && !inline) {
        const action = panel.current?.querySelector<HTMLButtonElement>('button:enabled');
        if (action) {
          event.preventDefault();
          action.focus();
          return;
        }
      }
      navigation.onKeyDown(event);
    } else if (isOpen && event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      focus();
    } else if (event.key === 'Tab' && !inline && panel.current?.contains(target as Node)) {
      const actions = Array.from(panel.current.querySelectorAll('button:enabled'));
      if (event.shiftKey && actions[0] === target) {
        event.preventDefault();
        focus();
      } else if (!event.shiftKey && actions.at(-1) === target) {
        focus();
        setOpen(false);
      }
    }
  }

  const common = {
    id, role: 'combobox', disabled, 'data-abrir': opener,
    'aria-label': label ? ariaLabel : accessibleName, 'aria-labelledby': labelledBy,
    'aria-expanded': isOpen, 'aria-controls': isOpen ? listId : undefined,
    'aria-required': required, 'aria-invalid': error ? true : undefined,
    'aria-describedby': cx(describedBy, Boolean(error || helperText || reserveMessage) && laviniFieldMessageId(id)) || undefined,
    'aria-activedescendant': navigation.activeId,
  };

  const menu = <Options id={listId} options={options} label={accessibleName} selected={selected}
    multiple={multiple} active={navigation.active} onHighlight={key => navigation.focusItem(key, false)}
    query={filtered} choose={choose} showIcons={showOptionIcons}
    emptyMessage={emptyMessage} emptyState={emptyState} loading={loading} loadingLabel={loadingLabel}
    create={canCreate ? create : undefined} createText={canCreate ? createLabel(query.trim()) : undefined}
    bulk={compact ? {
      selectAll, clear: clearAvailable, all: selectAllLabel, none: clearAllLabel,
      canSelect: available.some(item => !selected.includes(item.value)),
      canClear: choices.some(item => !item.disabled),
    } : undefined} />;

  const summary = formatSummary?.(selected.length, items.length) ?? (compact
    ? selected.length + ' de ' + items.length
    : selected.length > 2 ? selected.length + ' selecionados' : choices.map(item => item.label).join(', '));
  const single = chosen && (renderSelected?.(chosen) ??
    (selectedDisplay === 'full' && chosen.description ? chosen.label + ' — ' + chosen.description : chosen.label));
  const displayed = !isOpen && !query && !showingTags && chosen ? (tags ? summary : single) : undefined;
  const icon = startIcon ?? (editable ? <Search /> : showOptionIcons && chosen?.icon);
  const toggle = () => {
    if (disabled) return;
    focus();
    setOpen(!isOpen);
  };
  const arrow = <span aria-hidden="true" className="lavini-select-arrow"><ChevronDown /></span>;

  return (
    <LaviniField {...root} className={cx('lavini-select', prefix !== 'select' && 'lavini-' + prefix, className)}
      style={{ width, ...style }} htmlFor={id} label={label} required={required} requiredLabel={requiredLabel}
      density={density} description={helperText} success={success} error={error} reserveMessage={reserveMessage}
      onBlur={blur} onKeyDown={keyDown}>
      <div ref={layer.refs.setReference} className="lavini-input lavini-select-shell" data-size="md"
        data-status={error ? 'error' : success ? 'success' : undefined}
        data-open={isOpen || undefined} data-disabled={disabled || undefined}
        onMouseDown={event => {
          if (event.target !== input.current && !(event.target as Element).closest('button')) event.preventDefault();
        }}
        onClick={event => {
          if (event.target === input.current || (event.target as Element).closest('button')) return;
          if (editable && !(event.target as Element).closest('.lavini-select-arrow')) {
            focus();
            setOpen(true);
          } else toggle();
        }}>
        {startButton}
        {icon && <span aria-hidden="true" className="lavini-input-icon">{icon}</span>}
        {editable ? (
          <div className="lavini-select-entry">
            {showingTags && choices.map(item => (
              <LaviniBadge key={item.value} asChild>
                <button type="button" disabled={disabled || item.disabled} aria-label={removeLabel(item.label)}
                  title={item.label}
                  onMouseDown={e => e.preventDefault()} onClick={() => { choose(item); focus(); }}>
                  <span>{item.label}</span><X aria-hidden="true" />
                </button>
              </LaviniBadge>
            ))}
            {displayed && <span aria-hidden="true" className="lavini-select-display">{displayed}</span>}
            <input {...common} ref={input} className="lavini-input-control" autoComplete="off" spellCheck={false}
              aria-autocomplete="list" data-display={displayed ? true : undefined}
              placeholder={showingTags && chosen ? '' : placeholder}
              value={displayed ?? query}
              onFocus={() => { setFocused(true); if (!restoring.current) setOpen(true); }}
              onClick={() => setOpen(true)}
              onChange={e => {
                if (onSearch) setRemembered(choices);
                search(e.target.value);
                navigation.focusItem();
                setOpen(true);
              }} />
          </div>
        ) : (
          <LaviniButton unstyled {...common} ref={button} className="lavini-select-trigger" onClick={toggle}>
            {compact && <svg aria-hidden="true" className="lavini-multi-select-ring" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              {selected.length > 0 && <circle cx="12" cy="12" r="9" pathLength="100"
                strokeDasharray={100 * selected.length / (items.length || 1) + ' 100'} />}
            </svg>}
            <span data-placeholder={!chosen && (!compact || Boolean(hint)) || undefined}>
              {compact ? (!chosen && hint ? hint : summary) : single ?? placeholder}
            </span>
          </LaviniButton>
        )}
        {success && !error && <span className="lavini-input-icon" aria-hidden="true"><Check /></span>}
        {clearable && chosen && !disabled && <LaviniButton variant="ghost" size="sm" iconOnly icon={<X />}
          aria-label={clearLabel} onMouseDown={e => e.preventDefault()} onClick={clear} />}
        {endIcon && <span className="lavini-input-icon" aria-hidden="true">{endIcon}</span>}
        {arrow}
        {endButton}
      </div>
      {name && <input type="hidden" name={name} form={form} value={selected.join(',')} disabled={disabled} />}
      {/* O campo oculto envia as chaves. A validação considera a seleção, nunca o texto da busca. */}
      {required && <input className="lavini-sr-only" inert disabled={disabled} form={form}
        required value={selected.join(',')} onChange={() => {}} onInvalid={event => {
          event.preventDefault();
          setInvalid(true);
          focus();
        }} />}
      {inline ? isOpen && <div className="lavini-popover lavini-select-panel" ref={panel}>{menu}</div> :
        <LayerPanel ref={panel} layer={layer} initialFocus={-1} manageFocus={false} stem={false}
          role="presentation" className="lavini-popover lavini-select-panel" data-sizing={dropdownSizing}>
          {menu}
        </LayerPanel>}
    </LaviniField>
  );
}
