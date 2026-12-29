import { useState } from 'react';
import { BookOpen, Leaf, Newspaper, Telescope } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniSelect } from './select';

export const props: Prop[] = [
  { nome: 'options', tipo: 'LaviniSelectOption[]', obrigatoria: true, descricao: 'Cada opção tem value, label e, se quiser, icon, description e disabled.' },
  { nome: 'value / defaultValue', tipo: 'string', descricao: 'Chave controlada ou inicial. A string vazia representa nenhuma escolha.' },
  { nome: 'onChange', tipo: '(value: string) => void', descricao: 'Recebe a nova chave, inclusive ao limpar.' },
  { nome: 'clearable / clearLabel / onClear', tipo: 'boolean / string / () => void', descricao: 'Mostra e nomeia o botão de limpar e notifica o uso.' },
  { nome: 'label / placeholder / helperText', tipo: 'ReactNode / string / ReactNode', descricao: 'Rótulo, convite à escolha e instrução.' },
  { nome: 'name / form', tipo: 'string', descricao: 'Envia a chave no formulário indicado.' },
  { nome: 'success / required / disabled', tipo: 'boolean', descricao: 'Confirma, exige ou bloqueia a escolha.' },
  { nome: 'error', tipo: 'ReactNode', descricao: 'Mensagem associada ao campo inválido.' },
  { nome: 'showOptionIcons', tipo: 'boolean', padrao: 'true', descricao: 'Mostra os ícones enviados nas opções.' },
  { nome: 'renderSelected', tipo: '(option: LaviniSelectOption) => string', descricao: 'Formata o valor exibido no gatilho.' },
  { nome: 'startIcon / endIcon / startButton / endButton', tipo: 'ReactNode', descricao: 'Adornos ou ações antes e depois do valor.' },
  { nome: 'width / density', tipo: "string | number / 'comfortable' | 'compact' | 'dense'", descricao: 'Largura do campo e densidade local.' },
  { nome: 'inline / loading', tipo: 'boolean', descricao: 'Mantém a lista no fluxo ou sinaliza que as opções estão chegando.' },
];

const projetos = [
  { value: 'jornal', label: 'Jornal da escola', description: 'Reportagens e entrevistas', icon: <Newspaper /> },
  { value: 'horta', label: 'Horta coletiva', description: 'Do plantio à colheita', icon: <Leaf /> },
  { value: 'clube', label: 'Clube de leitura', description: 'Contos, poemas e resenhas', icon: <BookOpen /> },
  { value: 'feira', label: 'Feira de ciências', description: 'Inscrições encerradas', icon: <Telescope />, disabled: true },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Escolha de projeto', nota: 'Digite as primeiras letras ou navegue com as setas. Enter confirma.', largura: 'curta', render: Projeto },
  { titulo: 'Validação da inscrição', largura: 'curta', render: Inscricao },
  { titulo: 'Projeto definido pela turma', largura: 'curta', render: Turma },
];

export function Projeto() {
  return <LaviniSelect label="Projeto da turma" name="projeto" options={projetos} defaultValue="horta"
    placeholder="Escolha um projeto" clearable data-abrir="click" />;
}

export function Inscricao() {
  const [value, setValue] = useState('');
  return <LaviniSelect label="Oficina" required options={projetos} showOptionIcons={false}
    placeholder="Escolha sua oficina" value={value} onChange={setValue} clearable
    error={!value && 'Escolha uma oficina para continuar.'}
    success={Boolean(value)} helperText="Há vagas nesta oficina." />;
}

export function Turma() {
  return <LaviniSelect label="Atividade de sexta" options={projetos} defaultValue="clube"
    renderSelected={option => option.label + ' · 14h'} disabled density="compact" />;
}

export function Miniatura() {
  return <LaviniSelect inline width="18rem" aria-label="Projeto" defaultValue="horta"
    options={projetos.slice(0, 2).map(({ value, label, icon }) => ({ value, label, icon }))} />;
}
