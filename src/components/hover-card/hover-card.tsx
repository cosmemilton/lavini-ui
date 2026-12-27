'use client';

import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { useClick, useInteractions } from '@floating-ui/react';
import { cx } from '../../internal/cx';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { useLayer, type LayerOptions } from '../../internal/use-layer';
import { LaviniText } from '../text';

type PreviewProps = {
  image?: string;
  imageAlt?: string;
  subject?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  author?: ReactNode;
  children?: ReactNode;
};

export type LaviniHoverCardProps = PreviewProps & Omit<ComponentProps<'div'>, 'title'>
  & Pick<LayerOptions, 'open' | 'defaultOpen' | 'onOpenChange' | 'placement'> & {
    trigger: ReactElement;
    portal?: boolean;
    interactive?: boolean;
  };

export function Preview({ image, imageAlt = '', subject, title, description, author, children }: PreviewProps) {
  return (
    <div className="lavini-hover-card-body lavini-popover-body">
      {image && <img className="lavini-hover-card-image" src={image} alt={imageAlt} />}
      <div className="lavini-hover-card-copy">
        {subject && <LaviniText variant="kicker" className="lavini-hover-card-subject">{subject}</LaviniText>}
        {title && <LaviniText variant="title" as="h3">{title}</LaviniText>}
        {description && <LaviniText tone="soft" size="sm">{description}</LaviniText>}
        {children}
        {author && <span className="lavini-hover-card-author">{author}</span>}
      </div>
    </div>
  );
}

/** Prévia por foco ou ponteiro. Com interactive, Tab também percorre o conteúdo. */
export function LaviniHoverCard(props: LaviniHoverCardProps) {
  return <LayerTree><Content {...props} /></LayerTree>;
}

function Content({
  trigger, open, defaultOpen, onOpenChange, placement = 'bottom', portal, interactive = false,
  image, imageAlt, subject, title, description, author, children, className, ...props
}: LaviniHoverCardProps) {
  const base = useLayer({
    mode: 'hover', role: interactive ? 'dialog' : 'tooltip', placement, open, defaultOpen, onOpenChange,
  });
  const touch = useClick(base.context, { ignoreMouse: true, keyboardHandlers: false });
  const layer = { ...base, ...useInteractions([...base.interactions, touch]) };
  return (
    <>
      <LayerTrigger layer={layer}>{trigger}</LayerTrigger>
      <LayerPanel layer={layer} portal={portal} manageFocus={interactive} initialFocus={-1}
        className={cx('lavini-hover-card', 'lavini-popover', className)} {...props}>
        <Preview image={image} imageAlt={imageAlt} subject={subject} title={title}
          description={description} author={author}>{children}</Preview>
      </LayerPanel>
    </>
  );
}
