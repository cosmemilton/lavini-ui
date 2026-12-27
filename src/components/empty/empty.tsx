'use client';

import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';
import { LaviniText } from '../text';
import { Branch } from './branch';

export type LaviniEmptyProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  description?: ReactNode;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
};

/** Oriente a próxima ação quando ainda não houver conteúdo. */
export function LaviniEmpty({
  title, headingLevel = 3, description, icon = <Branch />, actionLabel, onAction, children, className, ...props
}: LaviniEmptyProps) {
  return (
    <div {...props} className={cx('lavini-empty', className)}>
      {icon != null && <div className="lavini-empty-art">{icon}</div>}
      <LaviniText as={`h${headingLevel}` as const} variant="title">{title}</LaviniText>
      {description && <LaviniText tone="soft" size="md" wrap="balance">{description}</LaviniText>}
      {actionLabel && onAction && <LaviniButton onClick={onAction} arrow>{actionLabel}</LaviniButton>}
      {children}
    </div>
  );
}
