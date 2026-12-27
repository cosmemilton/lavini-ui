import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, CodeXml, PanelRight } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniCodeBlock } from '../code-block';
import { LaviniInput } from '../input';
import { LaviniInspector, LaviniInspectorSection } from '../inspector';
import { LaviniText } from '../text';
import { LaviniWorkbench } from './workbench';

export const props: Prop[] = [
  { nome: 'header, toolbar', tipo: 'ReactNode', descricao: 'Identificação e ferramentas da bancada.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Prévia, área de edição ou código.' },
  { nome: 'inspector', tipo: 'ReactNode', descricao: 'Ferramentas laterais que empilham no celular.' },
  { nome: 'inspectorOpen', tipo: 'boolean', padrao: 'true', descricao: 'Mostra o painel sem reiniciar os controles.' },
  { nome: 'inspectorWidth', tipo: 'string | number', padrao: '20rem', descricao: 'Largura desejada do painel.' },
  { nome: 'inspectorSticky', tipo: 'boolean', padrao: 'false', descricao: 'Mantém o painel à vista em telas largas.' },
  { nome: 'inspectorOffset', tipo: 'string | number', padrao: '1rem', descricao: 'Distância do topo ao fixar.' },
  { nome: 'inspectorMaxHeight', tipo: 'string | number', descricao: 'Altura máxima das ferramentas.' },
  { nome: 'height', tipo: 'string | number', descricao: 'Delimita a bancada com rolagem interna.' },
  { nome: 'footer', tipo: 'ReactNode', descricao: 'Rodapé abaixo da prévia e das ferramentas.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Oficina de escrita', largura: 'cheia', render: Oficina, nota: 'Edite o título e recolha as propriedades. A prévia acompanha a edição.' },
  { titulo: 'Revisão do código', largura: 'media', render: Codigo, nota: 'Alterne entre a página pronta e a marcação que a gera.' },
];

export function Miniatura() {
  return <LaviniWorkbench header="Caderno de campo" toolbar={<BookOpen size={19} aria-hidden="true" />}>
    <div className="lavini-kicker">Herbário</div>
    <div style={{ font: 'var(--lavini-display-md)', marginTop: '.5rem' }}>Ipê do <em style={{ color: 'var(--lavini-emphasis)' }}>pátio</em></div>
  </LaviniWorkbench>;
}

export function Oficina() {
  const [open, setOpen] = useState(true);
  const [title, setTitle] = useState('Depois da chuva');
  const [section, setSection] = useState('Crônicas');
  return <LaviniWorkbench header={<><BookOpen size={19} aria-hidden="true" /> Jornal da escola</>}
    toolbar={<LaviniButton variant="soft" size="sm" icon={<PanelRight />} aria-expanded={open}
      onClick={() => setOpen(!open)}>Propriedades</LaviniButton>}
    inspectorOpen={open} inspectorSticky inspector={<LaviniInspector title="Propriedades">
      <LaviniInspectorSection title="Publicação">
        <LaviniInput label="Seção" layout="inline" value={section} onChange={e => setSection(e.target.value)} reserveMessage={false} />
        <LaviniInput label="Título" layout="inline" value={title} onChange={e => setTitle(e.target.value)} reserveMessage={false} />
      </LaviniInspectorSection>
    </LaviniInspector>} footer="Edição de junho · Página 3">
    <div className="lavini-kicker">{section}</div>
    <h2 style={{ font: 'var(--lavini-display-lg)', margin: '.5em 0', letterSpacing: '-.03em' }}>{title}</h2>
    <div style={{ maxWidth: '58ch', color: 'var(--lavini-ink-soft)' }}>As primeiras gotas bateram na janela da sala. Quando o sinal tocou, o pátio inteiro cheirava a terra molhada.</div>
  </LaviniWorkbench>;
}

const capa = `<article>
  <img src="caderno.webp" alt="Caderno lilás">
  <h1>Diário da <em>horta</em></h1>
  <p>O manjericão brotou cedo.</p>
</article>`;

export function Codigo() {
  const [source, setSource] = useState(false);
  return <LaviniWorkbench header="Capa" footer="Edição de junho · Página 1" toolbar={<LaviniButton size="sm" variant="secondary"
    icon={<CodeXml />} active={source} onClick={() => setSource(!source)}>Código</LaviniButton>}>
    {source ? <LaviniCodeBlock language="html" filename="capa.html" code={capa} />
      : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(13rem, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
        <img src="/fotos/home-notebook.webp" alt="Caderno lilás com uma caneta"
          style={{ width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', borderRadius: 'var(--lavini-radius-photo)' }} />
        <div>
          <LaviniText variant="kicker">Herbário</LaviniText>
          <LaviniText as="h2" variant="title" size="lg" style={{ margin: '.5rem 0' }}>Diário da <em>horta</em></LaviniText>
          <LaviniText tone="soft">O manjericão brotou cedo. A salsa ainda não deu sinal, e o alecrim pede mais sol.</LaviniText>
        </div>
      </div>}
  </LaviniWorkbench>;
}
