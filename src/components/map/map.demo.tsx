import 'leaflet/dist/leaflet.css';
import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniMap, type LaviniMapPosition } from './map';

export const props: Prop[] = [
  { nome: 'markers', tipo: 'LaviniMapMarker[]', descricao: 'Pontos com id, position, label, popup, defaultOpen, tone ou color.' },
  { nome: 'center', tipo: 'LaviniMapPosition', descricao: 'Centro com lat e lng. Sem pontos nem centro, abre no Brasil.' },
  { nome: 'zoom / maxZoom', tipo: 'number', descricao: 'Ampliação inicial e limite de aproximação.' },
  { nome: 'height', tipo: 'number | string', padrao: '360', descricao: 'Altura em pixels ou unidade CSS.' },
  { nome: 'fitMarkers', tipo: 'boolean', descricao: 'Enquadra os pontos. Ativo por padrão sem center.' },
  { nome: 'value / defaultValue', tipo: 'LaviniMapPosition | null', descricao: 'Local controlado ou inicial da seleção.' },
  { nome: 'onPick', tipo: '(position: LaviniMapPosition) => void', descricao: 'Ativa a escolha por clique, arraste ou Enter no centro do mapa.' },
  { nome: 'onMarkerClick', tipo: '(marker: LaviniMapMarker) => void', descricao: 'Recebe o ponto consultado.' },
  { nome: 'onReady', tipo: '(map: Leaflet.LaviniMap) => void', descricao: 'Entrega o mapa com o enquadramento inicial.' },
  { nome: 'tileUrl / tileAttribution', tipo: 'string / ReactNode', descricao: 'Fonte e crédito dos ladrilhos. Usa OpenStreetMap por padrão.' },
  { nome: 'darkTiles', tipo: 'boolean', descricao: 'Força ou desativa o filtro noturno. Quando omitido, acompanha o tema.' },
  { nome: 'scrollWheelZoom', tipo: 'boolean', padrao: 'false', descricao: 'Permite aproximar com a roda do mouse.' },
  { nome: 'labels', tipo: 'LaviniMapLabels', descricao: 'Substitui os textos dos controles e instruções.' },
];

export function Miniatura() {
  return <LaviniMap height={178} center={{ lat: -8.0612, lng: -34.873 }} zoom={15}
    markers={[
      { id: 1, label: 'Marco Zero', position: { lat: -8.0631, lng: -34.8711 } },
      { id: 2, label: 'Rua do Bom Jesus', position: { lat: -8.0605, lng: -34.8723 }, tone: 'success' },
    ]} />;
}

export function Roteiro() {
  return <LaviniMap aria-label="Passeio pelo Recife Antigo" markers={[
    { id: 'praca', label: 'Marco Zero', position: { lat: -8.0631, lng: -34.8711 },
      defaultOpen: true, popup: <><strong>Marco Zero</strong><br />Saída às 8h.</> },
    { id: 'arsenal', label: 'Praça do Arsenal', position: { lat: -8.05938, lng: -34.87195 },
      tone: 'info', popup: 'Fotografe a fachada da Torre Malakoff.' },
    { id: 'parque', label: 'Parque das Esculturas', position: { lat: -8.0622, lng: -34.8682 },
      tone: 'success', popup: 'Desenhe o perfil da cidade vista do parque.' },
  ]} />;
}

export function Encontro() {
  const [local, escolher] = useState<LaviniMapPosition>({ lat: -8.0139, lng: -34.8505 });
  return (
    <section>
      <LaviniMap aria-label="Escolher encontro em Olinda" center={{ lat: -8.0139, lng: -34.8505 }}
        value={local} onPick={escolher} height={310} zoom={16} />
      <p><strong>Local do encontro</strong> <output>{local.lat.toFixed(5)}, {local.lng.toFixed(5)}</output></p>
    </section>
  );
}

export const exemplos: Exemplo[] = [
  { titulo: 'Roteiro pelo Recife Antigo', nota: 'Abra cada alfinete para ler a atividade. O projeto precisa de leaflet e do CSS de leaflet/dist/leaflet.css carregado no layout.', largura: 'media', render: Roteiro },
  { titulo: 'Ponto de encontro em Olinda', nota: 'Clique no mapa ou arraste a gota. Com o mapa em foco, use as setas e confirme o centro com Enter.', largura: 'media', render: Encontro },
];
