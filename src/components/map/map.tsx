'use client';

import { useEffect, useEffectEvent, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import type * as Leaflet from 'leaflet';
import { Minus, Plus } from 'lucide-react';
import { cx } from '../../internal/cx';
import { Blossom } from '../../internal/blossom';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { MapPin } from './pin';
import { Graticule } from './graticule';

export type LaviniMapPosition = { lat: number; lng: number };
export type LaviniMapMarker = {
  id: string | number;
  position: LaviniMapPosition;
  label?: string;
  popup?: ReactNode;
  defaultOpen?: boolean;
  tone?: 'plum' | 'primary' | 'success' | 'info' | 'danger' | 'warning' | 'neutral';
  color?: string;
};

const standardLabels = {
  region: 'Mapa interativo', zoomIn: 'Aproximar', zoomOut: 'Afastar',
  marker: 'Ponto', selected: 'Local escolhido', close: 'Fechar detalhes',
  pick: 'Mova o mapa com as setas e pressione Enter para selecionar o centro.',
};
export type LaviniMapLabels = Partial<typeof standardLabels>;
export type LaviniMapProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  height?: number | string;
  center?: LaviniMapPosition;
  zoom?: number;
  maxZoom?: number;
  markers?: readonly LaviniMapMarker[];
  fitMarkers?: boolean;
  value?: LaviniMapPosition | null;
  defaultValue?: LaviniMapPosition | null;
  onPick?: (position: LaviniMapPosition) => void;
  onMarkerClick?: (marker: LaviniMapMarker) => void;
  onReady?: (map: Leaflet.Map) => void;
  darkTiles?: boolean;
  scrollWheelZoom?: boolean;
  tileUrl?: string;
  tileAttribution?: ReactNode;
  labels?: LaviniMapLabels;
};

export type MapSession = { api: typeof Leaflet; map: Leaflet.Map };
const tileSource = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

export function LaviniMap({
  center, markers = [], fitMarkers = !center, zoom, maxZoom = 19,
  value, defaultValue = null, onPick, onMarkerClick, onReady,
  tileUrl = tileSource, tileAttribution, darkTiles, scrollWheelZoom = false,
  height = 360, labels, style, className, ...props
}: LaviniMapProps) {
  const node = useRef<HTMLDivElement>(null);
  const [session, setSession] = useState<MapSession>();
  const [level, setLevel] = useState<number>();
  const [selected, setSelected] = useControllable<LaviniMapPosition | null>(value, defaultValue, point => {
    if (point) onPick?.(point);
  });
  const text = { ...standardLabels, ...labels };
  const picker = !!onPick;
  const pick = useEffectEvent(({ lat, lng }: LaviniMapPosition) => setSelected({ lat, lng }));
  const ready = useEffectEvent((map: Leaflet.Map) => onReady?.(map));
  const initial = useRef(value ?? defaultValue);

  useEffect(() => {
    const container = node.current!;
    let active = true;
    let instance: Leaflet.Map | undefined;
    let resize: ResizeObserver | undefined;
    void import('leaflet').then(api => {
      if (!active) return;
      const map = api.map(container, { zoomControl: false, attributionControl: false, scrollWheelZoom: false });
      instance = map;
      resize = new ResizeObserver(() => map.invalidateSize({ animate: false }));
      resize.observe(container);
      map.on('zoomend', () => setLevel(map.getZoom()));
      setSession({ api, map });
    });
    return () => {
      active = false;
      resize?.disconnect();
      instance?.remove();
    };
  }, []);

  useEffect(() => {
    if (!session) return;
    const { api, map } = session;
    map.setMaxZoom(maxZoom);
    const layer = api.tileLayer(tileUrl, { maxZoom }).addTo(map);
    return () => { layer.remove(); };
  }, [session, tileUrl, maxZoom]);

  // Atualizações de conteúdo dos balões não devem desfazer a navegação pelo mapa.
  const boundsKey = fitMarkers ? markers.map(m => m.position.lat + ',' + m.position.lng).join('|') : '';
  const lat = center?.lat;
  const lng = center?.lng;
  useEffect(() => {
    if (!session) return;
    const { map, api } = session;
    if (boundsKey) {
      const points = boundsKey.split('|').map(pair => pair.split(',').map(Number) as Leaflet.LatLngTuple);
      map.fitBounds(api.latLngBounds(points), { padding: [48, 50], maxZoom: zoom ?? 16, animate: false });
    } else {
      const target = lat != null && lng != null ? { lat, lng } : initial.current;
      map.setView(target ?? [-14.2, -51.9], zoom ?? (target ? 15 : 4), { animate: false });
    }
    setLevel(map.getZoom());
  }, [session, boundsKey, lat, lng, zoom]);

  useEffect(() => {
    if (!session) return;
    const { map } = session;
    if (scrollWheelZoom) map.scrollWheelZoom.enable();
    else map.scrollWheelZoom.disable();
    if (!picker) return;
    const click = (event: Leaflet.LeafletMouseEvent) => pick(event.latlng.wrap());
    map.on('click', click);
    return () => { map.off('click', click); };
  }, [session, picker, scrollWheelZoom]);

  useEffect(() => { if (session) ready(session.map); }, [session]);

  return (
    <div {...props} className={cx('lavini-map', className)} style={{ height, ...style }} data-dark-tiles={darkTiles}>
      {session && level !== undefined ? <Graticule map={session.map} /> :
        <Blossom spinning size={42} className="lavini-map-loading" />}
      <div ref={node} className="lavini-map-canvas" role="region"
        aria-label={props['aria-label'] ?? text.region} aria-description={picker ? text.pick : undefined}
        aria-busy={level === undefined}
        onKeyDown={event => {
          if (picker && session && event.target === event.currentTarget && event.key === 'Enter') {
            const { lat, lng } = session.map.getCenter().wrap();
            setSelected({ lat, lng });
          }
        }} />
      {picker && <span className="lavini-map-crosshair" aria-hidden="true" />}
      <div className="lavini-map-controls">
        <LaviniButton variant="secondary" size="sm" shape="circle" iconOnly aria-label={text.zoomIn}
          disabled={!session || (level ?? 0) >= maxZoom} onClick={() => session?.map.zoomIn()} icon={<Plus />} />
        <LaviniButton variant="secondary" size="sm" shape="circle" iconOnly aria-label={text.zoomOut}
          disabled={!session || (level ?? 0) <= 0} onClick={() => session?.map.zoomOut()} icon={<Minus />} />
      </div>
      {session && level !== undefined && markers.map((marker, index) =>
        <MapPin key={marker.id} session={session} marker={marker} onClick={onMarkerClick}
          label={marker.label ?? text.marker + ' ' + (index + 1)} closeLabel={text.close} />)}
      {session && level !== undefined && selected && <MapPin session={session} marker={{ id: 'selection', position: selected }}
        label={text.selected} closeLabel={text.close} onMove={picker ? setSelected : undefined} />}
      <span className="lavini-map-credit">
        {tileAttribution ?? <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a>}
      </span>
    </div>
  );
}
