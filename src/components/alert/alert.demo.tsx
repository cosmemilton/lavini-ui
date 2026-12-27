import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniAlert } from './alert';

export const props: Prop[] = [
  { nome: 'title / description', tipo: 'ReactNode', descricao: 'Título e contexto da informação.' },
  { nome: 'tone', tipo: "'info' | 'success' | 'warning' | 'danger'", padrao: "'info'", descricao: 'Escolhe o símbolo e a superfície.' },
  { nome: 'action', tipo: 'ReactNode', descricao: 'Ação relacionada ao conteúdo.' },
  { nome: 'dismissible / closeLabel', tipo: 'boolean / string', padrao: "false / 'Fechar'", descricao: 'Exibe e nomeia o botão de fechar.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', padrao: 'true', descricao: 'Visibilidade controlada ou inicial.' },
  { nome: 'onOpenChange / onDismiss', tipo: '(open: boolean) => void / () => void', descricao: 'Recebem a mudança e o pedido de fechamento.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Na página da feira', largura: 'media', render: Feira },
  { titulo: 'Inscrições e acesso', largura: 'media', render: Inscricoes },
  { titulo: 'Leitura do acervo', largura: 'curta', render: Acervo },
];

export function Miniatura() {
  return <LaviniAlert className="lavini-alert-sample" tone="success" title="Horta aberta" description="Visitas até as 16h." dismissible />;
}

export function Feira() {
  const [open, setOpen] = useState(true);
  const [details, setDetails] = useState(false);
  return open ? (
    <LaviniAlert title="Novo local da feira" tone="warning" dismissible open={open} onOpenChange={setOpen}
      description={details ? 'Entre pelo portão da biblioteca e siga até a quadra coberta.' : 'Com a chuva, a turma vai apresentar os projetos na quadra.'}
      action={<LaviniButton variant="secondary" tone="warning" size="sm" onClick={() => setDetails(!details)}>
        {details ? 'Voltar' : 'Como chegar'}
      </LaviniButton>} />
  ) : <LaviniButton variant="secondary" onClick={() => setOpen(true)}>Ver local da feira</LaviniButton>;
}

export function Inscricoes() {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <LaviniAlert tone="success" title="Inscrições abertas" description="A turma de fotografia ainda tem seis vagas." />
      <LaviniAlert tone="danger" title="Laboratório interditado" description="O espaço ficará fechado até o fim da reforma." />
    </div>
  );
}

export function Acervo() {
  return <LaviniAlert title="Coleção de sementes" description="Consulte as fichas do herbário na sala de leitura." />;
}
