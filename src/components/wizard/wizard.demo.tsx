import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import { LaviniWizard } from './wizard';

export const props: Prop[] = [
  { nome: 'steps', tipo: 'LaviniWizardStep[]', obrigatoria: true, descricao: 'Identificador, título, descrição, conteúdo e estados de cada etapa.' },
  { nome: 'currentStep / defaultStep', tipo: 'string', descricao: 'Etapa controlada ou inicial. Etapas desabilitadas são ignoradas.' },
  { nome: 'onStepChange', tipo: '(id, step) => void', descricao: 'Avisa qual etapa foi escolhida.' },
  { nome: 'allowStepSelect', tipo: 'boolean', padrao: 'true', descricao: 'Permite clicar diretamente no galho.' },
  { nome: 'canGoBack / canGoNext', tipo: 'boolean', padrao: 'true', descricao: 'Libera o retorno ou o avanço, inclusive a conclusão.' },
  { nome: 'orientation', tipo: "'horizontal' | 'vertical'", padrao: "'horizontal'", descricao: 'Direção do galho.' },
  { nome: 'presentation', tipo: "'card' | 'plain'", padrao: "'card'", descricao: 'Superfície do painel.' },
  { nome: 'showSteps / showPanelHeader / showStepNumbers', tipo: 'boolean', padrao: 'true', descricao: 'Exibe etapas, cabeçalho e números.' },
  { nome: 'onFinish / onCancel', tipo: '() => void', descricao: 'Ações de conclusão e cancelamento.' },
  { nome: 'backLabel / nextLabel / finishLabel / cancelLabel', tipo: 'ReactNode', descricao: 'Textos das ações.' },
  { nome: 'labels', tipo: 'object', descricao: 'Textos da sequência e dos estados.' },
];

export function Miniatura() {
  return (
    <LaviniWizard presentation="plain" defaultStep="texto" showPanelHeader={false}
      steps={[
        { id: 'tema', title: 'Tema', content: null },
        { id: 'texto', title: 'Texto', content: null },
        { id: 'revisao', title: 'Revisão', content: null },
      ]} />
  );
}

export function Jornal() {
  const [step, setStep] = useState('texto');
  const [title, setTitle] = useState('As cores da primavera');
  if (step === 'fim') return <LaviniButton onClick={() => setStep('tema')}>Preparar outro artigo</LaviniButton>;
  return (
    <LaviniWizard currentStep={step} onStepChange={setStep} canGoNext={!!title.trim() || step !== 'texto'}
      onFinish={() => setStep('fim')} finishLabel="Publicar" steps={[
        { id: 'tema', title: 'Tema', content: <LaviniBadge>Ciências naturais</LaviniBadge> },
        { id: 'texto', title: 'Redação', description: 'Escolha um título para o artigo.',
          content: <LaviniInput reserveMessage={false} label="Título" value={title} onChange={event => setTitle(event.target.value)} /> },
        { id: 'revisao', title: 'Revisão', content: title },
      ]} />
  );
}

export function Oficina() {
  const [open, setOpen] = useState(true);
  if (!open) return <LaviniButton onClick={() => setOpen(true)}>Iniciar inscrição</LaviniButton>;
  return (
    <LaviniWizard orientation="vertical" defaultStep="turno" onCancel={() => setOpen(false)}
      onFinish={() => setOpen(false)} steps={[
        { id: 'curso', title: 'Oficina', content: 'Encadernação artesanal' },
        { id: 'turno', title: 'Horário', description: 'Confira o horário reservado para sua turma.',
          content: <LaviniBadge>Quinta, às 14h</LaviniBadge> },
        { id: 'dupla', title: 'Dupla', optional: true, content: 'Participação individual' },
        { id: 'resumo', title: 'Inscrição', content: 'Encadernação artesanal na sala de artes.' },
      ]} />
  );
}

export const exemplos: Exemplo[] = [
  { titulo: 'Do tema à publicação', largura: 'media', render: Jornal },
  { titulo: 'Inscrição em oficina', largura: 'media', render: Oficina },
];
