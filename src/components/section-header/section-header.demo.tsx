import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { ArrowDown, ArrowUp, BookOpen, CalendarDays, ChevronRight, MapPin } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniCard } from '../card';
import { LaviniText } from '../text';
import { LaviniSectionHeader } from './section-header';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', descricao: 'Título da seção.' },
  { nome: 'headingLevel', tipo: '1 | 2 | 3 | 4 | 5 | 6', padrao: '2', descricao: 'Nível na hierarquia do documento.' },
  { nome: 'variant', tipo: 'kicker | title', descricao: 'Fio e versalete por padrão. Com ícone ou descrição, usa Cormorant.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Explica o recorte da seção.' },
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Ícone decorativo no azulejo.' },
  { nome: 'actions', tipo: 'ReactNode', descricao: 'Controles ao lado do título.' },
  { nome: 'padded, bordered', tipo: 'boolean', descricao: 'Recuo interno e fio inferior independentes.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Ritmo da composição.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Publicações recentes', largura: 'media', render: Publicacoes },
  { titulo: 'Título e descrição', largura: 'media', render: Encontros },
  { titulo: 'Dentro do caderno', largura: 'curta', render: Caderno },
];

export function Miniatura() {
  return (
    <div style={{ width: 280 }}>
      <LaviniSectionHeader title="Categorias" actions={<ChevronRight size={18} color="var(--lavini-plum)" />} />
      <LaviniSectionHeader style={{ marginTop: '1.4rem' }} icon={<BookOpen />} title="Clube de leitura"
        description="Contos e poemas do mês" />
    </div>
  );
}

export function Publicacoes() {
  const [todas, mostrar] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 'var(--lavini-gap)' }}>
      <LaviniSectionHeader title="Publicações recentes" actions={
        <LaviniButton size="sm" variant="ghost" aria-expanded={todas} onClick={() => mostrar(!todas)}
          trailingIcon={todas ? <ArrowUp /> : <ArrowDown />}>{todas ? 'Ver menos' : 'Ver todas'}</LaviniButton>
      } />
      <LaviniCard layout="horizontal" image="/fotos/home-cat.webp" badges={<LaviniBadge>Curiosidades</LaviniBadge>}
        title="Por que os gatos piscam devagar?" description="Os sinais de confiança de um gato." />
      {todas && <LaviniCard layout="horizontal" image="/fotos/home-notebook.webp" badges={<LaviniBadge>Leitura</LaviniBadge>}
        title="Poemas no intervalo" description="Versos escolhidos pela turma para o recreio." />}
    </div>
  );
}

export function Encontros() {
  const [local, revelar] = useState(false);
  return (
    <LaviniSectionHeader title={<>Roda de <em>poesia</em></>} icon={<CalendarDays />} bordered
      description={local ? 'Biblioteca da escola, sala de leitura ao lado do jardim.' : 'Sextas, das 15h às 16h.'}
      actions={<LaviniButton variant="ghost" size="sm" icon={<MapPin />} active={local}
        onClick={() => revelar(!local)}>{local ? 'Ver horário' : 'Ver local'}</LaviniButton>} />
  );
}

export function Caderno() {
  return (
    <LaviniCard bodyPadding={0}>
      <LaviniSectionHeader padded bordered title="Diário de campo" headingLevel={3} density="compact"
        variant="title" actions={<LaviniBadge count={7}>Notas</LaviniBadge>} />
      <LaviniText style={{ padding: '.95rem' }}>A primeira flor do ipê abriu antes do sinal.</LaviniText>
    </LaviniCard>
  );
}
