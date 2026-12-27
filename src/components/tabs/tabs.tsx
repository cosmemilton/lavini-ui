'use client';

import {
  createContext, useContext, useId, useImperativeHandle, useLayoutEffect, useRef, useState,
  type ComponentProps, type KeyboardEvent, type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';

export type LaviniTabsVariant = 'line' | 'pill' | 'vertical' | 'folder';
export type LaviniTabsProps = ComponentProps<'div'> & {
  variant?: LaviniTabsVariant;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};
export type LaviniTabsListProps = ComponentProps<'div'> & {
  showScrollButtons?: boolean;
  previousLabel?: string;
  nextLabel?: string;
};
export type LaviniTabsTriggerProps = Omit<ComponentProps<'button'>, 'value'> & {
  value: string;
  icon?: ReactNode;
  count?: number | string;
};
export type LaviniTabsContentProps = ComponentProps<'div'> & {
  value: string;
  unmountOnHide?: boolean;
};

type TabGroup = {
  id: string;
  variant: LaviniTabsVariant;
  value: string | undefined;
  select: (value: string) => void;
  setFirst: (value: string | undefined) => void;
};
const TabsContext = createContext<TabGroup | null>(null);

function useTabs() {
  const tabs = useContext(TabsContext);
  if (!tabs) throw new Error('Coloque as partes das abas dentro de Tabs.');
  return tabs;
}

export function LaviniTabs({
  value, defaultValue, onValueChange, variant = 'line', className, children, ...props
}: LaviniTabsProps) {
  const id = useId();
  const [first, setFirst] = useState<string>();
  const [current, select] = useControllable(value, defaultValue ?? first, next => {
    if (next !== undefined) onValueChange?.(next);
  });
  return (
    <TabsContext.Provider value={{ id, variant, value: current ?? first, select, setFirst }}>
      <div {...props} className={cx('lavini-tabs', className)} data-variant={variant}>
        <div className="lavini-tabs-layout">{children}</div>
      </div>
    </TabsContext.Provider>
  );
}

function buttons(list: HTMLElement) {
  return Array.from(list.querySelectorAll<HTMLButtonElement>('.lavini-tabs-trigger:enabled'));
}

function scroll(list: HTMLElement, left: number) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  list.scrollBy({ left, behavior: reduced ? 'instant' : 'smooth' });
}

export function LaviniTabsList({
  ref, children, className, showScrollButtons = true, onKeyDown, onScroll,
  previousLabel = 'Ver abas anteriores', nextLabel = 'Ver próximas abas',
  'aria-label': label, ...props
}: LaviniTabsListProps) {
  const { variant, value, setFirst } = useTabs();
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const previous = useRef<string>(undefined);
  const [overflow, setOverflow] = useState(false);
  const [vertical, setVertical] = useState(variant === 'vertical');
  const [edges, setEdges] = useState({ start: true, end: true });
  useImperativeHandle(ref, () => rail.current!, []);

  function updateEdges(list: HTMLElement) {
    const start = list.scrollLeft < 1;
    const end = list.scrollWidth - list.clientWidth - list.scrollLeft < 1;
    setEdges(old => old.start === start && old.end === end ? old : { start, end });
  }

  useLayoutEffect(() => {
    const list = rail.current!;
    const row = track.current!;
    const frame = list.parentElement!;
    const root = frame.closest<HTMLElement>('.lavini-tabs')!;
    function measure() {
      const column = getComputedStyle(row).flexDirection === 'column';
      const all = buttons(list);
      const current = all.find(button => button.value === value);
      setFirst(all[0]?.value);
      setVertical(column);
      const { paddingLeft, paddingRight } = getComputedStyle(frame);
      const available = frame.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
      setOverflow(!column && row.scrollWidth > available + 1);
      updateEdges(list);
      row.toggleAttribute('data-current', !!current);
      if (!current) return;

      const before = all.findIndex(button => button.value === previous.current);
      const sign = all.indexOf(current) < before ? -1 : 1;
      if (previous.current !== value) {
        root.style.setProperty('--lavini-tabs-from-x', column ? '0px' : sign * 12 + 'px');
        root.style.setProperty('--lavini-tabs-from-y', column ? sign * 12 + 'px' : '0px');
        previous.current = value;
      }

      const anchor = variant === 'line' ? current.firstElementChild! : current;
      const box = anchor.getBoundingClientRect();
      const origin = row.getBoundingClientRect();
      row.style.setProperty('--lavini-tabs-x', box.left - origin.left + 'px');
      row.style.setProperty('--lavini-tabs-y', box.top - origin.top + 'px');
      row.style.setProperty('--lavini-tabs-width', box.width + 'px');
      row.style.setProperty('--lavini-tabs-height', box.height + 'px');

      if (!column && list.scrollWidth > list.clientWidth) {
        const left = current.offsetLeft - list.scrollLeft;
        const right = left + current.offsetWidth - list.clientWidth;
        if (left < 12) scroll(list, left - 12);
        else if (right > -12) scroll(list, right + 12);
      }
    }

    const resize = new ResizeObserver(measure);
    function observe() {
      resize.disconnect();
      for (const el of [frame, list, row, ...row.children]) resize.observe(el);
      measure();
    }
    const changes = new MutationObserver(observe);
    changes.observe(row, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ['disabled', 'value'],
    });
    observe();
    return () => {
      resize.disconnect();
      changes.disconnect();
    };
  }, [variant, value, setFirst, showScrollButtons, overflow]);

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const all = buttons(event.currentTarget);
    const index = all.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    const keys = vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
    let next: number;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = all.length - 1;
    else if (keys.includes(event.key)) next = index + (event.key === keys[0] ? -1 : 1);
    else return;
    event.preventDefault();
    const button = all[(next + all.length) % all.length];
    button.focus({ preventScroll: true });
    button.click();
  }

  function control(back: boolean) {
    if (!overflow || !showScrollButtons) return null;
    return (
      <LaviniButton className="lavini-tabs-list-arrow" shape="circle" variant="soft" size="sm" iconOnly
        icon={back ? <ChevronLeft /> : <ChevronRight />}
        aria-label={back ? previousLabel : nextLabel}
        disabled={back ? edges.start : edges.end}
        onClick={() => scroll(rail.current!, rail.current!.clientWidth * (back ? -.78 : .78))} />
    );
  }

  return (
    <div className="lavini-tabs-list-frame" data-variant={variant}>
      {control(true)}
      <div {...props} ref={rail} role="tablist" className={cx('lavini-tabs-list', className)}
        aria-orientation={vertical ? 'vertical' : 'horizontal'}
        aria-label={label ?? (props['aria-labelledby'] ? undefined : 'Seções')}
        data-left={!edges.start || undefined} data-right={!edges.end || undefined}
        onKeyDown={navigate} onScroll={event => { updateEdges(event.currentTarget); onScroll?.(event); }}>
        <div className="lavini-tabs-list-track" ref={track} role="presentation">
          {children}
          <span className="lavini-tabs-indicator" aria-hidden="true" />
        </div>
      </div>
      {control(false)}
    </div>
  );
}

export function LaviniTabsTrigger({ value, children, className, onClick, icon, count, ...props }: LaviniTabsTriggerProps) {
  const { id, value: current, select } = useTabs();
  const active = value === current;
  const key = id + '-' + encodeURIComponent(value);
  return (
    <LaviniButton unstyled {...props} className={cx('lavini-tabs-trigger', className)}
      id={props.id ?? 'tab-' + key} role="tab" value={value} aria-selected={active}
      tabIndex={active ? 0 : -1} aria-controls={props['aria-controls'] ?? 'panel-' + key}
      onClick={event => {
        onClick?.(event);
        if (!event.defaultPrevented && !active) select(value);
      }}>
      {icon && <span className="lavini-tabs-trigger-icon" aria-hidden="true">{icon}</span>}
      <span className="lavini-tabs-trigger-label"
        data-text={typeof children === 'string' ? children : undefined}>{children}</span>
      {count != null && <span className="lavini-tabs-trigger-count">{count}</span>}
    </LaviniButton>
  );
}

export function LaviniTabsContent({ value, unmountOnHide = false, className, children, ...props }: LaviniTabsContentProps) {
  const { id, value: current } = useTabs();
  const active = value === current;
  const key = id + '-' + encodeURIComponent(value);
  return (
    <div tabIndex={0} {...props} className={cx('lavini-tabs-content', 'lavini-focusable', className)}
      id={props.id ?? 'panel-' + key} role="tabpanel"
      aria-labelledby={props['aria-labelledby'] ?? 'tab-' + key} hidden={!active}>
      {(active || !unmountOnHide) && children}
    </div>
  );
}
