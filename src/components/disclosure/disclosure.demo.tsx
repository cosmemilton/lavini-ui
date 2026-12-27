import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniInput } from '../input';
import { LaviniDisclosure } from './disclosure';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título sempre visível no resumo.' },
  { nome: 'meta', tipo: 'ReactNode', descricao: 'Dado curto à direita.' },
  { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Começa expandido.' },
  { nome: 'open', tipo: 'boolean', descricao: 'Estado de abertura. Observe onToggle para acompanhá-lo.' },
  { nome: 'summaryProps', tipo: "ComponentProps<'summary'>", descricao: 'Atributos nativos do resumo.' },
  { nome: 'density', tipo: 'compact | comfortable', descricao: 'Ajusta o recuo e o tamanho do círculo.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Diário da horta', render: Diario, largura: 'media' },
  { titulo: 'Edição compacta', render: Ficha, largura: 'curta', nota: 'Edite o campo e recolha a seção. O valor é preservado.' },
];

export function Miniatura() {
  return <LaviniDisclosure title="Germinação" meta="7 dias" defaultOpen>
    Duas folhas despontaram entre os grãos de terra.
  </LaviniDisclosure>;
}

export function Diario() {
  return <div>
    <LaviniDisclosure title="Preparo do solo" meta="12 de maio" defaultOpen>
      Misturamos folhas secas e composto à terra dos canteiros. A cobertura de palha manteve a umidade até a rega seguinte.
    </LaviniDisclosure>
    <LaviniDisclosure title="Plantio do feijão" meta="15 de maio">
      Plantamos três sementes por cova, com um palmo entre elas.
    </LaviniDisclosure>
    <LaviniDisclosure title="Primeiros brotos" meta="22 de maio">
      Os brotos mais altos apareceram perto da cerca.
    </LaviniDisclosure>
  </div>;
}

export function Ficha() {
  return <LaviniDisclosure density="compact" title="Herbário" meta={<LaviniBadge>1 campo</LaviniBadge>} defaultOpen>
    <LaviniInput label="Nome popular" defaultValue="Ipê-roxo" reserveMessage={false} />
  </LaviniDisclosure>;
}
