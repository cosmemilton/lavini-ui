'use client';

import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniBox } from '../box';
import { LaviniButton } from '../button';
import { LaviniSiteRegion } from './region';
export { LaviniSiteRegion } from './region';
export type { LaviniSiteRegionProps } from './region';
import { LaviniLink } from '../link';
import { LaviniText } from '../text';

export type LaviniSiteBackdropProps = ComponentProps<'div'> & {
  pattern?: 'waves' | 'none';
  decoration?: ReactNode;
};

/** Um fundo decorativo, independente do conteúdo e das imagens da aplicação. */
export function LaviniSiteBackdrop({ pattern = 'waves', decoration, className, ...props }: LaviniSiteBackdropProps) {
  return <div {...props} className={cx('lavini-site-backdrop', className)} aria-hidden="true" inert>
    {decoration}
    {pattern === 'waves' && <svg viewBox="0 0 1440 900" preserveAspectRatio="none" focusable="false">
      <path opacity=".65" d="M1440 55 1190 300Q1370 230 1440 170Z" />
      <path d="M1440 297Q1330 416 1150 512C1270 465 1345 403 1440 405Z" />
      <path opacity=".67" d="M0 496Q98 445 159 477C107 528 64 613 0 630Z" />
      <path d="M1440 710C1390 725 1360 774 1310 814Q1180 825 1068 900H1440Z" />
    </svg>}
  </div>;
}

export type LaviniSiteShellProps = ComponentProps<'div'> & {
  header?: ReactNode; footer?: ReactNode; decoration?: ReactNode;
  backdrop?: 'waves' | 'gradient' | 'none';
  contentWidth?: string; contentId?: string; skipLabel?: string;
  mainAs?: 'main' | 'div' | 'section'; skipLink?: boolean;
  mainRef?: ComponentProps<'main'>['ref'];
  mainProps?: Omit<ComponentProps<'main'>, 'children' | 'ref' | 'id'>;
};

export function LaviniSiteShell({ header, footer, decoration, backdrop = 'waves', contentWidth = '75rem',
  contentId, skipLabel = 'Pular para o conteúdo', mainAs: Main = 'main', skipLink = true, mainRef, mainProps, children, className, style, ...props }: LaviniSiteShellProps) {
  const generatedId = useId();
  const id = contentId ?? generatedId;
  return <div {...props} className={cx('lavini-site-shell', 'lavini-root', className)}
    style={{ ...{ '--lavini-site-limit': contentWidth }, ...style }}>
    {(backdrop !== 'none' || decoration != null) && <LaviniSiteBackdrop pattern={backdrop === 'waves' ? 'waves' : 'none'} decoration={decoration} />}
    {skipLink && <LaviniLink href={'#' + id} external={false} variant="plain" className="lavini-site-skip" onClick={event => {
      event.preventDefault();
      const target = event.currentTarget.ownerDocument.getElementById(id);
      target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'start' });
    }}>{skipLabel}</LaviniLink>}
    {header}
    <Main {...mainProps} ref={node => { if (typeof mainRef === "function") return mainRef(node); if (mainRef) mainRef.current = node; }} id={id} tabIndex={mainProps?.tabIndex ?? -1}
      className={cx('lavini-site-main', mainProps?.className)}>{children}</Main>
    {footer}
  </div>;
}

export type LaviniSiteBrandProps = { href: string; name: ReactNode; subtitle?: ReactNode; icon?: ReactNode; };
export function LaviniSiteBrand({ href, name, subtitle, icon }: LaviniSiteBrandProps) {
  return <LaviniLink href={href} external={false} variant="plain" tone="inherit" className="lavini-site-brand">
    {icon != null && <LaviniBox as="span" className="lavini-site-logo" aria-hidden="true">{icon}</LaviniBox>}
    <LaviniBox as="span">{name}{subtitle != null && <LaviniText as="small" className="lavini-site-caption">{subtitle}</LaviniText>}</LaviniBox>
  </LaviniLink>;
}

export type LaviniSiteNavItem = { href: string; label: ReactNode; };
export type LaviniSiteHeaderProps = ComponentProps<'header'> & {
  brand: ReactNode; links?: readonly LaviniSiteNavItem[]; activeHref?: string; actions?: ReactNode;
  navLabel?: string; openLabel?: string; closeLabel?: string;
};
export function LaviniSiteHeader({ brand, links = [], activeHref, actions, navLabel = 'Principal',
  openLabel = 'Abrir menu', closeLabel = 'Fechar menu', className, ...props }: LaviniSiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    const doc = header.current?.ownerDocument;
    doc?.addEventListener('pointerdown', closeOutside);
    return () => doc?.removeEventListener('pointerdown', closeOutside);
  }, [open]);
  return <LaviniSiteRegion as="header" {...props} ref={header} className={cx('lavini-site-header', className)}
    onBlur={event => { props.onBlur?.(event); if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onClick={event => { props.onClick?.(event); if ((event.target as Element).closest('a')) setOpen(false); }}
    onKeyDown={event => { props.onKeyDown?.(event); if (open && event.key === 'Escape') { setOpen(false); menu.current?.focus(); } }}>
    {brand}
    <LaviniBox className="lavini-site-actions">
      {actions}
      {links.length > 0 && <LaviniButton ref={menu} className="lavini-site-menu" variant="ghost" iconOnly icon={open ? <X /> : <Menu />}
        aria-label={open ? closeLabel : openLabel} aria-controls={id} aria-expanded={open} onClick={() => setOpen(value => !value)} />}
    </LaviniBox>
    {links.length > 0 && <LaviniBox as="nav" className="lavini-site-nav" id={id} data-open={open} aria-label={navLabel}>
      {links.map(item => <LaviniLink key={item.href} variant="plain" external={false} href={item.href} active={item.href === activeHref}>{item.label}</LaviniLink>)}
    </LaviniBox>}
  </LaviniSiteRegion>;
}

export type LaviniSiteFooterProps = ComponentProps<'footer'> & {
  brand?: ReactNode; links?: readonly LaviniSiteNavItem[]; action?: ReactNode; navLabel?: string;
};
export function LaviniSiteFooter({ brand, links = [], action, navLabel = 'Rodapé', className, ...props }: LaviniSiteFooterProps) {
  return <footer {...props} className={cx('lavini-site-footer', 'lavini-ribbon', className)}>
    <LaviniSiteRegion as="div" className="lavini-site-footer-row">
      {brand}
      {links.length > 0 && <LaviniBox as="nav" aria-label={navLabel}>
        {links.map(item => <LaviniLink key={item.href} external={false} variant="plain" href={item.href}>{item.label}</LaviniLink>)}
      </LaviniBox>}
      {action != null && <LaviniBox className="lavini-site-footer-action">{action}</LaviniBox>}
    </LaviniSiteRegion>
  </footer>;
}
