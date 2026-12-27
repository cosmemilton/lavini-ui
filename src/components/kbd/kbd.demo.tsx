import { ArrowBigUp, CornerDownLeft } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniKbd, LaviniKbdCombo } from './kbd';

export const props: Prop[] = [
  { nome: 'children', tipo: 'ReactNode', descricao: 'Letra, nome ou ícone da tecla.' },
  { nome: 'asChild', tipo: 'boolean', padrao: 'false', descricao: 'Aplica o relevo ao elemento filho.' },
  { nome: 'keys', tipo: 'ReactNode[]', descricao: 'Teclas simultâneas de LaviniKbdCombo, na ordem de leitura.' },
  { nome: 'plusLabel', tipo: 'string', padrao: "'mais'", descricao: 'Separador anunciado pelo leitor de tela.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Teclas no texto', largura: 'curta', render: Leitura },
  { titulo: 'Combinações do editor', largura: 'curta', render: Atalhos },
  { titulo: 'Rótulo abreviado', largura: 'curta', render: Abreviacao },
];

export function Miniatura() {
  return <LaviniKbdCombo keys={['Ctrl', 'Shift', 'P']} style={{ fontSize: '1.12rem' }} />;
}

export function Leitura() {
  return <span>Use <LaviniKbd>/</LaviniKbd> para buscar e <LaviniKbd>Esc</LaviniKbd> para sair.</span>;
}

export function Atalhos() {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        Salvar rascunho <LaviniKbdCombo keys={['Ctrl', 'S']} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        Publicar <LaviniKbdCombo keys={['Ctrl', <ArrowBigUp aria-label="Shift" />, <CornerDownLeft aria-label="Enter" />]} />
      </div>
    </div>
  );
}

export function Abreviacao() {
  return <span>Para apagar a nota, pressione <LaviniKbd asChild><abbr title="Delete">Del</abbr></LaviniKbd>.</span>;
}
