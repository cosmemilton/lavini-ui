import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniComboboxMulti } from './combobox-multi';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniComboboxMultiItem[]', obrigatoria: true, descricao: 'Cada opção traz value e label. A busca considera também description e keywords. disabled bloqueia o item.' },
  { nome: 'value / defaultValue', tipo: 'string[]', descricao: 'Chaves selecionadas, controladas ou iniciais.' },
  { nome: 'onChange', tipo: '(value: string[]) => void', descricao: 'Entrega a nova lista de chaves a cada alteração.' },
  { nome: 'onSearch', tipo: '(query: string) => void', descricao: 'Recebe a busca após uma pausa de 300 ms. Use items para entregar os resultados externos.' },
  { nome: 'loading', tipo: 'boolean', descricao: 'Sinaliza a espera pelos resultados.' },
  { nome: 'name / form', tipo: 'string', descricao: 'Envia as chaves em um campo oculto, separadas por vírgula.' },
  { nome: 'formatSummary', tipo: '(count: number, total: number) => string', descricao: 'Personaliza o resumo apresentado fora do foco.' },
  { nome: 'clearable / clearLabel', tipo: 'boolean / string', descricao: 'Exibe e nomeia a ação de limpar tudo.' },
  { nome: 'emptyMessage / emptyState', tipo: 'ReactNode', descricao: 'Substitui a mensagem ou toda a apresentação da lista vazia.' },
  { nome: 'width', tipo: 'number | string', descricao: 'Largura em pixels ou unidade CSS.' },
  { nome: 'label / placeholder / helperText / error', tipo: 'string', descricao: 'Rótulo, convite à busca, texto de apoio e erro.' },
  { nome: 'required / success / disabled', tipo: 'boolean', descricao: 'Exige, confirma ou bloqueia a escolha.' },
];

const pautas = [
  { value: 'livros', label: 'Leitura', description: 'Resenhas da turma', keywords: ['livros', 'biblioteca'] },
  { value: 'arte', label: 'Arte', description: 'Gravura e fotografia' },
  { value: 'horta', label: 'Horta', description: 'Diário de cultivo' },
  { value: 'ciencia', label: 'Ciências', description: 'Experimentos do laboratório' },
  { value: 'patio', label: 'Recreio', description: 'Jogos no pátio' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Pautas do jornal', nota: 'Filtre as pautas e use Enter para marcar várias. Com a busca vazia, Backspace retira a última etiqueta.', largura: 'curta', render: Pautas },
  { titulo: 'Resumo no formulário', nota: 'Ao sair do campo, até duas escolhas aparecem por nome. O formulário recebe as chaves separadas por vírgula.', largura: 'curta', render: Caderno },
];

export function Pautas() {
  const [value, setValue] = useState(['livros', 'arte', 'horta']);
  return <LaviniComboboxMulti label="Assuntos da edição" items={pautas} value={value} onChange={setValue}
    placeholder="Buscar uma pauta" clearLabel="Limpar pautas" data-abrir="click" />;
}

export function Caderno() {
  return (
    <form>
      <LaviniComboboxMulti label="Caderno especial" name="assuntos" items={pautas}
        defaultValue={['ciencia', 'horta']} required placeholder="Escolha os assuntos"
        helperText="Inclua pelo menos um assunto." emptyMessage="Tente outro assunto ou busque por atividade." />
    </form>
  );
}

export function Miniatura() {
  return <LaviniComboboxMulti inline width="19rem" clearable={false} aria-label="Pautas" defaultValue={['arte', 'horta']}
    items={pautas.slice(1, 3).map(({ label, value }) => ({ label, value }))} />;
}
