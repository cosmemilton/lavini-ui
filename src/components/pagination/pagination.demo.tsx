import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniPagination } from '.';

export const props: Prop[] = [
  { nome: 'page', tipo: 'number', descricao: 'Página controlada, começando em 1.' },
  { nome: 'defaultPage', tipo: 'number', padrao: '1', descricao: 'Página inicial no modo local.' },
  { nome: 'totalPages', tipo: 'number', obrigatoria: true, descricao: 'Total de páginas.' },
  { nome: 'onChange', tipo: '(page: number) => void', descricao: 'Recebe o número escolhido.' },
  { nome: 'mode', tipo: "'default' | 'compact'", padrao: "'default'", descricao: 'Números individuais ou uma cápsula com a posição.' },
  { nome: 'siblingCount', tipo: 'number', padrao: '1', descricao: 'Quantidade de páginas vizinhas de cada lado.' },
  { nome: 'summary', tipo: 'ReactNode', descricao: 'Resumo de resultados acima dos controles.' },
  { nome: 'previousLabel', tipo: 'ReactNode', padrao: "'Página anterior'", descricao: 'Nome acessível do botão de voltar.' },
  { nome: 'nextLabel', tipo: 'ReactNode', padrao: "'Próxima página'", descricao: 'Nome acessível do botão de avançar.' },
  { nome: 'pageLabel', tipo: '(page: number) => string', descricao: 'Nome acessível de cada página.' },
  { nome: 'separator', tipo: 'ReactNode', padrao: "'de'", descricao: 'Texto entre os números da cápsula.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Coleção de resenhas', largura: 'media', render: Colecao },
  { titulo: 'Posição compacta', largura: 'curta', render: Compacta },
  { titulo: 'Primeira página', largura: 'media', render: Inicio },
];

export function Miniatura() {
  return <LaviniPagination defaultPage={2} totalPages={3} />;
}

export function Colecao() {
  const [pagina, escolher] = useState(3);
  return (
    <LaviniPagination page={pagina} onChange={escolher} totalPages={12}
      summary={<span aria-live="polite">Resenhas {pagina * 5 - 4} a {pagina * 5} de 60</span>} />
  );
}

export function Compacta() {
  return <LaviniPagination mode="compact" defaultPage={3} totalPages={12} />;
}

export function Inicio() {
  return <LaviniPagination totalPages={5} siblingCount={3} />;
}
