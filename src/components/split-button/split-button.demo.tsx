'use client';

import { useEffect, useState } from 'react';
import { CalendarClock, ChevronUp, FilePenLine, Mail, Send } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { Stem } from '../../internal/layer';
import { MenuContents } from '../dropdown-menu/menu-item';
import { LaviniSplitButton } from './split-button';

export const props: Prop[] = [
  { nome: 'options', tipo: 'LaviniSplitButtonOption[]', obrigatoria: true, descricao: 'Modos com valor, rótulo, ícone opcional e estado desabilitado.' },
  { nome: 'selected / defaultSelected', tipo: 'string', descricao: 'Modo atual ou inicial. Começa na primeira opção disponível.' },
  { nome: 'onSelect', tipo: '(value: string) => void', descricao: 'Recebe a opção escolhida.' },
  { nome: 'onAction', tipo: '(value: string) => void', descricao: 'Executa a ação principal. Na ausência, usa onSelect.' },
  { nome: 'tone / variant', tipo: 'LaviniButtonTone / LaviniButtonVariant', descricao: 'Aparência da ação principal.' },
  { nome: 'placeholder', tipo: 'string', padrao: "'Escolher ação'", descricao: 'Texto quando não há valor válido.' },
  { nome: 'disabled / loading', tipo: 'boolean', descricao: 'Bloqueia as duas ações.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Jornal da escola', nota: 'A seta escolhe o modo de publicação. O botão executa a ação.', render: Publicacao },
  { titulo: 'Envio controlado', render: Envio },
];

export function Miniatura() {
  return <div style={{ display: 'grid', justifyItems: 'center', gap: 20 }}>
    <div className="lavini-split-button" data-size="md" data-variant="primary">
      <LaviniButton className="lavini-split-button-action" icon={<Send />}>Publicar</LaviniButton>
      <LaviniButton shape="circle" className="lavini-split-button-toggle" iconOnly variant="soft" aria-label="Outras ações" icon={<ChevronUp />} />
    </div>
    <div className="lavini-dropdown-menu lavini-dropdown-menu-preview" style={{ position: 'relative', width: '14rem' }}>
      <span style={{ position: 'absolute', width: 20, left: 'calc(50% + 3rem)', top: 0 }}><Stem /></span>
      <MenuContents items={[
        { id: 'publicar', label: 'Publicar', icon: <Send />, checked: true },
        { id: 'agendar', label: 'Agendar', icon: <CalendarClock />, checked: false },
      ]} />
    </div>
  </div>;
}

export function Publicacao() {
  const [enviando, enviar] = useState(false);
  useEffect(() => {
    if (!enviando) return;
    const timer = window.setTimeout(() => enviar(false), 1200);
    return () => window.clearTimeout(timer);
  }, [enviando]);
  return <LaviniSplitButton data-abrir="click" loading={enviando} loadingLabel="Enviando edição" size="lg"
    options={[
      { value: 'publicar', label: 'Publicar', icon: <Send /> },
      { value: 'agendar', label: 'Agendar', icon: <CalendarClock /> },
      { value: 'rascunho', label: 'Salvar rascunho', icon: <FilePenLine /> },
    ]} onAction={() => enviar(true)} />;
}

export function Envio() {
  const [modo, selecionar] = useState('correio');
  return <LaviniSplitButton data-abrir="click" selected={modo} onSelect={selecionar}
    variant="secondary" options={[
      { value: 'correio', label: 'Enviar por e-mail', icon: <Mail /> },
      { value: 'revisao', label: 'Enviar para revisão', icon: <Send /> },
    ]} />;
}
