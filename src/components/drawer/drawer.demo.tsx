import { useState } from 'react';
import { BookOpen, Check, FlaskConical, Leaf, Newspaper, PenLine, Users } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniInput } from '../input';
import { LaviniDrawer } from './drawer';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título acessível do painel.' },
  { nome: 'kicker / description', tipo: 'ReactNode', descricao: 'Etiqueta de contexto e texto de apoio.' },
  { nome: 'side', tipo: "'left' | 'right' | 'bottom' | 'top'", padrao: "'right'", descricao: 'Borda de abertura.' },
  { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Largura máxima.' },
  { nome: 'trigger', tipo: 'ReactElement', descricao: 'Gatilho que recebe os eventos do diálogo.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Estado controlado ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Recebe as mudanças de abertura.' },
  { nome: 'onClose', tipo: '() => void', descricao: 'Solicita o fechamento.' },
  { nome: 'children / footer', tipo: 'ReactNode | ({ close }) => ReactNode', descricao: 'Conteúdo rolável e rodapé fixo.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Escolha lateral', largura: 'curta', render: Cadernos },
  { titulo: 'Edição pela base', largura: 'curta', render: Titulo },
];

export function Cadernos() {
  const sections = [
    { name: 'Clube de leitura', icon: BookOpen },
    { name: 'Feira de ciências', icon: FlaskConical },
    { name: 'Herbário', icon: Leaf },
    { name: 'Jornal da escola', icon: Newspaper },
    { name: 'Grêmio estudantil', icon: Users },
  ];
  const [selected, setSelected] = useState('Herbário');
  return (
    <LaviniDrawer size="sm" trigger={<LaviniButton data-abrir="click" icon={<BookOpen />}>{selected}</LaviniButton>}
      kicker="Meus cadernos" title={<>Onde vamos <em>escrever?</em></>}
      description="Escolha o caderno para esta anotação."
      footer={({ close }) => <LaviniButton onClick={close} arrow>Continuar</LaviniButton>}>
      <div className="lavini-drawer-items">
        {sections.map(({ name, icon: Symbol }) => (
          <LaviniButton key={name} variant={selected === name ? 'soft' : 'secondary'} aria-pressed={selected === name}
            trailingIcon={selected === name ? <Check /> : undefined} onClick={() => setSelected(name)}>
            <LaviniIconBadge size="sm" icon={<Symbol />} />{name}
          </LaviniButton>
        ))}
      </div>
    </LaviniDrawer>
  );
}

export function Titulo() {
  const [title, setTitle] = useState('Folhas da escola');
  const [draft, setDraft] = useState(title);
  const [open, setOpen] = useState(false);
  return (
    <LaviniDrawer open={open} onOpenChange={setOpen} onClose={() => setDraft(title)} side="bottom"
      trigger={<LaviniButton data-abrir="click" variant="secondary" icon={<PenLine />}>{title}</LaviniButton>}
      kicker="Herbário" title={<>Editar <em>caderno</em></>}
      footer={({ close }) => (
        <>
          <LaviniButton variant="ghost" onClick={close}>Cancelar</LaviniButton>
          <LaviniButton disabled={!draft.trim()} onClick={() => { setDraft(draft.trim()); setTitle(draft.trim()); setOpen(false); }}>Salvar</LaviniButton>
        </>
      )}>
      <LaviniInput label="Nome" value={draft} onChange={event => setDraft(event.target.value)} reserveMessage={false} />
    </LaviniDrawer>
  );
}

export function Miniatura() {
  return (
    <div className="lavini-dialog lavini-drawer" data-preview data-drawer-side="bottom">
      <div className="lavini-dialog-content">
        <header className="lavini-dialog-heading"><h2>Editar <em>caderno</em></h2></header>
        <div className="lavini-drawer-body">Folhas da escola · Herbário</div>
        <footer className="lavini-dialog-footer">
          <LaviniButton size="sm" variant="ghost">Cancelar</LaviniButton>
          <LaviniButton size="sm">Salvar</LaviniButton>
        </footer>
      </div>
    </div>
  );
}
