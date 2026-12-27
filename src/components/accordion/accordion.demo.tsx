import { useState } from 'react';
import { BookOpen, CalendarDays, MapPin } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniAccordion } from './accordion';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniAccordionItem[]', obrigatoria: true, descricao: 'Cada seção tem id, title e content. Informe icon para trocar o número por um azulejo ou disabled para desativá-la.' },
  { nome: 'defaultOpen', tipo: 'string', descricao: 'Identificador da seção que começa aberta.' },
  { nome: 'open', tipo: 'string', descricao: 'Seção aberta em modo controlado. Uma string vazia fecha todas.' },
  { nome: 'onOpenChange', tipo: '(id: string) => void', descricao: 'Recebe o identificador escolhido ou uma string vazia ao fechar.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Caderno do herbário', nota: 'Abra uma seção por vez. Use as setas para percorrer os títulos.', largura: 'media', render: Herbario },
  { titulo: 'Com ícones e estado controlado', largura: 'media', render: Clube },
];

export function Miniatura() {
  return (
    <LaviniAccordion defaultOpen="folhas" style={{ maxWidth: 286 }} items={[
      { id: 'folhas', title: 'O que coletar?', content: 'Folhas caídas no pátio.' },
      { id: 'papel', title: 'Como guardar?', content: 'Entre folhas de papel.' },
    ]} />
  );
}

export function Herbario() {
  return (
    <LaviniAccordion defaultOpen="coleta" items={[
      { id: 'coleta', title: 'O que podemos coletar?', content: 'Procure folhas e flores caídas no pátio. Anote a data e o lugar de cada achado no caderno de campo.' },
      { id: 'secagem', title: 'Como preparar as amostras?', content: 'Coloque cada folha entre duas páginas de jornal e deixe sob uma pilha de livros.' },
      { id: 'etiqueta', title: 'O que escrever na etiqueta?', content: 'Registre o nome da planta, a turma, o local e a data da coleta.' },
    ]} />
  );
}

export function Clube() {
  const [aberta, escolher] = useState('local');
  return (
    <LaviniAccordion open={aberta} onOpenChange={escolher} items={[
      { id: 'dia', icon: <CalendarDays />, title: 'Próximo encontro', content: 'Sexta-feira, às dez da manhã.' },
      { id: 'local', icon: <MapPin />, title: 'Ponto de encontro', content: 'A roda começa na biblioteca. Se fizer sol, seguimos para a sombra do ipê.' },
      { id: 'obra', icon: <BookOpen />, title: 'Leitura em votação', disabled: true, content: 'A turma ainda está escolhendo o próximo livro.' },
    ]} />
  );
}
