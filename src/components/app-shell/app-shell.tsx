'use client';

import type { LaviniDensity } from '../theme-provider/config';

import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { useMergeRefs } from '@floating-ui/react';
import { Menu, X } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { useControllable } from '../../internal/use-controllable';
import { useLayer } from '../../internal/use-layer';
import { LaviniButton } from '../button';
import { LaviniTopbar } from '../topbar';

export type LaviniAppShellControls = {
  mobile: boolean;
  mobileMenuButton: ReactNode;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (open: boolean) => void;
};
export type LaviniAppShellSlot = ReactNode | ((controls: LaviniAppShellControls) => ReactNode);
export type LaviniAppShellChrome = 'floating' | 'flush';
export type LaviniAppShellContentPadding = 'none' | 'sm' | 'md' | 'lg' | number;
export type LaviniAppShellProps = ComponentProps<'div'> & {
  sidebar?: LaviniAppShellSlot;
  topbar?: LaviniAppShellSlot;
  footer?: LaviniAppShellSlot;
  sidebarWidth?: string | number;
  collapsedSidebarWidth?: string | number;
  height?: string | number;
  density?: LaviniDensity;
  backdrop?: 'aurora' | 'grid' | 'plain';
  chrome?: LaviniAppShellChrome;
  contentPadding?: LaviniAppShellContentPadding;
  contentId?: string;
  contentKey?: string;
  contentClassName?: string;
  mainClassName?: string;
  skipLinkLabel?: string;
  mobileMenuLabel?: string;
  mobileCloseLabel?: string;
  mobileSidebarOpen?: boolean;
  defaultMobileSidebarOpen?: boolean;
  onMobileSidebarOpenChange?: (open: boolean) => void;
  mobileBreakpoint?: number;
};

function region(slot: LaviniAppShellSlot, controls: LaviniAppShellControls) {
  return typeof slot === 'function' ? slot(controls) : slot;
}

function length(value: number | string) {
  return typeof value === 'number' ? value + 'px' : value;
}

/** A largura da própria aplicação governa a gaveta, inclusive em palcos contidos. */
export function LaviniAppShell(props: LaviniAppShellProps) {
  return <LayerTree><Shell {...props} /></LayerTree>;
}

function Shell({
  sidebar, topbar, footer, height, backdrop = 'aurora', chrome = 'floating', density,
  contentId, contentKey, contentClassName, contentPadding = 'md', mainClassName,
  sidebarWidth = '19rem', collapsedSidebarWidth = '5.25rem', skipLinkLabel = 'Pular para o conteúdo',
  mobileMenuLabel = 'Abrir navegação', mobileCloseLabel = 'Fechar navegação', mobileBreakpoint = 760,
  mobileSidebarOpen, defaultMobileSidebarOpen = false, onMobileSidebarOpenChange,
  ref, className, children, style, ...props
}: LaviniAppShellProps) {
  const root = useRef<HTMLDivElement>(null);
  const merged = useMergeRefs([ref, root]);
  const id = useId();
  const target = contentId ?? id;
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useControllable(mobileSidebarOpen, defaultMobileSidebarOpen, onMobileSidebarOpenChange);
  const showTrigger = sidebar != null && mobile;
  const layer = useLayer({ centered: true, open: showTrigger && open, onOpenChange: setOpen });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const resize = () => setMobile(el.clientWidth <= mobileBreakpoint);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [mobileBreakpoint]);

  const mobileMenuButton = showTrigger && (
    <LayerTrigger layer={layer}>
      <LaviniButton className="lavini-app-shell-trigger" variant="soft" iconOnly shape="square" icon={<Menu />}
        aria-label={mobileMenuLabel} />
    </LayerTrigger>
  );
  const controls = { mobile, mobileMenuButton, mobileSidebarOpen: layer.open, setMobileSidebarOpen: setOpen };
  const header = typeof topbar === 'function' ? topbar(controls)
    : topbar || mobileMenuButton ? <LaviniTopbar start={mobileMenuButton} layout="start" mobileLayout="inline">{topbar}</LaviniTopbar> : null;
  const widths = {
    '--lavini-app-shell-width': length(sidebarWidth),
    '--lavini-app-shell-rail': length(collapsedSidebarWidth),
  };
  return (
    <div {...props} ref={merged} style={{ ...widths, height: height ?? '100dvh', ...style }}
      className={cx('lavini-app-shell', backdrop === 'aurora' && 'lavini-ribbon', className)}
      data-backdrop={backdrop} data-mobile={mobile || undefined} data-chrome={chrome} data-lavini-density={density}>
      <a href={'#' + target} className="lavini-app-shell-skip lavini-focusable">{skipLinkLabel}</a>
      {header && <div className="lavini-app-shell-top">{header}</div>}
      <div className="lavini-app-shell-stage">
        {!mobile && sidebar != null && <div className="lavini-app-shell-side">{region(sidebar, controls)}</div>}
        <main id={target} key={contentKey} className={cx('lavini-app-shell-main', mainClassName)} tabIndex={0}>
          <div data-padding={contentPadding} style={{ padding: typeof contentPadding === 'number' ? contentPadding : undefined }}
            className={cx('lavini-app-shell-content', contentClassName)}>
            {children}
          </div>
        </main>
      </div>
      {footer != null && <footer className="lavini-app-shell-footer lavini-ribbon">{region(footer, controls)}</footer>}
      <LayerPanel layer={layer} portal={height == null}
        overlayProps={{ className: 'lavini-app-shell-shade', style: height == null ? undefined : { position: 'absolute' } }}
        aria-label={mobileMenuLabel} aria-modal="true" className="lavini-app-shell-drawer"
        style={{ width: sidebarWidth }}
        onClick={event => {
          if (event.target instanceof Element && event.target.closest('a[href]')) setOpen(false);
        }}>
        <LaviniButton className="lavini-app-shell-close" variant="soft" shape="circle" iconOnly
          aria-label={mobileCloseLabel} icon={<X />} onClick={() => setOpen(false)} />
        {mobile && region(sidebar, controls)}
      </LayerPanel>
    </div>
  );
}
