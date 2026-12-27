import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen } from 'lucide-react';
import { LaviniAvatar, LaviniAvatarGroup } from './avatar';

export const props: Prop[] = [
  { nome: 'src', tipo: 'string', descricao: 'Endereço do retrato.' },
  { nome: 'alt', tipo: 'string', descricao: 'Nome acessível e origem das iniciais.' },
  { nome: 'fallback', tipo: 'ReactNode', descricao: 'Substitui as iniciais se a foto faltar.' },
  { nome: 'size', tipo: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", padrao: "'md'", descricao: 'Diâmetro individual ou de todo o grupo.' },
  { nome: 'presence', tipo: "'online' | 'away' | 'busy' | 'offline'", descricao: 'Disponibilidade do perfil.' },
  { nome: 'presenceLabel', tipo: 'string', descricao: 'Tradução da disponibilidade.' },
  { nome: 'max', tipo: 'number', padrao: '4', descricao: 'Limite de retratos visíveis em LaviniAvatarGroup.' },
  { nome: 'total', tipo: 'number', descricao: 'Total no grupo, inclusive perfis que ainda não chegaram.' },
  { nome: 'moreLabel', tipo: '(count: number) => string', descricao: 'Nome acessível do contador.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Equipe do jornal', largura: 'curta', render: Equipe },
  { titulo: 'Presença', nota: 'Disponível, ausente, ocupado e desconectado.', largura: 'curta', render: Presenca },
  { titulo: 'Do comentário ao perfil', largura: 'curta', render: Tamanhos },
];

export function Miniatura() {
  return (
    <LaviniAvatarGroup size="lg" total={8} aria-label="Equipe da biblioteca">
      <LaviniAvatar alt="Amora" presence="online" src="/fotos/home-cat.webp" />
      <LaviniAvatar alt="Lia Sá" />
      <LaviniAvatar alt="Clube de leitura" src="/fotos/login-study.webp" />
    </LaviniAvatarGroup>
  );
}

export function Equipe() {
  return (
    <LaviniAvatarGroup size="lg" total={9} aria-label="Equipe do jornal">
      <LaviniAvatar src="/fotos/home-cat.webp" alt="Amora" />
      <LaviniAvatar alt="Dora Lima" />
      <LaviniAvatar src="/fotos/login-study.webp" alt="Clube de leitura" />
      <LaviniAvatar alt="Lia Sá" />
    </LaviniAvatarGroup>
  );
}

export function Presenca() {
  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <LaviniAvatar size="lg" src="/fotos/home-cat.webp" alt="Amora" presence="online" />
      <LaviniAvatar size="lg" alt="Dora Lima" presence="away" />
      <LaviniAvatar size="lg" alt="Lia Sá" presence="busy" />
      <LaviniAvatar size="lg" alt="Clube de leitura" fallback={<BookOpen />} presence="offline" />
    </div>
  );
}

export function Tamanhos() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '.7rem', flexWrap: 'wrap' }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => (
        <LaviniAvatar key={size} alt="Dora Lima" size={size} />
      ))}
    </div>
  );
}
