import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { Bold, BookOpen, Bookmark, Italic, Search, Underline } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniInput } from '../input';
import { LaviniText } from '../text';
import { LaviniToolbar, LaviniToolbarGroup } from './toolbar';

export const props: Prop[] = [
  { nome: 'as', tipo: 'div | footer | form | header | section', padrao: 'div', descricao: 'Elemento raiz. A ordem de tabulação é nativa.' },
  { nome: 'align', tipo: 'center | start | end | stretch', padrao: 'center', descricao: 'Alinhamento vertical.' },
  { nome: 'justify', tipo: 'start | end | between', padrao: 'between', descricao: 'Distribuição horizontal.' },
  { nome: 'gap', tipo: 'LaviniResponsive<LaviniSpace>', padrao: 'md', descricao: 'Intervalo entre grupos, de xs a xl ou medida CSS.' },
  { nome: 'wrap', tipo: 'boolean', padrao: 'true', descricao: 'Permite quebrar a barra em mais de uma linha.' },
  { nome: 'inset', tipo: 'boolean', padrao: 'true', descricao: 'Inclui a cápsula com recuo e sombra.' },
  { nome: 'density, compact', tipo: 'comfortable | compact | dense, boolean', descricao: 'Densidade do conjunto e atalho para o modo compacto.' },
  { nome: 'ToolbarGroup', tipo: 'divider?: boolean', descricao: 'Agrupa comandos relacionados e aceita um fio vertical antes deles.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Barra do jornal', largura: 'cheia', render: Jornal },
  { titulo: 'Edição compacta', largura: 'media', render: Editor },
  { titulo: 'Filtro sem cápsula', largura: 'media', render: Filtro },
];

export function Miniatura() {
  return (
    <LaviniToolbar compact wrap={false} gap="md" className="lavini-toolbar-example-mini">
      <LaviniToolbarGroup>
        <LaviniIconBadge size="sm" icon={<BookOpen />} />
        <LaviniText variant="title" size="sm">O jornal</LaviniText>
      </LaviniToolbarGroup>
      <LaviniToolbarGroup divider>
        <LaviniButton size="sm" iconOnly variant="ghost" icon={<Search />}>Buscar</LaviniButton>
        <LaviniButton size="sm" iconOnly variant="soft" icon={<Bookmark />}>Salvos</LaviniButton>
      </LaviniToolbarGroup>
    </LaviniToolbar>
  );
}

export function Jornal() {
  const [secao, escolher] = useState('Início');
  const [favorito, marcar] = useState(false);
  return (
    <LaviniToolbar as="header" gap={{ base: 'sm', md: 'lg' }}>
      <LaviniToolbarGroup className="lavini-toolbar-example-brand">
        <LaviniIconBadge tone="primary" icon={<BookOpen />} />
        <LaviniText variant="title">Jornal da escola</LaviniText>
      </LaviniToolbarGroup>
      <LaviniToolbarGroup className="lavini-toolbar-example-tabs" role="group" aria-label="Seção">
        {['Início', 'Artigos', 'Trabalhos'].map(nome =>
          <LaviniButton key={nome} variant="ghost" aria-pressed={nome === secao}
            onClick={() => escolher(nome)}>{nome}</LaviniButton>)}
      </LaviniToolbarGroup>
      <LaviniToolbarGroup divider>
        <LaviniButton iconOnly variant="soft" active={favorito} icon={<Bookmark />}
          onClick={() => marcar(!favorito)}>Marcar seção como favorita</LaviniButton>
      </LaviniToolbarGroup>
    </LaviniToolbar>
  );
}

export function Editor() {
  const [negrito, destacar] = useState(false);
  const [italico, inclinar] = useState(true);
  const [sublinhado, sublinhar] = useState(false);
  return (
    <LaviniToolbar compact justify="start" gap="sm" role="group" aria-label="Formatação do título">
      <LaviniToolbarGroup>
        <LaviniButton variant="ghost" active={negrito} iconOnly icon={<Bold />} onClick={() => destacar(!negrito)}>Negrito</LaviniButton>
        <LaviniButton variant="ghost" active={italico} iconOnly icon={<Italic />} onClick={() => inclinar(!italico)}>Itálico</LaviniButton>
        <LaviniButton variant="ghost" active={sublinhado} iconOnly icon={<Underline />} onClick={() => sublinhar(!sublinhado)}>Sublinhado</LaviniButton>
      </LaviniToolbarGroup>
      <LaviniToolbarGroup divider>
        <LaviniText variant="title" size="sm" weight={negrito ? 700 : 400}
          style={{ fontStyle: italico ? 'italic' : 'normal', textDecoration: sublinhado ? 'underline' : 'none' }}>
          O quintal da escola
        </LaviniText>
      </LaviniToolbarGroup>
    </LaviniToolbar>
  );
}

export function Filtro() {
  const [termo, filtrar] = useState('');
  return (
    <LaviniToolbar as="form" align="end" justify="end" inset={false} gap="sm" wrap={false} className="lavini-toolbar-example-filter"
      onSubmit={event => { event.preventDefault(); filtrar(''); }}>
      <LaviniInput label="Buscar no acervo" placeholder="Título ou assunto" startIcon={<Search />}
        reserveMessage={false} value={termo} onChange={event => filtrar(event.target.value)} />
      <LaviniButton type="submit" variant="secondary" disabled={!termo}>Limpar</LaviniButton>
    </LaviniToolbar>
  );
}
