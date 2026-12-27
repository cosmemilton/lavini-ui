import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniThemeProvider } from '../theme-provider';
import { LaviniThemeToggle } from './theme-toggle';

export const props: Prop[] = [
  { nome: 'presentation', tipo: "'wide' | 'compact'", padrao: "'wide'", descricao: 'Chave com paisagem ou azulejo com ícone.' },
  { nome: 'themes', tipo: '(string | LaviniThemeConfig)[]', descricao: 'Paletas registradas em ordem de alternância.' },
  { nome: 'getThemeLabel / getThemeIcon', tipo: '(theme: LaviniThemeConfig) => string / ReactNode', descricao: 'Personaliza os nomes e desenhos.' },
  { nome: 'labelVisibility', tipo: "'auto' | 'visible' | 'hidden'", padrao: "'auto'", descricao: 'Use visible para exibir o nome atual ao lado da chave.' },
  { nome: 'label', tipo: 'string', padrao: "'Tema'", descricao: 'Nome acessível da ação.' },
  { nome: 'align', tipo: "'start' | 'center' | 'end'", padrao: "'center'", descricao: 'Alinhamento em uma grade.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Entre o dia e a noite', largura: 'curta', render: EntreDois },
  { titulo: 'Na barra de leitura', largura: 'curta', render: Leitura },
];

export function EntreDois() {
  return (
    <LaviniThemeProvider scoped className="lavini-theme-toggle-sample">
      <LaviniThemeToggle labelVisibility="visible" themes={['light', 'dark']} />
    </LaviniThemeProvider>
  );
}

export function Leitura() {
  return (
    <LaviniThemeProvider scoped defaultThemeName="dark" className="lavini-theme-toggle-sample">
      <span className="lavini-kicker">Meu caderno</span>
      <LaviniThemeToggle presentation="compact" />
    </LaviniThemeProvider>
  );
}

export function Miniatura() {
  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <LaviniThemeProvider scoped defaultThemeName="light"><LaviniThemeToggle /></LaviniThemeProvider>
      <LaviniThemeProvider scoped defaultThemeName="dark"><LaviniThemeToggle /></LaviniThemeProvider>
    </div>
  );
}