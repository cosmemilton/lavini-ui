import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniFeedbackTone = 'info' | 'success' | 'warning' | 'danger';

const glyphs = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleX };

export function FeedbackIcon({ tone, large }: { tone: LaviniFeedbackTone; large?: boolean }) {
  const Glyph = glyphs[tone];
  return <LaviniIconBadge tone={tone} size={large ? 'lg' : 'md'} aria-hidden="true"><Glyph /></LaviniIconBadge>;
}
