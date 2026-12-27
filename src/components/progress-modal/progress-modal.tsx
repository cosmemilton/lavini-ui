'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Check, Clock3, X } from 'lucide-react';
import { Blossom, Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { LaviniDialog, type LaviniDialogProps } from '../dialog';
import { LaviniProgress } from '../progress';

export type LaviniProgressStepStatus = 'pending' | 'running' | 'done' | 'failed';

export type LaviniProgressStep = {
  id: string;
  label: string;
  status: LaviniProgressStepStatus;
  detail?: ReactNode;
};

export type LaviniProgressModalProps = Omit<LaviniDialogProps, 'art' | 'showClose' | 'dismissible' | 'children'> & {
  steps: readonly LaviniProgressStep[];
  currentStep?: string;
  progressLabel?: string;
  elapsedLabel?: string;
  elapsedSeconds?: number;
  statusLabels?: Partial<Record<LaviniProgressStepStatus, string>>;
};

const labels = {
  pending: 'Na fila', running: 'Em andamento', done: 'Concluída', failed: 'Falhou',
};

function Clock({ label, elapsed, running }: { label: string; elapsed?: number; running: boolean }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (elapsed !== undefined || !running) return;
    const start = Date.now();
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [elapsed, running]);
  const total = Math.max(0, Math.floor(elapsed !== undefined && Number.isFinite(elapsed) ? elapsed : seconds));
  const minutes = String(Math.floor(total / 60)).padStart(2, '0');
  const rest = String(total % 60).padStart(2, '0');
  return (
    <span className="lavini-progress-modal-clock" role="timer" aria-label={label}>
      <Clock3 aria-hidden="true" size="1.15em" />{minutes}:{rest}
    </span>
  );
}

function StepMark({ status }: { status: LaviniProgressStepStatus }) {
  if (status === 'pending') return <Bud size="1.12rem" />;
  if (status === 'failed') return <span className="lavini-progress-modal-petal"><X size="1em" /></span>;
  return (
    <>
      <Blossom size="100%" petals={status === 'running' ? 3 : 5} spinning={status === 'running'} />
      {status === 'done' && <Check size="1em" strokeWidth={3} />}
    </>
  );
}

export function StepList({ steps, currentStep, statusLabels }: Pick<LaviniProgressModalProps, 'steps' | 'currentStep' | 'statusLabels'>) {
  const current = currentStep ?? steps.find(step => step.status === 'running' || step.status === 'failed')?.id;
  return (
    <ol className="lavini-progress-modal-steps">
      {steps.map(step => (
        <li key={step.id} data-status={step.status} aria-current={current === step.id ? 'step' : undefined}>
          <span className="lavini-progress-modal-mark" aria-hidden="true"><StepMark status={step.status} /></span>
          <div>
            <span className="lavini-sr-only">{statusLabels?.[step.status] ?? labels[step.status]}. </span>
            {step.label}
            {step.detail && <div className="lavini-progress-modal-detail">{step.detail}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Escape, véu e fechamento ficam bloqueados enquanto o processo está em curso. */
export function LaviniProgressModal({
  steps, currentStep, className, progressLabel = 'Progresso geral', elapsedLabel = 'Tempo decorrido',
  elapsedSeconds, statusLabels, footer, ...props
}: LaviniProgressModalProps) {
  const done = steps.filter(step => step.status === 'done').length;
  const failure = steps.some(step => step.status === 'failed');
  const finished = failure || (steps.length > 0 && done === steps.length);
  return (
    <LaviniDialog {...props} className={cx('lavini-progress-modal', className)}
      dismissible={finished} showClose={finished && !footer} footer={finished ? footer : undefined}>
      <div className="lavini-progress-modal-total">
        <Clock label={elapsedLabel} elapsed={elapsedSeconds} running={!finished} />
        <LaviniProgress label={progressLabel} srOnlyLabel showValue barThickness="sm"
          value={steps.length > 0 ? done : undefined} max={steps.length} />
      </div>
      <div aria-live="polite">
        <StepList steps={steps} currentStep={currentStep} statusLabels={statusLabels} />
      </div>
    </LaviniDialog>
  );
}
