import { useState } from 'react';
import { Archive, CloudUpload } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniToastProvider, useLaviniToast } from '../toast-provider';
import { NoticeView, LaviniToastNotice } from './toast-notice';

export const props: Prop[] = [
  { nome: 'title / description', tipo: 'string', descricao: 'Título e mensagem complementar.' },
  { nome: 'tone', tipo: "'info' | 'success' | 'warning' | 'danger'", padrao: "'info'", descricao: 'Tom do azulejo e do fio de tempo.' },
  { nome: 'duration', tipo: 'number', padrao: '6000', descricao: 'Tempo em milissegundos. Zero mantém o aviso aberto.' },
  { nome: 'action', tipo: 'ReactNode', descricao: 'Ação opcional, como desfazer.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', padrao: 'true', descricao: 'Visibilidade controlada ou inicial.' },
  { nome: 'onOpenChange / onDismiss', tipo: '(open: boolean) => void / () => void', descricao: 'Recebem o fechamento manual ou por tempo.' },
  { nome: 'closeLabel', tipo: 'string', padrao: "'Fechar'", descricao: 'Nome acessível da ação de fechar.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Com ação', nota: 'O tempo pausa ao passar o cursor ou focar o aviso.', render: Arquivo },
  { titulo: 'Até resolver', nota: 'O aviso aguarda uma ação ou o botão de fechar.', render: Envio },
];

export function Miniatura() {
  return (
    <NoticeView paused onClose={() => {}} options={{
      title: 'Arquivado', tone: 'success', className: 'lavini-toast-notice-preview',
      action: <LaviniButton variant="ghost" size="sm">Desfazer</LaviniButton>,
    }} />
  );
}

export function Arquivo() {
  const [open, setOpen] = useState(false);
  return (
    <LaviniToastProvider>
      <LaviniButton data-abrir="click" icon={<Archive />} onKeyDown={event => {
        if (event.key === 'Escape') setOpen(false);
      }} onClick={() => setOpen(true)}>Arquivar crônica</LaviniButton>
      <LaviniToastNotice open={open} onOpenChange={setOpen} title="Crônica arquivada" description="Uma tarde na horta"
        tone="success" duration={8000} action={<LaviniButton variant="ghost" size="sm" onClick={() => setOpen(false)}>Desfazer</LaviniButton>} />
    </LaviniToastProvider>
  );
}

export function Envio() {
  return <LaviniToastProvider position="top-right"><Enviar /></LaviniToastProvider>;
}

function Enviar() {
  const { toast, dismiss } = useLaviniToast();
  function enviar() {
    const id = toast({
      tone: 'danger', title: 'Envio interrompido', description: 'A conexão caiu.', duration: 0,
      action: <LaviniButton variant="ghost" size="sm" onClick={() => {
        dismiss(id);
        toast({ title: 'Fotos enviadas', tone: 'success' });
      }}>Reenviar</LaviniButton>,
    });
  }
  return <LaviniButton data-abrir="click" variant="secondary" icon={<CloudUpload />} onClick={enviar}>Enviar fotos</LaviniButton>;
}
