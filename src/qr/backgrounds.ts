import { ART, CX, CY, circle, ellipse, gradient, heartPath, leaf, paint, rng, rr, sparkle, type C } from './paint';
import type { Theme } from './themes';

/* ------------------------------------------------------------------ */
/* Backgrounds                                                         */
/* ------------------------------------------------------------------ */

function bgKitty(ctx: C, t: Theme): void {
  gradient(ctx, t.bg[0], t.bg[1]);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  circle(ctx, 70, 330, 150);
  ctx.fill();
  circle(ctx, 1140, 420, 130);
  ctx.fill();
  circle(ctx, 120, 1070, 170);
  ctx.fill();
  circle(ctx, 1080, 1120, 120);
  ctx.fill();

  const r = rng(11);
  ctx.fillStyle = 'rgba(255,255,255,0.42)';
  for (let i = 0; i < 26; i++) {
    const x = r() * ART;
    const y = r() * ART;
    if (x > 140 && x < 1060 && y > 140 && y < 1060) continue;
    circle(ctx, x, y, 2.5 + r() * 4);
    ctx.fill();
  }
  const hearts: [number, number, number][] = [
    [72, 508, 26], [1132, 640, 30], [52, 782, 20], [1154, 760, 18],
    [66, 940, 16], [1120, 980, 22], [76, 160, 18], [1128, 228, 24],
  ];
  for (const [x, y, s] of hearts) {
    heartPath(ctx, x, y, s);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fill();
  }
  sparkle(ctx, 1140, 170, 20, 'rgba(255,255,255,0.7)');
  sparkle(ctx, 70, 640, 14, 'rgba(255,255,255,0.7)');
}

function bgRocket(ctx: C, t: Theme): void {
  gradient(ctx, t.bg[0], t.bg[1]);
  const glow = ctx.createRadialGradient(CX, CY, 200, CX, CY, 820);
  glow.addColorStop(0, 'rgba(123,116,255,0.34)');
  glow.addColorStop(1, 'rgba(123,116,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, ART, ART);

  const r = rng(21);
  for (let i = 0; i < 90; i++) {
    const x = r() * ART;
    const y = r() * ART;
    if (x > 130 && x < 1070 && y > 130 && y < 1070) continue;
    ctx.globalAlpha = 0.35 + r() * 0.6;
    ctx.fillStyle = r() > 0.78 ? '#FFE27A' : '#FFFFFF';
    circle(ctx, x, y, 1 + r() * 3);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const stars: [number, number, number, string][] = [
    [1120, 230, 22, '#FFD15C'], [52, 470, 14, '#FFE9A8'], [1150, 520, 16, '#FFFFFF'],
    [64, 690, 10, '#FFE9A8'], [1122, 780, 14, '#FFD15C'], [58, 884, 16, '#FFFFFF'],
    [1100, 1058, 20, '#FFE9A8'], [34, 1120, 10, '#FFFFFF'], [1122, 1132, 10, '#FFD15C'],
    [240, 64, 12, '#FFFFFF'], [950, 62, 14, '#FFD15C'],
  ];
  for (const [x, y, size, color] of stars) sparkle(ctx, x, y, size, color);

  // Ringed planet in the top-left corner.
  ctx.save();
  ctx.translate(96, 100);
  ctx.rotate(-0.35);
  circle(ctx, 0, 0, 35);
  paint(ctx, '#FFD15C', '#12163B', 8);
  ctx.beginPath();
  ctx.ellipse(0, 0, 58, 16, 0, 0, Math.PI * 2);
  paint(ctx, null, '#FF8FA3', 8);
  ctx.restore();
}

function bgDino(ctx: C, t: Theme): void {
  gradient(ctx, t.bg[0], t.bg[1]);
  leaf(ctx, 56, 300, 180, 86, 1.05, 'rgba(255,255,255,0.2)', null, 0, false);
  leaf(ctx, 1150, 390, 170, 80, -1.05, 'rgba(255,255,255,0.18)', null, 0, false);
  leaf(ctx, 60, 880, 160, 74, -1.0, 'rgba(23,74,54,0.1)', null, 0, false);
  leaf(ctx, 1140, 900, 170, 78, 1.0, 'rgba(23,74,54,0.1)', null, 0, false);

  const r = rng(33);
  ctx.fillStyle = 'rgba(255,255,255,0.46)';
  for (let i = 0; i < 36; i++) {
    const x = r() * ART;
    const y = r() * ART;
    if (x > 150 && x < 1050 && y > 150 && y < 1050) continue;
    circle(ctx, x, y, 2.5 + r() * 4);
    ctx.fill();
  }
  const accents: [number, number, number, number][] = [
    [58, 520, 74, 0.8], [1142, 560, 84, -0.85], [70, 760, 64, -0.7],
    [1136, 980, 70, 0.7], [1110, 175, 58, -0.5], [84, 195, 54, 0.55],
  ];
  for (const [x, y, len, rot] of accents) {
    leaf(ctx, x, y, len, len * 0.42, rot, 'rgba(38,125,88,0.35)', 'rgba(23,74,54,0.35)', 5, true);
  }
}

function bgCoffee(ctx: C, t: Theme): void {
  gradient(ctx, t.bg[0], t.bg[1]);
  ctx.fillStyle = 'rgba(255,248,236,0.22)';
  circle(ctx, 90, 250, 150);
  ctx.fill();
  circle(ctx, 1120, 900, 180);
  ctx.fill();
  circle(ctx, 70, 1130, 130);
  ctx.fill();

  const r = rng(44);
  for (let i = 0; i < 46; i++) {
    const x = r() * ART;
    const y = r() * ART;
    if (x > 160 && x < 1040 && y > 160 && y < 1040) continue;
    const rot = r() * Math.PI;
    const len = 22 + r() * 16;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ellipse(ctx, 0, 0, len, len * 0.62);
    ctx.fillStyle = 'rgba(93,53,32,0.28)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-len * 0.55, 0);
    ctx.bezierCurveTo(-len * 0.15, -len * 0.2, len * 0.15, -len * 0.2, len * 0.55, 0);
    ctx.strokeStyle = 'rgba(246,222,193,0.62)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }
}

function bgRobot(ctx: C, t: Theme): void {
  gradient(ctx, t.bg[0], t.bg[1]);
  ctx.strokeStyle = 'rgba(255,255,255,0.36)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= ART; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, ART);
    ctx.stroke();
  }
  for (let y = 0; y <= ART; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(ART, y);
    ctx.stroke();
  }
  for (let gx = 30; gx <= ART; gx += 180) {
    for (let gy = 30; gy <= ART; gy += 180) {
      if (gx > 180 && gx < 1020 && gy > 180 && gy < 1020) continue;
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx - 13, gy);
      ctx.lineTo(gx + 13, gy);
      ctx.moveTo(gx, gy - 13);
      ctx.lineTo(gx, gy + 13);
      ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (const [x, y] of [[120, 430], [1086, 360], [86, 760], [1112, 780], [140, 1160], [1080, 1150]]) {
    rr(ctx, x - 9, y - 9, 18, 18, 4);
    ctx.fill();
  }
}

function bgDonut(ctx: C, t: Theme): void {
  gradient(ctx, t.bg[0], t.bg[1]);
  const r = rng(55);
  const colors = ['#FFFFFF', '#FFE27A', '#8CE3D0', '#B9B2FF', '#FF8E8E', '#FFF3D6'];
  for (let i = 0; i < 70; i++) {
    const x = r() * ART;
    const y = r() * ART;
    if (x > 150 && x < 1050 && y > 150 && y < 1050) continue;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(r() * Math.PI);
    rr(ctx, -(13 + r() * 7), -4.5, 26 + r() * 14, 9, 4.5);
    ctx.fillStyle = colors[Math.floor(r() * colors.length)];
    ctx.globalAlpha = 0.9;
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  for (const [x, y, size, color] of [
    [70, 470, 22, 'rgba(255,255,255,0.5)'], [1134, 520, 18, 'rgba(255,255,255,0.5)'],
    [56, 760, 16, 'rgba(255,255,255,0.45)'], [1150, 800, 22, 'rgba(255,255,255,0.5)'],
  ] as [number, number, number, string][]) {
    heartPath(ctx, x, y, size);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

export function tinyDaisy(ctx: C, cx: number, cy: number, r: number, petal: string, center: string, alpha: number): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * 0.66);
    ctx.fillStyle = petal;
    ctx.fill();
  }
  circle(ctx, cx, cy, r * 0.52);
  ctx.fillStyle = center;
  ctx.fill();
  ctx.restore();
}

function bgFlower(ctx: C, t: Theme): void {
  gradient(ctx, t.bg[0], t.bg[1]);
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  circle(ctx, 80, 280, 140);
  ctx.fill();
  circle(ctx, 1130, 840, 170);
  ctx.fill();
  circle(ctx, 90, 1120, 130);
  ctx.fill();

  const r = rng(66);
  for (let i = 0; i < 42; i++) {
    const x = r() * ART;
    const y = r() * ART;
    if (x > 150 && x < 1050 && y > 150 && y < 1050) continue;
    if (i % 3 === 0) tinyDaisy(ctx, x, y, 7 + r() * 5, '#FFFFFF', '#FFD15C', 0.65);
    else {
      circle(ctx, x, y, 2 + r() * 3.5);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fill();
    }
  }
  tinyDaisy(ctx, 1140, 210, 13, '#FFFFFF', '#FFD15C', 0.8);
  tinyDaisy(ctx, 60, 690, 11, '#FFE5EC', '#FFD15C', 0.9);
  tinyDaisy(ctx, 1138, 610, 10, '#FFFFFF', '#FFD15C', 0.8);
  tinyDaisy(ctx, 80, 900, 12, '#FFE5EC', '#FFD15C', 0.85);
}

function pixelPlus(ctx: C, x: number, y: number, u: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(x - u, y - u * 0.34, u * 2, u * 0.68);
  ctx.fillRect(x - u * 0.34, y - u, u * 0.68, u * 2);
}

export function pixelHeart(ctx: C, cx: number, cy: number, px: number, color: string, ink: string | null = null): void {
  const shape = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'];
  const w = shape[0].length * px;
  const h = shape.length * px;
  const x0 = Math.round(cx - w / 2);
  const y0 = Math.round(cy - h / 2);
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col] !== '1') continue;
      const x = x0 + col * px;
      const y = y0 + row * px;
      if (ink) {
        ctx.fillStyle = ink;
        ctx.fillRect(x, y, px, px);
        ctx.fillStyle = color;
        ctx.fillRect(x + 2, y + 2, px - 4, px - 4);
      } else {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, px, px);
      }
    }
  }
}

function bgGame(ctx: C, t: Theme): void {
  gradient(ctx, t.bg[0], t.bg[1]);
  ctx.fillStyle = 'rgba(255,255,255,0.52)';
  for (let x = 30; x <= ART; x += 60) {
    for (let y = 30; y <= ART; y += 60) {
      ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
    }
  }
  for (const [x, y, u, color] of [
    [90, 390, 16, 'rgba(255,255,255,0.55)'], [1112, 430, 14, 'rgba(255,255,255,0.5)'],
    [66, 830, 13, 'rgba(36,30,69,0.18)'], [1138, 830, 15, 'rgba(255,255,255,0.55)'],
    [84, 1010, 11, 'rgba(255,255,255,0.55)'], [1120, 990, 12, 'rgba(255,255,255,0.5)'],
    [160, 84, 10, 'rgba(36,30,69,0.16)'], [1044, 70, 10, 'rgba(255,255,255,0.55)'],
  ] as [number, number, number, string][]) {
    pixelPlus(ctx, x, y, u, color);
  }
  pixelHeart(ctx, 66, 1136, 5, 'rgba(255,255,255,0.55)');
  pixelHeart(ctx, 1136, 1136, 5, 'rgba(255,255,255,0.55)');
}

export function paintBackground(ctx: C, t: Theme): void {
  switch (t.id) {
    case 'kitty': bgKitty(ctx, t); break;
    case 'rocket': bgRocket(ctx, t); break;
    case 'dino': bgDino(ctx, t); break;
    case 'coffee': bgCoffee(ctx, t); break;
    case 'robot': bgRobot(ctx, t); break;
    case 'donut': bgDonut(ctx, t); break;
    case 'flower': bgFlower(ctx, t); break;
    case 'game': bgGame(ctx, t); break;
  }
}
