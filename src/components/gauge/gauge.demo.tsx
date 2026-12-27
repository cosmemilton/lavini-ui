import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen } from 'lucide-react';
import { LaviniIcon } from '../icon';
import { LaviniGauge } from './gauge';

export const props: Prop[] = [
  { nome: 'value', tipo: 'number', obrigatoria: true, descricao: 'Leitura entre os limites da escala.' },
  { nome: 'min, max', tipo: 'number', padrao: '0, 100', descricao: 'Extremos da escala.' },
  { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível do indicador.' },
  { nome: 'size, thickness', tipo: 'number', descricao: 'Diâmetro e espessura em pixels.' },
  { nome: 'arc', tipo: 'number', padrao: '270', descricao: 'Abertura em graus. Use 360 para fechar o anel.' },
  { nome: 'startAngle', tipo: 'number', descricao: 'Ângulo de início em graus, no sentido horário a partir da direita.' },
  { nome: 'rounded', tipo: 'boolean', padrao: 'true', descricao: 'Arredonda as extremidades do arco.' },
  { nome: 'tone', tipo: 'LaviniGaugeTone', padrao: 'plum', descricao: 'Tom do indicador.' },
  { nome: 'color, trackColor', tipo: 'string', descricao: 'Cores CSS do progresso e da trilha.' },
  { nome: 'label, children', tipo: 'ReactNode', descricao: 'Legenda ou substituição completa do centro.' },
  { nome: 'showValue', tipo: 'boolean', padrao: 'true', descricao: 'Mostra o valor no centro.' },
  { nome: 'valueFormat', tipo: '(context: LaviniGaugeValueContext) => ReactNode', descricao: 'Recebe value, min, max e percent para compor a leitura.' },
  { nome: 'valueFontSize, minValueFontSize', tipo: 'number', descricao: 'Tamanhos inicial e mínimo do valor em pixels.' },
  { nome: 'autoFitValue', tipo: 'boolean', padrao: 'true', descricao: 'Reduz a fonte de leituras longas antes de aplicar reticências.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Meta de leitura', largura: 'curta', render: Meta },
  { titulo: 'Escala em litros', largura: 'curta', render: Cisterna },
  { titulo: 'Centro personalizado', largura: 'curta', render: Acervo },
];

export function Miniatura() {
  return <LaviniGauge value={73} size={180} label="da meta" aria-label="Meta do clube" />;
}

export function Meta() {
  return <LaviniGauge value={78} label="da meta anual" aria-label="Leitura do clube" />;
}

export function Cisterna() {
  return <LaviniGauge value={820} max={1200} tone="success" arc={360} startAngle={-90}
    label="na cisterna" aria-label="Água para a horta"
    valueFormat={({ value }) => value.toLocaleString('pt-BR') + ' L'} />;
}

export function Acervo() {
  return (
    <LaviniGauge value={18} max={24} arc={230} thickness={9} aria-label="Livros catalogados" aria-valuetext="18 de 24 livros">
      <LaviniIcon size={30}><BookOpen /></LaviniIcon>
      <strong>18 de 24 livros</strong>
    </LaviniGauge>
  );
}
