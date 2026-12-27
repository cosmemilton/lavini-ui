import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, FileText, GraduationCap, Leaf, Mail, MessageCircle, PencilLine, Sparkles } from 'lucide-react';
import { LaviniIconBadge } from './icon-badge';
import { LaviniText } from '../text';

export const props: Prop[] = [
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Símbolo central. Também pode ser passado como filho.' },
  { nome: 'shape', tipo: 'tile | circle | flower', padrao: 'tile', descricao: 'Silhueta do fundo.' },
  { nome: 'tone', tipo: 'default | primary | secondary | plum | neutral | success | warning | danger | info', padrao: 'default', descricao: 'Cor do símbolo e do fundo.' },
  { nome: 'size', tipo: 'xs | sm | md | lg', padrao: 'md', descricao: 'Tamanho do conjunto.' },
  { nome: 'count', tipo: 'number | string', descricao: 'Contador sobre a borda superior direita.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Categorias', render: Categorias },
  { titulo: 'Tons e tamanhos', render: Tons },
  { titulo: 'Contador de mensagens', render: Mensagens },
];

export function Miniatura() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <LaviniIconBadge size="lg" icon={<GraduationCap />} />
      <LaviniIconBadge size="lg" shape="circle" count={3} icon={<Mail />} />
      <LaviniIconBadge size="lg" shape="flower" icon={<BookOpen />} />
    </div>
  );
}

export function Categorias() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <LaviniIconBadge icon={<FileText />} title="Artigos" />
      <LaviniIconBadge shape="circle" icon={<PencilLine />} title="Rascunhos" />
      <LaviniIconBadge shape="flower" icon={<Sparkles />} title="Curiosidades" />
    </div>
  );
}

export function Tons() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <LaviniIconBadge size="xs" tone="info" icon={<BookOpen />} title="Leituras" />
      <LaviniIconBadge size="sm" tone="warning" shape="circle" icon={<PencilLine />} title="Em revisão" />
      <LaviniIconBadge tone="success" shape="flower" icon={<Leaf />} title="Herbário" />
      <LaviniIconBadge size="lg" tone="danger" icon={<Mail />} title="Urgente" />
    </div>
  );
}

export function Mensagens() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
      <LaviniIconBadge icon={<MessageCircle />} count={7} />
      <div>
        <LaviniText variant="title">Clube de leitura</LaviniText>
        <LaviniText variant="note">Novos comentários no mural</LaviniText>
      </div>
    </div>
  );
}
