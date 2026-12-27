import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, Rows3, List } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniThemeToggle } from '../theme-toggle';
import { LaviniThemeProvider, useLaviniTheme } from './theme-provider';

export const props: Prop[] = [
  { nome: 'themeName / defaultThemeName', tipo: 'string', padrao: "'light'", descricao: 'Escolha controlada ou inicial. Aceita light, dark, system e paletas registradas. Com scoped, a inicial vem do tema em volta.' },
  { nome: 'density / defaultDensity', tipo: "'comfortable' | 'compact'", padrao: "'comfortable'", descricao: 'Altera altura dos controles, espaçamento e tamanho de texto.' },
  { nome: 'storageKey', tipo: 'string | false', padrao: "'lavini-theme'", descricao: 'Chave de persistência no navegador. Use false para desligar.' },
  { nome: 'customThemes', tipo: 'LaviniThemeConfig[] | LaviniThemeRegistry', descricao: 'Paletas com nome, rótulo, base e substituições de tokens --lavini-.' },
  { nome: 'scoped', tipo: 'boolean', padrao: 'false', descricao: 'Aplica atributos em uma div local em vez do documento, sem persistência por padrão.' },
  { nome: 'skin / chrome / defaultChrome', tipo: 'string', descricao: 'Nomes para estilização com data-lavini-skin e data-lavini-chrome. Chrome também pode ser salvo.' },
  { nome: 'onThemeChange / onDensityChange / onChromeChange', tipo: '(value: string) => void', descricao: 'Recebe escolhas feitas por useLaviniTheme.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Experimente a luz e o espaço entre os elementos', largura: 'media', render: Jornal },
  { titulo: 'Paleta do clube, apenas nesta seção', largura: 'curta', render: Clube },
];

function Capa({ mini = false }: { mini?: boolean }) {
  const { density, setDensity } = useLaviniTheme();
  const compact = density === 'compact';
  return (
    <article className="lavini-theme-provider-news" data-mini={mini || undefined}>
      <header>
        <BookOpen aria-hidden="true" strokeWidth={1.75} />
        <strong>Jornal da escola</strong>
        {!mini && (
          <LaviniButton variant="ghost" size="sm" icon={compact ? <Rows3 /> : <List />}
            onClick={() => setDensity(compact ? 'comfortable' : 'compact')}>
            {compact ? 'Confortável' : 'Compacto'}
          </LaviniButton>
        )}
        <LaviniThemeToggle presentation="compact" themes={['light', 'dark']} />
      </header>
      <div>
        <img src="/fotos/home-cat.webp" alt="Gato descansando ao sol" />
        <section>
          <span className="lavini-kicker">Ciências</span>
          <h3>Por que os gatos <em>ronronam?</em></h3>
          {!mini && <p>O que os miados e as vibrações nos contam sobre os felinos.</p>}
        </section>
      </div>
    </article>
  );
}

export function Jornal() {
  return <LaviniThemeProvider scoped><Capa /></LaviniThemeProvider>;
}

export function Clube() {
  return (
    <LaviniThemeProvider scoped defaultThemeName="clube" customThemes={{
      clube: { label: 'Clube', base: 'dark', tokens: { '--lavini-plum': 'var(--lavini-warning-ink)' } },
    }}>
      <div className="lavini-theme-provider-club">
        <span className="lavini-kicker">Clube de leitura</span>
        <LaviniThemeToggle presentation="compact" themes={['dark', 'clube']} />
      </div>
    </LaviniThemeProvider>
  );
}

export function Miniatura() {
  return <LaviniThemeProvider scoped><Capa mini /></LaviniThemeProvider>;
}