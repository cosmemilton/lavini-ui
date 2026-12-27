import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { flowProps } from '../box/props.demo';
import { LaviniRow } from '../row';
import { LaviniText } from '../text';
import { LaviniCol } from './col';

export const props: Prop[] = flowProps;
export const exemplos: Exemplo[] = [
  { titulo: 'A coluna e a fotografia', largura: 'media', render: Jornal,
    nota: 'Na tela estreita, a imagem passa para baixo da crônica e ganha a largura do texto.' },
  { titulo: 'Ficha de observação', largura: 'curta', render: Ficha },
];

export function Miniatura() {
  return (
    <LaviniCol width={274} gap="sm">
      <LaviniText variant="kicker">Crônica</LaviniText>
      <LaviniText variant="title" size="md">O sino e o <em>sabiá</em></LaviniText>
      <LaviniText className="lavini-col-lead" size="sm">
        Antes do sinal, o pátio já tinha sua primeira aula de canto. O mestre era um sabiá.
      </LaviniText>
    </LaviniCol>
  );
}

export function Jornal() {
  return (
    <LaviniRow as="article" wrap gap="lg" surface="glass" padding="lg">
      <LaviniCol grow width={{ base: '100%', md: '48%' }} gap="sm">
        <LaviniText variant="kicker">Crônica</LaviniText>
        <LaviniText variant="title" size="lg">O sino e o <em>sabiá</em></LaviniText>
        <LaviniText className="lavini-col-lead" wrap="pretty">
          Antes do sinal, o pátio já tinha sua primeira aula de canto. O mestre era um
          sabiá no galho mais alto do jardim. Quando o sino tocou, ele fez uma pausa.
        </LaviniText>
        <LaviniText wrap="pretty">Depois voltou ao primeiro verso e a turma inteira fez silêncio.</LaviniText>
      </LaviniCol>
      <LaviniCol as="figure" margin={0} width={{ base: '100%', md: '39%' }} gap="sm" justify="center">
        <img className="lavini-col-still" src="/fotos/home-school-blossoms.webp" alt="Árvore em flor no pátio" />
        <LaviniText as="figcaption" size="sm" tone="soft">O jardim antes da primeira aula.</LaviniText>
      </LaviniCol>
    </LaviniRow>
  );
}

export function Ficha() {
  return (
    <LaviniCol as="article" surface="tint" padding="lg" align="start" gap="sm">
      <LaviniBadge variant="outline">Herbário · 08</LaviniBadge>
      <LaviniText variant="title" size="lg">Manjericão</LaviniText>
      <LaviniText size="sm" tone="inherit" wrap="pretty">
        Folhas ovais, aroma de cravo e flores brancas. A primeira muda veio da cozinha da escola.
      </LaviniText>
    </LaviniCol>
  );
}
