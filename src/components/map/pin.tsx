'use client';

import { useEffect, useEffectEvent, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { LaviniButton } from '../button';
import type { LaviniMapMarker, LaviniMapPosition, MapSession } from './map';

type MapPinProps = {
  session: MapSession;
  marker: LaviniMapMarker;
  label: string;
  closeLabel: string;
  onClick?: (marker: LaviniMapMarker) => void;
  onMove?: (point: LaviniMapPosition) => void;
};

function petal(tone: LaviniMapMarker['tone'], color?: string) {
  const pin = document.createElement('span');
  pin.className = 'lavini-map-pin';
  pin.dataset.tone = tone ?? 'plum';
  if (color) pin.style.color = color;
  pin.innerHTML = `<svg aria-hidden="true" viewBox="0 0 44 50" width="44" height="50">
    <path d="M22 48C19 40 3 33 4 20a18 18 0 1 1 36 0C40 34 27 42 22 48Z"
      fill="currentColor" stroke="var(--lavini-ink-on-plum)" stroke-width="2"/>
    <path d="M8 22Q7 5 26 6Q13 7 8 22Z" fill="var(--lavini-ink-on-plum)" opacity=".62"/>
    <path d="M22 31C10 23 15 15 22 11C29 15 34 23 22 31Z" fill="var(--lavini-ink-on-plum)"/>
  </svg>`;
  return pin;
}

export function MapPin({ session, marker, label, closeLabel, onClick, onMove }: MapPinProps) {
  const { api, map } = session;
  const { position: { lat, lng }, tone, color, popup, defaultOpen } = marker;
  const [content] = useState(() => document.createElement('div'));
  const draggable = !!onMove;
  const hasPopup = popup != null;
  const activate = useEffectEvent(() => onClick?.(marker));
  const move = useEffectEvent(({ lat, lng }: LaviniMapPosition) => onMove?.({ lat, lng }));

  useEffect(() => {
    const icon = api.divIcon({
      html: petal(tone, color), className: 'lavini-map-marker',
      iconSize: [44, 50], iconAnchor: [22, 48], popupAnchor: [0, -49],
    });
    const point = api.marker({ lat, lng }, { icon, draggable, title: label, riseOnHover: true, zIndexOffset: draggable ? 500 : 0 });
    point.addTo(map).on('click', () => activate());
    point.getElement()?.setAttribute('aria-label', label);
    if (draggable) point.on('dragend', () => {
      const target = point.getLatLng().wrap();
      point.setLatLng({ lat, lng });
      move(target);
    });
    point.on('keypress', event => {
      if (event.originalEvent.key === 'Enter') activate();
    });
    if (hasPopup) {
      point.bindPopup(content, { closeButton: false, className: 'lavini-map-popup', autoPanPadding: [16, 16] });
      if (defaultOpen) point.openPopup();
    }
    return () => { point.remove(); };
  }, [api, map, lat, lng, tone, color, draggable, hasPopup, defaultOpen, label, content]);

  return hasPopup && createPortal(
    <div className="lavini-map-balloon">
      <div>{popup}</div>
      <LaviniButton shape="circle" size="sm" variant="soft" iconOnly aria-label={closeLabel}
        icon={<X />} onClick={() => map.closePopup()} />
    </div>, content,
  );
}
