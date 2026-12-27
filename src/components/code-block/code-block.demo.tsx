import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCodeBlock } from './code-block';

export const props: Prop[] = [
  { nome: 'layout', tipo: 'stacked | side', padrao: 'stacked', descricao: 'Botão de copiar acima do código ou ao lado.' },
  { nome: 'compact / wrap / showLanguage', tipo: 'boolean', descricao: 'Controla espaçamento, quebra de linhas e exibição do idioma.' },
  { nome: 'selectOnCopyError / copyText', tipo: 'boolean / string', descricao: 'Seleciona o código caso a cópia falhe e define texto do botão lateral.' },

  { nome: 'code', tipo: 'string', obrigatoria: true, descricao: 'Fonte original, copiada com espaços e quebras de linha.' },
  { nome: 'language', tipo: 'string', descricao: 'Realce para tsx, ts, css, html, json ou bash. Demais linguagens usam texto simples.' },
  { nome: 'filename', tipo: 'string', descricao: 'Nome do arquivo no cabeçalho.' },
  { nome: 'inline', tipo: 'boolean', padrao: 'false', descricao: 'Exibe só o código em uma etiqueta no texto.' },
  { nome: 'copyable', tipo: 'boolean', padrao: 'true', descricao: 'Inclui o botão de cópia no bloco.' },
  { nome: 'copyLabel, copiedLabel, copyErrorLabel', tipo: 'string', descricao: 'Rótulos de cópia, sucesso e erro.' },
  { nome: 'copyButtonProps', tipo: 'LaviniButtonProps', descricao: 'Personaliza a ação. Use preventDefault no clique para cancelar a cópia.' },
  { nome: 'onCopy', tipo: '(code: string) => void', descricao: 'Recebe o trecho após a cópia.' },
  { nome: 'onCopyError', tipo: '(error: Error) => void', descricao: 'Recebe a falha de acesso à área de transferência.' },
  { nome: 'maxHeight', tipo: 'number | string', descricao: 'Altura máxima da área rolável.' },
  { nome: 'preProps', tipo: 'LaviniCodeBlockPreProps', descricao: 'Atributos do elemento pre.' },
  { nome: 'footer', tipo: 'ReactNode', descricao: 'Nota abaixo do código.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Componente com arquivo', largura: 'media', render: Contador },
  { titulo: 'Comando no terminal', largura: 'media', render: Busca },
  { titulo: 'Dados com rolagem', largura: 'curta', render: Dados },
  { titulo: 'No meio da frase', largura: 'curta', render: EmLinha },
  { titulo: 'Código compacto lateral', largura: 'media', render: Lateral },
];

export function Miniatura() {
  return <LaviniCodeBlock style={{ width: '18.4rem' }} language="ts" filename="horta.ts"
    code={'const muda = "alecrim";\nconst vasos = 12;'} />;
}

export function Contador() {
  return (
    <LaviniCodeBlock language="tsx" filename="Acervo.tsx" code={`export function Acervo() {
  const livros = 28;
  return (
    <span title="Acervo">
      {livros} livros
    </span>
  );
}`} />
  );
}

export function Busca() {
  return (
    <LaviniCodeBlock language="bash" code={'grep -in "ipê" herbario.txt'}
      footer="Encontra as linhas que mencionam o ipê, sem distinguir maiúsculas." />
  );
}

export function Dados() {
  return (
    <LaviniCodeBlock language="json" filename="edicao.json" maxHeight="8rem" copyable={false}
      preProps={{ 'aria-label': 'Dados da edição' }} code={`{
  "titulo": "Jornal da escola",
  "numero": 12,
  "paginas": 8,
  "publicado": true
}`} />
  );
}

export function EmLinha() {
  return <span>Use <LaviniCodeBlock inline code="text-align: center" /> para centralizar a legenda.</span>;
}


export function Lateral() {
  return <LaviniCodeBlock code="npm install lavini-ui" language="bash" layout="side" compact wrap showLanguage={false} selectOnCopyError />;
}
