import { Codigo, Leitura } from './leitura';
import { lazy, Suspense } from 'react';
import { LaviniArticleSection, LaviniCodeBlock } from 'lavini-ui/client';
import { LaviniText, LaviniLink, LaviniSummaryList } from 'lavini-ui/server';

const CompararDensidades = lazy(() => import('../src/components/theme-provider/theme-provider.demo')
  .then(modulo => ({ default: modulo.CompararDensidades })));

const secoes = [
  { id: 'instalar', titulo: 'Instalar' },
  { id: 'entradas', titulo: 'Estilos e entradas' },
  { id: 'tema', titulo: 'Tema e densidade' },
  { id: 'tokens', titulo: 'Trocar tokens' },
  { id: 'opcionais', titulo: 'Mapas e ícones' },
];

const entradas = [
  ['client', 'Componentes interativos, como LaviniButton e LaviniInput.'],
  ['server', 'Componentes que também funcionam em Server Components, como LaviniBadge e LaviniText.'],
  ['theme', 'Tema, densidade, escopos e alternador.'],
  ['map', 'Mapa interativo com Leaflet.'],
];

const layout = `import { LaviniThemeProvider, LaviniThemeScript } from 'lavini-ui/theme';

const opcoes = {
  defaultThemeName: 'system',
  defaultDensity: 'compact',
} as const;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head><LaviniThemeScript {...opcoes} /></head>
      <body><LaviniThemeProvider {...opcoes}>{children}</LaviniThemeProvider></body>
    </html>
  );
}`;

export function Guia() {
  return (
    <Leitura nome="Como usar" title={<>Como <em>usar</em></>} lead="O Lavini UI usa React e React DOM 19 ou superiores." secoes={secoes}>
      <LaviniArticleSection id="instalar" title="Instalar">
        <LaviniText tone="soft">Em um projeto React 19 ou Next.js, instale a biblioteca pelo npm.</LaviniText>
        <Codigo texto="npm install lavini-ui" />
        <LaviniText tone="soft"><LaviniLink href="https://www.npmjs.com/package/lavini-ui" target="_blank" rel="noreferrer">Pacote no npm</LaviniLink> · <LaviniLink href="https://github.com/cosmemilton/lavini-ui" target="_blank" rel="noreferrer">Código-fonte no GitHub</LaviniLink></LaviniText>
        <LaviniText tone="soft">Cada exemplo do catálogo tem o código em <em>Ver código</em>, pronto para colar. As fotos em <LaviniCodeBlock inline code="/fotos" /> são deste catálogo: troque pelas suas.</LaviniText>
      </LaviniArticleSection>
      <LaviniArticleSection id="entradas" title="Estilos e entradas">
        <LaviniText tone="soft">Importe o CSS uma vez na raiz da aplicação. Ele inclui as fontes, os tokens e os estilos dos componentes.</LaviniText>
        <Codigo texto={`import 'lavini-ui/styles.css';
import { LaviniButton } from 'lavini-ui/client';
import { LaviniBadge } from 'lavini-ui/server';`} />
        <LaviniSummaryList layout="definitions" divided={false} items={entradas.map(([nome, uso]) => ({ label: <LaviniCodeBlock inline code={'/' + nome} />, value: uso }))} />
      </LaviniArticleSection>
      <LaviniArticleSection id="tema" title="Tema e densidade">
        <LaviniText tone="soft">Envolva a aplicação com <LaviniLink href="#/c/theme-provider">LaviniThemeProvider</LaviniLink>. Escolha <LaviniCodeBlock inline code="light" />, <LaviniCodeBlock inline code="dark" /> ou <LaviniCodeBlock inline code="system" /> e a densidade <LaviniCodeBlock inline code="comfortable" />, <LaviniCodeBlock inline code="compact" /> ou <LaviniCodeBlock inline code="dense" />. Use <LaviniLink href="#/c/theme-toggle">LaviniThemeToggle</LaviniLink> para alternar o tema.</LaviniText>
        <LaviniText tone="soft">No Next.js, inclua <LaviniCodeBlock inline code="LaviniThemeScript" /> no <LaviniCodeBlock inline code="head" /> de <LaviniCodeBlock inline code="app/layout.tsx" /> com as mesmas opções do provedor. Assim, o navegador aplica as preferências salvas antes da hidratação.</LaviniText>
        <Codigo texto={layout} />
        <LaviniSummaryList layout="definitions" divided={false} items={[
          { label: 'comfortable', value: 'Padrão: leitura e aplicações gerais.' },
          { label: 'compact', value: 'Controles e espaçamentos mais enxutos para interfaces administrativas.' },
          { label: 'dense', value: 'Maior concentração de campos e registros para ERP, PDV e operações.' },
        ]} />
        <LaviniText tone="soft">Use <LaviniCodeBlock inline code="density" /> para controlar toda a aplicação, ou <LaviniCodeBlock inline code="defaultDensity" /> para escolher o valor inicial. Um componente com density explícita ou um <LaviniLink href="#/c/theme-scope">LaviniThemeScope</LaviniLink> pode substituir a densidade apenas naquela região. A propriedade size continua independente. Em telas pequenas e dispositivos de toque, os controles preservam áreas de interação maiores.</LaviniText>
        <Codigo texto={'<LaviniThemeProvider density="dense">\n  <LaviniDataTable {...dados} />\n  <LaviniThemeScope density="comfortable">\n    <LaviniInput label="Nome" />\n  </LaviniThemeScope>\n</LaviniThemeProvider>'} />
        <Suspense fallback={<LaviniText tone="soft">Carregando a comparação...</LaviniText>}><CompararDensidades /></Suspense>
      </LaviniArticleSection>
      <LaviniArticleSection id="tokens" title="Trocar tokens">
        <LaviniText tone="soft">Carregue suas regras depois do CSS da biblioteca. Use o seletor do tema para ajustar apenas uma paleta.</LaviniText>
        <Codigo texto={`[data-lavini-theme='dark'] {
  --lavini-emphasis: var(--lavini-plum-strong);
  --lavini-radius-card: 1.5rem;
}`} />
      </LaviniArticleSection>
      <LaviniArticleSection id="opcionais" title="Mapas e ícones">
        <LaviniText tone="soft">Para <LaviniLink href="#/c/map">LaviniMap</LaviniLink>, instale <LaviniCodeBlock inline code="leaflet" /> 1.9 ou superior e importe também o CSS do Leaflet.</LaviniText>
        <Codigo texto={`import 'leaflet/dist/leaflet.css';
import { LaviniMap } from 'lavini-ui/map';`} />
        <LaviniText tone="soft"><LaviniLink href="#/c/icon">LaviniIcon</LaviniLink> aceita um SVG seu como filho ou um nome do Iconify. Com nome, o navegador busca o desenho na internet, a menos que ele já tenha sido registrado com <LaviniCodeBlock inline code="addIcon" />.</LaviniText>
      </LaviniArticleSection>
    </Leitura>
  );
}
