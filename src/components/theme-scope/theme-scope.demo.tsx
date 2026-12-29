import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniThemeScope } from './theme-scope';

export const props: Prop[] = [
  { nome: 'themeName', tipo: 'string', descricao: 'Paleta fixa, por exemplo light, dark ou system. Herda do provedor quando omitida.' },
  { nome: 'density', tipo: "'comfortable' | 'compact' | 'dense'", descricao: 'Densidade aplicada apenas aos descendentes.' },
  { nome: 'customThemes', tipo: 'LaviniCustomThemeInput', descricao: 'Paletas locais. Por padrão usa as registradas no provedor.' },
  { nome: 'skin / chrome', tipo: 'string', descricao: 'Identificadores visuais locais disponíveis nos atributos data-lavini-skin e data-lavini-chrome.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'O mesmo caderno em duas paletas', largura: 'media', render: Comparar },
  { titulo: 'Um respiro dentro do escopo compacto', largura: 'curta', render: Densidades },
];

function Caderno() {
  return (
    <>
      <img src="/fotos/home-notebook.webp" alt="" />
      <span className="lavini-kicker">Leitura</span>
      <h3>Diário de <em>campo</em></h3>
      <p>Descobertas no jardim da escola.</p>
      <LaviniButton variant="soft" icon={<BookOpen />} size="sm">Ler diário</LaviniButton>
    </>
  );
}

export function Comparar() {
  return (
    <div className="lavini-theme-scope-pair">
      <LaviniThemeScope themeName="light"><Caderno /></LaviniThemeScope>
      <LaviniThemeScope themeName="dark"><Caderno /></LaviniThemeScope>
    </div>
  );
}

export function Densidades() {
  return (
    <LaviniThemeScope density="compact" themeName="dark" className="lavini-theme-scope-sample">
      <LaviniButton icon={<BookOpen />} variant="secondary">Compacto</LaviniButton>
      <LaviniThemeScope density="comfortable" themeName="dark">
        <LaviniButton icon={<BookOpen />} variant="secondary">Confortável</LaviniButton>
      </LaviniThemeScope>
    </LaviniThemeScope>
  );
}

export function Miniatura() {
  return (
    <div className="lavini-theme-scope-pair" data-mini="">
      <LaviniThemeScope themeName="light"><Caderno /></LaviniThemeScope>
      <LaviniThemeScope themeName="dark"><Caderno /></LaviniThemeScope>
    </div>
  );
}