import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniCard } from '../card';
import { LaviniText } from '../text';
import { LaviniResizable } from './resizable';

export const props: Prop[] = [
  { nome: 'initialWidth', tipo: 'number', padrao: '420', descricao: 'Largura inicial do conteúdo em pixels.' },
  { nome: 'minWidth, maxWidth', tipo: 'number', padrao: '180, 800', descricao: 'Limites em pixels, respeitando a largura disponível.' },
  { nome: 'width', tipo: 'number', descricao: 'Largura controlada em pixels.' },
  { nome: 'onWidthChange', tipo: '(width: number) => void', descricao: 'Recebe a nova largura solicitada.' },
  { nome: 'handleLabel', tipo: 'string', padrao: 'Largura do painel', descricao: 'Nome acessível do puxador.' },
  { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Impede ajustes com o ponteiro e o teclado.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Prova de diagramação', largura: 'media', render: Coluna,
    nota: 'Arraste a divisa ou use ← e →. Com Shift, ajuste um pixel por vez. Home e End vão aos limites. Enter recolhe ou restaura a coluna.' },
  { titulo: 'Prévia com largura controlada', largura: 'media', render: Previa,
    nota: 'Pressione Escape durante o arraste para voltar à largura anterior.' },
];

export function Miniatura() {
  return (
    <LaviniResizable inert initialWidth={248} style={{ width: 292 }}>
      <LaviniCard layout="horizontal" image="/fotos/login-study.webp"
        badges={<LaviniBadge>Leitura</LaviniBadge>} title="À janela" />
    </LaviniResizable>
  );
}

export function Coluna() {
  return (
    <LaviniResizable minWidth={208} initialWidth={544} handleLabel="Largura da coluna">
      <LaviniCard layout="horizontal" image="/fotos/login-study.webp" badges={<LaviniBadge>Literatura</LaviniBadge>}
        title={<>Livros à <em>janela</em></>}
        description="A sala de leitura ganhou um canto para quem gosta de ler ao sol." />
    </LaviniResizable>
  );
}

export function Previa() {
  const [width, setWidth] = useState(376);
  return (
    <div style={{ display: 'grid', gap: 'var(--lavini-gap)', justifyItems: 'start' }}>
      <LaviniResizable width={width} onWidthChange={setWidth} minWidth={180}
        handleLabel="Largura do resumo" style={{ width: '100%' }}>
        <LaviniCard>
          <LaviniText variant="kicker">Crônica</LaviniText>
          <LaviniText variant="title" size="lg" style={{ marginBlock: '.6rem' }}>O último <em>sinal</em></LaviniText>
          <LaviniText tone="soft">Faltavam cinco minutos para a aula acabar. No corredor, a bola já quicava.</LaviniText>
        </LaviniCard>
      </LaviniResizable>
      <LaviniButton variant="secondary" size="sm" onClick={() => setWidth(width === 376 ? 216 : 376)}>
        {width === 376 ? 'Ver coluna estreita' : 'Restaurar largura'}
      </LaviniButton>
    </div>
  );
}
