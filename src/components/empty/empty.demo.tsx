import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCard } from '../card';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniLink } from '../link';
import { LaviniEmpty } from './empty';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'O que falta na coleção.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Uma orientação curta sobre o próximo passo.' },
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Substitui o ramo ilustrado. Use null para retirar a ilustração.' },
  { nome: 'actionLabel', tipo: 'string', descricao: 'Texto da ação principal.' },
  { nome: 'onAction', tipo: '() => void', descricao: 'Executa a ação indicada pelo botão.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo complementar, como um link.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Busca sem resultados', largura: 'media', render: Busca },
  { titulo: 'Lista de leitura', largura: 'curta', render: Favoritos },
];

export function Miniatura() {
  return (
    <LaviniEmpty data-preview title={<>Nenhuma <em>leitura</em></>}>
      <LaviniLink variant="standalone" href="/fotos/login-study.webp">Explorar o acervo</LaviniLink>
    </LaviniEmpty>
  );
}

export function Busca() {
  const [filtrado, filtrar] = useState(true);
  return filtrado ? (
    <LaviniEmpty title={<>Nenhum artigo sobre <em>orquídeas</em></>}
      description="Tente outro termo ou veja todos os artigos do herbário."
      actionLabel="Limpar busca" onAction={() => filtrar(false)} />
  ) : (
    <LaviniCard layout="horizontal" image="/fotos/login-study.webp" title="A florada do jacarandá">
      <LaviniLink href="/fotos/login-study.webp">Ver fotografia</LaviniLink>
    </LaviniCard>
  );
}

export function Favoritos() {
  return (
    <LaviniEmpty icon={<LaviniIconBadge><Bookmark /></LaviniIconBadge>} title="Nenhuma página salva"
      description="Marque um texto para continuar a leitura depois.">
      <LaviniLink href="/fotos/home-notebook.webp" variant="standalone">Ver caderno</LaviniLink>
    </LaviniEmpty>
  );
}
