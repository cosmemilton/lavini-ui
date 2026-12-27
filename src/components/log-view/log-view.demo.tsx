import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniLogView, type LaviniLogEntry } from './log-view';

export const props: Prop[] = [
  { nome: 'entries', tipo: 'readonly LaviniLogEntry[]', obrigatoria: true, descricao: 'Etapas em ordem, com text, status, meta e id opcional. Use o comando executado como texto.' },
  { nome: 'label', tipo: 'ReactNode', descricao: 'Título da execução.' },
  { nome: 'maxHeight', tipo: 'string | number', descricao: 'Limita a altura da lista e habilita a rolagem.' },
  { nome: 'autoScroll', tipo: 'boolean', padrao: 'false', descricao: 'Vai ao fim sempre que as entradas mudam.' },
  { nome: 'live', tipo: 'boolean', padrao: 'false', descricao: 'Anuncia novas linhas sem interromper a leitura.' },
  { nome: 'statusLabels', tipo: 'Partial<Record<LaviniLogEntryStatus, string>>', descricao: 'Nomes acessíveis de um ou mais estados.' },
  { nome: 'statusMarkers', tipo: 'Partial<Record<LaviniLogEntryStatus, ReactNode>>', descricao: 'Glifos para pending, running, done, failed ou skipped.' },
  { nome: 'endLabel, emptyLabel', tipo: 'string', descricao: 'Rótulos do atalho para o fim e do histórico vazio.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Publicação do jornal', largura: 'media', render: Publicacao },
  { titulo: 'Histórico com rolagem', largura: 'media', render: Historico },
  { titulo: 'Acompanhar o preparo', largura: 'media', render: Preparo },
];

export function Miniatura() {
  return (
    <div style={{ width: 290 }}>
      <LaviniLogView label="Jornal escolar" entries={[
        { meta: '15:02', text: 'npm ci', status: 'done' },
        { meta: '15:03', text: 'npm test', status: 'running' },
        { meta: '—', text: 'npm run build' },
      ]} />
    </div>
  );
}

export function Publicacao() {
  return (
    <LaviniLogView label="Jornal escolar" entries={[
      { meta: '15:02:21', text: 'npm ci', status: 'done' },
      { meta: '15:03:09', text: 'npm run lint', status: 'done' },
      { meta: '15:03:28', text: 'npm test -- --run', status: 'running' },
      { meta: '—', text: 'npm run build' },
    ]} />
  );
}

export function Historico() {
  return (
    <LaviniLogView label="Herbário" maxHeight={174} statusLabels={{ failed: 'Imagem ausente' }}
      statusMarkers={{ failed: '!' }} entries={[
        { text: 'mkdir -p fotos/miniaturas', status: 'done' },
        { text: 'cd fotos', status: 'done' },
        { text: 'magick ipe.jpg -resize 480 miniaturas/ipe.webp', status: 'done' },
        { text: 'magick lirio.jpg -resize 480 miniaturas/lirio.webp', status: 'done' },
        { text: 'magick acacia.jpg -resize 480 miniaturas/acacia.webp', status: 'failed' },
        { text: 'magick identify miniaturas/acacia.webp', status: 'skipped' },
        { text: 'du -sh miniaturas', status: 'done' },
      ]} />
  );
}

export function Preparo() {
  const [linhas, atualizar] = useState<LaviniLogEntry[]>([]);
  const comandos = ['mkdir acervo', 'cd acervo', 'npm init -y', 'npm pkg get name'];
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <LaviniLogView autoScroll live label="Acervo digital" maxHeight="6rem" entries={linhas} />
      <LaviniButton variant="secondary" disabled={linhas.length === comandos.length}
        onClick={() => atualizar([...linhas, { text: comandos[linhas.length], status: 'done' }])}>
        Simular próxima etapa
      </LaviniButton>
    </div>
  );
}
