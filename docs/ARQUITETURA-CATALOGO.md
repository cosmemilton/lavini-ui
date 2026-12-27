# O catálogo usa Lavini UI

O catálogo é uma aplicação consumidora da biblioteca. As páginas importam os pontos públicos
`lavini-ui/client`, `lavini-ui/server` e `lavini-ui/theme`, e **uma única folha** `lavini-ui/styles.css`.
No desenvolvimento, Vite resolve esses pontos para a fonte; a publicação gera a mesma folha com
`scripts/estilos.mjs`. Um CSS inválido impede o build da biblioteca e é detectado nos testes.

## Composição de um site

- `LaviniSiteShell`: região principal, fundo de ondas/gradiente, slot de decoração, cabeçalho e rodapé.
- `LaviniSiteRegion`: eixo de largura central compartilhado com o cabeçalho.
- `LaviniSiteHeader`, `LaviniSiteBrand`, `LaviniSiteFooter`: navegação, identidade, menu móvel e links.
- `LaviniHero`, `LaviniFeatureCard`: apresentação e destaque fotográfico, com imagem e conteúdo definidos por quem consome.
- `LaviniArticleLayout`, `LaviniArticleSection`, `LaviniTableOfContents`, `LaviniArticlePagination`: artigos, documentação, índice e vizinhos.

Os componentes antigos também evoluíram por opções **opcionais**, sem alterar seus padrões:
Input flutuante; filtro em pílula e resumo com linha; cartão de galeria; CodeBlock lateral com cópia;
Disclosure em barra; tabela de referência responsiva; lista de definições; link simples; etiqueta editorial.

## O que permanece na aplicação

A imagem da casa (inclusive a troca por tema), os textos, a busca/categorias, o roteamento, os exemplos,
o carregamento preguiçoso e as dimensões técnicas dos palcos e miniaturas são específicos do catálogo.
HTML semântico de conteúdo, como `em` e `strong`, continua válido, sem inventar wrappers sem função.
As estruturas visuais e interativas reutilizáveis ficam em `src/components`, com namespace Lavini.

## Validação

`npm run tipos`, `npm run build`, `npm run prefixos`, `npm run exemplos` e
`npm run test:catalogo` (build + navegador em sete resoluções, temas, navegação, cópia e acessibilidade).
O catálogo não usa seletor CSS de implementação de outra biblioteca.
