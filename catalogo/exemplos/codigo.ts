/**
 * Monta o código de um exemplo pronto para colar: importações públicas, dados de apoio e a função.
 * Lê o texto da demonstração, então o código mostrado é sempre o que está rodando na página.
 * Não depende do Vite: `scripts/exemplos.mjs` usa este mesmo arquivo para compilar todos os exemplos.
 */

type Declaracao = { nome: string; texto: string };
type Importacao = { origem: string; nome: string; local: string; forma: 'padrao' | 'tudo' | 'item'; tipo: boolean };

const INICIO = /^(?:import|export|const|let|async|function|type|interface|class|enum|declare|\/\*|\/\/|'use )/;
const NOME = /^(?:export\s+)?(?:async\s+)?(?:const|let|function|type|interface|class|enum)\s+([\w$]+)/m;

/** Separa o arquivo nas declarações do primeiro nível. Comentários acompanham a declaração seguinte. */
function separar(fonte: string): string[] {
  const partes: string[] = [];
  let comentando = false;
  for (const linha of fonte.replace(/\r\n/g, '\n').split('\n')) {
    if (INICIO.test(linha) && !comentando) partes.push(linha);
    else if (partes.length) partes[partes.length - 1] += `\n${linha}`;
    comentando = /^(\/\*|\/\/)/.test(partes.at(-1) ?? '') && !NOME.test(partes.at(-1) ?? '');
    if (comentando && NOME.test(linha)) comentando = false;
  }
  return partes.map((parte) => parte.trimEnd());
}

function lerImportacao(texto: string): Importacao[] {
  const partes = /^import\s+(type\s+)?([\s\S]+?)\s+from\s+['"]([^'"]+)['"]/.exec(texto);
  if (!partes) return [];
  const [, soTipo, alvo = '', origem = ''] = partes;
  const itens = /\{([\s\S]*)\}/.exec(alvo)?.[1] ?? '';
  const lista: Importacao[] = itens.split(',').map((item) => item.trim()).filter(Boolean).map((item) => {
    const [nome = '', local = nome] = item.replace(/^type\s+/, '').split(/\s+as\s+/);
    return { origem, nome, local, forma: 'item', tipo: Boolean(soTipo) || item.startsWith('type ') };
  });
  const resto = alvo.replace(/\{[\s\S]*\}/, '').replace(/,/g, ' ').trim();
  if (resto) lista.push({ origem, nome: resto.replace(/^\*\s+as\s+/, ''), local: resto.replace(/^\*\s+as\s+/, ''), forma: resto.startsWith('*') ? 'tudo' : 'padrao', tipo: Boolean(soTipo) });
  return lista;
}

/** Identificadores usados no trecho, sem contar textos entre aspas, textos do JSX nem nomes de propriedade. */
function usados(texto: string): Set<string> {
  const limpo = texto.replace(/'(?:[^'\\\n]|\\.)*'|"[^"\n]*"/g, "''").replace(/\/\*[\s\S]*?\*\/|(^|\s)\/\/.*$/gm, '')
    .replace(/(?<=[\w'}\/])>[^<>{}=;()]*</g, '><');
  return new Set([...limpo.matchAll(/(?<![\w$]|(?<!\.\.)\.)[A-Za-z_$][\w$]*/g)].map(([nome]) => nome));
}

function escrever(origem: string, itens: Importacao[]): string {
  const nomes = itens.filter((item) => item.forma === 'item').sort((a, b) => a.nome.localeCompare(b.nome))
    .map(({ nome, local, tipo }) => `${tipo ? 'type ' : ''}${nome === local ? nome : `${nome} as ${local}`}`);
  const inteiro = itens.find((item) => item.forma !== 'item');
  const partes = [inteiro && (inteiro.forma === 'tudo' ? `* as ${inteiro.local}` : inteiro.local), nomes.length && `{ ${nomes.join(', ')} }`].filter(Boolean);
  const linha = `import ${partes.join(', ')} from '${origem}';`;
  return linha.length <= 100 ? linha : linha.replace('{ ', '{\n  ').replace(' }', ',\n}').replace(/, (?=[^\n]*\n\})/g, ',\n  ');
}

export function funcoesDosExemplos(fonte: string): string[] {
  const inicio = fonte.search(/\bconst\s+exemplos\b/);
  return inicio < 0 ? [] : [...fonte.slice(inicio).matchAll(/(?:^|[,{])\s*render\s*:\s*([\p{ID_Continue}$]+)/gmu)].map((achado) => achado[1]!);
}

/** Código escrito à mão, quando o item de `exemplos` aponta uma constante em `codigo`. */
function codigoProprio(fonte: string, indice: number): string | undefined {
  const lista = fonte.slice(fonte.search(/\bconst\s+exemplos\b/)).split(/\{\s*titulo:/)[indice + 1];
  const nome = /[\s,]codigo:\s*([\w$]+)/.exec(lista?.split(/\n\];/)[0] ?? '')?.[1];
  return nome && new RegExp(`const ${nome}\\s*=\\s*\`([\\s\\S]*?)\`;`).exec(fonte)?.[1]?.trim();
}

/** Marcas que só o estúdio usa, para fotografar camadas abertas: atributo ou objeto inteiro em uma propriedade `...Props`. */
const EMBRULHO = /<span data-abrir="[^"]*">\{([\w$]+)\}<\/span>/g;
const MARCAS = [
  /\s+data-abrir=(?:"[^"]*"|'[^']*'|\{[^{}]*\})/g,
  /\s+[\w$]+=\{(?:\([^()]*\)\s*=>[^{}]*)?\{\s*'data-abrir':\s*'[^']*'\s*\}(?:\s*:\s*\{\})?\}/g,
  /,\s*[\w$]+:\s*\{\s*'data-abrir':\s*'[^']*'\s*\}/g,
];

/** Estado, eventos, referências e funções entregues por propriedade. No Next, o arquivo que os usa precisa de `'use client'`. */
const SO_NO_NAVEGADOR = /\buse[A-Z]\w*\s*[(<]|\s(?:on[A-Z]\w*|ref)=\{|[=:]\s*\{?\s*(?:async\s+)?(?:\([^()]*\)|[\w$]+)\s*=>/;

/** `entradaDe` diz de qual entrada pública (`client`, `server`...) sai o componente daquela pasta. */
export function codigoDoExemplo(fonte: string, indice: number, slug: string, entradaDe: (slug: string) => string | undefined): string {
  const nome = funcoesDosExemplos(fonte)[indice];
  const proprio = codigoProprio(fonte, indice);
  if (proprio) return proprio;
  const partes = separar(fonte);
  const importacoes = partes.flatMap(lerImportacao);
  const declaracoes: Declaracao[] = partes.filter((parte) => !parte.startsWith('import')).flatMap((texto) => {
    const achado = NOME.exec(texto)?.[1];
    return achado ? [{ nome: achado, texto }] : [];
  });
  const principal = declaracoes.find((declaracao) => declaracao.nome === nome);
  if (!principal) return '';

  const escolhidas = new Set([principal]);
  const nomes = new Set<string>();
  for (const { texto } of escolhidas) {
    for (const usado of usados(texto)) nomes.add(usado);
    for (const outra of declaracoes) if (nomes.has(outra.nome)) escolhidas.add(outra);
  }

  const porOrigem = new Map<string, Importacao[]>();
  for (const item of importacoes) {
    if (!nomes.has(item.local) || declaracoes.some((declaracao) => declaracao.nome === item.local)) continue;
    const pasta = /^\.\.\/([a-z0-9-]+)/.exec(item.origem)?.[1] ?? (/^\.(\/|$)/.test(item.origem) ? slug : undefined);
    const entrada = pasta && entradaDe(pasta);
    const origem = entrada ? `lavini-ui/${entrada}` : item.origem;
    porOrigem.set(origem, [...(porOrigem.get(origem) ?? []), item]);
  }
  const ordem = (origem: string) => (origem === 'react' ? 0 : origem.startsWith('lavini-ui') ? 1 : 2);
  const cabecalho = [...porOrigem].sort(([a], [b]) => ordem(a) - ordem(b) || a.localeCompare(b)).map(([origem, itens]) => escrever(origem, itens));
  const corpo = declaracoes.filter((declaracao) => escolhidas.has(declaracao)).map((declaracao) =>
    declaracao === principal ? `export ${declaracao.texto.replace(/^export\s+/, '')}` : declaracao.texto.replace(/^export\s+/m, ''));
  const diretiva = corpo.some((texto) => SO_NO_NAVEGADOR.test(texto)) ? "'use client';" : '';
  const texto = [diretiva, cabecalho.join('\n'), ...corpo].filter(Boolean).join('\n\n').replace(EMBRULHO, '$1');
  return MARCAS.reduce((codigo, marca) => codigo.replace(marca, ''), texto);
}
