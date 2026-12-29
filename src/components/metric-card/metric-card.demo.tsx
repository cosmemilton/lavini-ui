import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, Sprout } from 'lucide-react';
import { LaviniMetricGrid } from '../metric-grid';
import { LaviniMetricCard } from './metric-card';

export const props: Prop[] = [
  { nome: 'title, value', tipo: 'ReactNode', obrigatoria: true, descricao: 'Identificação e valor do indicador.' },
  { nome: 'unit', tipo: 'ReactNode', descricao: 'Unidade junto ao valor.' },
  { nome: 'trend', tipo: 'LaviniMetricTrend', descricao: 'Variação com value numérico, label do período e formattedValue opcional.' },
  { nome: 'series', tipo: 'LaviniMetricPoint[]', descricao: 'Pontos do minigráfico com label, value e formattedValue opcional.' },
  { nome: 'seriesLabel, periodLabel, valueLabel', tipo: 'string', descricao: 'Título e cabeçalhos da tabela acessível do minigráfico.' },
  { nome: 'variant', tipo: 'surface | soft | solid | gradient', padrao: 'surface', descricao: 'Tratamento da folha.' },
  { nome: 'tone', tipo: 'LaviniCardTone', padrao: 'default', descricao: 'Tom da etiqueta ou da superfície profunda.' },
  { nome: 'accent', tipo: 'left | top | none', padrao: 'left', descricao: 'Posição do fio do título.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Escala do número e dos recuos.' },
  { nome: 'icon, meta, description, footer', tipo: 'ReactNode', descricao: 'Ícone, complemento, descrição e rodapé.' },
  { nome: 'interactive', tipo: 'boolean', descricao: 'Realça a superfície ao passar o ponteiro ou focar uma ação interna.' },
  { nome: 'loading, loadingLabel', tipo: 'boolean, string', descricao: 'Substitui o valor por uma mensagem de carregamento.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Histórico de empréstimos', largura: 'curta', render: Emprestimos },
  { titulo: 'Destaque do herbário', largura: 'curta', render: Herbario },
  { titulo: 'Variações no mesmo período', largura: 'media', render: Jornal },
  { titulo: 'Aguardando a contagem', largura: 'curta', render: Contagem },
];

const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'];
const historico = [82, 104, 96, 130, 119, 132, 148].map((value, i) => ({ label: meses[i], value }));

export function Miniatura() {
  return <LaviniMetricCard title="Empréstimos" value={148} density="compact" style={{ width: 284 }}
    trend={{ value: 12, label: 'sobre junho' }} series={historico} />;
}

export function Emprestimos() {
  return <LaviniMetricCard title="Empréstimos" value={148} unit="livros" icon={<BookOpen />}
    seriesLabel="Empréstimos por mês" series={historico} trend={{ value: 12, label: 'em relação a junho' }} />;
}

export function Herbario() {
  return <LaviniMetricCard title="Herbário" value={64} unit="espécies" variant="gradient" icon={<Sprout />}
    trend={{ value: 8, formattedValue: '+8 espécies', label: 'desde o último trimestre' }}
    description="Coletas nos jardins da escola e nas trilhas do bairro." />;
}

export function Jornal() {
  return (
    <LaviniMetricGrid label="Jornal de abril" columns={{ base: 1, sm: 2 }}>
      <LaviniMetricCard title="Revisão" value="84%" density="compact" bodyPadding={0}
        trend={{ value: -3, formattedValue: '−3 p.p.', label: 'sobre março' }} />
      <LaviniMetricCard title="Edições" value={4} density="compact" bodyPadding={0}
        trend={{ value: 0, formattedValue: 'Estável', label: 'desde março' }} />
    </LaviniMetricGrid>
  );
}

export function Contagem() {
  return <LaviniMetricCard title="Visitas à feira" value={0} variant="soft" loading loadingLabel="Somando as turmas" />;
}
