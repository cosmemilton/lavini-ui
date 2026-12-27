'use client';

import { useId, type ComponentProps, type ReactNode } from 'react';
import { ArrowLeft, Check, CircleAlert } from 'lucide-react';
import { Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LaviniCard } from '../card';

export type LaviniWizardStep = {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
  optional?: boolean;
  completed?: boolean;
  error?: boolean;
};
export type LaviniWizardOrientation = 'horizontal' | 'vertical';
export type LaviniWizardPresentation = 'card' | 'plain';

export type LaviniWizardProps = Omit<ComponentProps<'div'>, 'children'> & {
  steps: readonly LaviniWizardStep[];
  currentStep?: string;
  defaultStep?: string;
  onStepChange?: (stepId: string, step: LaviniWizardStep) => void;
  allowStepSelect?: boolean;
  canGoBack?: boolean;
  canGoNext?: boolean;
  backLabel?: ReactNode;
  nextLabel?: ReactNode;
  finishLabel?: ReactNode;
  cancelLabel?: ReactNode;
  onFinish?: () => void;
  onCancel?: () => void;
  orientation?: LaviniWizardOrientation;
  presentation?: LaviniWizardPresentation;
  showPanelHeader?: boolean;
  showStepNumbers?: boolean;
  showSteps?: boolean;
  labels?: Partial<Record<'steps' | 'completed' | 'optional' | 'error', string>>;
};

const defaultLabels = {
  steps: 'Etapas', completed: 'Concluída', optional: 'Opcional', error: 'Revisar',
};

// Uma só curva evita traços entre pétalas ao abrir o botão de flor.
function Flower() {
  return (
    <svg className="lavini-wizard-flower" viewBox="0 0 60 60" aria-hidden="true">
      <path strokeLinejoin="round" strokeWidth="1.75"
        d="M20.3 16.7C15 -2.3 45 -2.3 39.7 16.6C56.1 5.8 65.4 34.3 45.7 35.1C61.1 47.3 36.9 64.9 30 46.5C23.1 64.9 -1.1 47.3 14.3 35.1C-5.4 34.3 3.9 5.8 20.3 16.7Z" />
    </svg>
  );
}

export function LaviniWizard({
  steps, currentStep, defaultStep, onStepChange, onCancel, onFinish, allowStepSelect = true,
  canGoBack = true, canGoNext = true, cancelLabel = 'Cancelar', nextLabel = 'Avançar',
  finishLabel = 'Concluir', backLabel = 'Voltar', showSteps = true, showStepNumbers = true,
  showPanelHeader = true, orientation = 'horizontal', presentation = 'card',
  labels, className, ...props
}: LaviniWizardProps) {
  const panel = useId();
  const text = { ...defaultLabels, ...labels };
  const enabled = steps.filter(step => !step.disabled);
  const [id, setId] = useControllable(currentStep, defaultStep ?? enabled[0]?.id,
    next => {
      const step = enabled.find(item => item.id === next);
      if (step) onStepChange?.(next, step);
    });
  const current = enabled.find(step => step.id === id) ?? enabled[0];
  const position = enabled.indexOf(current);
  const index = steps.indexOf(current);
  const previous = enabled[position - 1];
  const next = enabled[position + 1];

  const actions = current && (
    <div className="lavini-wizard-actions">
      {onCancel && <LaviniButton className="lavini-wizard-cancel" variant="ghost" onClick={onCancel}>{cancelLabel}</LaviniButton>}
      {previous &&
        <LaviniButton variant="secondary" disabled={!canGoBack} icon={<ArrowLeft />} onClick={() => setId(previous.id)}>
          {backLabel}
        </LaviniButton>}
      <LaviniButton disabled={!canGoNext || (!next && !onFinish)} arrow={!!next}
        trailingIcon={next ? undefined : <Check />} onClick={() => next ? setId(next.id) : onFinish?.()}>
        {next ? nextLabel : finishLabel}
      </LaviniButton>
    </div>
  );

  return (
    <div {...props} className={cx('lavini-wizard', className)} data-orientation={orientation} data-presentation={presentation}>
      <div className="lavini-wizard-layout">
        {showSteps && steps.length > 0 &&
          <ol className="lavini-wizard-steps" aria-label={text.steps}>
            {steps.map((step, i) => {
              const active = step === current;
              const done = !step.error && !active && !step.disabled && (step.completed ?? i < index);
              const locked = step.disabled || (!active && (!allowStepSelect || (i < index ? !canGoBack : !canGoNext)));
              const state = step.error ? 'error' : active ? 'current' : done ? 'done' : 'pending';
              return (
                <li className="lavini-wizard-step" key={step.id} data-state={state}>
                  <LaviniButton unstyled className="lavini-wizard-choice" aria-current={active ? 'step' : undefined}
                    aria-controls={current ? panel : undefined} disabled={locked} onClick={() => !active && setId(step.id)}>
                    <span className="lavini-wizard-node" aria-hidden="true">
                      {(active || done) && <Flower />}
                      <span className="lavini-wizard-number">
                        {step.error ? <CircleAlert size={21} /> : done ? <Check size={21} strokeWidth={2.6} />
                          : showStepNumbers ? i + 1 : <Bud size={20} />}
                      </span>
                    </span>
                    <span className="lavini-wizard-summary">
                      <span className="lavini-wizard-title">{step.title}</span>
                      {done && <span className="lavini-sr-only">{text.completed}</span>}
                      {step.error && <span className="lavini-wizard-hint">{text.error}</span>}
                      {step.optional && <span className="lavini-wizard-hint">{text.optional}</span>}
                      {!showPanelHeader && step.description && <span className="lavini-wizard-hint">{step.description}</span>}
                    </span>
                  </LaviniButton>
                </li>
              );
            })}
          </ol>}
        {current &&
          <div className="lavini-wizard-panel" id={panel}>
            <span className="lavini-sr-only" role="status">{current.title}</span>
            <LaviniCard variant={presentation === 'card' ? 'surface' : 'ghost'}
              bodyPadding={presentation === 'card' ? 'clamp(1rem, 4cqi, 1.65rem)' : 0}
              title={showPanelHeader && current.title}
              description={showPanelHeader && current.description} footer={actions}>
              <div className="lavini-wizard-body" key={current.id}>
                {current.content}
              </div>
            </LaviniCard>
          </div>}
      </div>
    </div>
  );
}
