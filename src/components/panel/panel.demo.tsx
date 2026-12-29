import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, CalendarDays, Check, Clock3, Headphones, Leaf, MapPin, Plus, Users } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniText } from '../text';
import { LaviniPanel } from './panel';

export const props: Prop[] = [
  { nome: 'title', tipo: 'string', descricao: 'Título obrigatório e nome da região. aria-labelledby indica um título externo.' },
  { nome: 'headingLevel', tipo: '1 | 2 | 3 | 4 | 5 | 6', padrao: '2', descricao: 'Nível do título no documento.' },
  { nome: 'description, icon, actions', tipo: 'ReactNode', descricao: 'Descrição, ícone do azulejo e controles do cabeçalho.' },
  { nome: 'footer, aside', tipo: 'ReactNode', descricao: 'Rodapé na base do painel e complemento lateral do corpo.' },
  { nome: 'cover, coverHeight', tipo: 'ReactNode, string | number', descricao: 'Capa e sua altura em CSS ou pixels.' },
  { nome: 'padding, bodyPadding', tipo: 'LaviniSpace', descricao: 'Recuo geral (lg) e ajuste independente do corpo.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Ritmo do painel.' },
  { nome: 'variant', tipo: 'surface | soft | outline | ghost | solid | gradient', padrao: 'surface', descricao: 'Superfície de LaviniCard.' },
  { nome: 'tone, pattern', tipo: 'LaviniCardTone, CardPattern', descricao: 'Cor e textura da superfície.' },
  { nome: 'accent', tipo: 'none | top | left', padrao: 'none', descricao: 'Fio curto no topo, ao centro ou à esquerda.' },
  { nome: 'elevated, interactive', tipo: 'boolean', descricao: 'Sombra e realce ao interagir com um controle do painel.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Encontro do clube', largura: 'media', render: Clube },
  { titulo: 'Rodapés alinhados na grade', largura: 'cheia', render: Plantao },
  { titulo: 'Capa e textura', largura: 'curta', render: Herbarium },
];

export function Miniatura() {
  return (
    <div style={{ width: 282 }}>
      <LaviniPanel title="Clube de leitura" icon={<BookOpen />} density="compact"
        padding="md" footer="Sexta, às 15h  ·  Biblioteca">
        <LaviniText variant="note">Uma roda de contos e poemas.</LaviniText>
      </LaviniPanel>
    </div>
  );
}

export function Clube() {
  const [inscrito, participar] = useState(false);
  return (
    <LaviniPanel title="Clube de leitura" icon={<BookOpen />} description="Encontro de maio"
      actions={<LaviniButton variant="secondary" size="sm" icon={inscrito ? <Check /> : <Plus />} active={inscrito}
        onClick={() => participar(!inscrito)}>{inscrito ? 'Na lista' : 'Participar'}</LaviniButton>}
      aside={<img alt="" className="lavini-panel-example-photo" src="/fotos/login-study.webp" />}
      footer={<div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--lavini-gap)', justifyContent: 'space-between' }}>
        <span><CalendarDays size={17} style={{ verticalAlign: '-.24em' }} /> Sexta, 16 de maio · 15h</span>
        <span><MapPin size={17} style={{ verticalAlign: '-.24em' }} /> Biblioteca</span>
      </div>}>
      <LaviniText variant="title" as="h3" size="lg">Poemas à <em>janela</em></LaviniText>
      <LaviniText tone="soft" style={{ marginTop: '.65rem' }}>Escolha um poema curto e traga uma lembrança que ele desperta em você.</LaviniText>
    </LaviniPanel>
  );
}

export function Plantao() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 19rem), 1fr))', gap: '1.5rem' }}>
      <LaviniPanel title="Suporte ao jornal" icon={<Headphones />} actions={<LaviniBadge count={2}>Na fila</LaviniBadge>}
        footer={<><Clock3 size={16} style={{ verticalAlign: '-.2em' }} /> Primeira resposta em 8 minutos</>}>
        <LaviniText>Como inserir a foto de capa?</LaviniText>
        <LaviniText style={{ marginTop: '.8rem' }}>Posso corrigir a legenda de uma matéria publicada?</LaviniText>
      </LaviniPanel>
      <LaviniPanel title="Equipe de plantão" icon={<Users />} footer="Próximo turno às 14h">
        <LaviniText>Dois editores atendem até o meio-dia.</LaviniText>
      </LaviniPanel>
    </div>
  );
}

export function Herbarium() {
  return (
    <LaviniPanel title="Caderno de campo" icon={<Leaf />} headingLevel={3}
      variant="gradient" pattern="orbits" cover={<img alt="" src="/fotos/home-notebook.webp" />}
      coverHeight={132} bodyPadding="lg">
      Cada dupla vai registrar uma espécie e desenhar a forma de suas folhas.
    </LaviniPanel>
  );
}
