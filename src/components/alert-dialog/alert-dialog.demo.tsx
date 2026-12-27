import { useState } from 'react';
import { Archive, Trash2 } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniAlertDialog, AlertTile } from './alert-dialog';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Pergunta que nomeia o diálogo.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Consequência da escolha.' },
  { nome: 'trigger', tipo: 'ReactElement | ((open: () => void) => ReactNode)', descricao: 'Elemento para abrir ou função que recebe a ação de abertura.' },
  { nome: 'tone', tipo: "'danger' | 'warning' | 'info'", padrao: "'danger'", descricao: 'Tom do azulejo e da confirmação.' },
  { nome: 'cancelLabel / confirmLabel', tipo: 'string', padrao: 'Cancelar / Confirmar', descricao: 'Rótulos da saída segura e da confirmação.' },
  { nome: 'onConfirm', tipo: '() => void', descricao: 'Executado antes de fechar ao confirmar.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Recebe o pedido de abertura ou fechamento.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Descarte definitivo', largura: 'curta', render: Descarte },
  { titulo: 'Arquivar uma edição', largura: 'curta', render: Arquivo },
];

export function Descarte() {
  const [discarded, setDiscarded] = useState(false);
  return (
    <LaviniAlertDialog trigger={<LaviniButton data-abrir="click" icon={<Trash2 />} variant="secondary" tone="danger"
      disabled={discarded}>{discarded ? 'Rascunho descartado' : 'Descartar rascunho'}</LaviniButton>}
      title={<>Descartar o <em>rascunho?</em></>}
      description="As notas da feira de ciências serão apagadas. Você não poderá recuperá-las."
      confirmLabel="Descartar" cancelLabel="Manter texto" onConfirm={() => setDiscarded(true)} />
  );
}

export function Arquivo() {
  const [archived, setArchived] = useState(false);
  return (
    <LaviniAlertDialog trigger={open => <LaviniButton data-abrir="click" icon={<Archive />} variant="secondary"
      aria-haspopup="dialog" onClick={open} disabled={archived}>{archived ? 'Edição arquivada' : 'Arquivar edição'}</LaviniButton>}
      tone="warning" title={<>Arquivar a edição de <em>abril?</em></>}
      description="O jornal sairá da página inicial e continuará disponível no acervo."
      confirmLabel="Arquivar" onConfirm={() => setArchived(true)} />
  );
}

export function Miniatura() {
  return (
    <div className="lavini-dialog lavini-alert-dialog" data-preview>
      <div className="lavini-dialog-content">
        <header className="lavini-dialog-heading">
          <h2><AlertTile tone="danger" />Descartar o <em>rascunho?</em></h2>
        </header>
        <div className="lavini-dialog-footer">
          <LaviniButton size="sm" variant="ghost" tone="danger">Descartar</LaviniButton>
          <LaviniButton size="sm">Manter texto</LaviniButton>
        </div>
      </div>
    </div>
  );
}
