import { useId } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniField } from '../field';
import { LaviniDisclosure } from '../disclosure';
import { LaviniInput } from '../input';
import { LaviniInspector, LaviniInspectorSection } from './inspector';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', descricao: 'Título do inspetor.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Contexto do elemento em edição.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Combine LaviniInspectorSection e campos com layout inline.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', padrao: 'herda; compact sem provedor', descricao: 'Espaço entre propriedades e altura dos controles.' },
  { nome: 'height', tipo: 'string | number', descricao: 'Altura do painel. Só a área de edição rola.' },
  { nome: 'footer', tipo: 'ReactNode', descricao: 'Rodapé persistente com ações ou informações.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Propriedades da edição', largura: 'curta', render: Edicao },
  { titulo: 'Seções recolhíveis', largura: 'curta', render: Catalogacao },
];

export function Miniatura() {
  return <LaviniInspector>
    <LaviniInspectorSection title="Imagem">
      <LaviniInput layout="inline" label="Largura" defaultValue="240 px" reserveMessage={false} />
      <LaviniInput layout="inline" label="Altura" defaultValue="160 px" reserveMessage={false} />
    </LaviniInspectorSection>
  </LaviniInspector>;
}

export function Edicao() {
  const id = useId();
  return <form>
    <LaviniInspector title="Jornal da escola" description="Capa da edição de junho"
      footer={<LaviniButton type="reset" variant="ghost" size="sm">Restaurar padrões</LaviniButton>}>
      <LaviniInspectorSection title="Texto">
        <LaviniInput layout="inline" label="Título" defaultValue="O pátio em flor" reserveMessage={false} />
        <LaviniField control="native" layout="inline" label="Fonte" reserveMessage={false}>
          <select id={id}><option>Cormorant</option><option>Manrope</option></select>
        </LaviniField>
      </LaviniInspectorSection>
      <LaviniInspectorSection title="Margens">
        <LaviniInput layout="inline" label="Superior" type="number" min={0} defaultValue={32} reserveMessage={false} />
        <LaviniInput layout="inline" label="Lateral" type="number" min={0} defaultValue={24} reserveMessage={false} />
      </LaviniInspectorSection>
    </LaviniInspector>
  </form>;
}

export function Catalogacao() {
  return <LaviniInspector title="Ficha da espécie" height="20rem" density="comfortable">
    <LaviniDisclosure title="Identificação" defaultOpen>
      <LaviniInput label="Nome popular" defaultValue="Jacarandá" reserveMessage={false} />
    </LaviniDisclosure>
    <LaviniDisclosure title="Origem">
      <LaviniInput label="Local da coleta" defaultValue="Pátio" reserveMessage={false} />
    </LaviniDisclosure>
  </LaviniInspector>;
}
