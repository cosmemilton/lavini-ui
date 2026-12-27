import type { Exemplo, Prop } from '@catalogo/tipos';
import { ArrowRight, Camera, MapPin } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniBox } from '../box';
import { flowProps, wrapProp } from '../box/props.demo';
import { LaviniIcon } from '../icon';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniRow } from '../row';
import { LaviniText } from '../text';
import { LaviniStack } from './stack';

export const props: Prop[] = [
  { nome: 'direction', tipo: 'LaviniResponsive<column | row | vertical | horizontal>', padrao: 'column', descricao: 'Eixo da pilha por faixa de tela.' },
  { nome: 'divider', tipo: 'boolean', padrao: 'false', descricao: 'Fio entre os filhos que acompanha a direção da pilha.' },
  wrapProp, ...flowProps,
];

export const exemplos: Exemplo[] = [
  { titulo: 'Cartão de publicação', largura: 'media', render: Publicacao },
  { titulo: 'Ficha da fotografia', largura: 'media', render: Legenda },
];

export function Miniatura() {
  return (
    <LaviniStack as="article" surface="glass" padding="sm" width={268} gap="sm">
      <LaviniBox position="relative" height={76} radius="photo">
        <img className="lavini-stack-photo" src="/fotos/home-notebook.webp" alt="" />
      </LaviniBox>
      <LaviniStack paddingInline="sm" paddingBlock="xs" gap="xs" align="start">
        <LaviniBadge>Diário de campo</LaviniBadge>
        <LaviniText variant="title" size="sm">Uma cidade no <em>papel</em></LaviniText>
      </LaviniStack>
    </LaviniStack>
  );
}

export function Publicacao() {
  return (
    <LaviniStack as="article" surface="glass" direction={{ base: 'column', sm: 'row' }}
      padding="sm" gap="sm">
      <LaviniBox position="relative" width={{ base: '100%', sm: '40%' }} minHeight={150} radius="photo">
        <img className="lavini-stack-photo" src="/fotos/home-city.webp" alt="Casas da cidade ao entardecer" />
      </LaviniBox>
      <LaviniStack width={{ base: '100%', sm: '60%' }} align="start" gap="sm" padding="sm" paddingBlock="xs">
        <LaviniRow gap="sm" wrap>
          <LaviniBadge>Diário de campo</LaviniBadge>
          <LaviniBadge variant="outline">Geografia</LaviniBadge>
        </LaviniRow>
        <LaviniText variant="title" size="md">Uma cidade no <em>papel</em></LaviniText>
        <LaviniText size="sm" tone="soft" wrap="pretty">Do alto do morro, a turma desenhou o caminho de casa até a escola.</LaviniText>
        <a className="lavini-stack-link lavini-focusable" href="/fotos/home-city.webp">
          Ver fotografia <LaviniIcon size={17}><ArrowRight /></LaviniIcon>
        </a>
      </LaviniStack>
    </LaviniStack>
  );
}

export function Legenda() {
  return (
    <LaviniStack divider direction={{ base: 'column', sm: 'row' }} gap="lg" justify="center">
      <LaviniRow align="center" gap="sm">
        <LaviniIconBadge icon={<MapPin />} />
        <LaviniText variant="title" size="sm">Alto do Morro</LaviniText>
      </LaviniRow>
      <LaviniRow align="center" gap="sm">
        <LaviniIconBadge icon={<Camera />} />
        <LaviniText variant="title" size="sm">Clube de fotografia</LaviniText>
      </LaviniRow>
    </LaviniStack>
  );
}
