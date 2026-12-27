import { useEffect, useState } from 'react';
import { Images, Newspaper } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniProgress } from '../progress';
import { LaviniProgressModal, StepList } from './progress-modal';

export const props: Prop[] = [
  { nome: 'title / description', tipo: 'ReactNode', descricao: 'Nome obrigatório e contexto opcional.' },
  { nome: 'steps', tipo: 'LaviniProgressStep[]', obrigatoria: true, descricao: 'Etapas em ordem, com id, label, status e detail opcional.' },
  { nome: 'currentStep', tipo: 'string', descricao: 'Identificador da etapa atual.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Estado controlado ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Recebe os pedidos de abertura e fechamento.' },
  { nome: 'trigger', tipo: 'ReactElement', descricao: 'Gatilho para abrir o processo.' },
  { nome: 'footer', tipo: 'ReactNode | ({ close }) => ReactNode', descricao: 'Ações após falha ou conclusão.' },
  { nome: 'progressLabel / elapsedLabel', tipo: 'string', descricao: 'Nomes acessíveis da barra e do cronômetro.' },
  { nome: 'elapsedSeconds', tipo: 'number', descricao: 'Tempo em segundos. Se omitido, o relógio começa ao abrir.' },
  { nome: 'statusLabels', tipo: 'Partial<Record<LaviniProgressStepStatus, string>>', descricao: 'Nomes acessíveis de pending, running, done e failed.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Arquivo com falha', largura: 'curta', render: Arquivo },
  { titulo: 'Publicação em etapas', largura: 'curta', render: Edicao },
];

export function Edicao() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setDone(true), 5500);
    return () => window.clearTimeout(timer);
  }, [open]);
  return (
    <LaviniProgressModal trigger={<LaviniButton data-abrir="click" icon={<Newspaper />}>Publicar edição</LaviniButton>}
      open={open} onOpenChange={value => {
        if (value) setDone(false);
        setOpen(value);
      }}
      kicker="Jornal da escola" title={done ? <>Edição <em>publicada</em></> : <>Preparando a <em>edição</em></>}
      steps={[
        { id: 'textos', label: 'Revisar textos', status: 'done' },
        { id: 'fotos', label: 'Organizar fotografias', status: 'done' },
        { id: 'capa', label: 'Montar a capa', status: done ? 'done' : 'running', detail: 'Feira de ciências · Junho' },
        { id: 'edicao', label: 'Publicar no mural', status: done ? 'done' : 'pending' },
      ]} />
  );
}

export function Arquivo() {
  return (
    <LaviniProgressModal trigger={<LaviniButton data-abrir="click" variant="secondary" icon={<Images />}>Importar acervo</LaviniButton>}
      title={<>Importação <em>pausada</em></>} elapsedSeconds={92} currentStep="fotos"
      steps={[
        { id: 'arquivo', label: 'Abrir arquivo', status: 'done' },
        { id: 'fotos', label: 'Ler fotografias', status: 'failed', detail: 'A foto do ipê está corrompida. Troque a imagem e tente de novo.' },
        { id: 'album', label: 'Montar álbum', status: 'pending' },
      ]}
      footer={({ close }) => <LaviniButton onClick={close}>Voltar ao acervo</LaviniButton>} />
  );
}

export function Miniatura() {
  return (
    <div className="lavini-dialog lavini-progress-modal" data-preview>
      <div className="lavini-dialog-content">
        <LaviniProgress label="Edição de junho" value={1} max={3} showValue barThickness="xs" />
        <StepList steps={[
          { id: 'textos', label: 'Revisar textos', status: 'done' },
          { id: 'capa', label: 'Montar a capa', status: 'running' },
          { id: 'edicao', label: 'Publicar no mural', status: 'pending' },
        ]} />
      </div>
    </div>
  );
}
