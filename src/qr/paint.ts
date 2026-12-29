export type C = CanvasRenderingContext2D;

export const ART = 1200;
export const CX = 600;
export const CY = 600;

/* ------------------------------------------------------------------ */
/* Small geometry helpers                                              */
/* ------------------------------------------------------------------ */

export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rr(ctx: C, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)));
}

export function circle(ctx: C, cx: number, cy: number, r: number): void {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
}

export function ellipse(ctx: C, cx: number, cy: number, rx: number, ry: number, rot = 0): void {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
}

export function paint(ctx: C, fill: string | null, stroke?: string | null, lw = 8): void {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

export function line(ctx: C, pts: number[], color: string, lw: number): void {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

export function starPath(ctx: C, cx: number, cy: number, outer: number, inner: number, points = 5, rot = -Math.PI / 2): void {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = rot + (i * Math.PI) / points;
    const radius = i % 2 === 0 ? outer : inner;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function sparkle(ctx: C, cx: number, cy: number, r: number, color: string): void {
  starPath(ctx, cx, cy, r, r * 0.34, 4, -Math.PI / 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function heartPath(ctx: C, cx: number, cy: number, s: number): void {
  ctx.beginPath();
  ctx.moveTo(cx, cy + s * 0.45);
  ctx.bezierCurveTo(cx - s * 0.58, cy + s * 0.04, cx - s * 0.62, cy - s * 0.36, cx - s * 0.3, cy - s * 0.45);
  ctx.bezierCurveTo(cx - s * 0.12, cy - s * 0.5, cx, cy - s * 0.32, cx, cy - s * 0.2);
  ctx.bezierCurveTo(cx, cy - s * 0.32, cx + s * 0.12, cy - s * 0.5, cx + s * 0.3, cy - s * 0.45);
  ctx.bezierCurveTo(cx + s * 0.62, cy - s * 0.36, cx + s * 0.58, cy + s * 0.04, cx, cy + s * 0.45);
  ctx.closePath();
}

export function leafPath(ctx: C, cx: number, cy: number, len: number, wid: number, rot: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(-len / 2, 0);
  ctx.quadraticCurveTo(0, -wid, len / 2, 0);
  ctx.quadraticCurveTo(0, wid, -len / 2, 0);
  ctx.closePath();
  ctx.restore();
}

export function leaf(ctx: C, cx: number, cy: number, len: number, wid: number, rot: number, fill: string, ink: string | null, lw = 8, vein = true): void {
  leafPath(ctx, cx, cy, len, wid, rot);
  paint(ctx, fill, ink, lw);
  if (vein && ink) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    line(ctx, [-len * 0.3, 0, len * 0.36, 0], ink, Math.max(3, lw * 0.5));
    ctx.restore();
  }
}

export function ring(ctx: C, cx: number, cy: number, outer: number, inner: number): void {
  ctx.beginPath();
  ctx.arc(cx, cy, outer, 0, Math.PI * 2, false);
  ctx.arc(cx, cy, inner, 0, Math.PI * 2, true);
  ctx.closePath();
}

export function gearPath(ctx: C, cx: number, cy: number, outer: number, body: number, teeth = 8): void {
  ctx.beginPath();
  const steps = teeth * 4;
  for (let i = 0; i < steps; i++) {
    const angle = (i / steps) * Math.PI * 2 - Math.PI / 2;
    const phase = i % 4;
    const radius = phase === 0 || phase === 1 ? outer : body;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function gradient(ctx: C, from: string, to: string, x0 = 0, y0 = 0, x1 = ART, y1 = ART): void {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, from);
  g.addColorStop(1, to);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, ART, ART);
}
