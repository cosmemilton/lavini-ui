'use client';

import { Check, ListChecks, Plus, X } from 'lucide-react';
import { type ReactNode } from 'react';
import { Blossom } from '../../internal/blossom';
import { LaviniButton } from '../button';
import { LaviniIcon } from '../icon';
import { normalize, type Choice } from './model';

function Matched({ text, query }: { text: string; query: string }) {
  const start = query ? normalize(text).indexOf(query) : -1;
  if (start < 0) return text;
  const end = start + query.length;
  return <>{text.slice(0, start)}<em>{text.slice(start, end)}</em>{text.slice(end)}</>;
}

type OptionsProps = {
  id: string;
  label: string;
  options: readonly Choice[];
  active?: Choice;
  selected: readonly string[];
  multiple: boolean;
  showIcons: boolean;
  query: string;
  loading?: boolean;
  loadingLabel: string;
  emptyMessage: ReactNode;
  emptyState?: ReactNode;
  create?: () => void;
  createText?: string;
  onHighlight: (key: string) => void;
  choose: (item: Choice) => void;
  bulk?: {
    selectAll: () => void;
    clear: () => void;
    all: string;
    none: string;
    canSelect: boolean;
    canClear: boolean;
  };
};

export function Options({
  id, label, options, active, selected, multiple, showIcons, query, loading, loadingLabel,
  emptyMessage, emptyState, create, createText, onHighlight, choose, bulk,
}: OptionsProps) {
  return (
    <div className="lavini-select-body" onMouseDown={event => {
      if (event.target !== event.currentTarget && (event.target as Element).closest('button,[role="option"]')) event.preventDefault();
    }}>
      {bulk && (
        <div className="lavini-multi-select-actions">
          <LaviniButton size="sm" variant="ghost" icon={<ListChecks />} disabled={!bulk.canSelect}
            onClick={bulk.selectAll}>{bulk.all}</LaviniButton>
          <LaviniButton size="sm" variant="ghost" icon={<X />} disabled={!bulk.canClear}
            onClick={bulk.clear}>{bulk.none}</LaviniButton>
        </div>
      )}
      <div id={id} role="listbox" aria-label={label} aria-multiselectable={multiple || undefined}
        aria-busy={loading || undefined} className="lavini-select-options">
        {options.map((item, index) => {
          const chosen = selected.includes(item.value);
          return (
            <div key={item.value} id={id + '-' + index} role="option"
              aria-selected={chosen} aria-disabled={item.disabled || undefined}
              className="lavini-select-option" data-active={item === active || undefined}
              onPointerMove={e => {
                if (!item.disabled && e.pointerType !== 'touch' && item !== active) onHighlight(item.value);
              }}
              onClick={() => !item.disabled && choose(item)}>
              {multiple && <span className="lavini-select-box" aria-hidden="true">{chosen && <Check />}</span>}
              {showIcons && item.icon && <LaviniIcon className="lavini-select-icon">{item.icon}</LaviniIcon>}
              <span className="lavini-select-words">
                <span><Matched text={item.label} query={query} /></span>
                {item.description && <small><Matched text={item.description} query={query} /></small>}
              </span>
              {chosen && !multiple && <Blossom size="1.25rem" className="lavini-select-flower" />}
            </div>
          );
        })}
      </div>
      {loading ? <div role="status" className="lavini-select-wait"><Blossom spinning />{loadingLabel}</div>
        : !options.length && (emptyState ?? (
          <div className="lavini-select-empty">
            <span role="status">{emptyMessage}</span>
            {create && <LaviniButton variant="soft" size="sm" icon={<Plus />} onClick={create}>{createText}</LaviniButton>}
          </div>
        ))}
    </div>
  );
}
