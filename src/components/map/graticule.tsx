'use client';

import { useEffect, useState } from 'react';
import type { Map as LeafletMap } from 'leaflet';

// A malha fica sob os ladrilhos. Mesmo sem rede, os pontos mantêm
// uma referência espacial ao arrastar o mapa ou trocar de escala.
function ticks(from: number, to: number, pixels: number, position: (degree: number) => number) {
  const ideal = (to - from) / Math.max(1, pixels / 112);
  if (ideal <= 0 || !Number.isFinite(ideal)) return [];
  const base = 10 ** Math.floor(Math.log10(ideal));
  const step = base * (ideal / base < 1.6 ? 1 : ideal / base < 3.4 ? 2 : 5);
  const places = Math.max(0, -Math.floor(Math.log10(step)));
  const first = Math.ceil(from / step);
  return Array.from({ length: Math.floor(to / step) - first + 1 }, (_, i) => {
    const degree = (first + i) * step;
    const pixel = position(degree);
    return {
      pixel,
      label: degree.toFixed(places).replace('.', ',') + '°',
    };
  });
}

function grid(map: LeafletMap) {
  const bounds = map.getBounds();
  const { x, y } = map.getSize();
  return {
    x, y,
    meridians: ticks(bounds.getWest(), bounds.getEast(), x, lng => map.latLngToContainerPoint([0, lng]).x),
    parallels: ticks(bounds.getSouth(), bounds.getNorth(), y, lat => map.latLngToContainerPoint([lat, 0]).y),
  };
}

export function Graticule({ map }: { map: LeafletMap }) {
  const [{ x, y, parallels, meridians }, setGrid] = useState(() => grid(map));
  useEffect(() => {
    const update = () => setGrid(grid(map));
    map.on('move resize', update);
    return () => { map.off('move resize', update); };
  }, [map]);

  return <div className="lavini-map-grid" aria-hidden="true">
    {meridians.map(({ pixel, label }) =>
      <span key={'x' + label} className="lavini-map-meridian" style={{ left: pixel }}>
        {pixel > 70 && pixel < x - 64 && y >= 200 && label}
      </span>)}
    {parallels.map(({ pixel, label }) =>
      <span key={'y' + label} className="lavini-map-parallel" style={{ top: pixel }}>
        {pixel > 66 && pixel < y - 45 && x >= 340 && label}
      </span>)}
  </div>;
}
