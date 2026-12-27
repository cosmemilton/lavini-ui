'use client';

import { Children, useState, type ComponentProps, type ReactNode } from 'react';
import { UserRound } from 'lucide-react';
import { cx } from '../../internal/cx';

export type LaviniAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type LaviniAvatarPresence = 'online' | 'away' | 'busy' | 'offline';
export type LaviniAvatarProps = ComponentProps<'span'> & {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  size?: LaviniAvatarSize;
  presence?: LaviniAvatarPresence;
  presenceLabel?: string;
};

const labels = { online: 'Disponível', away: 'Ausente', busy: 'Ocupado', offline: 'Desconectado' };

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = Array.from(parts[0])[0] ?? '';
  const last = parts.length > 1 ? Array.from(parts[parts.length - 1])[0] : '';
  return (first + last).toLocaleUpperCase('pt-BR');
}

export function LaviniAvatar({
  src, alt = '', fallback, size, presence, presenceLabel, className, children, ...props
}: LaviniAvatarProps) {
  const [failed, setFailed] = useState<string>();
  const name = alt || (typeof fallback === 'string' ? fallback : '');
  const status = presence && (presenceLabel ?? labels[presence]);
  const label = [name, status].filter(Boolean).join(', ');
  return (
    <span role={label ? 'img' : undefined} aria-label={label || undefined}
      className={cx('lavini-avatar', className)} data-size={size} {...props}>
      <span className="lavini-avatar-face">
        {fallback ?? children ?? (initials(alt) || <UserRound aria-hidden="true" size="55%" />)}
        {src && src !== failed && (
          <img key={src} src={src} alt="" onError={() => setFailed(src)} />
        )}
      </span>
      {presence && <span className="lavini-avatar-presence" data-presence={presence} aria-hidden="true" />}
    </span>
  );
}

export type LaviniAvatarGroupProps = ComponentProps<'span'> & {
  max?: number;
  total?: number;
  size?: LaviniAvatarSize;
  moreLabel?: (count: number) => string;
};

export function LaviniAvatarGroup({
  max = 4, size = 'md', total, moreLabel = count => `Mais ${count}`,
  children, className, ...props
}: LaviniAvatarGroupProps) {
  const members = Children.toArray(children);
  const visible = members.slice(0, Math.max(0, max));
  const rest = Math.max(members.length, total ?? 0) - visible.length;
  return (
    <span className={cx('lavini-avatar-group', className)} data-size={size} role="group" {...props}>
      {visible}
      {rest > 0 && <LaviniAvatar className="lavini-avatar-rest" alt={moreLabel(rest)} fallback={`+${rest}`} />}
    </span>
  );
}
