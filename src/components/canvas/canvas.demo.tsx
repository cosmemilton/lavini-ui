import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniCard } from '../card';
import { LaviniText } from '../text';
import { LaviniCanvas } from './canvas';

export const props: Prop[] = [
  { nome: 'pattern', tipo: 'dots | grid | none', padrao: 'dots', descricao: 'Pétalas, malha de linhas ou fundo liso.' },
  { nome: 'align', tipo: 'center | start', padrao: 'center', descricao: 'Centraliza ou posiciona a folha no início da mesa.' },
  { nome: 'contentWidth', tipo: 'string | number', padrao: '100%', descricao: 'Largura simulada do conteúdo, limitada ao espaço disponível.' },
  { nome: 'minHeight', tipo: 'string | number', padrao: '18rem', descricao: 'Altura mínima da mesa.' },
  { nome: 'padding', tipo: 'LaviniSpace', padrao: 'clamp(1rem, 4vw, 2rem)', descricao: 'Recuo entre a mesa e o conteúdo.' },
  { nome: 'framed', tipo: 'boolean', padrao: 'true', descricao: 'Coloca a composição sobre uma folha com sombra.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Ficha do herbário', largura: 'media', render: Herbario },
  { titulo: 'Prova de coluna', nota: 'Confira o texto na largura de uma coluna do jornal.', largura: 'media', render: Coluna },
  { titulo: 'Mesa lisa', nota: 'O cartão já tem sua própria superfície.', largura: 'media', render: Lisa },
];

export function Miniatura() {
  return (
    <LaviniCanvas style={{ width: 290 }} contentWidth={190} minHeight={166} padding="md">
      <div className="lavini-canvas-folio">
        <LaviniText variant="kicker">Flora</LaviniText>
        <LaviniText variant="title">Lavini UI</LaviniText>
      </div>
    </LaviniCanvas>
  );
}

export function Herbario() {
  return (
    <LaviniCanvas contentWidth={390} pattern="dots">
      <div className="lavini-canvas-press">
        <img decoding="sync" fetchPriority="high" src="/fotos/login-study.webp" alt="Flores lilases em um vaso" />
        <div className="lavini-canvas-folio">
          <LaviniText variant="kicker">Flora</LaviniText>
          <LaviniText variant="title" as="h3" size="lg">Lavini UI</LaviniText>
          <LaviniText variant="note">Pátio da escola · Setembro</LaviniText>
        </div>
      </div>
    </LaviniCanvas>
  );
}

export function Coluna() {
  return (
    <LaviniCanvas contentWidth="20rem" pattern="grid" align="start" padding="lg">
      <article className="lavini-canvas-folio">
        <LaviniText variant="kicker">Crônica</LaviniText>
        <LaviniText variant="title" as="h3">As cores de <em>setembro</em></LaviniText>
        <LaviniText size="sm">Da janela da sala, vi a primeira flor cair no caderno de chamada. A aula de primavera começou ali.</LaviniText>
      </article>
    </LaviniCanvas>
  );
}

export function Lisa() {
  return (
    <LaviniCanvas pattern="none" contentWidth={420} minHeight={200} framed={false}>
      <LaviniCard layout="horizontal" image="/fotos/home-notebook.webp"
        badges={<LaviniBadge>Oficina</LaviniBadge>} title="Caderno de botânica" />
    </LaviniCanvas>
  );
}
