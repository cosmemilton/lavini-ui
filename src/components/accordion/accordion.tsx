'use client';

import { useId, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniAccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
};

export type LaviniAccordionProps = Omit<ComponentProps<'div'>, 'children'> & {
  items: readonly LaviniAccordionItem[];
  defaultOpen?: string;
  open?: string;
  onOpenChange?: (id: string) => void;
};

function navigate(event: KeyboardEvent<HTMLButtonElement>) {
  const root = event.currentTarget.closest('.lavini-accordion');
  if (!root || !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>(
    ':scope > .lavini-accordion-item > .lavini-accordion-heading > .lavini-accordion-trigger:enabled',
  ));
  const current = buttons.indexOf(event.currentTarget);
  if (current < 0) return;
  event.preventDefault();
  const step = event.key === 'ArrowUp' ? -1 : 1;
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
    : (current + step + buttons.length) % buttons.length;
  buttons[next].focus();
}

export function LaviniAccordion({
  items, open, defaultOpen = '', onOpenChange, className, ...props
}: LaviniAccordionProps) {
  const prefix = useId();
  const [current, setCurrent] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <div {...props} className={cx('lavini-accordion', className)}>
      {items.map(({ id, title, content, icon, disabled }, index) => {
        const expanded = id === current;
        const key = prefix + '-' + encodeURIComponent(id);
        const button = 'question-' + key;
        const panel = 'answer-' + key;
        return (
          <div key={id} className="lavini-accordion-item" data-open={expanded}>
            <h3 className="lavini-accordion-heading">
              <LaviniButton unstyled id={button} disabled={disabled} className="lavini-accordion-trigger"
                aria-expanded={expanded} aria-controls={panel}
                onClick={() => setCurrent(expanded ? '' : id)} onKeyDown={navigate}>
                {icon ? (
                  <LaviniIconBadge size="sm" icon={icon} aria-hidden="true" />
                ) : (
                  <span className="lavini-accordion-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                )}
                <span className="lavini-accordion-label">{title}</span>
                <span className="lavini-accordion-toggle" aria-hidden="true"><Plus size={19} /></span>
              </LaviniButton>
            </h3>
            <div id={panel} className="lavini-accordion-panel" role="region"
              aria-labelledby={button} aria-hidden={!expanded} inert={!expanded}>
              <div className="lavini-accordion-clip">
                <div className="lavini-accordion-body">{content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
