'use client';

import type { LaviniDensity } from '../theme-provider/config';

import {
  useEffect, useId, useRef, useState, type ComponentProps, type ComponentType, type ReactElement, type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { useControllable } from '../../internal/use-controllable';
import { useLayer } from '../../internal/use-layer';
import { LaviniButton } from '../button';
import { LaviniIcon } from '../icon';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniSidebarLinkComponent = ComponentType<ComponentProps<'a'> & { href: string }>;
export type LaviniSidebarRail = 'connectors' | 'edge' | 'chip';
export type LaviniSidebarBrand = {
  title?: ReactNode;
  icon?: ReactNode;
  subtitle?: ReactNode;
  iconVariant?: 'tile' | 'circle' | 'plain';
  iconLabel?: string;
  fallbackTitle?: string;
};
export type LaviniSidebarItem = {
  id?: string;
  label: string;
  href: string;
  icon?: ReactNode;
  active?: boolean;
};
export type LaviniSidebarGroup = {
  id: string;
  label: string;
  icon?: ReactNode;
  items: readonly LaviniSidebarItem[];
  active?: boolean;
  defaultOpen?: boolean;
  direct?: boolean;
  href?: string;
};
export type LaviniSidebarActiveContext = { group: LaviniSidebarGroup; item: LaviniSidebarItem; pathname?: string };
export type LaviniSidebarProps = ComponentProps<'div'> & {
  groups: readonly LaviniSidebarGroup[];
  brand?: LaviniSidebarBrand;
  activePathname?: string;
  isActive?: (context: LaviniSidebarActiveContext) => boolean;
  linkComponent?: LaviniSidebarLinkComponent;
  standalone?: boolean;
  tone?: 'surface' | 'brand' | 'neutral';
  density?: LaviniDensity;
  rail?: LaviniSidebarRail;
  width?: string | number;
  collapsedWidth?: string | number;
  minHeight?: string | number;
  height?: string | number;
  contentPadding?: string | number;
  groupItemsMaxHeight?: string | number;
  lastGroupItemsMaxHeight?: string | number;
  autoCollapse?: boolean;
  autoCollapseBelow?: number;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  openGroupId?: string | null;
  defaultOpenGroupId?: string | null;
  onOpenGroupChange?: (groupId: string | null) => void;
  belowGroups?: ReactNode;
  belowGroupsDivider?: boolean;
  footer?: ReactNode;
  contentClassName?: string;
  sidebarClassName?: string;
  navLabel?: string;
  expandLabel?: string;
  collapseLabel?: string;
};

// Mantenha o gatilho montado ao expandir a coluna, preservando o foco do teclado.
function Hint({ children, label, enabled }: { children: ReactElement; label: string; enabled: boolean }) {
  const [open, setOpen] = useState(false);
  const layer = useLayer({
    mode: enabled ? 'hover' : 'manual', role: 'tooltip', placement: 'right', gap: 12,
    open: enabled && open, onOpenChange: setOpen,
  });
  useEffect(() => { if (!enabled) setOpen(false); }, [enabled]);
  return (
    <>
      <LayerTrigger layer={layer}>{children}</LayerTrigger>
      <LayerPanel className="lavini-sidebar-hint" layer={layer} manageFocus={false} stem={false}>
        {label}
      </LayerPanel>
    </>
  );
}

function Mark({ brand }: { brand: LaviniSidebarBrand }) {
  const { title, subtitle, icon, iconVariant, iconLabel, fallbackTitle } = brand;
  const name = typeof title === 'string' ? title : fallbackTitle;
  return (
    <LaviniIconBadge className="lavini-sidebar-mark" data-plain={iconVariant === 'plain' || undefined}
      shape={iconVariant === 'circle' ? 'circle' : 'tile'} aria-label={iconLabel}
      role={iconLabel ? 'img' : undefined} aria-hidden={!iconLabel || undefined}>
      {icon ?? name?.trim().charAt(0).toLocaleUpperCase('pt-BR') ?? subtitle}
    </LaviniIconBadge>
  );
}

/** Grupos de navegação expansíveis. O estado nulo significa que todos estão fechados. */
export function LaviniSidebar({
  groups, brand, linkComponent, activePathname, isActive, standalone = false,
  density, rail = 'connectors', tone = 'surface', width = '21.5rem', collapsedWidth = '5.25rem',
  minHeight, height, groupItemsMaxHeight, lastGroupItemsMaxHeight, contentPadding = 'var(--lavini-gap)',
  autoCollapse = true, autoCollapseBelow = 768, collapsed, defaultCollapsed = false,
  onCollapsedChange, openGroupId, defaultOpenGroupId, onOpenGroupChange,
  belowGroups, belowGroupsDivider, footer, navLabel = 'Navegação principal',
  expandLabel = 'Expandir navegação', collapseLabel = 'Recolher navegação',
  className, contentClassName, sidebarClassName, style, children, ...props
}: LaviniSidebarProps) {
  const id = useId();
  const brandButton = useRef<HTMLButtonElement>(null);
  const Link = linkComponent ?? 'a';
  const alone = standalone || children == null;
  const active = (group: LaviniSidebarGroup, item: LaviniSidebarItem) =>
    isActive?.({ group, item, pathname: activePathname }) ?? item.active ?? (item.href === activePathname);
  const current = (group: LaviniSidebarGroup) => group.active ?? group.items.some(item => active(group, item));
  const firstOpen = groups.find(group => !group.direct && !group.href && group.defaultOpen)
    ?? groups.find(group => !group.direct && !group.href && current(group));
  const [expanded, expand] = useControllable(openGroupId,
    defaultOpenGroupId === undefined ? firstOpen?.id ?? null : defaultOpenGroupId, onOpenGroupChange);
  const [folded, fold] = useControllable(collapsed, defaultCollapsed, onCollapsedChange);
  const [preview, setPreview] = useState(false);
  const narrow = folded && !preview;
  const onResize = useRef(fold);
  useEffect(() => { onResize.current = fold; }, [fold]);

  useEffect(() => {
    if (!autoCollapse) return;
    const media = window.matchMedia('(max-width: ' + autoCollapseBelow + 'px)');
    if (media.matches) onResize.current(true);
    const change = () => onResize.current(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, [autoCollapse, autoCollapseBelow]);

  function pin() {
    setPreview(false);
    fold(false);
  }

  function closeRail() {
    fold(true);
    brandButton.current?.focus({ preventScroll: true });
  }

  return (
    <LayerTree>
      <div {...props} className={cx('lavini-sidebar', className)} data-alone={alone || undefined}
        data-collapsed={folded || undefined} data-narrow={narrow || undefined} data-tone={tone}
        data-rail={rail} data-lavini-density={density} style={{ minHeight, height,
          width: alone ? folded ? collapsedWidth : width : undefined, ...style }}>
        <div className="lavini-sidebar-track" style={{ width: folded ? collapsedWidth : width }}>
        <aside className={cx('lavini-sidebar-surface', tone === 'brand' && 'lavini-ribbon', sidebarClassName)}
          style={{ width: narrow ? collapsedWidth : width }} onMouseLeave={() => setPreview(false)}
          onKeyDown={event => {
            if (preview && event.key === 'Escape') {
              event.stopPropagation();
              setPreview(false);
              brandButton.current?.focus();
            }
          }}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPreview(false); }}>
          <div className="lavini-sidebar-header">
            {brand && (
              <LaviniButton ref={brandButton} unstyled className="lavini-sidebar-brand" aria-label={folded ? expandLabel : undefined}
                title={folded ? expandLabel : collapseLabel}
                onMouseEnter={() => { if (folded) setPreview(true); }} onClick={folded ? pin : () => fold(true)}>
                <Mark brand={brand} />
                {!narrow && (
                  <span className="lavini-sidebar-name">
                    {brand.title ?? brand.fallbackTitle}
                    {brand.subtitle && <span className="lavini-sidebar-subtitle">{brand.subtitle}</span>}
                  </span>
                )}
              </LaviniButton>
            )}
            {(!brand || !narrow) && (
              <LaviniButton variant="ghost" size="sm" shape="circle" iconOnly className="lavini-sidebar-fold"
                icon={folded ? <ChevronRight /> : <ChevronLeft />}
                aria-label={folded ? expandLabel : collapseLabel} onClick={folded ? pin : closeRail} />
            )}
          </div>
          <div className="lavini-sidebar-scroll">
            <nav aria-label={navLabel} className="lavini-sidebar-groups">
              {groups.map((group, index) => {
                const open = !narrow && group.id === expanded;
                const listId = id + '-' + index;
                const maxHeight = index === groups.length - 1 ? lastGroupItemsMaxHeight ?? groupItemsMaxHeight : groupItemsMaxHeight;
                const href = group.href ?? (group.direct ? group.items[0]?.href : undefined);
                const selected = current(group) || (href != null && href === activePathname);
                const face = (
                  <>
                    <LaviniIconBadge className="lavini-sidebar-tile" aria-hidden="true">{group.icon ?? group.label.charAt(0)}</LaviniIconBadge>
                    <span className={narrow ? 'lavini-sr-only' : 'lavini-sidebar-text'}>{group.label}</span>
                    {!narrow && <LaviniIcon className="lavini-sidebar-arrow" size="1.15rem"><ChevronRight /></LaviniIcon>}
                  </>
                );
                const head = href != null ? (
                  <Link className="lavini-sidebar-head lavini-focusable" href={href} aria-current={selected ? 'page' : undefined}>
                    {face}
                  </Link>
                ) : (
                  <LaviniButton unstyled className="lavini-sidebar-head" aria-expanded={open} aria-controls={listId}
                    onClick={() => { pin(); expand(open ? null : group.id); }}>
                    {face}
                  </LaviniButton>
                );
                return (
                  <div key={group.id} className="lavini-sidebar-group" data-current={selected || undefined}>
                    <Hint label={group.label} enabled={narrow}>{head}</Hint>
                    {href == null && (
                      <ul id={listId} hidden={!open} className="lavini-sidebar-list"
                        style={{ maxHeight, overflowY: maxHeight != null ? 'auto' : undefined }}>
                        {group.items.map(item => (
                          <li key={item.id ?? item.href} className="lavini-sidebar-node">
                            <Link href={item.href} className="lavini-sidebar-link lavini-focusable"
                              aria-current={active(group, item) ? 'page' : undefined}>
                              <LaviniIcon className="lavini-sidebar-symbol" size="1.08rem">
                                {item.icon ?? <span className="lavini-sidebar-dot" />}
                              </LaviniIcon>
                              <span className="lavini-sidebar-text">{item.label}</span>
                              <LaviniIcon className="lavini-sidebar-arrow" size="1rem"><ChevronRight /></LaviniIcon>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </nav>
            {!narrow && belowGroups != null && (
              <div className="lavini-sidebar-extra" data-divider={belowGroupsDivider || undefined}>{belowGroups}</div>
            )}
          </div>
          {footer != null && <div className="lavini-sidebar-footer">{footer}</div>}
        </aside>
        </div>
        {!alone && (
          <div className={cx('lavini-sidebar-content', contentClassName)} style={{ padding: contentPadding }}>{children}</div>
        )}
      </div>
    </LayerTree>
  );
}
