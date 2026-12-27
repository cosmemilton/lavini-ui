'use client';

import { useEffect, useState } from 'react';
import { Columns3 } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniCheckbox } from '../checkbox';
import { LaviniPopover } from '../popover';
import type { LaviniDataTableColumn } from './model';

type Preferences = { table: string; hidden: string[] };

function load(table: string) {
  try {
    const hidden: unknown = JSON.parse(localStorage.getItem(table) ?? 'null');
    if (Array.isArray(hidden) && hidden.every(item => typeof item === 'string')) return hidden;
  } catch { /* A preferência é opcional, inclusive na navegação privada. */ }
}

export function useColumns<Row>(columns: readonly LaviniDataTableColumn<Row>[], tableKey?: string) {
  const [saved, setSaved] = useState<Preferences>();
  const table = tableKey && 'jc.columns.' + tableKey;
  useEffect(() => {
    if (!table) return;
    const hidden = load(table);
    setSaved(hidden && { table, hidden });
  }, [table]);

  const hidden = table && saved?.table === table
    ? saved.hidden
    : columns.filter(c => c.defaultHidden).map(c => c.key);
  const visible = columns.filter(c => c.hideable === false || !hidden.includes(c.key));
  // Uma preferência antiga não deve deixar a tabela sem colunas.
  if (!visible.length && columns.length) visible.push(columns[0]);

  function toggle(key: string, show: boolean) {
    if (!table) return;
    const keys = columns.filter(c => c.key === key ? !show : !visible.includes(c)).map(c => c.key);
    setSaved({ table, hidden: keys });
    try {
      localStorage.setItem(table, JSON.stringify(keys));
    } catch { /* Mantém a configuração em memória. */ }
  }
  return { columns, visible, toggle };
}

type ColumnPickerProps<Row> = ReturnType<typeof useColumns<Row>> & { label: string; opener?: string };

export function ColumnPicker<Row>({ columns, visible, toggle, label, opener }: ColumnPickerProps<Row>) {
  return (
    <LaviniPopover dismissOnEscape aria-label={label} align="end" width="15rem" trigger={
      <LaviniButton shape="pill" size="sm" variant="secondary" icon={<Columns3 />} data-abrir={opener}>{label}</LaviniButton>
    }>
      <div className="lavini-data-table-columns">
        <span className="lavini-kicker">{label}</span>
        {columns.map(column => (
          <LaviniCheckbox key={column.key} label={column.header} checked={visible.includes(column)}
            disabled={column.hideable === false || (visible.length === 1 && visible.includes(column))}
            onCheckedChange={show => toggle(column.key, show)} />
        ))}
      </div>
    </LaviniPopover>
  );
}
