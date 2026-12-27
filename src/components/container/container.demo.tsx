import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniText } from '../text';
import { LaviniStack } from '../stack';
import { LaviniContainer } from './container';

export const props: Prop[] = [
  { nome: 'as', tipo: 'ElementType', padrao: 'div', descricao: 'Elemento que recebe os atributos e a referência.' },
  { nome: 'maxWidth', tipo: 'LaviniResponsive<sm | md | lg | xl | string | number>', padrao: 'xl', descricao: 'Limita a largura a 36, 48, 64 ou 80rem, uma medida CSS ou pixels.' },
  { nome: 'fluid', tipo: 'boolean', padrao: 'false', descricao: 'Usa toda a largura do elemento pai.' },
  { nome: 'padding', tipo: 'LaviniResponsive<LaviniSpace>', descricao: 'Recuo interno nos dois eixos. Aceita xs, sm, md, lg, xl, pixels ou medida CSS.' },
  { nome: 'paddingInline', tipo: 'LaviniResponsive<LaviniSpace>', padrao: 'md', descricao: 'Recuo lateral, já incluído na largura máxima.' },
  { nome: 'paddingBlock', tipo: 'LaviniResponsive<LaviniSpace>', padrao: '0', descricao: 'Recuo acima e abaixo.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Largura de leitura', nota: 'Os fios indicam os limites da coluna apenas nesta demonstração.', largura: 'cheia', render: Leitura },
  { titulo: 'Fotografia em toda a largura', largura: 'media', render: Paisagem },
];

export function Miniatura() {
  return (
    <LaviniContainer className="lavini-container-guide" maxWidth={256} padding="md">
      <LaviniText variant="kicker">256 px</LaviniText>
      <LaviniText variant="title" size="md" align="center">Cartas do <em>bairro</em></LaviniText>
      <LaviniText size="sm" align="center" tone="soft" wrap="balance">Uma varanda, seis ruas e muitas histórias.</LaviniText>
    </LaviniContainer>
  );
}

export function Leitura() {
  return (
    <LaviniContainer as="article" className="lavini-container-guide" maxWidth="sm"
      paddingInline={{ base: 'md', sm: 'xl' }} paddingBlock="lg">
      <LaviniText variant="kicker">Até 36 rem</LaviniText>
      <LaviniStack gap="sm">
        <LaviniText variant="title" size="lg">Cartas do <em>bairro</em></LaviniText>
        <LaviniText tone="soft" wrap="pretty" spacing="relaxed">
          A redação pediu que cada turma descrevesse o caminho até a escola.
          O que chegou foi um mapa feito de lembranças. Tinha o cheiro do pão da esquina,
          a sombra de um pé de manga e o barulho da primeira bicicleta na rua antes das sete.
        </LaviniText>
      </LaviniStack>
    </LaviniContainer>
  );
}

export function Paisagem() {
  return (
    <LaviniContainer className="lavini-container-guide" fluid padding="md">
      <LaviniText variant="kicker">100% da largura</LaviniText>
      <img className="lavini-container-landscape" src="/fotos/home-city.webp"
        alt="Vista do bairro com o centro da cidade ao fundo" />
    </LaviniContainer>
  );
}
