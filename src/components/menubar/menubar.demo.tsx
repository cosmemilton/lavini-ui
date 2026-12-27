import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, FilePlus2, Image, PencilLine, Send } from 'lucide-react';
import { LaviniButton } from '../button';
import { MenuContents } from '../dropdown-menu/menu-item';
import { LaviniMenubar } from './menubar';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniMenubarItem[]', obrigatoria: true, descricao: 'Seções com id, label, onClick, active, disabled ou items do LaviniDropdownMenu.' },
  { nome: 'trailing', tipo: 'ReactNode', descricao: 'Ação independente no fim da cápsula.' },
  { nome: 'menuLabel', tipo: 'string', padrao: 'Menu de ações', descricao: 'Nome acessível da barra.' },
  { nome: 'openItem, defaultOpenItem', tipo: 'string | null', descricao: 'Identificador do painel aberto ou inicial.' },
  { nome: 'onOpenChange', tipo: '(id: string | null) => void', descricao: 'Acompanha abertura, troca e fechamento.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Modos de trabalho', largura: 'media', render: Modos },
  { titulo: 'Jornal da escola', largura: 'media', render: Edicao, nota: 'Navegue entre os menus com as setas para a esquerda e para a direita.' },
];

export function Miniatura() {
  return <div style={{ width: '19rem', display: 'grid', gap: '.5rem' }}>
    <LaviniMenubar items={[{ id: 'arq', label: 'Arquivo', active: true, items: [{ id: 'novo', label: 'Novo texto' }] }, { id: 'ed', label: 'Ver' }]}
      trailing={<LaviniButton size="sm" shape="pill">Enviar</LaviniButton>} />
    <div className="lavini-dropdown-menu" style={{ width: '13rem' }}>
      <MenuContents items={[{ id: 'novo', icon: <FilePlus2 />, label: 'Novo texto' },
        { id: 'abrir', icon: <BookOpen />, label: 'Abrir edição' }]} />
    </div>
  </div>;
}

export function Edicao() {
  const [documento, setDocumento] = useState('Crônica do pátio');
  return <div>
    <p style={{ font: 'var(--lavini-display-md)', margin: '1rem .65rem' }}>{documento}</p>
    <LaviniMenubar items={[
      { id: 'arquivo', label: 'Arquivo', triggerProps: { 'data-abrir': 'click' }, items: [
        { id: 'novo', label: 'Novo texto', icon: <FilePlus2 />, onSelect: () => setDocumento('Sem título') },
        { id: 'abrir', label: 'Abrir edição', icon: <BookOpen />, onSelect: () => setDocumento('Crônica do pátio') },
      ] },
      { id: 'editar', label: 'Editar', items: [
        { id: 'titulo', label: 'Rever título', icon: <PencilLine />, onSelect: () => setDocumento('Manhã no pátio') },
        { id: 'foto', label: 'Inserir foto', icon: <Image />, disabled: true },
      ] },
    ]} trailing={<LaviniButton icon={<Send />} shape="pill" size="sm" onClick={() => setDocumento('Edição enviada')}>Enviar</LaviniButton>} />
  </div>;
}

export function Modos() {
  const [modo, setModo] = useState('Texto');
  return <LaviniMenubar menuLabel="Modo de edição" items={['Texto', 'Prévia', 'Impressão'].map(label => ({
    id: label, label, active: modo === label, disabled: label === 'Impressão', onClick: () => setModo(label),
  }))} />;
}
