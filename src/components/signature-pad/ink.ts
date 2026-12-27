/** Pontos da amostra em uma prancheta de 420 × 160. */
export type LaviniSignatureStroke = readonly (readonly [x: number, y: number])[];

type Point = { x: number; y: number; time: number; weight: number };
export type Size = { width: number; height: number };
export type Stroke = Size & { points: Point[] };
export type Drawing = { image: string | null; strokes: Stroke[] };

export function addPoint(stroke: Stroke, x: number, y: number, time: number) {
  const last = stroke.points.at(-1);
  let weight = 3.2;
  if (last) {
    const distance = Math.hypot(x - last.x, y - last.y);
    if (distance < .5) return;
    const speed = distance / Math.max(1, time - last.time);
    // Atenua as mudanças bruscas de pressão aparente entre amostras.
    const downstroke = Math.max(0, (y - last.y) / distance);
    weight = last.weight * .4 + (.9 + (3.5 + 3 * downstroke) / (1 + speed * 1.8)) * .6;
  }
  stroke.points.push({ x, y, time, weight });
}

export function startDrawing(image: string | null, samples: readonly LaviniSignatureStroke[]): Drawing {
  const strokes = samples.filter(sample => sample.length).map(sample => {
    const stroke: Stroke = { width: 420, height: 160, points: [] };
    sample.forEach(([x, y], i) => addPoint(stroke, x, y, i * 17));
    return stroke;
  });
  return { image: image || null, strokes };
}

export function isBlank({ image, strokes }: Drawing) {
  return !image && !strokes.length;
}

// A âncora coincide com a pauta, mesmo quando a proporção da folha muda.
function fit(from: Size, to: Size) {
  const scale = Math.min(to.width / from.width, to.height / from.height);
  return { scale, x: (to.width - from.width * scale) / 2, y: (to.height - from.height * scale) * .78 };
}

function segments(stroke: Stroke, size: Size, draw: (d: string, weight: number) => void, start = 0, finish = true) {
  const { scale, x, y } = fit(stroke, size);
  const place = (a: number, b: number) => (x + a * scale).toFixed(2) + ' ' + (y + b * scale).toFixed(2);
  const first = stroke.points[start];
  if (!first) return;
  const prev = stroke.points[start - 1] ?? first;
  let from = place((prev.x + first.x) / 2, (prev.y + first.y) / 2);
  for (let i = start; i < stroke.points.length - (finish ? 0 : 1); i++) {
    const p = stroke.points[i];
    const next = stroke.points[i + 1] ?? p;
    const end = place((p.x + next.x) / 2, (p.y + next.y) / 2);
    draw('M' + from + ' Q' + place(p.x, p.y) + ' ' + end, p.weight * scale);
    from = end;
  }
}

// Durante o gesto, só os segmentos entre os últimos pontos precisam ser desenhados.
export function paintStroke(canvas: HTMLCanvasElement, stroke: Stroke, color: string, start = 0, finish = true) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.lineCap = 'round';
  ctx.strokeStyle = color;
  segments(stroke, canvas, (d, weight) => {
    ctx.lineWidth = weight;
    ctx.stroke(new Path2D(d));
  }, start, finish);
}

export function paint(canvas: HTMLCanvasElement, drawing: Drawing, color: string, image?: HTMLImageElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (image) {
    const { scale, x, y } = fit(image, canvas);
    ctx.drawImage(image, x, y, image.width * scale, image.height * scale);
  }
  for (const stroke of drawing.strokes) paintStroke(canvas, stroke, color);
}

// Só a exportação recebe o branco opaco exigido pela impressão. Pauta e marca não saem na imagem.
export function png(canvas: HTMLCanvasElement) {
  const paper = document.createElement('canvas');
  paper.width = canvas.width;
  paper.height = canvas.height;
  const ctx = paper.getContext('2d')!;
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, paper.width, paper.height);
  ctx.drawImage(canvas, 0, 0);
  return paper.toDataURL('image/png');
}

export function svg(canvas: HTMLCanvasElement, drawing: Drawing, color: string, image?: HTMLImageElement) {
  const { width, height } = canvas;
  const root = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  root.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
  function append(tag: string, attrs: Record<string, string | number>) {
    const element = document.createElementNS(root.namespaceURI, tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, String(value));
    root.appendChild(element);
  }
  append('rect', { width, height, fill: 'white' });
  if (image) {
    const { scale, x, y } = fit(image, canvas);
    append('image', { href: image.src, x, y, width: image.width * scale, height: image.height * scale });
  }
  for (const stroke of drawing.strokes) {
    segments(stroke, canvas, (d, weight) => {
      append('path', { d, fill: 'none', stroke: color, 'stroke-linecap': 'round', 'stroke-width': weight.toFixed(2) });
    });
  }
  return new XMLSerializer().serializeToString(root);
}
