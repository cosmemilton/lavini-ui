import { encode, QrCodeDataType } from 'uqr';

export type LaviniQrCodeLevel = 'L' | 'M' | 'Q' | 'H';

export const border = 4;

/** Só arredonda cantos externos. Os módulos vizinhos continuam unidos. */
function modulePath(data: boolean[][], x: number, y: number) {
  const top = !data[y - 1][x];
  const bottom = !data[y + 1][x];
  const left = !data[y][x - 1];
  const right = !data[y][x + 1];
  const a = top && left ? .28 : 0;
  const b = top && right ? .28 : 0;
  const c = bottom && right ? .28 : 0;
  const d = bottom && left ? .28 : 0;
  return `M${x + a} ${y}H${x + 1 - b}` + (b ? 'q.28 0 .28 .28' : '') +
    `V${y + 1 - c}` + (c ? 'q0 .28 -.28 .28' : '') +
    `H${x + d}` + (d ? 'q-.28 0 -.28 -.28' : '') +
    `V${y + a}` + (a ? 'q0 -.28 .28 -.28' : '') + 'Z';
}

export function makeMatrix(value: string, level: LaviniQrCodeLevel, flower: boolean) {
  const { size, data, types } = encode(value, { border, ecc: flower ? 'H' : level });
  const end = size - border - 7;
  const eyes = [[border, border], [end, border], [border, end]];
  const center = Math.floor(size / 2);
  let radius = Math.floor((size - 2 * border) * .085);
  // Certas versões têm um padrão de alinhamento no centro. Nunca o esconda.
  while (radius && types.slice(center - radius, center + radius + 1).some(row =>
    row.slice(center - radius, center + radius + 1).some(type => type !== QrCodeDataType.Data)
  )) radius--;

  const inset = flower && radius ? radius : 0;
  let path = '';
  data.forEach((row, y) => row.forEach((dark, x) => {
    if (!dark || types[y][x] === QrCodeDataType.Position) return;
    if (inset && Math.abs(x - center) <= inset && Math.abs(y - center) <= inset) return;
    path += modulePath(data, x, y);
  }));
  return { path, eyes, size, inset };
}
