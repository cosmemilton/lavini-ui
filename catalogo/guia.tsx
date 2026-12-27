import { Codigo, Leitura } from './leitura';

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
    <Leitura nome="Como usar" secoes={secoes}>
      <h1>Como <em>usar</em></h1>
      <p className="cat-lead">O Lavini UI usa React e React DOM 19 ou superiores.</p>
      <section className="cat-section" id="instalar" tabIndex={-1}>
        <h2>Instalar</h2>
        <p>Em um projeto React 19 ou Next.js, instale a biblioteca pelo npm.</p>
        <Codigo texto="npm install lavini-ui" />
        <p><a href="https://www.npmjs.com/package/lavini-ui" target="_blank" rel="noreferrer">Pacote no npm</a> · <a href="https://github.com/cosmemilton/lavini-ui" target="_blank" rel="noreferrer">Código-fonte no GitHub</a></p>
        <p>Cada exemplo do catálogo tem o código em <em>Ver código</em>, pronto para colar. As fotos em <code>/fotos</code> são deste catálogo: troque pelas suas.</p>
      </section>
      <section className="cat-section" id="entradas" tabIndex={-1}>
        <h2>Estilos e entradas</h2>
        <p>Importe o CSS uma vez na raiz da aplicação. Ele inclui as fontes, os tokens e os estilos dos componentes.</p>
        <Codigo texto={`import 'lavini-ui/styles.css';
import { LaviniButton } from 'lavini-ui/client';
import { LaviniBadge } from 'lavini-ui/server';`} />
        <dl className="cat-entries">
          {entradas.map(([nome, uso]) => <div key={nome}><dt><code>/{nome}</code></dt><dd>{uso}</dd></div>)}
        </dl>
      </section>
      <section className="cat-section" id="tema" tabIndex={-1}>
        <h2>Tema e densidade</h2>
        <p>Envolva a aplicação com <a href="#/c/theme-provider">LaviniThemeProvider</a>. Escolha <code>light</code>, <code>dark</code> ou <code>system</code> e a densidade <code>comfortable</code> ou <code>compact</code>. Use <a href="#/c/theme-toggle">LaviniThemeToggle</a> para alternar o tema.</p>
        <p>No Next.js, inclua <code>LaviniThemeScript</code> no <code>head</code> de <code>app/layout.tsx</code> com as mesmas opções do provedor. Assim, o navegador aplica as preferências salvas antes da hidratação.</p>
        <Codigo texto={layout} />
      </section>
      <section className="cat-section" id="tokens" tabIndex={-1}>
        <h2>Trocar tokens</h2>
        <p>Carregue suas regras depois do CSS da biblioteca. Use o seletor do tema para ajustar apenas uma paleta.</p>
        <Codigo texto={`[data-lavini-theme='dark'] {
  --lavini-emphasis: var(--lavini-plum-strong);
  --lavini-radius-card: 1.5rem;
}`} />
      </section>
      <section className="cat-section" id="opcionais" tabIndex={-1}>
        <h2>Mapas e ícones</h2>
        <p>Para <a href="#/c/map">LaviniMap</a>, instale <code>leaflet</code> 1.9 ou superior e importe também o CSS do Leaflet.</p>
        <Codigo texto={`import 'leaflet/dist/leaflet.css';
import { LaviniMap } from 'lavini-ui/map';`} />
        <p><a href="#/c/icon">LaviniIcon</a> aceita um SVG seu como filho ou um nome do Iconify. Com nome, o navegador busca o desenho na internet, a menos que ele já tenha sido registrado com <code>addIcon</code>.</p>
      </section>
    </Leitura>
  );
}
