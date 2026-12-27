import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniMetric, LaviniMetricGrid } from '.';

export const props: Prop[] = [
  { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Título visível e nome da região.' },
  { nome: 'columns', tipo: 'LaviniMetricGridColumns', padrao: '{ base: 1, sm: 2, xl: 4 }', descricao: 'Colunas por largura da folha, de base a xl. Cada valor ausente herda o anterior.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Um filho por indicador. LaviniMetric recebe label, value e detail opcional.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Balanço da edição', largura: 'cheia', render: Edicao },
  { titulo: 'Duas medidas lado a lado', largura: 'media', render: Horta },
];

export function Miniatura() {
  return (
    <LaviniMetricGrid label="Clube de leitura" columns={{ base: 2 }}>
      <LaviniMetric label="Livros" value="36" />
      <LaviniMetric label="Encontros" value="12" />
    </LaviniMetricGrid>
  );
}

export function Edicao() {
  return (
    <LaviniMetricGrid label="Jornal da escola">
      <LaviniMetric label="Leituras" value="1.284" detail="256 a mais que em abril" />
      <LaviniMetric label="Artigos" value="24" detail="Em seis editorias" />
      <LaviniMetric label="Entrevistas" value="8" detail="Com antigos alunos" />
      <LaviniMetric label="Assinaturas" value="172" detail="32 novas em maio" />
    </LaviniMetricGrid>
  );
}

export function Horta() {
  return (
    <LaviniMetricGrid label="Colheita de junho" columns={{ base: 2 }}>
      <LaviniMetric label="Tomate" value={<>12 <em>kg</em></>} />
      <LaviniMetric label="Manjericão" value={<>350 <em>g</em></>} />
    </LaviniMetricGrid>
  );
}
