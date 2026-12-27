import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownLeft, ArrowDownRight, ArrowUp, ArrowUpLeft, ArrowUpRight, X } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniText } from '../text';
import { LaviniPortal, type LaviniPortalPosition } from './portal';

export const props: Prop[] = [
  { nome: 'position', tipo: 'LaviniPortalPosition', descricao: 'Fixa a cápsula no topo ou na base, à esquerda, ao centro ou à direita.' },
  { nome: 'offset', tipo: 'number | string', descricao: 'Recuo da borda em px ou medida CSS.' },
  { nome: 'container', tipo: 'HTMLElement | ShadowRoot', descricao: 'Destino do conteúdo. Por padrão usa o portal pai ou o corpo do documento.' },
  { nome: 'source', tipo: 'Element', descricao: 'Elemento que fornece o tema. Por padrão usa o local de origem.' },
  { nome: 'disabled', tipo: 'boolean', descricao: 'Renderiza na própria árvore, inclusive no servidor.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Posição da leitura', nota: 'Escolha um ponto da janela. Escape fecha a cápsula.', largura: 'curta', render: Janela },
  { titulo: 'Destino dentro da página', largura: 'curta', render: Destino },
];

const points = [
  ['top-left', 'Topo à esquerda', ArrowUpLeft], ['top-center', 'Topo ao centro', ArrowUp],
  ['top-right', 'Topo à direita', ArrowUpRight], ['bottom-left', 'Base à esquerda', ArrowDownLeft],
  ['bottom-center', 'Base ao centro', ArrowDown], ['bottom-right', 'Base à direita', ArrowDownRight],
] as const;

export function Janela() {
  const [position, setPosition] = useState<LaviniPortalPosition>();
  const origin = useRef<HTMLButtonElement>(null);
  const active = points.find(([key]) => key === position);
  function close() {
    setPosition(undefined);
    origin.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!position) return;
    const dismiss = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [position]);
  return (
    <div className="lavini-portal-map lavini-ribbon" role="group" aria-label="Posição da leitura">
      {points.map(([key, label, Arrow]) => (
        <LaviniButton key={key} shape="circle" iconOnly variant={position === key ? 'primary' : 'soft'}
          aria-label={label} aria-pressed={position === key} icon={<Arrow />}
          data-abrir={key === 'top-right' ? 'click' : undefined}
          onClick={event => {
            origin.current = event.currentTarget;
            setPosition(position === key ? undefined : key);
          }} />
      ))}
      <span className="lavini-portal-location">
        <LaviniText as="span" variant="title">{active?.[1] ?? <>Caderno de <em>campo</em></>}</LaviniText>
      </span>
      {position && <LaviniPortal position={position} className="lavini-portal-pin">
        Folha 3 de 8
        <LaviniButton iconOnly size="sm" variant="soft" shape="circle" aria-label="Fechar" icon={<X />} onClick={close} />
      </LaviniPortal>}
    </div>
  );
}

export function Destino() {
  const [destination, setDestination] = useState<HTMLDivElement | null>(null);
  return (
    <>
      {destination && (
        <LaviniPortal container={destination}>
          <LaviniText variant="title">O jardim da <em>escola</em></LaviniText>
          <LaviniText variant="note">Crônicas da turma · 8 folhas</LaviniText>
        </LaviniPortal>
      )}
      <div ref={setDestination} className="lavini-portal-destination">
        <LaviniText variant="kicker">Clube de leitura</LaviniText>
      </div>
    </>
  );
}

export function Miniatura() {
  return (
    <div className="lavini-portal-map lavini-ribbon" data-preview>
      {points.slice(0, 5).map(([key, , Arrow]) => <Arrow key={key} className="lavini-portal-point" />)}
      <LaviniPortal disabled position="bottom-right">Folha 3</LaviniPortal>
    </div>
  );
}
