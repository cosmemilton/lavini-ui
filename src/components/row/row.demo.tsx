import type { Exemplo, Prop } from '@catalogo/tipos';
import { useState } from 'react';
import { ArrowRight, Bookmark } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniField } from '../field';
import { LaviniText } from '../text';
import { flowProps, wrapProp } from '../box/props.demo';
import { LaviniRow } from './row';

export const props: Prop[] = [wrapProp, ...flowProps];
export const exemplos: Exemplo[] = [
  { titulo: 'Assinatura da crônica', largura: 'media', render: Assinatura },
  { titulo: 'Campo e ação pela base', largura: 'curta', render: Edicao },
];

export function Miniatura() {
  return (
    <LaviniRow surface="glass" width={290} padding="md" align="center" gap="sm">
      <img className="lavini-row-avatar" src="/fotos/home-cat.webp" alt="" />
      <div className="lavini-row-signature">
        <LaviniText variant="title" size="sm">Gato Fubá</LaviniText>
        <LaviniText size="sm" tone="soft">12 de abril</LaviniText>
      </div>
      <LaviniButton size="sm" aria-label="Guardar crônica" shape="circle" variant="soft"
        iconOnly icon={<Bookmark />} />
    </LaviniRow>
  );
}

export function Assinatura() {
  const [saved, setSaved] = useState(false);
  return (
    <LaviniRow as="footer" surface="glass" padding="md" align="center" gap={{ base: 'sm', sm: 'md' }}>
      <img className="lavini-row-avatar" src="/fotos/home-cat.webp" alt="" />
      <LaviniRow align="baseline" gap="sm" grow>
        <LaviniRow align="baseline" gap={{ base: 'xs', sm: 'md' }} wrap className="lavini-row-signature">
          <LaviniText variant="title" size="md" as="span">Gato Fubá</LaviniText>
          <LaviniText as="time" dateTime="2026-04-12" size="sm" tone="soft">12 de abril</LaviniText>
        </LaviniRow>
        <LaviniButton size="sm" variant={saved ? 'primary' : 'soft'} shape="pill"
          style={{ flexShrink: 0 }} aria-pressed={saved}
          trailingIcon={<Bookmark />} onClick={() => setSaved(!saved)}>
          Guardar
        </LaviniButton>
      </LaviniRow>
    </LaviniRow>
  );
}

export function Edicao() {
  const [cover, setCover] = useState('/fotos/home-cat.webp');
  return (
    <LaviniRow as="form" action={cover} align="end" gap="sm" className="lavini-row-filter">
      <LaviniField control="native" label="Edição do jornal" htmlFor="edicao-jornal" reserveMessage={false}>
        <select id="edicao-jornal" value={cover} onChange={event => setCover(event.target.value)}>
          <option value="/fotos/home-cat.webp">Abril</option>
          <option value="/fotos/home-notebook.webp">Março</option>
          <option value="/fotos/home-city.webp">Fevereiro</option>
        </select>
      </LaviniField>
      <LaviniButton type="submit" trailingIcon={<ArrowRight />}>Ver capa</LaviniButton>
    </LaviniRow>
  );
}
