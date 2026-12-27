import type { ComponentProps, ReactNode } from 'react';
import { Blossom, Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';

export type LaviniPasswordStrengthScore = 0 | 1 | 2 | 3 | 4;

const levels = ['Sem senha', 'Fraca', 'Razoável', 'Boa', 'Forte'];
const petals = [0, 1, 2, 4, 5];

export type LaviniPasswordStrengthProps = Omit<ComponentProps<'div'>, 'children'> & {
  value?: string;
  minLength?: number;
  score?: LaviniPasswordStrengthScore;
  label?: ReactNode;
  levelLabels?: readonly string[];
  live?: boolean;
  meterLabel?: string;
  showHints?: boolean;
  size?: 'sm' | 'md';
  hints?: readonly string[];
  hintsLabel?: ReactNode;
};

function evaluate(value: string, minLength: number) {
  const length = Array.from(value).length;
  const minimum = Number.isFinite(minLength) ? Math.max(1, Math.floor(minLength)) : 8;
  const plain = value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const stem = plain.replace(/[^a-z0-9]/g, '');
  const obvious = /^(?:senha|password|qwerty|admin|abc|iloveyou|letmein|abcdefg[h-z]*)\d*$/.test(stem)
    || /^(?:p[a4]ssw[o0]rd|s[e3]nh[a4])\d*$/.test(stem)
    || /^(?:\d*123456\d*|9876543210?|0123456789)$/.test(stem)
    || /^(.{1,4})\1+$/u.test(plain) || new Set(plain).size <= 2;
  const hints: string[] = [];
  if (length < minimum) hints.push(`Use pelo menos ${minimum} caracteres.`);
  if (value && obvious) hints.push('Evite sequências e repetições previsíveis.');

  let points = 1;
  if (/\p{Ll}/u.test(value) && /\p{Lu}/u.test(value)) points++;
  else hints.push('Combine maiúsculas e minúsculas.');
  if (/\p{N}/u.test(value)) points++;
  else hints.push('Inclua um número.');
  if (/[^\p{L}\p{N}\s]/u.test(value)) points++;
  else hints.push('Acrescente um símbolo.');

  const score = !value ? 0 : obvious || length < minimum ? 1 : points;
  return { score: score as LaviniPasswordStrengthScore, hints };
}

/** Orientação de interface. A política de validação é responsabilidade da aplicação. */
export function laviniEstimatePasswordStrength(value: string, minLength = 8): LaviniPasswordStrengthScore {
  return evaluate(value, minLength).score;
}

export function LaviniPasswordStrength({
  value = '', minLength = 8, score, label, levelLabels = levels, live = true, hintsLabel = 'Para melhorar',
  meterLabel = 'Força da senha', showHints, hints, size = 'md', className, ...props
}: LaviniPasswordStrengthProps) {
  const result = score === undefined ? evaluate(value, minLength) : { score, hints: [] };
  const level = result.score;
  const text = levelLabels[level] ?? levels[level];
  const remaining = hints ?? result.hints;
  return (
    <div {...props} className={cx('lavini-password-strength', className)} data-level={level} data-size={size}>
      {label && <div className="lavini-password-strength-label">{label}</div>}
      <div className="lavini-password-strength-reading">
        <Blossom size="var(--lavini-password-strength-size)" petals={petals[level]} />
        <span className="lavini-password-strength-level" aria-live={live ? 'polite' : 'off'}
          aria-atomic="true">{text}</span>
        <div className="lavini-password-strength-meter" role="meter" aria-label={meterLabel}
          aria-valuemin={0} aria-valuemax={4} aria-valuenow={level} aria-valuetext={text}>
          {[1, 2, 3, 4].map(i => <span key={i} data-lit={i <= level || undefined} />)}
        </div>
      </div>
      {showHints && remaining.length > 0 && hintsLabel && (
        <div className="lavini-password-strength-guidance">{hintsLabel}</div>
      )}
      {showHints && remaining.length > 0 && (
        <ul className="lavini-password-strength-hints">
          {remaining.map((hint, i) => (
            <li key={i}>
              <Bud size=".9rem" />
              {hint}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
