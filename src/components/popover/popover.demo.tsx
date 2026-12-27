import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, CalendarDays, PencilLine, Check } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { Stem } from '../../internal/layer';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import { LaviniText } from '../text';
import { LaviniPopover } from './popover';

export const props: Prop[] = [
  { nome: 'trigger', tipo: 'ReactElement | (controls) => ReactElement', obrigatoria: true, descricao: 'Elemento que recebe a ref, os eventos e atributos de acessibilidade.' },
  { nome: 'children', tipo: 'ReactNode | (controls) => ReactNode', descricao: 'Conteúdo do painel. A função recebe open, setOpen, toggle e close.' },
  { nome: 'side', tipo: "'top' | 'bottom' | 'left' | 'right'", padrao: "'bottom'", descricao: 'Lado preferido quando há espaço.' },
  { nome: 'align', tipo: "'start' | 'center' | 'end'", padrao: "'center'", descricao: 'Alinhamento ao gatilho.' },
  { nome: 'width', tipo: 'string | number', padrao: "'20rem'", descricao: 'Largura em CSS ou pixels.' },
  { nome: 'maxWidth', tipo: 'string | number', descricao: 'Limite adicional à largura disponível.' },
  { nome: 'open / defaultOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Notifica a intenção de abrir ou fechar.' },
  { nome: 'dismissOnEscape', tipo: 'boolean', padrao: 'true', descricao: 'Fecha com Escape e devolve o foco ao gatilho.' },
  { nome: 'dismissOnOutsidePress', tipo: 'boolean', padrao: 'true', descricao: 'Fecha ao clicar fora.' },
  { nome: 'initialFocusRef', tipo: 'RefObject<HTMLElement | null>', descricao: 'Primeiro elemento a receber o foco.' },
  { nome: 'portal', tipo: 'boolean', padrao: 'true', descricao: 'Transporta o painel preservando o tema do gatilho.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Próximo encontro', largura: 'curta', render: Encontro },
  { titulo: 'Edição rápida', nota: 'Escape descarta a alteração.', largura: 'curta', render: Edicao },
  { titulo: 'Posição do painel', nota: 'O painel muda de lado quando falta espaço.', largura: 'curta', render: Posicoes },
];

export function Encontro() {
  return (
    <LaviniPopover trigger={<LaviniButton data-abrir="click" icon={<CalendarDays />} variant="secondary">Ver encontro</LaviniButton>}
      align="start" aria-label="Encontro do clube de leitura">
      {({ close }) => (
        <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
          <LaviniText variant="kicker">Clube de leitura</LaviniText>
          <LaviniText variant="title">À sombra do <em>ipê</em></LaviniText>
          <LaviniText tone="soft">Sexta, às 15h, no jardim da escola. Traga um poema para a roda.</LaviniText>
          <LaviniButton size="sm" variant="soft" icon={<Check />} onClick={close}>Entendi</LaviniButton>
        </div>
      )}
    </LaviniPopover>
  );
}

export function Edicao() {
  const [name, setName] = useState('Diário da horta');
  const [open, setOpen] = useState(false);
  return (
    <LaviniPopover open={open} onOpenChange={setOpen} align="start" aria-label="Editar título"
      trigger={({ open }) => <LaviniButton data-abrir="click" active={open} variant="soft" icon={<PencilLine />}>{name}</LaviniButton>}>
      <form style={{ display: 'grid', gap: '1rem' }} onSubmit={event => {
        event.preventDefault();
        const value = String(new FormData(event.currentTarget).get('title')).trim();
        if (value) { setName(value); setOpen(false); }
      }}>
        <LaviniInput label="Título do caderno" name="title" defaultValue={name} required maxLength={32} reserveMessage={false} />
        <LaviniButton type="submit" size="sm">Salvar título</LaviniButton>
      </form>
    </LaviniPopover>
  );
}

export function Posicoes() {
  const sides = [
    ['bottom', 'Abrir abaixo', ArrowDown], ['right', 'Abrir à direita', ArrowRight],
    ['left', 'Abrir à esquerda', ArrowLeft], ['top', 'Abrir acima', ArrowUp],
  ] as const;
  return (
    <div style={{
      display: 'grid', justifyContent: 'center', placeItems: 'center', gap: 20,
      gridTemplate: '". bottom ." auto "right agenda left" 6rem ". top ." auto / auto minmax(0, 13rem) auto',
    }}>
      <LaviniText variant="title" size="sm" align="center" style={{ gridArea: 'agenda' }}>Agenda da <em>turma</em></LaviniText>
      {sides.map(([side, label, Arrow]) => (
        <LaviniPopover key={side} side={side} width="13rem" aria-label="Visita ao herbário"
          trigger={<LaviniButton data-abrir="click" iconOnly shape="circle" style={{ gridArea: side }}
            variant="soft" icon={<Arrow />} aria-label={label} />}>
          <LaviniText variant="title" size="sm">Visita ao <em>herbário</em></LaviniText>
          <LaviniText variant="note" style={{ marginTop: '.5rem' }}>Quinta-feira, às 9h.</LaviniText>
        </LaviniPopover>
      ))}
    </div>
  );
}

export function Miniatura() {
  return (
    <div style={{ display: 'grid', gap: 20, justifyItems: 'center' }}>
      <LaviniButton size="sm" variant="secondary" icon={<CalendarDays />}>Ver encontro</LaviniButton>
      <div className="lavini-popover" style={{ width: '16.5rem', boxShadow: 'var(--lavini-shadow-pill)' }}>
        <Stem />
        <div className="lavini-popover-body" style={{ display: 'grid', gap: '.5rem' }}>
          <LaviniText variant="title">À sombra do <em>ipê</em></LaviniText>
          <LaviniText variant="note">Sexta, às 15h, no jardim da escola.</LaviniText>
        </div>
      </div>
    </div>
  );
}
