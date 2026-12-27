import type { ReactNode } from 'react';

type Color = 'keyword' | 'string' | 'number' | 'tag' | 'muted';
type Rule = [Color, RegExp];

const quotes: Rule = ['string', /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/];
const numbers: Rule = ['number', /\b(?:true|false|null|undefined)\b|-?\b(?:0x[\da-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/];
const blocks: Rule = ['muted', /\/\*[\s\S]*?\*\//];
const markup: Rule[] = [
  ['muted', /<!--[\s\S]*?-->/],
  ['tag', /<\/?[A-Za-z][\w.:-]*|\/?>/],
  ['keyword', /[\w:-]+(?=\s*=)/],
];
const script: Rule[] = [
  blocks,
  ['muted', /\/\/[^\n]*/],
  quotes,
  ['string', /\x60(?:\\[\s\S]|[^\x60\\])*\x60/],
  numbers,
  ['keyword', /\b(?:as|async|await|break|case|catch|class|const|continue|declare|default|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|public|readonly|return|satisfies|static|switch|this|throw|try|type|typeof|var|while|yield|void|number|boolean|string|unknown|never)\b|=>/],
  ['tag', /\b[A-Z]\w*|\b[$\w]+(?=\s*\()/],
];
const rules: Record<string, Rule[]> = {
  tsx: [...script, ...markup],
  ts: script,
  html: [...markup, quotes],
  json: [
    ['keyword', /"(?:\\.|[^"\\\n])*"(?=\s*:)/],
    quotes, numbers,
  ],
  css: [
    blocks, quotes,
    ['keyword', /@[\w-]+|[\w-]+(?=\s*:)/],
    ['number', /#[a-fA-F\d]{3,8}\b|-?(?:\d*\.)?\d+(?:%|[a-zA-Z]+)?/],
    ['tag', /[.#][\w-]+|[\w-]+(?=\s*[{(])/],
  ],
  bash: [
    ['muted', /#[^\n]*/],
    quotes,
    ['keyword', /(?:^\s*|[|&;]\s*)[\w./-]+|\b(?:then|do|fi|done|else|in)\b/],
    ['tag', /--?[\w-]+/],
    ['number', /\$(?:\w+|\{[^}]+\})|\b\d+\b/],
  ],
};

// Um grupo por regra. O que não casar volta como texto, sem construir HTML.
export function highlight(code: string, language: string): ReactNode {
  const name = language.toLowerCase();
  if (!Object.hasOwn(rules, name)) return code;
  const grammar = rules[name];
  const pattern = new RegExp(grammar.map(([, expr]) => '(' + expr.source + ')').join('|'), 'gm');
  const nodes: ReactNode[] = [];
  let offset = 0;
  for (const match of code.matchAll(pattern)) {
    const index = match.index;
    const rule = match.slice(1).findIndex(part => part !== undefined);
    if (index > offset) nodes.push(code.slice(offset, index));
    nodes.push(<span key={index} data-token={grammar[rule][0]}>{match[0]}</span>);
    offset = index + match[0].length;
  }
  nodes.push(code.slice(offset));
  return nodes;
}
