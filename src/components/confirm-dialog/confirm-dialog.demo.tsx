import { useEffect, useState } from 'react';
import { LockKeyhole, Mail, Send, Users } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniInput } from '../input';
import { LaviniConfirmDialog } from './confirm-dialog';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Pergunta que nomeia o diálogo.' },
  { nome: 'description / summary', tipo: 'ReactNode', descricao: 'Explicação breve e ficha de revisão.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Campos bloqueados durante o envio.' },
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Símbolo próprio para a ação.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Ao controlar a abertura, feche o painel ao concluir.' },
  { nome: 'onClose', tipo: '() => void', descricao: 'Pedido de fechamento.' },
  { nome: 'onConfirm', tipo: '() => void', obrigatoria: true, descricao: 'Chama a ação escolhida.' },
  { nome: 'tone', tipo: "'info' | 'warning' | 'danger'", padrao: "'info'", descricao: 'Tom do ícone e da ação perigosa.' },
  { nome: 'cancelLabel / confirmLabel', tipo: 'string', padrao: 'Cancelar / Confirmar', descricao: 'Rótulos das ações.' },
  { nome: 'submitting', tipo: 'boolean', padrao: 'false', descricao: 'Impede novos envios e o fechamento.' },
  { nome: 'submittingLabel', tipo: 'string', padrao: 'Enviando', descricao: 'Nome acessível durante o envio.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Convites com mensagem', largura: 'curta', render: Convite },
  { titulo: 'Envio em andamento', largura: 'curta', render: Envio },
];

export function Convite() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('Traga seu livro favorito!');
  useEffect(() => {
    if (!sending) return;
    const timer = window.setTimeout(() => { setOpen(false); setSending(false); }, 1800);
    return () => window.clearTimeout(timer);
  }, [sending]);
  return (
    <LaviniConfirmDialog open={open} onOpenChange={setOpen} submitting={sending} onConfirm={() => setSending(true)}
      trigger={<LaviniButton data-abrir="click" icon={<Users />}>Convidar turma</LaviniButton>}
      icon={<Mail />} title={<>Enviar os <em>convites?</em></>} confirmLabel="Enviar"
      description="Cada participante receberá um e-mail com o horário da roda de leitura."
      summary={<><div className="lavini-kicker">Clube de leitura</div>Sexta, às 15h · Biblioteca · 24 convidados</>}>
      <LaviniInput endIcon={sending ? <LockKeyhole /> : undefined} value={message} onChange={event => setMessage(event.target.value)} label="Recado" reserveMessage={false} />
    </LaviniConfirmDialog>
  );
}

export function Envio() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 4500);
    return () => window.clearTimeout(timer);
  }, [open]);
  return (
    <LaviniConfirmDialog open={open} onOpenChange={setOpen}
      trigger={<LaviniButton data-abrir="click" variant="secondary" icon={<Send />}>Simular envio</LaviniButton>}
      icon={<Send />} title={<>Enviando a <em>edição</em></>}
      description="Aguarde enquanto o jornal segue para os assinantes."
      summary={<><div className="lavini-kicker">Jornal da escola</div>O jardim no inverno · 64 assinantes</>}
      submitting onConfirm={() => setOpen(false)} confirmLabel="Enviar">
      <LaviniInput endIcon={<LockKeyhole />} label="Assunto" defaultValue="Edição de julho" reserveMessage={false} />
    </LaviniConfirmDialog>
  );
}

export function Miniatura() {
  return (
    <div className="lavini-dialog lavini-confirm-dialog" data-preview>
      <div className="lavini-dialog-content">
        <header className="lavini-dialog-heading">
          <h2><LaviniIconBadge tone="info" size="sm" icon={<Mail />} />Enviar os <em>convites?</em></h2>
        </header>
        <div className="lavini-confirm-dialog-summary">Clube de leitura · 24 convidados</div>
        <div className="lavini-dialog-footer">
          <LaviniButton size="sm" variant="ghost">Cancelar</LaviniButton>
          <LaviniButton size="sm">Enviar</LaviniButton>
        </div>
      </div>
    </div>
  );
}
