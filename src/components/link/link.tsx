import type { ComponentProps, ElementType } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniIcon } from '../icon';

export type LaviniLinkTone = 'default' | 'primary' | 'secondary' | 'neutral' | 'danger' | 'success' | 'warning' | 'info' | 'inherit';
export type LaviniLinkVariant = 'inline' | 'standalone' | 'subtle' | 'card' | 'button' | 'plain';
export type LaviniLinkProps = ComponentProps<'a'> & {
  href: string;
  active?: boolean;
  linkComponent?: ElementType<ComponentProps<'a'> & { href: string }>;
  tone?: LaviniLinkTone;
  variant?: LaviniLinkVariant;
  external?: boolean;
  externalLabel?: string;
};

/** Preserva a navegação da âncora, inclusive em roteadores que repassam href e ref. */
export function LaviniLink({
  href, children, active, linkComponent: Anchor = 'a', tone = 'default', variant = 'inline',
  target, rel, external = target === '_blank' || /^(https?:)?\/\//i.test(href),
  externalLabel = target === '_blank' ? 'Abre em nova aba' : 'Link externo',
  className, 'aria-label': label, ...props
}: LaviniLinkProps) {
  const button = variant === 'button';
  const arrow = external || variant === 'standalone';
  return (
    <Anchor aria-current={active ? 'page' : undefined} {...props}
      href={href} target={target} rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
      aria-label={label && external ? label + ', ' + externalLabel : label}
      className={cx('lavini-link', 'lavini-focusable', button && 'lavini-button', className)}
      data-tone={tone} data-variant={button ? 'primary' : variant}
      data-active={active || undefined} data-external={external || undefined}>
      {variant === 'card' || variant === 'plain' ? children : <span className="lavini-link-text">{children}</span>}
      {arrow && (
        <LaviniIcon className="lavini-link-arrow" size="1.15em">
          {external ? <ArrowUpRight /> : <ArrowRight />}
        </LaviniIcon>
      )}
      {external && !label && <span className="lavini-sr-only"> ({externalLabel})</span>}
    </Anchor>
  );
}
