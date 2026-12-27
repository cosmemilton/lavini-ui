import { useState } from 'react';
import { BookOpen, LogOut, Settings, UserRound } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { MenuContents } from '../dropdown-menu/menu-item';
import { LaviniProfileHeader, LaviniUserMenu } from './user-menu';

export const props: Prop[] = [
  { nome: 'user', tipo: 'LaviniUserMenuProfile', obrigatoria: true, descricao: 'Título, subtítulo, e-mail, foto e iniciais da conta.' },
  { nome: 'items', tipo: 'LaviniDropdownMenuItem[]', obrigatoria: true, descricao: 'Ações, grupos, atalhos e submenus da conta.' },
  { nome: 'presentation', tipo: 'normal | slim', padrao: 'normal', descricao: 'A versão slim prioriza o retrato.' },
  { nome: 'menuHeader', tipo: 'profile | compact | none', padrao: 'profile', descricao: 'Apresentação do perfil no painel.' },
  { nome: 'variant', tipo: 'surface | plain | ghost', padrao: 'surface', descricao: 'Superfície do gatilho.' },
  { nome: 'align', tipo: 'start | center | end', padrao: 'end', descricao: 'Alinhamento do painel.' },
  { nome: 'size, avatarSize', tipo: 'sm | md | lg', padrao: 'md', descricao: 'Tamanhos do texto e do retrato.' },
  { nome: 'showTitle, showSubtitle, showChevron', tipo: 'boolean', descricao: 'Conteúdo do gatilho.' },
  { nome: 'menuLabel', tipo: 'string', padrao: 'Menu da conta', descricao: 'Nome acessível do menu.' },
  { nome: 'open, defaultOpen, onOpenChange', tipo: 'boolean, boolean, (open: boolean) => void', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'menuClassName, triggerClassName', tipo: 'string', descricao: 'Classes adicionais do painel e do botão.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Conta da redação', largura: 'curta', render: Redacao },
  { titulo: 'Apenas iniciais', largura: 'curta', render: Iniciais },
];

export function Miniatura() {
  return <div className="lavini-user-menu-panel lavini-dropdown-menu" data-preview style={{ width: '16rem' }}>
    <MenuContents items={[{ id: 'perfil', label: 'Meu perfil', icon: <UserRound /> }]}
      header={<LaviniProfileHeader user={{ title: 'Amora',
      imageUrl: '/fotos/home-cat.webp' }} />} />
  </div>;
}

export function Redacao() {
  const [secao, setSecao] = useState('Meu perfil');
  return <div>
    <LaviniUserMenu data-abrir="click" showSubtitle align="start"
      user={{ title: 'Amora', subtitle: 'Mascote da redação', email: 'amora@escola.example', imageUrl: '/fotos/home-cat.webp' }}
      items={[
        { id: 'perfil', label: 'Meu perfil', icon: <UserRound />, onSelect: () => setSecao('Meu perfil') },
        { id: 'leituras', label: 'Minhas leituras', icon: <BookOpen />, onSelect: () => setSecao('Minhas leituras') },
        { id: 'ajustes', label: 'Preferências', icon: <Settings />, onSelect: () => setSecao('Preferências') },
        { id: 'sair', label: 'Sair da conta', tone: 'danger', icon: <LogOut />, onSelect: () => setSecao('Entrar') },
      ]} />
    <h3 style={{ font: 'var(--lavini-display-md)', margin: '1.75rem 1rem 1rem' }}>{secao}</h3>
  </div>;
}

export function Iniciais() {
  const [news, setNews] = useState(true);
  return <LaviniUserMenu data-abrir="click" presentation="slim" variant="plain" align="start" menuHeader="compact"
    user={{ title: 'Clube de leitura', initials: 'CL', subtitle: 'Equipe de curadoria' }}
    items={[{ id: 'avisos', label: 'Avisos de leitura', checked: news, onCheckedChange: setNews, keepOpen: true }]} />;
}
