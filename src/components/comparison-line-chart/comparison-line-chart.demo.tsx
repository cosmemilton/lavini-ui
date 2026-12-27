import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniComparisonLineChart } from './comparison-line-chart';

export const props: Prop[] = [
  { nome: 'data', tipo: 'LaviniComparisonLineChartDataPoint[]', obrigatoria: true, descricao: 'id, label, description opcional, left e right. Use null quando faltar uma medição.' },
  { nome: 'leftAxis / rightAxis', tipo: 'LaviniComparisonLineChartAxis', obrigatoria: true, descricao: 'Painéis superior e inferior. Cada um aceita label, domain, area, tickFormat e valueFormat.' },
  { nome: 'title / description', tipo: 'ReactNode', descricao: 'Assunto e intervalo das séries.' },
  { nome: 'curve', tipo: "'linear' | 'smooth'", padrao: "'linear'", descricao: 'Interpolação entre observações consecutivas.' },
  { nome: 'height', tipo: 'number', padrao: '344', descricao: 'Altura dos dois painéis juntos em pixels.' },
  { nome: 'xLabels', tipo: "'compact' | 'responsive'", padrao: "'responsive'", descricao: 'Até quatro ou oito datas no eixo comum.' },
  { nome: 'legendPosition', tipo: "'header' | 'footer' | 'none'", padrao: "'header'", descricao: 'Posição das amostras de traço.' },
  { nome: 'accessibleTableLabel', tipo: 'ReactNode', descricao: 'Título da tabela com as duas séries.' },
  { nome: 'missingLabel', tipo: 'string', padrao: "'Sem medição'", descricao: 'Substitui dados ausentes no balão e na tabela.' },
  { nome: 'loading / empty / error', tipo: 'boolean', descricao: 'Estados e mensagens do LaviniChartFrame.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Um cursor para as duas escalas', largura: 'media', render: Horta,
    nota: 'Compare as medições do mesmo dia com o cursor ou as setas do teclado.' },
  { titulo: 'Intervalo sem medição e origem em zero', largura: 'media', render: Estacao },
];

const semana = [
  { id: 1, label: 'Seg', description: '2 de março', left: 12, right: 42 },
  { id: 2, label: 'Ter', description: '3 de março', left: 18, right: 68 },
  { id: 3, label: 'Qua', description: '4 de março', left: 6, right: 76 },
  { id: 4, label: 'Qui', description: '5 de março', left: 3, right: 51 },
  { id: 5, label: 'Sex', description: '6 de março', left: 10, right: 36 },
  { id: 6, label: 'Sáb', description: '7 de março', left: 16, right: 58 },
  { id: 7, label: 'Dom', description: '8 de março', left: 8, right: 72 },
];

export function Horta() {
  return (
    <LaviniComparisonLineChart title={<>Água na <em>horta</em></>} description="Medições de 2 a 8 de março"
      data={semana} data-abrir="hover" accessibleTableLabel="Medições diárias da horta"
      leftAxis={{ label: 'Chuva', area: true, valueFormat: n => n + ' mm', tickFormat: n => n + ' mm' }}
      rightAxis={{ label: 'Umidade', domain: [0, 100], valueFormat: n => n + '%', tickFormat: n => n + '%' }} />
  );
}

export function Estacao() {
  return (
    <LaviniComparisonLineChart title="Estação da escola" curve="smooth" xLabels="compact" legendPosition="footer"
      description="Na quarta, o termômetro ficou em manutenção."
      leftAxis={{ label: 'Variação térmica', valueFormat: n => n + ' °C', tickFormat: n => n + ' °C', domain: [-2, 2] }}
      rightAxis={{ label: 'Vento', valueFormat: n => n + ' km/h', tickFormat: n => n + ' km/h', area: true }}
      data={[
        { id: 'seg', label: 'Seg', left: 3, right: 10 },
        { id: 'ter', label: 'Ter', left: 1, right: 17 },
        { id: 'qua', label: 'Qua', left: null, right: 20 },
        { id: 'qui', label: 'Qui', left: -3, right: 12 },
        { id: 'sex', label: 'Sex', left: 2, right: 9 },
      ]} />
  );
}

export function Miniatura() {
  return <LaviniComparisonLineChart data={semana} height={120} showAccessibleTable={false}
    leftAxis={{ label: 'Chuva', area: true }} rightAxis={{ label: 'Umidade' }} />;
}
