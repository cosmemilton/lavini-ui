import type { Exemplo, Prop } from '@catalogo/tipos';
import { Sun } from 'lucide-react';
import { LaviniIcon } from '../icon';
import { LaviniText } from '../text';
import { LaviniBox } from './box';
import { boxProps } from './props.demo';

export const props: Prop[] = boxProps;
export const exemplos: Exemplo[] = [
  { titulo: 'Quatro pesos para o mesmo convite', largura: 'cheia', render: Convites },
  { titulo: 'Uma janela para o jardim', largura: 'media', render: Jardim,
    nota: 'A moldura se alarga conforme a tela. A foto conserva a altura e muda de enquadramento.' },
];

export function Miniatura() {
  return (
    <LaviniBox surface="deep" padding="lg" width={274} className="lavini-box-visit" elevation="card">
      <LaviniText variant="kicker" tone="inherit">Visita</LaviniText>
      <LaviniText variant="title" tone="inherit" size="md">Estufa aberta</LaviniText>
      <LaviniText size="sm" tone="inherit" className="lavini-box-schedule">
        <LaviniIcon size={17} color="currentColor"><Sun /></LaviniIcon> Quinta, às 14h
      </LaviniText>
    </LaviniBox>
  );
}

export function Convites() {
  return (
    <div className="lavini-box-samples">
      {(['none', 'glass', 'tint', 'deep'] as const).map(surface => (
        <LaviniBox key={surface} as="article" surface={surface} padding="lg" className="lavini-box-visit">
          <LaviniText variant="kicker" tone="inherit">Visita</LaviniText>
          <LaviniText variant="title" size="md" tone="inherit">Estufa aberta</LaviniText>
          <LaviniText size="sm" tone="inherit" className="lavini-box-schedule">
            <LaviniIcon size={17} color="currentColor"><Sun /></LaviniIcon> Quinta, às 14h
          </LaviniText>
        </LaviniBox>
      ))}
    </div>
  );
}

export function Jardim() {
  return (
    <LaviniBox as="figure" surface="glass" margin={0} marginInline="auto" padding="sm"
      width={{ base: '100%', md: '85%' }} minWidth="min(16rem, 100%)" maxWidth={560}>
      <LaviniBox height={{ base: 164, sm: 216 }} overflow="hidden" radius="photo">
        <img src="/fotos/login-study.webp" alt="Flores lilás perto da janela"
          style={{ display: 'block', borderRadius: 'inherit', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%' }} />
      </LaviniBox>
      <LaviniBox as="figcaption" padding="sm" paddingBlock="md">
        <LaviniText variant="kicker">Flores de outubro</LaviniText>
      </LaviniBox>
    </LaviniBox>
  );
}
