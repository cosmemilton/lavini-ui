# Os 130 componentes

A proposta vem do catálogo de referência. O desenho é novo, a partir do visual do blog.

## Layout & chrome (32)

| Nº | Componente | Entrada | Para que serve | Como foi redesenhado |
|---:|---|---|---|---|
| 4 | **LaviniAppShell** | `/client` | Casca de aplicação com sidebar, topbar e área principal responsiva. | Aplicação inteira: cabeçalho em pílula flutuante, lateral em vidro e conteúdo sobre o fundo com fitas. No celular a lateral vira gaveta. |
| 5 | **LaviniAspectRatio** | `/client` | Container de proporção fixa para mídia, gráficos e previews. | Foto embutida com raio concêntrico e etiqueta da proporção no canto. Exemplo com 1:1, 4:3, 16:9 e 21:9 alinhadas como contato de fotógrafo. |
| 9 | **LaviniBox** | `/server` | Container polimórfico com superfície, borda, espaçamento e dimensões. | Superfície que muda de peso: nenhuma, vidro, lilás ou ameixa profundo com fita. O exemplo mostra os quatro pesos lado a lado com o mesmo conteúdo. |
| 14 | **LaviniCanvas** | `/server` | Superfície para previews, diagramas e configuradores, com dimensões controladas. | Mesa de trabalho com fundo de pétalas miúdas, grade fina ou liso, e folha central com sombra ameixa. |
| 22 | **LaviniCol** | `/server` | Composição vertical responsiva. | Coluna responsiva com largura e respiro próprios. Exemplo como coluna de jornal com capitular em Cormorant. |
| 29 | **LaviniContainer** | `/server` | Limita a largura e organiza a superfície do conteúdo. | Largura máxima com réguas: fios verticais nas margens e a medida em versalete no topo, visíveis só no exemplo. |
| 34 | **LaviniDisclosure** | `/server` | Seção expansível nativa com título, metadados e conteúdo persistente. | Título, dado à direita e círculo com divisa que gira. Aberto, um galho desce do círculo e abraça o conteúdo. Nativo, sem script. |
| 41 | **LaviniFilterBar** | `/server` | Barra de filtros e controles de uma listagem. | Filtros em pílula, o ativo em ameixa com contador; busca em pílula com botão embutido; resumo do que está filtrado e limpar. |
| 44 | **LaviniFrame** | `/server` | Frame acessível com dimensões e borda fornecidas pela biblioteca. | Documento emoldurado como quadro: margem leitosa larga, filete interno e plaqueta com o título em versalete embaixo. |
| 47 | **LaviniGrid** | `/server` | Item responsivo com spans e tamanho no grid. | Item com tamanhos por faixa de tela. Exemplo em mosaico de fotos e azulejos lilás, estilo mural de feira de ciências. |
| 48 | **LaviniGridContainer** | `/server` | Grid responsivo com API curta container/size, auto-fit/auto-fill, templates e spans por breakpoint. | Grade de 12 colunas ou de encaixe automático. Exemplo com as colunas desenhadas ao fundo em lilás bem claro. |
| 55 | **LaviniInspector** | `/server` | Painel compacto para opções, propriedades e configurações. | Propriedades em linhas rótulo e controle, seções abertas por fio com versalete, controles pequenos e alinhados na mesma coluna. |
| 62 | **LaviniListPanel** | `/server` | Painel de listagem com cabeçalho, filtros responsivos e espaço para a tabela. | Título Cormorant com o total ao lado em itálico, filtros logo abaixo e tabela sem moldura extra: tudo na mesma folha. |
| 69 | **LaviniMetricGrid** | `/server` | Grade responsiva com nome acessível para agrupar indicadores. | Uma única folha de vidro dividida por fios verticais em vez de vários cartões, com nome do grupo em versalete. |
| 75 | **LaviniPage** | `/server` | Container de página com padding, gap, largura máxima e scroll. | Fundo do blog com fitas opcionais, largura e recuo prontos. Exemplo com página de artigos reduzida. |
| 76 | **LaviniPageHeader** | `/server` | Cabeçalho de página com título, descrição, meta, ícone e ações. | Título Cormorant enorme com palavra em itálico, etiqueta com fio, descrição, dados e ações à direita, alinhadas pela base do título. |
| 78 | **LaviniPanel** | `/server` | Painel com título acessível, ícone, ações e rodapé. | Painel com azulejo e título na mesma linha, corpo respirado e rodapé em lilás bem claro com o raio do painel. |
| 88 | **LaviniResizable** | `/client` | Painel com largura ajustável por arraste. | Divisa com um puxador em cápsula de três botões de flor. Ao arrastar, a medida aparece em uma etiqueta junto do puxador. Teclado completo. |
| 90 | **LaviniRow** | `/server` | Alinha conteúdo horizontalmente com gap e quebra de linha. | Linha com alinhamento, espaço e quebra. Exemplo com assinatura de artigo: foto, nome, data e ação alinhados pela linha de base. |
| 92 | **LaviniScrollArea** | `/client` | Área com altura controlada para conteúdo rolável. | Barra fina em ameixa dentro de trilho lilás e bordas que se desfazem no fundo quando há mais conteúdo. |
| 93 | **LaviniSectionHeader** | `/server` | Cabeçalho de seção com descrição, ações, borda e padding. | Fio com versalete como o do blog; versão com título Cormorant e descrição; ações discretas na ponta. |
| 95 | **LaviniSeparator** | `/server` | Separador horizontal ou vertical com espaçamento e comprimento. | Fio simples, fio com texto no meio, galho levemente curvo com botão de flor no centro e fio vertical como o do rodapé. |
| 96 | **LaviniSidebar** | `/client` | Layout de navegação lateral com grupos, colapso, marca e rodapé. | Categorias do blog: azulejo mais texto grande, e subitens presos por galho. Item atual em lilás. Recolhida mostra só os azulejos com dica. Versão ameixa profundo com fita. |
| 100 | **LaviniSkeleton** | `/server` | Conteúdo reservado com animação acessível e tamanho configurável. | Silhuetas leitosas com um véu de luz orquídea que cruza todas na mesma direção. Modelos de texto, foto, círculo e cartão de publicação inteiro. |
| 103 | **LaviniStack** | `/server` | Primitivos de composição para alinhar, empilhar e limitar largura. | Pilha com espaço regular e divisor opcional em fio. Exemplo com um cartão de publicação montado de verdade. |
| 107 | **LaviniTable** | `/server` | Tabela semântica com densidade e rolagem responsiva. | Cabeçalho em versalete miúdo, fios finos entre linhas, primeira coluna forte, linha sob o cursor em lilás com pontas arredondadas. Sem zebra. |
| 122 | **LaviniToolbar** | `/server` | Barra flexível de controles com densidade, wrap e alinhamento. | Cápsula flutuante igual ao cabeçalho do blog, com grupos separados por fio vertical. Densidades, quebra e alinhamento. |
| 123 | **LaviniTopbar** | `/server` | Barra superior com seções start, center e end. | Pílula flutuante com início, centro e fim; marca com azulejo e subtítulo em versalete; item atual com fio. |
| 127 | **LaviniWorkbench** | `/server` | Área de trabalho com painel de ferramentas persistente e layout responsivo. | Bancada: cabeçalho e barra em cápsula, folha no centro e inspetor à direita que recolhe sem perder o estado. Empilha no celular. |
| 128 | **LaviniSiteShell** | `/client` | Estrutura de sites com cabeçalho, rodapé, regiões alinhadas, fundo e navegação responsiva. | Fundo de ondas em SVG próprio, pilha de navegação em vidro e regiões com a mesma largura. |
| 129 | **LaviniHero** | `/server` | Faixa de apresentação com título, descrição, ações e cartão de destaque opcional. | Tipografia editorial, duas colunas responsivas e cartão fotográfico com um único destino navegável. |
| 130 | **LaviniArticleLayout** | `/client` | Página de leitura e documentação com trilha, sumário, conteúdo e navegação entre artigos. | Artigo em vidro, trilha e sumário lateral fixo; títulos Cormorant, seções e navegação editorial. |

## Ações & navegação (14)

| Nº | Componente | Entrada | Para que serve | Como foi redesenhado |
|---:|---|---|---|---|
| 10 | **LaviniBreadcrumb** | `/server` | Trilha hierárquica com adaptador de link opcional. | Caminho com divisas finas; a página atual em Cormorant itálico; os níveis do meio dobram em reticências que abrem menu. |
| 11 | **LaviniButton** | `/client` | Botão de ação com variantes, tons, tamanhos, ícones e loading. | Pílula. Principal em ameixa com luz de orquídea; secundário em vidro com contorno; suave em lilás; discreto só texto. Seta opcional dentro de um círculo. Carregando: flor acende pétala por pétala sem mudar a largura. |
| 12 | **LaviniButtonGroup** | `/server` | Agrupa botões em orientação horizontal ou vertical. | Cápsula única dividida por fios, na horizontal ou na vertical, com raio só nas pontas e item escolhido em lilás. |
| 26 | **LaviniCommand** | `/client` | Paleta de comandos com trigger, busca, atalhos e itens. | Paleta com busca grande em Cormorant itálico, grupos em versalete, item atual em lilás com círculo-seta e rodapé com as teclas. |
| 30 | **LaviniContextMenu** | `/client` | Menu contextual aberto por clique secundário. | Nasce no ponto do clique com um botão de flor marcando a origem. Mesmos itens do menu, com ação perigosa em vinho. |
| 37 | **LaviniDropdownMenu** | `/client` | Menu ancorado com itens, separadores, atalhos e alinhamento. | Painel sólido com itens em pílula, ícone ameixa, atalho em tecla e grupos por fio com versalete. Itens de marcar com flor e submenu. |
| 61 | **LaviniLink** | `/server` | Link com variantes, tons e adaptador para roteadores. | Fio que nasce da esquerda ao passar o cursor. Versões no texto, avulso com seta e discreto. Externo com ícone e aviso para leitor de tela. |
| 65 | **LaviniMegaMenu** | `/client` | Navegação com painéis ancorados, grupos em colunas, descrições, ícones e suporte a teclado. | Painel largo com colunas tituladas em versalete, itens com azulejo e descrição, e à direita um destaque com foto sob véu ameixa. |
| 66 | **LaviniMegaMenuSearch** | `/client` | Campo de pesquisa real com sugestões agrupadas em um painel ancorado e seleção por teclado. | A pílula de busca do blog, que se abre em painel com sugestões agrupadas; o trecho encontrado fica em itálico ameixa. Teclado completo. |
| 67 | **LaviniMenubar** | `/client` | Barra horizontal de itens de menu com ação trailing. | Cápsula com menus que abrem em painel sólido; passar de um menu ao outro com as setas; ação em pílula na ponta. |
| 73 | **LaviniNavigationMenu** | `/client` | Menu de navegação horizontal com item ativo. | Texto com fio de 3px que desliza de um item ao outro. Versões simples e com contador. |
| 77 | **LaviniPagination** | `/client` | Paginação em modo completo ou compacto. | Números em Cormorant, atual em círculo ameixa, setas em círculos lilás nas pontas. Compacta: cápsula "3 de 12". |
| 102 | **LaviniSplitButton** | `/client` | Botão com dropdown de opções para escolher uma ação ou filtro. | Ação principal com um círculo claro embutido na ponta direita que abre as opções, como o botão dentro da busca do blog. |
| 125 | **LaviniUserMenu** | `/client` | Menu de usuário com avatar, cabeçalho e itens de dropdown. | Gatilho em cápsula com retrato e nome; painel com cabeçalho em ameixa profundo e fita, retrato sobre a borda e itens embaixo. |

## Formulários (26)

| Nº | Componente | Entrada | Para que serve | Como foi redesenhado |
|---:|---|---|---|---|
| 18 | **LaviniCheckbox** | `/client` | Checkbox com label, descrição e apresentações compactas. | Quadradinho de canto suave que enche de ameixa com o visto desenhado; três estados; versão em pílula compacta e em linha com descrição. |
| 19 | **LaviniChoiceCard** | `/client` | Cartão de escolha (rádio ou checkbox) com título, descrição, ícone e slot de destaque. | Cartão de vidro com azulejo, título Cormorant e descrição; escolhido ganha contorno ameixa, fundo lilás e flor no canto. Etiqueta de destaque montada na borda. |
| 20 | **LaviniChoiceCardGroup** | `/client` | Agrupa cartões de escolha com legenda e composição de opções. | Legenda com fio e grade que se ajusta; os cartões têm a mesma altura e navegam por setas. |
| 24 | **LaviniCombobox** | `/client` | Seleção pesquisável com item, descrição e estado vazio. | Digita e filtra; trecho encontrado em itálico ameixa; vazio com galho pequeno e sugestão de criar. |
| 25 | **LaviniComboboxMulti** | `/client` | Combobox de seleção múltipla: filtro digitado com checkbox, sem fechar a lista. | Escolhidos viram etiquetas dentro da própria pílula, que cresce em linhas; lista com caixas que não fecha. |
| 39 | **LaviniField** | `/server` | Wrapper de campo com label, dica, descrição, erro e densidade. | Rótulo em Manrope 650 e, na mesma linha à direita, a dica em itálico Cormorant. Erro abaixo com pétala vinho e texto, sem deslocar o que vem depois quando possível. |
| 40 | **LaviniFileUpload** | `/client` | Envio de arquivos com arrastar-e-soltar, preview, validação e callback onUpload. | Área com contorno tracejado em curva de pétala e ícone que levanta ao arrastar; arquivos em linhas com miniatura, progresso e erro. |
| 42 | **LaviniForm** | `/server` | Estrutura de formulário com título, descrição, grid e barra de ações. | Folha grande como a tela de entrar: etiqueta com fio, título Cormorant, grade de duas colunas e ações na base; arte opcional ao lado. |
| 43 | **LaviniFormActions** | `/client` | Ações de cancelar e enviar vinculadas ao formulário pelo identificador. | Barra em cápsula com cancelar discreto e enviar em ameixa, ligada ao formulário pelo id; pode grudar na base. |
| 52 | **LaviniInput** | `/client` | Input com label, ajuda, erro, sucesso, adornos e modo numérico. | Pílula leitosa com luz interna, ícone ameixa e foco com contorno orquídea e halo lilás. Modo numérico com círculos de menos e mais nas pontas. Senha com olho. |
| 53 | **LaviniInputGroup** | `/server` | Moldura para agrupar input com prefixo e sufixo. | Uma pílula com prefixo e sufixo separados por fio vertical e botão embutido com recuo, igual à busca do blog. |
| 54 | **LaviniInputOTP** | `/client` | Entrada segmentada para códigos curtos. | Casas em azulejo com dígito grande em Cormorant, fio sob a casa atual e traço curto entre grupos. Aceita colar. |
| 58 | **LaviniLabel** | `/server` | Label acessível com indicador opcional. | Rótulo com florzinha no lugar do asterisco para obrigatório e "opcional" em itálico Cormorant. |
| 70 | **LaviniMultiSelect** | `/client` | Seleção múltipla compacta com dropdown. | Compacto: o gatilho resume em "3 de 8" com um anel de proporção; painel com marcar todos e limpar. |
| 71 | **LaviniNativeInput** | `/server` | Campo nativo com rótulo associado e validação do navegador. | Campo nativo com rótulo dentro da folha, acima do valor, e mensagem do navegador com estilo da casa. Data, hora, número. |
| 72 | **LaviniNativeSelect** | `/server` | Seleção nativa com rótulo, opções e envio em formulários. | Seleção nativa em pílula com divisa dentro de círculo lilás e rótulo ligado. |
| 74 | **LaviniOptionRow** | `/client` | Linha de preferência com título, descrição e switch — ou outro controle no lugar dele. | Preferências em uma folha só com fios entre as linhas; título, explicação e chave alinhada à direita, ou outro controle. |
| 79 | **LaviniPasswordStrength** | `/server` | Medidor de força de senha com estimador puro, rótulo de nível e dicas do que falta. | Flor de cinco pétalas que abre conforme a senha melhora, nível em Cormorant e lista do que falta com vistos. |
| 86 | **LaviniRadioGroup** | `/client` | Grupo de opções mutuamente exclusivas. | O marcado é uma flor que abre dentro do círculo. Versões em lista, em cartão e em linha única. |
| 89 | **LaviniRichTextEditor** | `/client` | Editor de texto rico zero-dependência (contentEditable) com toolbar e saída em HTML. | Barra em cápsula sobre a folha e texto com a tipografia do blog: títulos Cormorant, citação com fio, listas com pontos de flor. |
| 94 | **LaviniSelect** | `/client` | Select customizado com label, estados, adornos, clear e ícones opcionais. | Pílula com círculo-divisa; painel sólido com itens em pílula, ícone, descrição e flor no escolhido; limpar e estados. |
| 98 | **LaviniSignalList** | `/client` | Lista selecionável com cadeado e indicador de sinal, sobre rádios nativos. | Redes em uma folha: nome, cadeado e hastes de sinal; a conectada em lilás com etiqueta. Rádios nativos. |
| 99 | **LaviniSignaturePad** | `/client` | Captura de assinatura manuscrita via canvas, com data URL PNG e integração com formulários. | Folha creme com linha de base e a marca x; tinta ameixa com espessura pela velocidade; desfazer e limpar em círculos. |
| 101 | **LaviniSlider** | `/client` | Controle de faixa sobre <input type="range"> nativo, com marcas, tons e adornos. | Fio grosso com preenchido em ameixa, pérola com miolo de flor, marcas como botões e valor em bolha Cormorant. Faixa nativa por baixo. |
| 106 | **LaviniSwitch** | `/client` | Alternador booleano com input oculto opcional para formulários. | Trilho lilás que vira ameixa e pérola branca com sombra; no ligado, uma florzinha aparece dentro da pérola. Dois tamanhos. |
| 113 | **LaviniTextarea** | `/client` | Área de texto com label, ajuda, erro, sucesso e adornos. | Folha leitosa com raio de cartão, rodapé com contador em Cormorant e adornos; cresce com o texto. |

## Feedback & overlays (24)

| Nº | Componente | Entrada | Para que serve | Como foi redesenhado |
|---:|---|---|---|---|
| 1 | **LaviniAccordion** | `/client` | Lista de seções expansivas para perguntas frequentes, filtros e detalhes progressivos. | Cartões-pílula com número em Cormorant ou azulejo, título e círculo com mais que gira para fechar. Aberto fica lilás e um galho leva do número ao texto. |
| 2 | **LaviniAlert** | `/client` | Mensagem contextual com tom semântico, ação opcional e modo descartável. | Superfície no tom suave com azulejo grande, título Cormorant e onda do próprio tom no canto direito. Ação e fechar. Sem tarja lateral. |
| 3 | **LaviniAlertDialog** | `/client` | Confirmação acionada por trigger render-prop para ações destrutivas ou sensíveis. | Painel estreito com um azulejo vinho apoiado metade para fora da borda superior, pergunta em Cormorant e saída segura em destaque. |
| 16 | **LaviniCarousel** | `/client` | Carrossel de cards ou mídia com controles e dots opcionais. | Cartão central inteiro e vizinhos espiando nas laterais, menores e apagados. Marcadores viram cápsula no atual. Setas em círculo. |
| 23 | **LaviniCollapsible** | `/client` | Área expansível com trigger customizável. | Gatilho livre e conteúdo que se desenrola com um fio crescendo à esquerda na mesma velocidade. |
| 28 | **LaviniConfirmDialog** | `/client` | Diálogo controlado para confirmações com estado de submissão. | Ícone à esquerda e texto à direita, resumo do que vai acontecer em uma ficha, botão com flor enquanto envia e campos travados. |
| 33 | **LaviniDialog** | `/client` | Modal acessível com foco preso, scroll lock, tamanhos e rodapé. | Painel sólido de raio grande com contorno branco fino, véu ameixa desfocado, etiqueta com fio, título Cormorant e fechar em círculo lilás. Opção de faixa de arte à esquerda, como a tela de entrar. No celular sobe da base. |
| 36 | **LaviniDrawer** | `/client` | Painel lateral ou inferior para detalhes e edições contextuais. | Gaveta solta das bordas da janela por um recuo, com raio grande nos quatro cantos; lateral ou inferior com puxador; rodapé fixo. |
| 38 | **LaviniEmpty** | `/client` | Estado vazio com título, descrição, ícone e ação opcional. | Ilustração em traço: galho com pétalas caindo em lilás. Título Cormorant, frase curta e uma ação. |
| 49 | **LaviniHoverCard** | `/client` | Cartão de detalhe acionado por hover/foco. | Cartão de prévia com foto no topo, assunto, resumo e autoria, ligado ao texto por haste. |
| 63 | **LaviniLogView** | `/client` | Bloco de log de execução com estado por linha, rolagem automática e anúncio opcional. | Folha ameixa escura com linhas em mono, hora apagada, símbolo por estado e cápsula "ir para o fim" quando se sobe a rolagem. |
| 80 | **LaviniPopover** | `/client` | Conteúdo flutuante ancorado a um trigger. | Painel sólido ligado ao gatilho por uma haste: linha curva curta com um botão de flor na ponta, no lugar do triângulo. |
| 81 | **LaviniPortal** | `/client` | Renderização em document.body e painel posicionado em cantos da viewport. | Cápsula encaixada em um dos seis cantos da janela, com recuo e fio de identificação. O exemplo mostra o canto escolhido em um mapa da janela. |
| 82 | **LaviniPortalPanel** | `/client` | Painel para conteúdo renderizado fora da árvore local. | Painel de ajuda encaixado no canto, com cabeçalho em ameixa, conteúdo e campo; recolhe em uma cápsula. |
| 83 | **LaviniProgress** | `/client` | Barra de progresso nativa estilizada. | Trilho lilás com preenchimento ameixa e uma florzinha na ponta que acompanha o avanço; valor em Cormorant. Indeterminado: luz que corre. |
| 84 | **LaviniProgressModal** | `/client` | Modal de progresso com passos, status e barra agregada. | Etapas ao longo de um galho: botão fechado, flor abrindo, flor aberta com visto, pétala vinho para falha. Barra geral e tempo no topo. |
| 104 | **LaviniStatusDot** | `/server` | Indicador de status tonal (online/atenção/offline) com tamanhos e halo pulsante. | Ponto com halo que respira em forma de corola suave; três tamanhos, rótulo ao lado e formas distintas por estado, além da cor. |
| 108 | **LaviniTabs** | `/client` | Abas compostas por Root, List, Trigger e Content. | Três caras: fio que desliza sob o texto, cápsula com o atual em ameixa e trilho vertical como o "Nesta página" do blog. |
| 109 | **LaviniTabsContent** | `/client` | Conteúdo acessível relacionado a uma aba. | Conteúdo que entra com um leve deslize na direção da aba escolhida e pode ficar montado. |
| 110 | **LaviniTabsList** | `/client` | Agrupa gatilhos de navegação das abas. | A régua das abas: rolagem suave quando não cabe, bordas que se desfazem e indicador que desliza. |
| 111 | **LaviniTabsTrigger** | `/client` | Gatilho de seleção de uma aba. | Gatilho com ícone, contador e estados; o atual ganha peso sem mudar a largura. |
| 120 | **LaviniToastNotice** | `/client` | Dispara uma notificação temporária dentro do provider. | Cápsula com azulejo do tom, título, ação em texto e um fio na base que encolhe até o aviso sair; pausa com o cursor. |
| 121 | **LaviniToastProvider** | `/client` | Sistema de notificações temporárias com provider e hook. | Pilha no canto com os avisos encaixados um atrás do outro, que se abre ao passar o cursor. Fila, posição e limite. |
| 126 | **LaviniWizard** | `/client` | Fluxo em etapas com orientação horizontal ou vertical. | Etapas como botões de flor ao longo do galho: número em Cormorant, atual aberta em contorno, concluída em flor cheia com visto. Horizontal e vertical. |

## Dados & visualização (29)

| Nº | Componente | Entrada | Para que serve | Como foi redesenhado |
|---:|---|---|---|---|
| 6 | **LaviniAvatar** | `/client` | Avatar com imagem, fallback e tamanhos padronizados. | Retrato com anel duplo branco e lilás; sem foto, iniciais em Cormorant sobre lilás; presença com forma própria; grupo sobreposto com o resto em número. |
| 7 | **LaviniBadge** | `/server` | Marcador compacto para status, categorias e contadores leves. | Etiqueta-pílula cheia em lilás ou só com contorno, ponto de tom, ícone à esquerda e contador redondo em Cormorant. Nunca quebra linha. |
| 8 | **LaviniBarChart** | `/client` | Gráfico de barras simples para comparações rápidas. | Hastes com topo arredondado e degradê orquídea para ameixa, base em fio, valor em Cormorant sobre a maior. Vertical e horizontal. |
| 13 | **LaviniCalendar** | `/client` | Calendário mensal com seleção de data. | Mês em Cormorant itálico grande, dias em círculo, hoje com fio embaixo, escolhido em ameixa, intervalo como fita lilás contínua e pontos de evento. |
| 15 | **LaviniCard** | `/server` | Superfície flexível para agrupar conteúdo, cabeçalho, rodapé e cover. | Vidro com foto embutida em raio concêntrico, etiquetas, título Cormorant e círculo-seta. Versões: vertical, horizontal como a lista do blog, capa com foto sob véu ameixa e profundo com fita. |
| 17 | **LaviniChartFrame** | `/server` | Frame comum para gráficos com título, legenda, loading, vazio e fallback tabular. | Folha de gráfico: título Cormorant, legenda em etiquetas, dica do dado principal e troca entre gráfico e tabela. Vazio, carregando e erro desenhados. |
| 21 | **LaviniCodeBlock** | `/client` | Bloco de código com linguagem, modo inline e botão de copiar. | Folha ameixa escura com linguagem em versalete, nome do arquivo e copiar em círculo; cores de sintaxe em orquídea, ouro e verde-água; em linha, etiqueta lilás. |
| 27 | **LaviniComparisonLineChart** | `/client` | Compare séries em dois eixos, com curvas, legenda e tabela acessível. | Dois canteiros empilhados com o mesmo eixo de tempo, cada série com sua escala, e um único cursor que lê os dois. Contínua e tracejada. Sem eixo duplo sobreposto. |
| 31 | **LaviniDataTable** | `/client` | Tabela com ordenação, paginação, toolbar, empty state e painel de detalhe. | Tabela em folha única com ordenar, paginar, barra, vazio e painel de detalhe que abre preso por galho à linha. |
| 32 | **LaviniDataTableActions** | `/client` | Área de ações composta com a tabela de dados. | Barra em ameixa profundo que surge sobre a base da tabela com a contagem e as ações da seleção; em repouso, ações da tabela em pílulas. |
| 35 | **LaviniDonutChart** | `/server` | Distribuição por categoria em anel, com total central e legenda opcional. | Anel de segmentos com pontas redondas e respiro entre eles, total em Cormorant no centro e legenda com valor e porcentagem. |
| 45 | **LaviniGallery** | `/client` | Grade de miniaturas com lightbox em tela cheia: teclado, miniaturas e legendas. | Mosaico com a primeira foto maior, legenda que sobe do rodapé da foto e abertura em tela cheia. |
| 46 | **LaviniGauge** | `/server` | Progresso radial / donut com tom, faixa, arco parcial e valor central. | Arco com marcas finas como estames, preenchido em ameixa, ponteiro de flor na ponta e valor central em Cormorant. |
| 50 | **LaviniIcon** | `/server` | Gateway para Iconify, usando nomes de ícones de 150+ bibliotecas. | Traço de 1.75 em ameixa. Opção de sombra: uma pétala lilás deslocada atrás do ícone, no canto inferior direito. Enquanto o ícone carrega, uma flor apagada guarda o lugar. |
| 51 | **LaviniIconBadge** | `/server` | Badge circular para destacar um ícone ou símbolo curto. | Três silhuetas para o fundo do símbolo: azulejo, círculo e corola de cinco pétalas. Tons semânticos e contador pequeno encaixado na borda. |
| 56 | **LaviniItem** | `/server` | Linha de item com título, descrição e metadado. | Linha com azulejo ou foto, título, descrição, dado e círculo-seta. Em grupo, uma folha só com fios. |
| 57 | **LaviniKbd** | `/server` | Representa teclas e atalhos de teclado. | Tecla leitosa com base lilás mais grossa e letra em Manrope; combinações unidas por um mais discreto. |
| 59 | **LaviniLightbox** | `/client` | Visualização ampliada de mídia com navegação e legendas. | Sala escura ameixa: foto com filete claro, legenda em Cormorant itálico, tira de miniaturas e contador. |
| 60 | **LaviniLineChart** | `/client` | Gráfico de linha simples para tendências. | Curva ameixa de 2px com área lilás que se desfaz, último ponto como botão de flor com valor em bolha, cursor em fio. |
| 64 | **LaviniMap** | `/map` | Mapa Leaflet com markers tonais, popups React, picker de coordenada e tiles compatíveis com dark mode. | Leaflet com alfinetes em gota de pétala por tom, balão leitoso, controles em círculos, ladrilhos tingidos de lilás e filtro no escuro. Escolha de coordenada. |
| 68 | **LaviniMetricCard** | `/server` | Card de KPI com valor, tendência, tom e acento. | Etiqueta em versalete, número enorme em Cormorant, tendência em pílula com seta e minigráfico na base; versão ameixa profundo com fita. |
| 85 | **LaviniQrCode** | `/client` | QR Code em SVG para compartilhar uma URL completa ou texto, gerado localmente. | Módulos arredondados em ameixa sobre folha leitosa, olhos com raio, centro livre para uma flor e ações de copiar e baixar. Precisa ler no celular. |
| 87 | **LaviniRatioBar** | `/client` | Barra de proporção com segmentos rotulados e alça que divide o espaço entre dois vizinhos. | Peças em cápsula com respiro, nome e valor dentro ou abaixo quando não cabe; alça em pérola entre duas peças com leitura do par. |
| 91 | **LaviniScheduler** | `/client` | Agenda em visões dia/semana com eventos sobrepostos, slots clicáveis, toolbar e linha do horário atual. | Agenda com horas em Cormorant, eventos em blocos tingidos com raio, sobrepostos lado a lado, linha do agora em fio ameixa com botão de flor. Dia e semana. |
| 97 | **LaviniSignalBars** | `/server` | Barras de intensidade (Wi-Fi, qualidade de link) convertendo 0–100 em barras acesas. | Cinco hastes que crescem com a ponta em botão de flor; acesas em ameixa, apagadas em lilás; tom por intensidade. |
| 105 | **LaviniSummaryList** | `/server` | Pares rótulo/valor de uma tela de revisão, em linhas ou empilhados, com tom por item. | Rótulo e valor unidos por uma linha pontilhada, como sumário de livro; versão empilhada em grade; tom por valor. |
| 112 | **LaviniText** | `/server` | Tipografia com elemento, tamanho, tom, peso, espaçamento e truncamento. | Papéis prontos: título em Cormorant, corpo em Manrope, etiqueta com fio e versalete, nota. A palavra destacada vira itálico em ameixa. Trunca em uma ou várias linhas. |
| 119 | **LaviniTimeline** | `/server` | Linha do tempo / feed de atividade com trilho vertical, marcadores tonais e horários. | Galho vertical com datas em Cormorant itálico à esquerda e cartões à direita; o ramo muda de lado em telas largas quando pedido. |
| 124 | **LaviniTreeView** | `/client` | Árvore de categorias/permissões com busca, expansão, seleção e drag opcional. | Categorias do blog levadas a sério: cotovelos arredondados, pastas em azulejo, marcação em três estados, busca que realça e arraste opcional. |

## Tema (5)

| Nº | Componente | Entrada | Para que serve | Como foi redesenhado |
|---:|---|---|---|---|
| 114 | **LaviniThemeMenu** | `/theme` | Troca de tema em uma apresentação compacta de menu. | Menu com paisagens em miniatura para dia, noite e sistema, feitas de fitas e lua, com marca de flor no escolhido e densidade logo abaixo. |
| 115 | **LaviniThemeProvider** | `/theme` | Provider de tema, densidade e chrome para a aplicação. | Miniaplicativo do blog que muda de dia para noite e de confortável para compacto na hora, mostrando o que cada ajuste alcança. |
| 116 | **LaviniThemeScope** | `/theme` | Fronteira de tema que usa as paletas oficiais sem estilos externos. | A mesma composição em duas metades lado a lado, dia e noite, com o fio dividindo as duas. |
| 117 | **LaviniThemeScript** | `/theme` | Inicializa tema e densidade antes da hidratação para evitar flashes. | Linha do tempo do carregamento em três momentos (HTML, script, hidratação) mostrando que o tema já nasce certo, mais o código para colar. |
| 118 | **LaviniThemeToggle** | `/theme` | Controle de troca de tema com apresentação normal ou compacta. | Chave larga com céu: de dia, sol sobre lilás claro; à noite, lua sobre ameixa com pontos de luz. O botão desliza e se transforma. Compacto: azulejo com o ícone. |
