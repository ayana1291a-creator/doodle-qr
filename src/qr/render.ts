import qrcode from 'qrcode-generator';
import { paintBackground } from './backgrounds';
import { ART, circle, ellipse, heartPath, line, paint, ring, rr, sparkle, starPath, type C } from './paint';
import { paintScene } from './scenes';
import type { FinderStyle, ModuleShape, PatternShape, QrShape, Theme, ThemeId } from './themes';
import { DEFAULT_SHAPE, getTheme } from './themes';

const BADGE_R = 84;
const BADGE_HALO = 104;

export interface RenderOptions {
  url: string;
  themeId: ThemeId;
  shape: QrShape;
  pattern: PatternShape;
  ink: string | null;
  badge: boolean;
}

export interface RenderInfo {
  version: number;
  modules: number;
}

/* ------------------------------------------------------------------ */
/* Center badge art                                                    */
/* ------------------------------------------------------------------ */

const BADGE_BG: Record<ThemeId, string> = {
  kitty: '#FFE4E8',
  rocket: '#D9E6FF',
  dino: '#DFF5E2',
  coffee: '#FFE8CF',
  robot: '#E3F0FF',
  donut: '#FFE1EA',
  flower: '#E6F6E0',
  game: '#ECE8FF',
};

function badgeKitty(ctx: C): void {
  const ink = '#3A1F2B';
  ctx.beginPath();
  ctx.moveTo(-48, -16);
  ctx.lineTo(-40, -56);
  ctx.lineTo(-12, -32);
  ctx.closePath();
  paint(ctx, '#FFB48A', ink, 7);
  ctx.beginPath();
  ctx.moveTo(48, -16);
  ctx.lineTo(40, -56);
  ctx.lineTo(12, -32);
  ctx.closePath();
  paint(ctx, '#FFB48A', ink, 7);

  ellipse(ctx, 0, 12, 49, 41);
  paint(ctx, '#FFB48A', ink, 7);
  ellipse(ctx, 0, 28, 27, 17);
  paint(ctx, '#FFF3E6');
  circle(ctx, -32, 24, 8);
  ctx.fillStyle = 'rgba(255,111,145,0.5)';
  ctx.fill();
  circle(ctx, 32, 24, 8);
  ctx.fill();

  circle(ctx, -18, 6, 5.5);
  ctx.fillStyle = ink;
  ctx.fill();
  circle(ctx, 18, 6, 5.5);
  ctx.fill();
  circle(ctx, -16.5, 4.2, 1.8);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  circle(ctx, 19.5, 4.2, 1.8);
  ctx.fill();

  heartPath(ctx, 0, 20, 15);
  paint(ctx, '#FF6F91');
  line(ctx, [0, 26, 0, 31], ink, 4);
  ctx.beginPath();
  ctx.moveTo(-13, 31);
  ctx.quadraticCurveTo(-6, 39, 0, 31);
  ctx.quadraticCurveTo(6, 39, 13, 31);
  paint(ctx, null, ink, 4);
  line(ctx, [-44, 28, -66, 22], ink, 4);
  line(ctx, [-44, 35, -66, 40], ink, 4);
  line(ctx, [44, 28, 66, 22], ink, 4);
  line(ctx, [44, 35, 66, 40], ink, 4);
}

function badgeRocket(ctx: C): void {
  const ink = '#17214F';
  ctx.save();
  ctx.rotate(-0.5);

  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.bezierCurveTo(-15, 42, -12, 56, 0, 62);
  ctx.bezierCurveTo(12, 56, 15, 42, 0, 26);
  ctx.closePath();
  paint(ctx, '#FFB23F', ink, 5.5);

  ctx.beginPath();
  ctx.moveTo(-17, -4);
  ctx.lineTo(-36, 24);
  ctx.lineTo(-17, 20);
  ctx.closePath();
  paint(ctx, '#FF6B57', ink, 6);
  ctx.beginPath();
  ctx.moveTo(17, -4);
  ctx.lineTo(36, 24);
  ctx.lineTo(17, 20);
  ctx.closePath();
  paint(ctx, '#FF6B57', ink, 6);

  ctx.beginPath();
  ctx.moveTo(-17, 24);
  ctx.lineTo(-17, -16);
  ctx.bezierCurveTo(-17, -42, 17, -42, 17, -16);
  ctx.lineTo(17, 24);
  ctx.closePath();
  paint(ctx, '#FFF8EE', ink, 6);

  ctx.beginPath();
  ctx.moveTo(-17, -20);
  ctx.bezierCurveTo(-17, -42, 17, -42, 17, -20);
  ctx.closePath();
  paint(ctx, '#FF6B57', ink, 6);
  rr(ctx, -6, -24, 12, 8, 4);
  paint(ctx, '#FFD15C', ink, 4);

  circle(ctx, 0, -4, 10);
  paint(ctx, '#7FD6FF', ink, 5);
  ctx.beginPath();
  ctx.arc(0, -4, 6, Math.PI * 1.05, Math.PI * 1.55);
  paint(ctx, null, 'rgba(255,255,255,0.8)', 3.5);
  ctx.restore();

  sparkle(ctx, -50, -40, 9, '#FFD15C');
  sparkle(ctx, 52, 28, 7, '#FF8FA3');
}

function badgeDino(ctx: C): void {
  const ink = '#143D2E';
  ctx.beginPath();
  ctx.moveTo(-52, -10);
  ctx.lineTo(-44, -52);
  ctx.lineTo(-24, -27);
  ctx.closePath();
  paint(ctx, '#FF8A5B', ink, 5.5);
  ctx.beginPath();
  ctx.moveTo(-34, -22);
  ctx.lineTo(-20, -63);
  ctx.lineTo(-2, -34);
  ctx.closePath();
  paint(ctx, '#FFD15C', ink, 5.5);
  ctx.beginPath();
  ctx.moveTo(-14, -28);
  ctx.lineTo(4, -62);
  ctx.lineTo(18, -34);
  ctx.closePath();
  paint(ctx, '#FF8A5B', ink, 5.5);

  ellipse(ctx, 24, 20, 26, 20);
  paint(ctx, '#6FCF8F', ink, 6);
  ellipse(ctx, -4, 8, 46, 38);
  paint(ctx, '#6FCF8F', ink, 7);

  circle(ctx, 0, -6, 6.5);
  ctx.fillStyle = ink;
  ctx.fill();
  circle(ctx, 2, -8, 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  circle(ctx, 6, 17, 8);
  ctx.fillStyle = 'rgba(255,111,145,0.55)';
  ctx.fill();
  circle(ctx, 41, 11, 3);
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(17, 26);
  ctx.quadraticCurveTo(29, 35, 43, 23);
  paint(ctx, null, ink, 4.5);
}

function badgeCoffee(ctx: C): void {
  const ink = '#3A2317';
  ctx.beginPath();
  ctx.moveTo(-14, -40);
  ctx.bezierCurveTo(-24, -48, -4, -54, -12, -64);
  paint(ctx, null, '#B67648', 5);
  ctx.beginPath();
  ctx.moveTo(10, -40);
  ctx.bezierCurveTo(0, -48, 20, -54, 12, -64);
  paint(ctx, null, '#B67648', 5);

  ellipse(ctx, 0, 46, 47, 10);
  paint(ctx, '#F0D6B8', ink, 6);

  ctx.beginPath();
  ctx.moveTo(31, 2);
  ctx.bezierCurveTo(57, -2, 59, 28, 30, 24);
  paint(ctx, null, ink, 13);
  ctx.beginPath();
  ctx.moveTo(31, 2);
  ctx.bezierCurveTo(57, -2, 59, 28, 30, 24);
  paint(ctx, null, '#FFF9EE', 5);

  ctx.beginPath();
  ctx.moveTo(-33, -8);
  ctx.lineTo(-27, 35);
  ctx.quadraticCurveTo(0, 49, 27, 35);
  ctx.lineTo(33, -8);
  ctx.closePath();
  paint(ctx, '#FFFDF8', ink, 7);

  rr(ctx, -29, 6, 58, 21, 4);
  paint(ctx, '#B67648', ink, 5);
  heartPath(ctx, 0, 17, 13);
  ctx.fillStyle = '#FFB3C9';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-30, -10);
  ctx.bezierCurveTo(-30, -36, 30, -36, 30, -10);
  ctx.closePath();
  paint(ctx, '#FFF8EE', ink, 7);
  rr(ctx, -39, -18, 78, 13, 6.5);
  paint(ctx, ink);
}

function badgeRobot(ctx: C): void {
  const ink = '#16264B';
  line(ctx, [0, -30, 0, -52], ink, 6);
  circle(ctx, 0, -57, 8);
  paint(ctx, '#FFD447', ink, 5);
  rr(ctx, -54, -14, 16, 30, 6);
  paint(ctx, '#FFD447', ink, 6);
  rr(ctx, 38, -14, 16, 30, 6);
  paint(ctx, '#FFD447', ink, 6);

  rr(ctx, -40, -30, 80, 64, 18);
  paint(ctx, '#C7D8EE', ink, 7);
  rr(ctx, -29, -19, 58, 30, 10);
  paint(ctx, '#2D3561', ink, 5);

  circle(ctx, -13, -6, 5.5);
  ctx.fillStyle = '#7FE3FF';
  ctx.fill();
  circle(ctx, 13, -6, 5.5);
  ctx.fill();
  circle(ctx, -11.5, -7.5, 1.6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  circle(ctx, 14.5, -7.5, 1.6);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-8, 5);
  ctx.quadraticCurveTo(0, 11, 8, 5);
  paint(ctx, null, '#7FE3FF', 4.5);

  rr(ctx, -22, 34, 44, 15, 7);
  paint(ctx, '#A9BAD4', ink, 6);
}

function badgeDonut(ctx: C): void {
  const ink = '#4A2A26';
  ring(ctx, 0, 0, 50, 19);
  paint(ctx, '#E8AE6B', ink, 7);
  ctx.beginPath();
  ctx.arc(0, 0, 50, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 19, 0, Math.PI * 2);
  ctx.stroke();

  ring(ctx, 0, 0, 45, 22);
  ctx.fillStyle = '#FF86AF';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 45, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.stroke();

  const colors = ['#FFFFFF', '#FFE27A', '#8CE3D0', '#B9B2FF', '#FFFFFF', '#FFE27A'];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    ctx.save();
    ctx.translate(Math.cos(a) * 33.5, Math.sin(a) * 33.5);
    ctx.rotate(a + Math.PI / 2);
    rr(ctx, -6.5, -2.8, 13, 5.6, 2.8);
    ctx.fillStyle = colors[i];
    ctx.fill();
    ctx.restore();
  }
}

function badgeFlower(ctx: C): void {
  const ink = '#1D4A3A';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, Math.cos(a) * 27, Math.sin(a) * 27, 26);
    ctx.fillStyle = ink;
    ctx.fill();
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, Math.cos(a) * 27, Math.sin(a) * 27, 22);
    ctx.fillStyle = i % 2 === 0 ? '#FFB3C9' : '#FFC6D6';
    ctx.fill();
  }
  circle(ctx, 0, 0, 21);
  paint(ctx, '#FFD34E', ink, 6);

  circle(ctx, -7, -1, 3.2);
  ctx.fillStyle = ink;
  ctx.fill();
  circle(ctx, 7, -1, 3.2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-7, 7);
  ctx.quadraticCurveTo(0, 14, 7, 7);
  paint(ctx, null, ink, 3.5);
  circle(ctx, -14, 7, 4.2);
  ctx.fillStyle = 'rgba(255,111,145,0.65)';
  ctx.fill();
  circle(ctx, 14, 7, 4.2);
  ctx.fill();
}

function badgeGame(ctx: C): void {
  const ink = '#241E45';
  ctx.beginPath();
  ctx.moveTo(-51, 4);
  ctx.bezierCurveTo(-51, -17, -36, -24, -22, -20);
  ctx.lineTo(22, -20);
  ctx.bezierCurveTo(36, -24, 51, -17, 51, 4);
  ctx.bezierCurveTo(51, 26, 43, 39, 32, 37);
  ctx.bezierCurveTo(22, 35, 17, 25, 8, 23);
  ctx.lineTo(-8, 23);
  ctx.bezierCurveTo(-17, 25, -22, 35, -32, 37);
  ctx.bezierCurveTo(-43, 39, -51, 26, -51, 4);
  ctx.closePath();
  paint(ctx, '#4D43A8', ink, 7);

  rr(ctx, -39, 2, 26, 9, 4.5);
  paint(ctx, '#FFF8EE', ink, 4);
  rr(ctx, -30.5, -6.5, 9, 26, 4.5);
  paint(ctx, '#FFF8EE', ink, 4);

  circle(ctx, 19, -4, 6.5);
  paint(ctx, '#FFD34E', ink, 4);
  circle(ctx, 34, 6, 6.5);
  paint(ctx, '#FF6B7A', ink, 4);
  circle(ctx, 20, 13, 6);
  paint(ctx, '#4ED6B8', ink, 4);
}

function paintBadge(ctx: C, t: Theme, cx: number, cy: number, scale: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  circle(ctx, 0, 0, BADGE_HALO);
  ctx.fillStyle = t.card;
  ctx.fill();

  circle(ctx, 0, 0, BADGE_R);
  paint(ctx, '#FFFFFF', t.outline, 7);
  circle(ctx, 0, 0, BADGE_R - 9);
  ctx.fillStyle = BADGE_BG[t.id];
  ctx.fill();

  ctx.save();
  switch (t.id) {
    case 'kitty': badgeKitty(ctx); break;
    case 'rocket': badgeRocket(ctx); break;
    case 'dino': badgeDino(ctx); break;
    case 'coffee': badgeCoffee(ctx); break;
    case 'robot': badgeRobot(ctx); break;
    case 'donut': badgeDonut(ctx); break;
    case 'flower': badgeFlower(ctx); break;
    case 'game': badgeGame(ctx); break;
  }
  ctx.restore();
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* Card, QR modules and finder eyes                                    */
/* ------------------------------------------------------------------ */

/*
 * The QR grid always stays complete inside a clean card area, so phones can
 * read it. A shape only changes the card silhouette and the room the grid
 * gets. Every grid sits at least 4 modules (the quiet zone) inside its card
 * for a 29-module code. Longer links make smaller modules, so they get more
 * room, not less.
 */
const SHAPE_GEOM: Record<QrShape, { qx: number; qy: number; qs: number }> = {
  square: { qx: 260, qy: 260, qs: 680 },
  sphere: { qx: 300, qy: 300, qs: 600 },
  heart: { qx: 340, qy: 250, qs: 520 },
  triangle: { qx: 375, qy: 606, qs: 450 },
  hexagon: { qx: 310, qy: 310, qs: 580 },
  star: { qx: 420, qy: 420, qs: 360 },
  cloud: { qx: 300, qy: 300, qs: 600 },
};

function roundPolygon(ctx: C, pts: [number, number][], r: number): void {
  ctx.beginPath();
  const count = pts.length;
  for (let i = 0; i < count; i++) {
    const prev = pts[(i + count - 1) % count];
    const cur = pts[i];
    const next = pts[(i + 1) % count];
    if (i === 0) ctx.moveTo((prev[0] + cur[0]) / 2, (prev[1] + cur[1]) / 2);
    ctx.arcTo(cur[0], cur[1], next[0], next[1], r);
  }
  ctx.closePath();
}

function heartSilhouette(ctx: C): void {
  ctx.beginPath();
  ctx.moveTo(600, 1140);
  ctx.bezierCurveTo(200, 800, 40, 560, 40, 380);
  ctx.bezierCurveTo(40, 180, 200, 50, 370, 50);
  ctx.bezierCurveTo(490, 50, 575, 95, 600, 160);
  ctx.bezierCurveTo(625, 95, 710, 50, 830, 50);
  ctx.bezierCurveTo(1000, 50, 1160, 180, 1160, 380);
  ctx.bezierCurveTo(1160, 560, 1000, 800, 600, 1140);
  ctx.closePath();
}

function triangleSilhouette(ctx: C): void {
  ctx.beginPath();
  ctx.moveTo(600, 36);
  ctx.arcTo(1164, 1136, 600, 1136, 74);
  ctx.arcTo(36, 1136, 600, 36, 74);
  ctx.arcTo(600, 36, 1164, 1136, 74);
  ctx.closePath();
}

function hexagonSilhouette(ctx: C): void {
  roundPolygon(ctx, [[1166, 600], [883, 1110], [317, 1110], [34, 600], [317, 90], [883, 90]], 58);
}

function starSilhouette(ctx: C): void {
  const outer = 585;
  const inner = outer * 0.55;
  const d = inner / Math.SQRT2;
  roundPolygon(
    ctx,
    [
      [600, 600 - outer], [600 + d, 600 - d], [600 + outer, 600], [600 + d, 600 + d],
      [600, 600 + outer], [600 - d, 600 + d], [600 - outer, 600], [600 - d, 600 - d],
    ],
    30,
  );
}

const CLOUD_BUBBLES: [number, number, number][] = [
  [600, 600, 452],
  ...Array.from({ length: 9 }, (_, i): [number, number, number] => {
    const a = (i / 9) * Math.PI * 2 + 0.22;
    return [600 + Math.cos(a) * 408, 600 + Math.sin(a) * 408, 168];
  }),
];

function traceSilhouette(ctx: C, shape: QrShape, qz: number, radius: number): void {
  switch (shape) {
    case 'square':
      rr(ctx, 260 - qz, 260 - qz, 680 + qz * 2, 680 + qz * 2, Math.max(radius, Math.min(94, qz * 0.6)));
      break;
    case 'sphere':
      circle(ctx, 600, 600, 566);
      break;
    case 'heart':
      heartSilhouette(ctx);
      break;
    case 'triangle':
      triangleSilhouette(ctx);
      break;
    case 'hexagon':
      hexagonSilhouette(ctx);
      break;
    case 'star':
      starSilhouette(ctx);
      break;
    case 'cloud':
      // The cloud is a group of circles; see drawCard().
      break;
  }
}

function cloudPath(ctx: C): void {
  ctx.beginPath();
  for (const [x, y, r] of CLOUD_BUBBLES) {
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, Math.PI * 2);
  }
}

function drawSphereCard(ctx: C, t: Theme): void {
  const r = 566;
  ctx.save();
  ctx.shadowColor = 'rgba(32,20,48,0.28)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 16;
  circle(ctx, 600, 600, r);
  ctx.fillStyle = t.card;
  ctx.fill();
  ctx.restore();

  circle(ctx, 600, 600, r);
  ctx.fillStyle = t.card;
  ctx.fill();

  // Round shading and a glossy rim make the card feel like a ball.
  ctx.save();
  circle(ctx, 600, 600, r);
  ctx.clip();
  const shade = ctx.createRadialGradient(410, 390, 60, 600, 600, r * 1.08);
  shade.addColorStop(0, 'rgba(255,255,255,0.62)');
  shade.addColorStop(0.42, 'rgba(255,255,255,0)');
  shade.addColorStop(0.78, 'rgba(28,18,64,0.04)');
  shade.addColorStop(1, 'rgba(28,18,64,0.2)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, ART, ART);
  ctx.beginPath();
  ctx.arc(600, 600, r - 30, Math.PI * 1.04, Math.PI * 1.4);
  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  circle(ctx, 600, 600, r);
  paint(ctx, null, t.outline, 8);
}

function drawCard(ctx: C, t: Theme, shape: QrShape, qz: number): void {
  if (shape === 'sphere') {
    drawSphereCard(ctx, t);
    return;
  }
  if (shape === 'cloud') {
    // Shadow layer first, then bubble outlines, then one clean card fill that
    // hides the inner lines.
    ctx.save();
    ctx.filter = 'blur(14px)';
    ctx.translate(8, 14);
    cloudPath(ctx);
    ctx.fillStyle = 'rgba(32,20,48,0.3)';
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = t.outline;
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    for (const [x, y, r] of CLOUD_BUBBLES) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    cloudPath(ctx);
    ctx.fillStyle = t.card;
    ctx.fill();
    return;
  }

  // Soft shadow under the card.
  ctx.save();
  ctx.shadowColor = 'rgba(32,20,48,0.24)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 14;
  traceSilhouette(ctx, shape, qz, t.cardRadius);
  ctx.fillStyle = t.card;
  ctx.fill();
  ctx.restore();

  traceSilhouette(ctx, shape, qz, t.cardRadius);
  paint(ctx, null, t.outline, 8);
}

function drawModule(ctx: C, shape: ModuleShape, cx: number, cy: number, cell: number): void {
  switch (shape) {
    case 'rounded': {
      rr(ctx, cx - cell * 0.46, cy - cell * 0.46, cell * 0.92, cell * 0.92, cell * 0.28);
      ctx.fill();
      break;
    }
    case 'dots': {
      ctx.beginPath();
      ctx.arc(cx, cy, cell * 0.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'stars': {
      starPath(ctx, cx, cy, cell * 0.65, cell * 0.4, 5, -Math.PI / 2);
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = cell * 0.14;
      ctx.lineJoin = 'round';
      ctx.stroke();
      break;
    }
    case 'hearts': {
      heartPath(ctx, cx, cy + cell * 0.02, cell * 1.03);
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = cell * 0.08;
      ctx.lineJoin = 'round';
      ctx.stroke();
      break;
    }
    case 'diamonds': {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      rr(ctx, -cell * 0.45, -cell * 0.45, cell * 0.9, cell * 0.9, cell * 0.16);
      ctx.fill();
      ctx.restore();
      break;
    }
    case 'hexagons': {
      const radius = cell * 0.62;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3;
        const x = cx + Math.cos(a) * radius;
        const y = cy + Math.sin(a) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = cell * 0.14;
      ctx.lineJoin = 'round';
      ctx.stroke();
      break;
    }
    case 'leaves': {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(0, -cell * 0.62);
      ctx.bezierCurveTo(cell * 0.56, -cell * 0.32, cell * 0.56, cell * 0.24, 0, cell * 0.6);
      ctx.bezierCurveTo(-cell * 0.56, cell * 0.24, -cell * 0.56, -cell * 0.32, 0, -cell * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = cell * 0.1;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
      break;
    }
  }
}

const FINDER_RADII: Record<FinderStyle, [number, number, number]> = {
  circle: [3.5, 2.5, 1.5],
  squircle: [1.9, 1.25, 0.82],
  rounded: [1.25, 0.82, 0.56],
  square: [0.42, 0.3, 0.24],
};

function drawFinder(ctx: C, x: number, y: number, cell: number, style: FinderStyle, ink: string, card: string): void {
  const radii = FINDER_RADII[style];
  const layer = (inset: number, sizeCells: number, radiusCells: number, fill: string) => {
    if (style === 'circle') {
      circle(ctx, x + cell * 3.5, y + cell * 3.5, cell * radiusCells);
    } else {
      rr(ctx, x + inset * cell, y + inset * cell, sizeCells * cell, sizeCells * cell, radiusCells * cell);
    }
    ctx.fillStyle = fill;
    ctx.fill();
  };
  layer(0, 7, radii[0], ink);
  layer(1, 5, radii[1], card);
  layer(2, 3, radii[2], ink);
}

function isFinderZone(row: number, col: number, n: number): boolean {
  return (row < 7 && col < 7) || (row < 7 && col >= n - 7) || (row >= n - 7 && col < 7);
}

/* ------------------------------------------------------------------ */
/* Public renderer                                                     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Art layer cache (background + scene)                                */
/* ------------------------------------------------------------------ */

const artCache = new Map<ThemeId, HTMLCanvasElement>();
const ART_CACHE_LIMIT = 3;

function getArtLayer(theme: Theme): HTMLCanvasElement {
  const cached = artCache.get(theme.id);
  if (cached) {
    artCache.delete(theme.id);
    artCache.set(theme.id, cached);
    return cached;
  }
  const layer = document.createElement('canvas');
  layer.width = ART;
  layer.height = ART;
  const ctx = layer.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported in this browser.');
  paintBackground(ctx, theme);
  paintScene(ctx, theme);
  artCache.set(theme.id, layer);
  if (artCache.size > ART_CACHE_LIMIT) {
    const oldest = artCache.keys().next().value;
    if (oldest !== undefined) artCache.delete(oldest);
  }
  return layer;
}

/* ------------------------------------------------------------------ */
/* Public renderer                                                     */
/* ------------------------------------------------------------------ */

export function renderQr(canvas: HTMLCanvasElement, options: RenderOptions, size = 1200): RenderInfo {
  const theme = getTheme(options.themeId);
  const qr = qrcode(0, 'H');
  qr.addData(options.url, 'Byte');
  qr.make();

  const n = qr.getModuleCount();
  const shapeKey: QrShape = SHAPE_GEOM[options.shape] ? options.shape : DEFAULT_SHAPE;
  const geom = SHAPE_GEOM[shapeKey];
  const cell = geom.qs / n;
  const qz = cell * 4;
  const moduleShape: ModuleShape = options.pattern === 'auto' ? theme.shape : options.pattern;
  const ink = options.ink ?? theme.ink;

  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported in this browser.');

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, size, size);
  ctx.setTransform(size / ART, 0, 0, size / ART, 0, 0);

  // The background and scene are the same for every QR in a theme. Reuse them
  // for the 1200 px preview, so only the card and modules are redrawn. Small
  // thumbnails and big exports draw fresh, so they stay sharp.
  if (size === ART) {
    ctx.drawImage(getArtLayer(theme), 0, 0, ART, ART);
  } else {
    paintBackground(ctx, theme);
    paintScene(ctx, theme);
  }

  drawCard(ctx, theme, shapeKey, qz);

  // Data modules.
  ctx.fillStyle = ink;
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      if (isFinderZone(row, col, n)) continue;
      if (!qr.isDark(row, col)) continue;
      drawModule(ctx, moduleShape, geom.qx + (col + 0.5) * cell, geom.qy + (row + 0.5) * cell, cell);
    }
  }

  // Finder eyes.
  const farX = geom.qx + (n - 7) * cell;
  const farY = geom.qy + (n - 7) * cell;
  drawFinder(ctx, geom.qx, geom.qy, cell, theme.finder, ink, theme.card);
  drawFinder(ctx, farX, geom.qy, cell, theme.finder, ink, theme.card);
  drawFinder(ctx, geom.qx, farY, cell, theme.finder, ink, theme.card);

  // Optional center character, with error correction covering the covered modules.
  // The sticker shrinks with the grid, so it never hides too much of a small
  // code (heart, triangle and star grids are smaller than the square one).
  if (options.badge) {
    const badgeScale = Math.min(1, Math.max(0.62, cell / 20));
    paintBadge(ctx, theme, geom.qx + geom.qs / 2, geom.qy + geom.qs / 2, badgeScale);
  }

  return { version: (n - 17) / 4, modules: n };
}
