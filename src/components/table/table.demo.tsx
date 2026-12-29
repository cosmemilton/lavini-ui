import { LaviniReferenceTable } from './table';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniTable } from '.';

export const props: Prop[] = [
  { nome: 'LaviniReferenceTable.columns / rows', tipo: 'LaviniReferenceColumn[] / LaviniReferenceRow[]', descricao: 'Tabela de referência data-driven, com células rotuladas em telas estreitas.' },

  { nome: 'caption', tipo: 'ReactNode', descricao: 'Legenda antes do cabeçalho da tabela.' },
  { nome: 'label', tipo: 'string', descricao: 'Nome acessível da tabela e da região rolável.' },
  { nome: 'density', tipo: "'comfortable' | 'compact' | 'dense'", descricao: 'Ajusta o respiro entre registros.' },
  { nome: 'scrollable', tipo: 'boolean', padrao: 'false', descricao: 'Ativa rolagem local com foco de teclado.' },
  { nome: 'tableMinWidth', tipo: 'string | number', descricao: 'Largura mínima da tabela dentro da região.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Caderno de campo', largura: 'media', render: Caderno },
  { titulo: 'Leitura compacta', nota: 'Em telas pequenas, role a tabela para ver as últimas medições.', largura: 'media', render: Medicoes },
  { titulo: 'Tabela de referência responsiva', largura: 'media', render: Referencia },
];

export function Miniatura() {
  return (
    <LaviniTable density="compact" label="Herbário">
      <thead><tr><th scope="col">Planta</th><th scope="col">Coleta</th></tr></thead>
      <tbody>
        <tr><th scope="row">Jacarandá</th><td>12 de maio</td></tr>
        <tr><th scope="row">Ipê-rosa</th><td>18 de maio</td></tr>
        <tr><th scope="row">Flamboyant</th><td>23 de maio</td></tr>
      </tbody>
    </LaviniTable>
  );
}

export function Caderno() {
  return (
    <LaviniTable caption={<>Herbário do <em>pátio</em></>}>
      <thead>
        <tr><th scope="col">Planta</th><th scope="col">Coleta</th><th scope="col">Amostra</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Jacarandá</th><td>12 de maio</td><td><LaviniBadge>Flor</LaviniBadge></td></tr>
        <tr><th scope="row">Ipê-rosa</th><td>18 de maio</td><td><LaviniBadge tone="success">Folha</LaviniBadge></td></tr>
        <tr><th scope="row">Flamboyant</th><td>23 de maio</td><td><LaviniBadge tone="warning">Fruto</LaviniBadge></td></tr>
      </tbody>
    </LaviniTable>
  );
}

export function Medicoes() {
  return (
    <LaviniTable caption="Crescimento das mudas" density="compact" scrollable tableMinWidth="36rem">
      <thead>
        <tr>
          <th scope="col">Espécie</th><th scope="col">Luz</th>
          <th scope="col">7 dias</th><th scope="col">14 dias</th><th scope="col">21 dias</th>
        </tr>
      </thead>
      <tbody>
        <tr><th scope="row">Girassol</th><td>Sol pleno</td><td>6 cm</td><td>12 cm</td><td>19 cm</td></tr>
        <tr><th scope="row">Manjericão</th><td>Meia-sombra</td><td>2 cm</td><td>5 cm</td><td>8 cm</td></tr>
        <tr><th scope="row">Coentro</th><td>Sol pleno</td><td>3 cm</td><td>7 cm</td><td>11 cm</td></tr>
      </tbody>
    </LaviniTable>
  );
}


export function Referencia() {
  return <LaviniReferenceTable label="Campos" columns={[{key:'name',label:'Campo',rowHeader:true,width:'32%'},{key:'type',label:'Tipo',width:'28%'},{key:'desc',label:'Descrição'}]}
    rows={[{id:'name',cells:{name:'nome',type:'string',desc:'Nome de cadastro'}},{id:'age',cells:{name:'idade',type:'number',desc:'Idade informada'}}]} />;
}
