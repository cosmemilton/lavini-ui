import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniThemeProvider } from '../theme-provider';
import { LaviniThemeMenu, ThemeOptions } from './theme-menu';

export const props: Prop[] = [
  { nome: 'align', tipo: "'start' | 'center' | 'end'", padrao: "'start'", descricao: 'Alinha o painel ao botão.' },
  { nome: 'themes', tipo: '(string | LaviniThemeConfig)[]', descricao: 'Paletas registradas em ordem de exibição.' },
  { nome: 'getThemeLabel / getThemeIcon', tipo: '(theme: LaviniThemeConfig) => string / ReactNode', descricao: 'Substitui nomes ou ícones de cada tema.' },
  { nome: 'labelVisibility', tipo: "'auto' | 'visible' | 'hidden'", padrao: "'auto'", descricao: 'Permite usar só o ícone no gatilho.' },
  { nome: 'label / densityLabel', tipo: 'string', descricao: 'Títulos dos dois grupos de opções.' },
  { nome: 'getDensityLabel', tipo: '(density: LaviniDensity) => string', descricao: 'Traduz as densidades.' },
  { nome: 'open / defaultOpen / onOpenChange', tipo: 'boolean / boolean / (open: boolean) => void', descricao: 'Controla a abertura do painel.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Paisagem e densidade', largura: 'curta', render: Escolher },
  { titulo: 'Apenas o ícone, com nomes locais', largura: 'curta', render: Personalizar },
];

export function Escolher() {
  return (
    <LaviniThemeProvider scoped>
      <LaviniThemeMenu data-abrir="click" />
    </LaviniThemeProvider>
  );
}

export function Personalizar() {
  return (
    <LaviniThemeProvider scoped>
      <LaviniThemeMenu labelVisibility="hidden" themes={['light', 'dark']}
        getThemeLabel={theme => theme.name === 'light' ? 'Manhã' : 'Luar'} />
    </LaviniThemeProvider>
  );
}

export function Miniatura() {
  return (
    <LaviniThemeProvider scoped className="lavini-theme-menu-preview">
      <ThemeOptions />
    </LaviniThemeProvider>
  );
}