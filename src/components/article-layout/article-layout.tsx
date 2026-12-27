'use client';

import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, List } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniBox } from '../box';
import { LaviniBreadcrumb, type LaviniBreadcrumbItem } from '../breadcrumb';
import { LaviniButton } from '../button';
import { LaviniContainer } from '../container';
import { LaviniLink } from '../link';
import { LaviniText } from '../text';
import { LaviniStack } from '../stack';

export type LaviniArticleAnchor = { id: string; title: string; };
export type LaviniTableOfContentsProps = ComponentProps<'nav'> & {
  sections: readonly LaviniArticleAnchor[]; title?: ReactNode; offset?: number;
};
export function LaviniTableOfContents({ sections, title = 'Nesta página', offset = 120, className, ...props }: LaviniTableOfContentsProps) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const targets = () => sections.map(item => document.getElementById(item.id));
    const update = () => {
      const elements = targets();
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? elements.at(-1) : elements.findLast(element => element && element.getBoundingClientRect().top <= offset);
      setActive((current ?? elements[0])?.id ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [sections, offset]);
  return <LaviniBox as="nav" aria-label={typeof title === 'string' ? title : 'Índice'} {...props} className={cx('lavini-article-index', className)}>
    <LaviniText as="strong" className="lavini-article-index-title"><List size={18} aria-hidden />{title}</LaviniText>
    {sections.map(({ id, title }) => <LaviniButton key={id} unstyled className="lavini-article-jump"
      aria-current={id === active ? 'location' : undefined} onClick={() => {
        const target = document.getElementById(id);
        target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'start' }); setActive(id);
      }}>{title}</LaviniButton>)}
  </LaviniBox>;
}

export type LaviniArticleLayoutProps = Omit<ComponentProps<'article'>, 'title'> & {
  breadcrumbs?: readonly LaviniBreadcrumbItem[];
  sections?: readonly LaviniArticleAnchor[]; title: ReactNode; longTitle?: boolean;
  lead?: ReactNode; badges?: ReactNode; beforeContent?: ReactNode;
};
export function LaviniArticleLayout({ breadcrumbs, sections = [], title, longTitle, lead, badges, beforeContent, children, className, ...props }: LaviniArticleLayoutProps) {
  return <LaviniContainer className="lavini-article-layout" maxWidth="min(calc(100% - 3rem), 86rem)" padding={0}>
    {breadcrumbs?.length ? <LaviniBreadcrumb items={breadcrumbs} className="lavini-article-breadcrumb" /> : null}
    <LaviniBox className="lavini-article-columns" data-with-index={sections.length > 0 || undefined}>
      {sections.length > 0 && <LaviniTableOfContents sections={sections} />}
      <LaviniBox as="article" {...props} className={cx('lavini-article-paper', className)}>
        {badges != null && <LaviniStack direction="row" align="center" wrap gap=".55rem" marginBlock="0 .8rem">{badges}</LaviniStack>}
        <LaviniText as="h1" variant="title" size="xl" wrap="anywhere" data-long={longTitle || undefined}>{title}</LaviniText>
        {lead != null && <LaviniText className="lavini-article-lead" tone="soft" wrap="pretty">{lead}</LaviniText>}
        {beforeContent}{children}
      </LaviniBox>
    </LaviniBox>
  </LaviniContainer>;
}

export type LaviniArticleSectionProps = Omit<ComponentProps<'section'>, 'title'> & { title: ReactNode; description?: ReactNode; };
export function LaviniArticleSection({ title, description, className, children, ...props }: LaviniArticleSectionProps) {
  return <LaviniBox as="section" tabIndex={-1} {...props} className={cx('lavini-article-section', className)}>
    <LaviniText as="h2" variant="title" size="lg" wrap="pretty">{title}</LaviniText>
    {description != null && <LaviniText tone="soft" wrap="anywhere">{description}</LaviniText>}
    {children}
  </LaviniBox>;
}

export type LaviniArticleNeighbour = { href: string; title: ReactNode; label?: string; };
export function LaviniArticlePagination({ previous, next, className, ...props }: ComponentProps<'nav'> & { previous?: LaviniArticleNeighbour; next?: LaviniArticleNeighbour; }) {
  return <LaviniBox as="nav" aria-label="Páginas relacionadas" {...props} className={cx('lavini-article-pagination', className)}>
    {previous && <LaviniLink variant="plain" external={false} rel="prev" href={previous.href}><ArrowLeft size={18} aria-hidden />
      <LaviniBox as="span">{previous.label ?? 'Anterior'}<LaviniText as="strong" variant="title">{previous.title}</LaviniText></LaviniBox>
    </LaviniLink>}
    {next && <LaviniLink variant="plain" external={false} rel="next" href={next.href}>
      <LaviniBox as="span">{next.label ?? 'Próximo'}<LaviniText as="strong" variant="title">{next.title}</LaviniText></LaviniBox><ArrowRight size={18} aria-hidden />
    </LaviniLink>}
  </LaviniBox>;
}
