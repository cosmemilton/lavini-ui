import { useEffect, useState } from 'react';
import { Bookmark, Check, Download, Feather, Heart, Plus, Trash2 } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from './button';

export const props: Prop[] = [
  { nome: 'variant', tipo: "'primary' | 'secondary' | 'soft' | 'ghost'", padrao: "'primary'", descricao: 'Peso da ação.' },
  { nome: 'tone', tipo: 'LaviniButtonTone', padrao: "'default'", descricao: 'Tom semântico, inclusive danger para exclusão.' },
  { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura, letra e recuos.' },
  { nome: 'density', tipo: "'comfortable' | 'compact' | 'dense'", descricao: 'Densidade local. Herda do tema.' },
  { nome: 'shape', tipo: "'default' | 'pill' | 'square' | 'circle'", descricao: 'Default e square leem --lavini-radius-button.' },
  { nome: 'presentation', tipo: "'default' | 'icon' | 'arrow'", descricao: 'Conteúdo habitual, ícone avulso ou seta em círculo.' },
  { nome: 'icon / trailingIcon', tipo: 'ReactNode', descricao: 'Símbolos nas pontas da ação.' },
  { nome: 'iconOnly / arrow', tipo: 'boolean', descricao: 'Usa ícone sem texto visível ou coloca o símbolo final em um círculo.' },
  { nome: 'active', tipo: 'boolean', descricao: 'Marca uma ação alternável com aria-pressed.' },
  { nome: 'loading / loadingLabel', tipo: 'boolean / string', descricao: 'Desabilita o botão e anuncia o carregamento sem alterar a largura.' },
  { nome: 'fullWidth', tipo: 'boolean', descricao: 'Ocupa a linha toda.' },
  { nome: 'unstyled', tipo: 'boolean', descricao: 'Deixa o estilo a cargo da aplicação.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Ações do jornal', render: Jornal },
  { titulo: 'Guardar ou enviar', nota: 'Experimente os dois botões.', render: Guardar },
  { titulo: 'Tamanhos e densidade compacta', render: Tamanhos },
  { titulo: 'Edição em andamento', largura: 'curta', render: Estados },
];

export function Miniatura() {
  return <LaviniButton size="lg" arrow>Ler a edição</LaviniButton>;
}

export function Jornal() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <LaviniButton arrow>Publicar</LaviniButton>
      <LaviniButton variant="secondary" icon={<Feather />}>Editar texto</LaviniButton>
      <LaviniButton variant="soft" icon={<Download />}>Baixar</LaviniButton>
      <LaviniButton variant="ghost" tone="danger" icon={<Trash2 />}>Excluir</LaviniButton>
    </div>
  );
}

export function Guardar() {
  const [saved, setSaved] = useState(true);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 1800);
    return () => window.clearTimeout(timer);
  }, [loading]);
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <LaviniButton variant="secondary" icon={<Bookmark />} active={saved} onClick={() => setSaved(!saved)}>
        Guardar
      </LaviniButton>
      <LaviniButton variant="soft" icon={<Check />} loading={loading} loadingLabel="Enviando"
        onClick={() => setLoading(true)}>
        Enviar texto
      </LaviniButton>
    </div>
  );
}

export function Tamanhos() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <LaviniButton size="lg" arrow>Ler a edição</LaviniButton>
      <LaviniButton variant="secondary">Ver arquivo</LaviniButton>
      <LaviniButton variant="soft" size="sm" icon={<Heart />}>Curtir</LaviniButton>
      <LaviniButton variant="ghost" aria-label="Nova edição" density="compact" icon={<Plus />} iconOnly />
    </div>
  );
}

export function Estados() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <LaviniButton fullWidth loading loadingLabel="Publicando">Publicar edição</LaviniButton>
      <LaviniButton fullWidth disabled variant="secondary">Agendar publicação</LaviniButton>
    </div>
  );
}
