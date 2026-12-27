import { useState } from 'react';
import { Feather, Search } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import { LaviniPortalPanel } from './portal-panel';

export const props: Prop[] = [
  { nome: 'title / icon', tipo: 'ReactNode', padrao: "'Ajuda' / <BookOpen />", descricao: 'Cabeçalho do painel. Use title={null} para uma superfície livre.' },
  { nome: 'placement', tipo: 'LaviniPortalPanelPlacement', padrao: "'bottom-right'", descricao: 'Canto ou centro do topo ou da base da janela.' },
  { nome: 'width / maxWidth', tipo: 'number | string', padrao: "'23rem' / '100vw'", descricao: 'Largura preferida e máxima, respeitando o recuo.' },
  { nome: 'offset / zIndex', tipo: 'number | string / number', descricao: 'Distância das bordas e ordem da camada.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', padrao: 'true', descricao: 'Painel expandido ou recolhido na cápsula.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Recebe pedidos de expansão ou recolhimento.' },
  { nome: 'expandLabel / collapseLabel', tipo: 'string', descricao: 'Nomes acessíveis do botão do cabeçalho.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Ajuda no canto da janela', nota: 'Experimente buscar por “foto” ou “texto”. Escape recolhe o painel.', render: Ajuda },
  { titulo: 'No topo à esquerda', render: Oficina },
];

export function Miniatura() {
  return (
    <LaviniPortalPanel title="Sala de leitura" disabled data-preview>
      <div className="lavini-portal-panel-example">
        <p>O que você procura?</p>
        <LaviniInput aria-label="Procurar" size="sm" placeholder="Buscar ajuda" startIcon={<Search />} reserveMessage={false} />
      </div>
    </LaviniPortalPanel>
  );
}

export function Ajuda() {
  const [open, setOpen] = useState<boolean>();
  const [query, setQuery] = useState('');
  const tips = ['Foto de capa em formato horizontal.', 'Texto com até quatro páginas.'];
  const matches = tips.filter(tip => tip.toLowerCase().includes(query.toLowerCase().trim()));
  return (
    <>
      <LaviniButton variant="secondary" data-abrir="click" onClick={() => setOpen(true)}>Ajuda com o jornal</LaviniButton>
      {open !== undefined && (
        <LaviniPortalPanel title={<>Guia do <em>jornal</em></>} open={open} onOpenChange={setOpen}>
          <div className="lavini-portal-panel-example">
            <div>
              <p><strong>Como preparar a reportagem?</strong></p>
              <div aria-live="polite">
                {matches.length ? matches.map(tip => <p key={tip}>{tip}</p>) : 'Tente “foto” ou “texto”.'}
              </div>
            </div>
            <LaviniInput autoFocus aria-label="Buscar orientação" placeholder="Buscar orientação" value={query}
              onChange={event => setQuery(event.target.value)} clearable startIcon={<Search />} reserveMessage={false} />
          </div>
        </LaviniPortalPanel>
      )}
    </>
  );
}

export function Oficina() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <LaviniButton data-abrir="click" icon={<Feather />} onClick={() => setVisible(true)}>Consultar o tema</LaviniButton>
      {visible && (
        <LaviniPortalPanel placement="top-left" width={360} title="Oficina de crônicas" icon={<Feather />}>
          <div className="lavini-portal-panel-example">
            Descreva o pátio da escola do ponto de vista de um passarinho.
            <LaviniButton size="sm" onClick={() => setVisible(false)}>Começar a escrever</LaviniButton>
          </div>
        </LaviniPortalPanel>
      )}
    </>
  );
}
