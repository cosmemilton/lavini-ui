import { useRef, useState } from 'react';
import { BookOpen, Mail, PencilLine, X } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import { LaviniDialog } from './dialog';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título que nomeia o diálogo.' },
  { nome: 'kicker', tipo: 'ReactNode', descricao: 'Etiqueta com fio acima do título.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Descrição ligada ao painel via aria-describedby.' },
  { nome: 'trigger', tipo: 'ReactElement', descricao: 'Gatilho opcional com ref e eventos nativos.' },
  { nome: 'art', tipo: 'ReactNode', descricao: 'Faixa de imagem lateral, no topo em telas estreitas.' },
  { nome: 'children / footer', tipo: 'ReactNode | ({ close }) => ReactNode', descricao: 'Corpo e ações. Recebem uma função para fechar.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado ao solicitar mudança.' },
  { nome: 'onClose', tipo: '() => void', descricao: 'Chamado ao solicitar fechamento.' },
  { nome: 'dismissible', tipo: 'boolean', padrao: 'true', descricao: 'Permite sair com Escape ou toque no véu.' },
  { nome: 'showClose', tipo: 'boolean', padrao: 'dismissible', descricao: 'Exibe a ação de fechar.' },
  { nome: 'closeLabel', tipo: 'string', padrao: "'Fechar'", descricao: 'Nome acessível da ação de fechar.' },
  { nome: 'initialFocusRef', tipo: 'RefObject<HTMLElement | null>', descricao: 'Foco ao abrir. Por padrão é o primeiro controle.' },
  { nome: 'portal', tipo: 'boolean', padrao: 'true', descricao: 'Renderiza no portal com o tema local.' },
  { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Largura do painel.' },
  { nome: 'presentation', tipo: "'auto' | 'center' | 'sheet'", padrao: "'auto'", descricao: 'Em auto, sobe da base no celular.' },
  { nome: 'tone', tipo: "'default' | 'info' | 'success' | 'warning' | 'danger'", descricao: 'Tom da etiqueta.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Decisão curta', largura: 'curta', render: Rascunho },
  { titulo: 'Convite com foto e foco no campo', largura: 'media', render: Convite },
];

export function Rascunho() {
  const [saved, setSaved] = useState(false);
  return (
    <LaviniDialog trigger={<LaviniButton data-abrir="click" variant="secondary" icon={<PencilLine />}>{saved ? 'Editar rascunho' : 'Pausar escrita'}</LaviniButton>}
      kicker="Jornal da escola" title={<>Guardar o <em>rascunho?</em></>}
      description="O texto sobre a feira de ciências ficará na sua pasta para você continuar depois."
      footer={({ close }) => (
        <>
          <LaviniButton variant="ghost" onClick={close}>Voltar</LaviniButton>
          <LaviniButton onClick={() => { setSaved(true); close(); }}>Guardar</LaviniButton>
        </>
      )} />
  );
}

export function Convite() {
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <LaviniDialog open={open} onOpenChange={setOpen} initialFocusRef={input}
      trigger={<LaviniButton data-abrir="click" icon={<BookOpen />}>Entrar no clube</LaviniButton>}
      art={<img src="/fotos/login-study.webp" alt="" />}
      kicker="Clube de leitura" title={<>Uma nova <em>leitura</em></>}
      description="Receba o livro do mês e as datas das rodas de conversa.">
      <form style={{ display: 'grid', gap: '1.25rem' }} onSubmit={event => { event.preventDefault(); setOpen(false); }}>
        <LaviniInput ref={input} label="E-mail" type="email" placeholder="Seu e-mail escolar" startIcon={<Mail />} required reserveMessage={false} />
        <LaviniButton type="submit" fullWidth>Quero participar</LaviniButton>
      </form>
    </LaviniDialog>
  );
}

export function Miniatura() {
  return (
    <div className="lavini-dialog" style={{ width: '18rem', boxShadow: 'var(--lavini-shadow-pill)' }}>
      <div className="lavini-dialog-content" style={{ padding: '1.2rem', gap: '.75rem' }}>
        <LaviniButton className="lavini-dialog-close" style={{ top: '.8rem', right: '.8rem' }} iconOnly size="sm" variant="soft" shape="circle" aria-label="Fechar" icon={<X />} />
        <header className="lavini-dialog-heading">
          <div className="lavini-kicker">Jornal</div>
          <h2 style={{ font: 'var(--lavini-display-md)' }}>Guardar o <em>rascunho?</em></h2>
        </header>
        <div className="lavini-dialog-footer">
          <LaviniButton variant="ghost" size="sm">Voltar</LaviniButton>
          <LaviniButton size="sm">Guardar</LaviniButton>
        </div>
      </div>
    </div>
  );
}
