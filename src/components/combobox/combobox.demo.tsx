import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCombobox } from './combobox';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniComboboxItem[]', obrigatoria: true, descricao: 'Informe value e label. description e keywords também entram na busca. disabled impede a seleção.' },
  { nome: 'value / defaultValue', tipo: 'string', descricao: 'Chave controlada ou inicial. initialValue também é aceito.' },
  { nome: 'onChange', tipo: '(item: LaviniComboboxItem | null) => void', descricao: 'Recebe a opção inteira ou null ao limpar.' },
  { nome: 'onSearch', tipo: '(query: string) => void', descricao: 'Delega a busca após 300 ms sem digitação. Passe os resultados em items.' },
  { nome: 'defaultQuery', tipo: 'string', descricao: 'Texto inicial da busca.' },
  { nome: 'emptyMessage / emptyState', tipo: 'ReactNode', descricao: 'Substitui a mensagem ou a área vazia inteira.' },
  { nome: 'onCreate / createLabel', tipo: '(query: string) => void / (query: string) => string', descricao: 'Permite criar uma opção quando não há resultados.' },
  { nome: 'selectedDisplay', tipo: "'label' | 'full'", padrao: "'label'", descricao: 'Inclui a descrição no campo fechado com full.' },
  { nome: 'width / dropdownSizing', tipo: "string | number / 'input' | 'content'", descricao: 'Define a largura do campo e como medir o painel.' },
  { nome: 'label / placeholder / helperText / error', tipo: 'string', descricao: 'Rótulo, convite à busca, orientação e erro.' },
  { nome: 'name / form', tipo: 'string', descricao: 'Envia a chave no formulário indicado.' },
  { nome: 'required / success / disabled / loading', tipo: 'boolean', descricao: 'Exige uma escolha, confirma, bloqueia ou sinaliza a busca em andamento.' },
];

const especies = [
  { value: 'amarelo', label: 'Ipê-amarelo', description: 'Jardim da entrada', keywords: ['árvore'] },
  { value: 'roxo', label: 'Ipê-roxo', description: 'Pátio da biblioteca', keywords: ['árvore'] },
  { value: 'branco', label: 'Ipê-branco', description: 'Ao lado da quadra' },
  { value: 'caju', label: 'Cajueiro', description: 'Pomar da escola' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Busca no herbário', nota: 'Busque por espécie, localização ou palavra-chave. A busca ignora acentos.', largura: 'curta', render: Herbario },
  { titulo: 'Criar uma espécie', nota: 'Quando não há resultado, Enter cadastra o nome digitado.', largura: 'curta', render: NovaEspecie },
  { titulo: 'Localização na seleção', largura: 'curta', render: Localizacao },
];

export function Herbario() {
  return <LaviniCombobox label="Espécie observada" items={especies} name="especie"
    defaultQuery="ipe" placeholder="Buscar no herbário" data-abrir="click" />;
}

export function NovaEspecie() {
  const [items, setItems] = useState(especies);
  const [value, setValue] = useState('');
  return <LaviniCombobox items={items} label="Nome popular" value={value} defaultQuery="Quaresmeira"
    onChange={item => setValue(item?.value ?? '')} data-abrir="click"
    emptyMessage="Esta espécie ainda não está no herbário."
    onCreate={label => {
      const key = label.toLowerCase();
      setItems([...items, { value: key, label, description: 'Local a registrar' }]);
      setValue(key);
    }} />;
}

export function Localizacao() {
  return <LaviniCombobox label="Árvore para fotografar" items={especies} defaultValue="roxo"
    selectedDisplay="full" dropdownSizing="content" success helperText="Local registrado no mapa da escola." />;
}

export function Miniatura() {
  return <LaviniCombobox inline width="18rem" aria-label="Herbário" items={especies.slice(0, 2)} defaultQuery="ipê" />;
}
