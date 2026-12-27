'use client';

import { useMemo, useRef, type ComponentProps, type ReactNode } from 'react';
import { Download } from 'lucide-react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';
import { CopyButton, type CopyOptions } from '../code-block/copy-button';
import { makeMatrix, type LaviniQrCodeLevel } from './matrix';

export type { LaviniQrCodeLevel } from './matrix';

type Encoding = {
  value: string;
  level?: LaviniQrCodeLevel;
  size?: number;
  title?: string;
  flower?: boolean;
};

export type LaviniQrCodeProps = Encoding & Omit<ComponentProps<'svg'>,
  'children' | 'dangerouslySetInnerHTML' | 'height' | 'width' | 'viewBox' | 'value'>;

// Tintas fixas para garantir o mesmo contraste na tela, à noite e no SVG baixado.
const ink = '#281432';
const paper = '#ffffff';

export function LaviniQrCode({
  value, level = 'M', size = 192, title = 'QR Code', flower = false, className, ...props
}: LaviniQrCodeProps) {
  const matrix = useMemo(() => makeMatrix(value, level, flower), [value, level, flower]);
  const side = matrix.inset * 2 + 1;
  const start = (matrix.size - side) / 2;

  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={cx('lavini-qr-code', className)}
      width={size} height={size} viewBox={`0 0 ${matrix.size} ${matrix.size}`}
      role="img" aria-label={title} {...props}>
      <title>{title}</title>
      <rect width={matrix.size} height={matrix.size} rx="1.8" fill={paper} />
      <path fill={ink} d={matrix.path} />
      {matrix.eyes.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} fill={ink}>
          <rect width="7" height="7" rx="1.15" />
          <rect x="1" y="1" width="5" height="5" rx=".65" fill={paper} />
          <rect x="2" y="2" width="3" height="3" rx=".55" />
        </g>
      ))}
      {matrix.inset > 0 && <Blossom x={start} y={start} size={side} fill={ink} />}
    </svg>
  );
}

export type LaviniQrCodeShareProps = Encoding & CopyOptions &
  Omit<ComponentProps<'figure'>, 'title' | 'onCopy' | 'children'> & {
    caption?: ReactNode;
    downloadLabel?: string;
    filename?: string;
  };

function download(svg: SVGSVGElement, filename: string) {
  const content = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([content], { type: 'image/svg+xml;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function LaviniQrCodeShare({
  value, size, level, title, flower, caption, filename = 'qr-code.svg', downloadLabel = 'Baixar SVG',
  copyLabel = 'Copiar conteúdo', copiedLabel, copyErrorLabel, copyButtonProps, onCopy, onCopyError,
  className, ...props
}: LaviniQrCodeShareProps) {
  const svg = useRef<SVGSVGElement>(null);
  return (
    <figure className={cx('lavini-qr-code-share', className)} {...props}>
      <div className="lavini-qr-code-paper" style={{ background: paper }}>
        <LaviniQrCode ref={svg} value={value} size={size} level={level} flower={flower} title={title} />
      </div>
      <figcaption className="lavini-qr-code-caption">
        <div className="lavini-qr-code-destination">{caption ?? value}</div>
        <div className="lavini-qr-code-actions">
          <CopyButton text={value} {...{ copyLabel, copiedLabel, copyErrorLabel, copyButtonProps, onCopy, onCopyError }} />
          <LaviniButton variant="soft" shape="circle" size="sm" iconOnly icon={<Download />}
            title={downloadLabel} aria-label={downloadLabel}
            onClick={() => { if (svg.current) download(svg.current, filename); }} />
        </div>
      </figcaption>
    </figure>
  );
}
