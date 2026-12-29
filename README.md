# Lavini UI

[![npm version](https://img.shields.io/npm/v/lavini-ui)](https://www.npmjs.com/package/lavini-ui) [![License: MIT](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)

**[Catálogo interativo](https://lavini.miltonjunior.dev.br/)** · [npm](https://www.npmjs.com/package/lavini-ui) · [Issues](https://github.com/cosmemilton/lavini-ui/issues)

130 componentes React com o visual do blog: vidro leitoso, ameixa com luz de orquídea, títulos em Cormorant Garamond e
uma flor que marca progresso e escolha. Tema claro, escuro ou do sistema.

## Ver o catálogo

```powershell
npm install
npm run dev
```

Abra <http://localhost:5199>. Cada componente tem exemplos vivos, o código para copiar e a tabela de propriedades.
O catálogo consome as entradas públicas e a folha única da biblioteca. Veja [a arquitetura do catálogo](docs/ARQUITETURA-CATALOGO.md).

A lista dos 130, com a proposta de cada um, está em [docs/LISTA.md](docs/LISTA.md).

## Usar em outro projeto

Instale a biblioteca no seu projeto React 19 ou Next.js:

```bash
npm install lavini-ui
```

No layout do Next:

```tsx
import 'lavini-ui/styles.css';
import { LaviniThemeProvider, LaviniThemeScript } from 'lavini-ui/theme';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head><LaviniThemeScript /></head>
      <body><LaviniThemeProvider>{children}</LaviniThemeProvider></body>
    </html>
  );
}
```

| Entrada | O que tem |
|---|---|
| `lavini-ui/client` | Componentes com estado ou eventos: LaviniButton, LaviniDialog, LaviniDataTable |
| `lavini-ui/server` | Componentes que também rodam em Server Component: LaviniCard, LaviniText, LaviniTable |
| `lavini-ui/theme` | Tema, densidade e alternador |
| `lavini-ui/map` | Mapa. Instale `leaflet` e importe `leaflet/dist/leaflet.css` |
| `lavini-ui/styles.css` | Estilos e fontes. Importe uma vez |

`LaviniIcon` aceita um SVG seu ou um nome do Iconify; com nome, o navegador busca o desenho na internet. As fotos dos
exemplos (`/fotos/...`) são só do catálogo.

## Densidade

A densidade define o ritmo dos controles, formulários, tabelas e composições. O valor padrão continua `comfortable`;
`compact` deixa interfaces administrativas mais enxutas, e `dense` concentra mais dados para ERP e PDV.
Use `defaultDensity` para a preferência inicial ou `density` para controlar o valor. O escopo local herda o tema e pode
substituir a densidade sem alterar a aplicação inteira.

```tsx
<LaviniThemeProvider defaultDensity="dense">
  <LaviniDataTable {...dados} />
  <LaviniThemeScope density="comfortable">
    <LaviniInput label="Nome" />
  </LaviniThemeScope>
</LaviniThemeProvider>
```

`LaviniThemeMenu` permite trocar entre os três níveis; `LaviniThemeScript` aplica a escolha salva antes da hidratação.
Um componente que recebe `density` explicitamente substitui o nível herdado. `size` permanece independente.
Os controles de toque mantêm suas dimensões mínimas no mobile.

## Mensagens de validação

O `LaviniField` e os controles que o utilizam exibem erros em até duas linhas, com reticências quando o texto
não cabe. A mensagem integral permanece associada ao controle e disponível para leitores de tela; erros com
texto simples ou formatação textual têm também uma dica nativa ao passar o mouse.
`reserveMessage={false}` não reserva espaço; `true` ou `1` reserva uma linha e `2` reserva duas.
A validação de dados continua a cargo da aplicação.

## Nomes e isolamento

Os componentes e tipos públicos usam o prefixo Lavini (LaviniButton, LaviniButtonProps, LaviniDialog); hooks usam useLavini, e auxiliares usam lavini. Classes, tokens CSS e atributos de tema usam o namespace lavini-. Assim é possível importar um Button de outra biblioteca e LaviniButton da Lavini UI sem colisão de nomes.

## Mudar um componente

Cada um fica em `src/components/<nome>/`: componente, CSS, demonstração e `index.ts`. O catálogo mostra a mudança ao
recarregar a página. As regras de desenho e de código estão em [docs/DIRECAO.md](docs/DIRECAO.md).

| Comando | Para que serve |
|---|---|
| `npm run tipos` | Confere os tipos |
| `npm run build` | Gera a biblioteca em `dist` |
| `npm run prefixos` | Verifica os nomes públicos e a coexistência com outra biblioteca |
| `npm run exemplos` | Compila todos os exemplos contra `dist` |
| `npm run verificar -- button card` | Fotografa e audita nos dois temas e no celular (com o catálogo aberto) |
| `npm run comportamento -- dialog` | Testa teclado, foco e formulários (com o catálogo aberto) |
| `npm run build:catalogo` | Gera o catálogo como site estático em `dist-catalogo` |

Sem nomes no fim, `verificar` e `comportamento` passam pelos 130.

## Licença

Código e documentação sob [MIT](LICENSE). As fontes Manrope e Cormorant Garamond são distribuídas com as respectivas licenças SIL Open Font License em src/fonts. Consulte [ASSETS.md](ASSETS.md) para os recursos ilustrativos do catálogo.
