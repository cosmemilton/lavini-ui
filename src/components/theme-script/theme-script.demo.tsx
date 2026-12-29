import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { Blossom, Bud } from '../../internal/blossom';
import { LaviniThemeScope } from '../theme-scope';
import { SkyIcon } from '../theme-toggle/sky';
import { laviniGetThemeScript } from './theme-script';

export const props: Prop[] = [
  { nome: 'nonce', tipo: 'string', descricao: 'Valor definido pela política CSP da página para autorizar o script.' },
  { nome: 'defaultThemeName', tipo: 'string', padrao: "'light'", descricao: 'Paleta quando ainda não há uma escolha salva.' },
  { nome: 'defaultDensity', tipo: "'comfortable' | 'compact' | 'dense'", padrao: "'comfortable'", descricao: 'Densidade inicial.' },
  { nome: 'storageKey', tipo: 'string | false', padrao: "'lavini-theme'", descricao: 'A mesma chave do provedor, ou false para ignorar o armazenamento.' },
  { nome: 'customThemes', tipo: 'LaviniCustomThemeInput', descricao: 'Registro de paletas do provedor, inclusive tokens personalizados.' },
  { nome: 'skin / defaultChrome', tipo: 'string', descricao: 'Identificadores visuais usados no provedor.' },
];

const layout = `import type { ReactNode } from 'react';
import { LaviniThemeProvider, LaviniThemeScript } from 'lavini-ui/theme';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <LaviniThemeScript defaultThemeName="dark" />
      </head>
      <body>
        <LaviniThemeProvider defaultThemeName="dark">{children}</LaviniThemeProvider>
      </body>
    </html>
  );
}`;

const comNonce = `import type { ReactNode } from 'react';
import { LaviniThemeProvider, LaviniThemeScript } from 'lavini-ui/theme';

const opcoes = { defaultThemeName: 'dark', storageKey: false } as const;

export function Layout({ nonce, children }: { nonce: string; children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <LaviniThemeScript {...opcoes} nonce={nonce} />
      </head>
      <body>
        <LaviniThemeProvider {...opcoes}>{children}</LaviniThemeProvider>
      </body>
    </html>
  );
}`;

export const exemplos: Exemplo[] = [
  { titulo: 'Antes da primeira pintura', nota: 'O script real roda em um documento isolado.', largura: 'media', render: Carregamento, codigo: layout },
  { titulo: 'No head, com os mesmos padrões do provedor', largura: 'media', render: Codigo, codigo: comNonce },
];

function Linha({ mini = false }: { mini?: boolean }) {
  const [mode, setMode] = useState<'light' | 'dark'>();
  const script = laviniGetThemeScript({ defaultThemeName: 'dark', storageKey: false });
  return (
    <div className="lavini-theme-script" data-mini={mini || undefined}>
      <iframe hidden title="Inicialização isolada" srcDoc={`<!doctype html><script>${script}</script>`}
        onLoad={event => {
          const value = event.currentTarget.contentDocument?.documentElement.dataset.laviniTheme;
          if (value === 'light' || value === 'dark') setMode(value);
        }} />
      <ol>
        <li><Bud /><strong>HTML</strong><span>Recebe a página</span></li>
        <li><Blossom petals={3} /><strong>Script</strong><span>Aplica a paleta</span></li>
        <li><Blossom /><strong>Hidratação</strong><span>Mantém a escolha</span></li>
      </ol>
      {mode && (
        <LaviniThemeScope themeName={mode} className="lavini-theme-script-result lavini-ribbon">
          <SkyIcon mode={mode} />
          <span>{mode === 'dark' ? 'Noite' : 'Dia'} desde o <em>início</em></span>
        </LaviniThemeScope>
      )}
    </div>
  );
}

export function Carregamento() {
  return <Linha />;
}

export function Codigo() {
  return (
    <pre className="lavini-theme-script-code"><code>
      <span>{'<head>\n  <LaviniThemeScript\n'}</span>
      {'    defaultThemeName='}<b>{'"dark"'}</b>
      {'\n    storageKey={false}\n    nonce={nonce}'}
      <span>{'\n  />\n</head>'}</span>
    </code></pre>
  );
}

export function Miniatura() {
  return <Linha mini />;
}
