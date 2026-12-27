'use client';

import { useState } from 'react';
import { BookOpen, CalendarDays, FilePenLine, Library, Newspaper, Search, Star } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { Shortcut } from '../dropdown-menu/menu-item';
import { LaviniCommand, CommandRow } from './command';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniCommandItem[]', obrigatoria: true, descricao: 'Ações, grupos, palavras de busca, ícones e atalhos visuais.' },
  { nome: 'keyboardShortcut', tipo: 'string', descricao: 'Atalho global para abrir. Mod combina Ctrl e LaviniCommand.' },
  { nome: 'trigger', tipo: '(open) => ReactNode', descricao: 'Gatilho personalizado.' },
  { nome: 'triggerAppearance', tipo: "'input' | 'button'", padrao: "'input'", descricao: 'Estilo do gatilho padrão.' },
  { nome: 'triggerPlaceholder / placeholder', tipo: 'string', descricao: 'Texto do gatilho e sugestão de busca.' },
  { nome: 'title / description', tipo: 'string', descricao: 'Título acessível e orientação da paleta.' },
  { nome: 'emptyMessage', tipo: 'string', descricao: 'Mensagem quando a busca não encontra ações.' },
  { nome: 'navigateLabel / selectLabel / closeLabel', tipo: 'string', padrao: 'Navegar / Escolher / Fechar', descricao: 'Rótulos dos atalhos no rodapé.' },
  { nome: 'size / dialogSize', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Tamanhos do gatilho e da paleta.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Recebe o novo estado de abertura.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Caderno da escola', nota: 'Use Ctrl + K ou ⌘ + K para abrir. A busca aceita palavras sem acentos.', render: Caderno },
  { titulo: 'Trocar de estante', render: Estante },
];

export function Miniatura() {
  return <div className="lavini-dialog lavini-command" style={{ width: '18rem', padding: '.75rem', gap: '.2rem', boxShadow: 'var(--lavini-shadow-card)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', paddingInline: '.6rem', color: 'var(--lavini-emphasis)' }}>
      <Search size={19} /><em style={{ font: 'var(--lavini-display-md)', fontStyle: 'italic' }}>Buscar na estante</em>
    </div>
    <div className="lavini-kicker lavini-command-group" style={{ paddingBlock: '.27rem' }}>Leituras</div>
    <div className="lavini-command-row" role="option" aria-selected="true">
      <CommandRow item={{ id: 'favoritos', label: 'Favoritos', icon: <Star /> }} active />
    </div>
    <footer className="lavini-dialog-footer"><span><Shortcut>↑ ↓</Shortcut>Navegar</span><span><Shortcut>Enter</Shortcut>Escolher</span></footer>
  </div>;
}

export function Caderno() {
  const [secao, abrir] = useState('Buscar no caderno');
  return <LaviniCommand data-abrir="click" keyboardShortcut="Mod+K" triggerPlaceholder={secao}
    items={[
      { id: 'texto', group: 'Criar', label: 'Escrever um artigo', icon: <FilePenLine />, keywords: ['novo', 'texto'], onSelect: () => abrir('Novo artigo') },
      { id: 'evento', group: 'Criar', label: 'Marcar um encontro', icon: <CalendarDays />, keywords: ['agenda'], onSelect: () => abrir('Agenda') },
      { id: 'edicoes', group: 'Visitar', label: 'Jornal da escola', icon: <Newspaper />, onSelect: () => abrir('Jornal da escola') },
      { id: 'clube', group: 'Visitar', label: 'Clube de leitura', icon: <BookOpen />, onSelect: () => abrir('Clube de leitura') },
    ]} />;
}

export function Estante() {
  const [nome, selecionar] = useState('Minha estante');
  return <LaviniCommand dialogSize="sm" placeholder="Procurar estante" emptyMessage="Nenhuma estante com esse nome."
    trigger={open => <LaviniButton aria-haspopup="dialog" data-abrir="click" onClick={open} icon={<Library />}>{nome}</LaviniButton>}
    items={['Favoritos', 'Poesia', 'Contos brasileiros'].map(label => ({
      id: label, label, icon: <BookOpen />, onSelect: () => selecionar(label),
    }))} />;
}
