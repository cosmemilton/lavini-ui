import { Bell, Layers } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniPortal } from '../portal';
import { NoticeView } from '../toast-notice/toast-notice';
import { useLaviniToast, type LaviniToastOptions } from './context';
import { stackStyle, LaviniToastProvider } from './toast-provider';

export const props: Prop[] = [
  { nome: 'position', tipo: 'LaviniToastPosition', padrao: "'bottom-right'", descricao: 'Topo ou base à esquerda, ao centro ou à direita.' },
  { nome: 'limit', tipo: 'number', padrao: '3', descricao: 'Máximo de avisos visíveis. Os demais aguardam na fila.' },
  { nome: 'label', tipo: 'string', padrao: "'Avisos'", descricao: 'Nome da região de avisos para leitores de tela.' },
  { nome: 'offset', tipo: 'number | string', descricao: 'Distância até a borda da janela.' },
  { nome: 'useToast()', tipo: 'LaviniToastController', descricao: 'toast(options) devolve o identificador ou zero para duplicatas. dismiss(id) e clear() fecham avisos.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Na fila do jornal', nota: 'Passe o cursor ou use Tab para abrir a pilha. O quarto aviso aguarda uma vaga.', render: Jornal },
  { titulo: 'No alto, ao centro', nota: 'Disparos idênticos em menos de um segundo geram apenas um aviso.', render: Agenda },
];

const avisos: LaviniToastOptions[] = [
  { title: 'Edição publicada', description: 'Jornal da escola · Abril', tone: 'success' },
  { title: 'Fotos no acervo', description: 'Quatro imagens da horta.', tone: 'info' },
  { title: 'Crônica em revisão', description: 'Falta conferir a autoria.', tone: 'warning' },
  { title: 'Capa arquivada', description: 'A versão anterior está no histórico.', tone: 'success' },
];

export function Miniatura() {
  return (
    <LaviniPortal disabled position="bottom-right" className="lavini-toast-provider" data-expanded="false" data-preview>
      {avisos.slice(0, 3).map((options, index) => (
        <div className="lavini-toast-provider-entry" key={options.title}
          style={stackStyle(index, 3)}>
          <NoticeView options={options} paused onClose={() => {}} />
        </div>
      ))}
    </LaviniPortal>
  );
}

export function Jornal() {
  return <LaviniToastProvider limit={3}><Publicar /></LaviniToastProvider>;
}

function Publicar() {
  const { toast, clear } = useLaviniToast();
  return (
    <LaviniButton data-abrir="click" icon={<Layers />}
      onKeyDown={event => { if (event.key === 'Escape') clear(); }}
      onClick={() => avisos.forEach(item => toast({ ...item, duration: 9000 }))}>
      Publicar edição
    </LaviniButton>
  );
}

export function Agenda() {
  return <LaviniToastProvider position="top-center" limit={1}><Agendar /></LaviniToastProvider>;
}

function Agendar() {
  const { toast } = useLaviniToast();
  const aviso = { title: 'Lembrete criado', description: 'Sarau de poesia, sexta às 15h.' };
  return (
    <LaviniButton variant="secondary" data-abrir="click" icon={<Bell />} onClick={() => { toast(aviso); toast(aviso); }}>
      Agendar lembrete
    </LaviniButton>
  );
}
