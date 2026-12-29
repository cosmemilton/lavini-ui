import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookMarked, CalendarDays, Check, Leaf, Search } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import { LaviniRow } from '../row';
import { LaviniPageHeader } from './page-header';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', descricao: 'Título principal em h1. Use em para destacar uma palavra.' },
  { nome: 'eyebrow', tipo: 'ReactNode', descricao: 'Etiqueta em versalete precedida de fio.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Resumo da página.' },
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Ícone decorativo em azulejo.' },
  { nome: 'meta', tipo: 'ReactNode', descricao: 'Datas, contagens ou dados sobre a seleção.' },
  { nome: 'actions', tipo: 'ReactNode', descricao: 'Ações da página alinhadas pela base do título.' },
  { nome: 'layout', tipo: 'default | wrap', padrao: 'default', descricao: 'Com wrap, o grupo passa para a linha seguinte antes de partir o título.' },
  { nome: 'align', tipo: 'start | center', padrao: 'start', descricao: 'Alinhamento do conjunto.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Escala do título e espaçamento.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Destaque da edição', largura: 'cheia', render: Edicao },
  { titulo: 'Filtro alinhado pela base', largura: 'cheia', render: Acervo },
  { titulo: 'Abertura central', largura: 'media', render: Sarau },
];

export function Miniatura() {
  return (
    <div style={{ width: 272 }}>
      <LaviniPageHeader eyebrow="Jornal da escola" title={<>Vida no <em>pátio</em></>}
        description="Histórias de um recreio." />
    </div>
  );
}

export function Edicao() {
  const [salva, salvar] = useState(false);
  return (
    <LaviniPageHeader eyebrow="Jornal da escola" title={<>Além do <em>portão</em></>}
      description="Um passeio pelas ruas do bairro nas palavras de quem faz esse caminho todos os dias."
      meta={<LaviniBadge icon={<CalendarDays />}>Maio · Nº 12</LaviniBadge>}
      actions={<LaviniButton icon={salva ? <Check /> : <BookMarked />} aria-pressed={salva}
        onClick={() => salvar(!salva)}>{salva ? 'Edição salva' : 'Salvar edição'}</LaviniButton>} />
  );
}

export function Acervo() {
  const [busca, buscar] = useState('');
  return (
    <LaviniPageHeader layout="wrap" density="compact" icon={<Leaf />} title="Herbário da turma"
      description={busca ? 'Espécie em consulta — ' + busca : 'Folhas e flores coletadas no jardim da escola.'}
      actions={
        <LaviniRow as="form" align="end" gap="sm" className="lavini-page-header-search" onSubmit={event => {
          event.preventDefault();
          buscar(String(new FormData(event.currentTarget).get('planta')).trim());
        }}>
          <LaviniInput name="planta" label="Nome popular" placeholder="Ipê-amarelo" reserveMessage={false} />
          <LaviniButton type="submit" size="sm" icon={<Search />}>Buscar</LaviniButton>
        </LaviniRow>
      } />
  );
}

export function Sarau() {
  return (
    <LaviniPageHeader align="center" eyebrow="Clube de leitura" title={<>Versos à <em>janela</em></>}
      description="Sarau de fim de tarde na varanda da biblioteca."
      meta={<><CalendarDays size={17} aria-hidden /> 18 de junho, às 16h</>} />
  );
}
