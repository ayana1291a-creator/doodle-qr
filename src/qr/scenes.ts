import { pixelHeart, tinyDaisy } from './backgrounds';
import { CX, CY, circle, ellipse, gearPath, heartPath, leaf, line, paint, ring, rr, sparkle, starPath, type C } from './paint';
import type { Theme } from './themes';

/* ------------------------------------------------------------------ */
/* Scene art (drawn before the card, so the quiet zone stays clean)    */
/* ------------------------------------------------------------------ */

function flame(ctx: C, cx: number, top: number, w: number, h: number, fill: string, stroke?: string | null, lw = 0): void {
  ctx.beginPath();
  ctx.moveTo(cx, top);
  ctx.bezierCurveTo(cx + w * 0.62, top + h * 0.28, cx + w * 0.52, top + h * 0.72, cx, top + h);
  ctx.bezierCurveTo(cx - w * 0.52, top + h * 0.72, cx - w * 0.62, top + h * 0.28, cx, top);
  ctx.closePath();
  paint(ctx, fill, stroke, lw);
}

function artKitty(ctx: C, t: Theme): void {
  const ink = t.outline;

  // Tail peeks from behind the card on the right.
  ctx.beginPath();
  ctx.moveTo(960, 1032);
  ctx.bezierCurveTo(1104, 1070, 1172, 948, 1092, 834);
  paint(ctx, null, ink, 72);
  ctx.strokeStyle = '#FFB48A';
  ctx.lineWidth = 54;
  ctx.stroke();

  // Ears.
  ctx.beginPath();
  ctx.moveTo(190, 252);
  ctx.lineTo(266, 72);
  ctx.quadraticCurveTo(276, 46, 300, 62);
  ctx.lineTo(452, 178);
  ctx.closePath();
  paint(ctx, '#FFB48A', ink, 10);
  ctx.beginPath();
  ctx.moveTo(248, 202);
  ctx.lineTo(290, 112);
  ctx.lineTo(398, 172);
  ctx.closePath();
  paint(ctx, '#FF8FA3');

  ctx.beginPath();
  ctx.moveTo(1010, 252);
  ctx.lineTo(934, 72);
  ctx.quadraticCurveTo(924, 46, 900, 62);
  ctx.lineTo(748, 178);
  ctx.closePath();
  paint(ctx, '#FFB48A', ink, 10);
  ctx.beginPath();
  ctx.moveTo(952, 202);
  ctx.lineTo(910, 112);
  ctx.lineTo(802, 172);
  ctx.closePath();
  paint(ctx, '#FF8FA3');

  // A tiny heart between the ears.
  heartPath(ctx, 600, 102, 38);
  paint(ctx, '#FF7E9D', ink, 7);
  sparkle(ctx, 482, 98, 15, '#FFF4E8');
  sparkle(ctx, 718, 108, 11, '#FFF4E8');

  // Whiskers sit outside the card edge.
  line(ctx, [140, 520, 36, 496], ink, 9);
  line(ctx, [140, 586, 26, 586], ink, 9);
  line(ctx, [140, 652, 36, 676], ink, 9);
  line(ctx, [1060, 520, 1164, 496], ink, 9);
  line(ctx, [1060, 586, 1174, 586], ink, 9);
  line(ctx, [1060, 652, 1164, 676], ink, 9);

  // Paws and a ball of yarn under the card.
  for (const cx of [498, 702]) {
    ellipse(ctx, cx, 1064, 56, 46);
    paint(ctx, '#FFB48A', ink, 10);
    for (const dx of [-25, 0, 25]) {
      ellipse(ctx, cx + dx, 1094 - (dx === 0 ? 4 : 0), 10, 13);
      paint(ctx, '#FFE3D3', ink, 5);
    }
  }

  circle(ctx, 600, 1136, 37);
  ctx.fillStyle = '#55BDB4';
  ctx.fill();
  ctx.save();
  circle(ctx, 600, 1136, 37);
  ctx.clip();
  ctx.strokeStyle = '#A7E8E1';
  ctx.lineWidth = 5;
  for (const dx of [-24, -4, 16]) {
    ctx.beginPath();
    ctx.moveTo(560, 1136 + dx);
    ctx.bezierCurveTo(584, 1104 + dx, 612, 1168 + dx, 642, 1132 + dx);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2E8F8A';
  ctx.beginPath();
  ctx.moveTo(564, 1148);
  ctx.bezierCurveTo(590, 1118, 614, 1172, 638, 1146);
  ctx.stroke();
  ctx.restore();
  circle(ctx, 600, 1136, 37);
  paint(ctx, null, ink, 9);
  ctx.beginPath();
  ctx.moveTo(634, 1122);
  ctx.quadraticCurveTo(654, 1106, 650, 1092);
  paint(ctx, null, '#55BDB4', 6);
}

function artRocket(ctx: C, t: Theme): void {
  const ink = t.outline;

  // Fins.
  ctx.beginPath();
  ctx.moveTo(254, 736);
  ctx.bezierCurveTo(192, 774, 128, 842, 104, 936);
  ctx.bezierCurveTo(96, 974, 122, 998, 156, 980);
  ctx.bezierCurveTo(196, 958, 228, 922, 254, 884);
  ctx.closePath();
  paint(ctx, '#FF6B57', ink, 10);
  ctx.beginPath();
  ctx.moveTo(212, 814);
  ctx.lineTo(148, 900);
  ctx.lineTo(162, 942);
  ctx.lineTo(210, 886);
  ctx.closePath();
  paint(ctx, 'rgba(255,166,140,0.85)');

  ctx.beginPath();
  ctx.moveTo(946, 736);
  ctx.bezierCurveTo(1008, 774, 1072, 842, 1096, 936);
  ctx.bezierCurveTo(1104, 974, 1078, 998, 1044, 980);
  ctx.bezierCurveTo(1004, 958, 972, 922, 946, 884);
  ctx.closePath();
  paint(ctx, '#FF6B57', ink, 10);
  ctx.beginPath();
  ctx.moveTo(988, 814);
  ctx.lineTo(1052, 900);
  ctx.lineTo(1038, 942);
  ctx.lineTo(990, 886);
  ctx.closePath();
  paint(ctx, 'rgba(255,166,140,0.85)');

  // Exhaust flames.
  flame(ctx, 520, 1012, 100, 132, '#FF8A4C', ink, 8);
  flame(ctx, 680, 1012, 100, 132, '#FF8A4C', ink, 8);
  flame(ctx, 600, 968, 184, 208, '#FF5A4E', ink, 10);
  flame(ctx, 600, 1008, 120, 154, '#FFA63D');
  flame(ctx, 600, 1040, 64, 110, '#FFE27A');

  // Nose cone.
  ctx.beginPath();
  ctx.moveTo(506, 238);
  ctx.bezierCurveTo(516, 158, 548, 88, 589, 44);
  ctx.quadraticCurveTo(600, 28, 611, 44);
  ctx.bezierCurveTo(652, 88, 684, 158, 694, 238);
  ctx.closePath();
  paint(ctx, '#FF6B57', ink, 10);
  ctx.beginPath();
  ctx.moveTo(553, 122);
  ctx.quadraticCurveTo(600, 142, 647, 122);
  paint(ctx, null, '#FFD15C', 13);
  ctx.beginPath();
  ctx.moveTo(578, 102);
  ctx.quadraticCurveTo(589, 70, 600, 50);
  paint(ctx, null, 'rgba(255,190,170,0.9)', 8);

  // A few friendly sparkles beside the rocket.
  sparkle(ctx, 112, 420, 16, '#FFE27A');
  sparkle(ctx, 76, 606, 10, '#FFFFFF');
  sparkle(ctx, 1094, 404, 12, '#FFFFFF');
  sparkle(ctx, 1120, 650, 15, '#FFE27A');
}

function artDino(ctx: C, t: Theme): void {
  const ink = t.outline;

  // Tail on the right.
  ctx.beginPath();
  ctx.moveTo(980, 1030);
  ctx.bezierCurveTo(1060, 1054, 1152, 1012, 1140, 904);
  ctx.bezierCurveTo(1134, 864, 1120, 842, 1112, 822);
  paint(ctx, null, ink, 82);
  ctx.strokeStyle = '#6FCF8F';
  ctx.lineWidth = 62;
  ctx.stroke();

  leaf(ctx, 1142, 930, 86, 42, 1.25, '#FF8A5B', ink, 7, false);
  leaf(ctx, 1134, 1000, 74, 36, 1.0, '#FFD15C', ink, 7, false);

  // Back plates.
  const plates = [
    { x: 330, tip: 94, color: '#FF8A5B' },
    { x: 465, tip: 68, color: '#FFD15C' },
    { x: 600, tip: 56, color: '#FF8A5B' },
    { x: 735, tip: 68, color: '#FFD15C' },
    { x: 870, tip: 94, color: '#FF8A5B' },
  ];
  for (const p of plates) {
    ctx.beginPath();
    ctx.moveTo(p.x - 62, 214);
    ctx.quadraticCurveTo(p.x - 42, p.tip + 38, p.x, p.tip);
    ctx.quadraticCurveTo(p.x + 42, p.tip + 38, p.x + 62, 214);
    ctx.closePath();
    paint(ctx, p.color, ink, 9);
  }

  // Feet.
  for (const cx of [510, 690]) {
    rr(ctx, cx - 56, 1022, 112, 88, 30);
    paint(ctx, '#6FCF8F', ink, 10);
    for (const dx of [-32, 0, 32]) {
      rr(ctx, cx + dx - 11, 1082, 22, 26, 11);
      paint(ctx, '#FFF3C4', ink, 5);
    }
  }

  // A little egg between the feet.
  ellipse(ctx, 600, 1133, 33, 43);
  paint(ctx, '#FFF3C4', ink, 9);
  circle(ctx, 590, 1118, 7);
  ctx.fillStyle = '#8BD8AC';
  ctx.fill();
  circle(ctx, 612, 1138, 6);
  ctx.fillStyle = '#FF8A5B';
  ctx.fill();
  circle(ctx, 590, 1152, 4.5);
  ctx.fillStyle = '#FFD15C';
  ctx.fill();

  // Leafy corners.
  leaf(ctx, 94, 520, 112, 54, -1.0, '#4FB47A', ink, 8);
  leaf(ctx, 82, 604, 96, 46, -0.45, '#7BD69A', ink, 8);
  leaf(ctx, 92, 686, 98, 48, 0.22, '#4FB47A', ink, 8);

  leaf(ctx, 1106, 520, 112, 54, 1.0, '#4FB47A', ink, 8);
  leaf(ctx, 1118, 604, 96, 46, 0.45, '#7BD69A', ink, 8);
  leaf(ctx, 1108, 686, 98, 48, -0.22, '#4FB47A', ink, 8);

  leaf(ctx, 92, 98, 86, 44, -0.55, '#7BD69A', ink, 8);
  leaf(ctx, 1108, 98, 86, 44, 0.55, '#7BD69A', ink, 8);
  sparkle(ctx, 186, 74, 13, '#FFF3C4');
  sparkle(ctx, 1014, 74, 13, '#FFF3C4');
}

function artCoffee(ctx: C, t: Theme): void {
  const ink = t.outline;

  // Steam behind the lid.
  const steam = (flip: boolean) => {
    ctx.save();
    if (flip) {
      ctx.translate(1200, 0);
      ctx.scale(-1, 1);
    }
    ctx.beginPath();
    ctx.moveTo(300, 154);
    ctx.bezierCurveTo(270, 130, 326, 110, 298, 82);
    ctx.bezierCurveTo(280, 62, 296, 42, 314, 30);
    paint(ctx, null, 'rgba(255,248,236,0.92)', 14);
    ctx.restore();
  };
  steam(false);
  steam(true);

  // Dome lid.
  ctx.beginPath();
  ctx.moveTo(420, 202);
  ctx.lineTo(438, 126);
  ctx.bezierCurveTo(452, 86, 520, 64, 600, 64);
  ctx.bezierCurveTo(680, 64, 748, 86, 762, 126);
  ctx.lineTo(780, 202);
  ctx.closePath();
  paint(ctx, '#FFF8EC', ink, 10);
  ctx.beginPath();
  ctx.moveTo(514, 108);
  ctx.quadraticCurveTo(552, 84, 600, 82);
  paint(ctx, null, '#E2CDB2', 8);
  rr(ctx, 396, 122, 408, 48, 23);
  paint(ctx, '#F0DCC2', ink, 9);
  rr(ctx, 566, 82, 68, 19, 9.5);
  paint(ctx, ink);

  // Cup sleeve under the card.
  rr(ctx, 310, 1000, 580, 142, 38);
  paint(ctx, '#B67648', ink, 9);
  ctx.save();
  rr(ctx, 310, 1000, 580, 142, 38);
  ctx.clip();
  ctx.strokeStyle = 'rgba(100,55,30,0.35)';
  ctx.lineWidth = 5;
  for (let x = 352; x < 880; x += 46) {
    ctx.beginPath();
    ctx.moveTo(x, 1040);
    ctx.lineTo(x, 1142);
    ctx.stroke();
  }
  ctx.restore();
  rr(ctx, 310, 1000, 580, 142, 38);
  paint(ctx, null, ink, 9);

  // Coffee beans in the corners.
  const beans: [number, number, number, number, number][] = [
    [92, 1070, 76, 48, -0.45],
    [1108, 1070, 76, 48, 0.45],
    [92, 94, 60, 39, 0.55],
    [1108, 94, 60, 39, -0.55],
  ];
  for (const [cx, cy, len, wid, rot] of beans) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ellipse(ctx, 0, 0, len / 2, wid / 2);
    paint(ctx, '#6C4229', ink, 8);
    ctx.beginPath();
    ctx.moveTo(-len * 0.27, 0);
    ctx.bezierCurveTo(-len * 0.09, -wid * 0.2, len * 0.09, -wid * 0.2, len * 0.27, 0);
    paint(ctx, null, '#EBCBA7', 5);
    ctx.restore();
  }

  sparkle(ctx, 80, 390, 15, 'rgba(255,248,236,0.85)');
  sparkle(ctx, 1124, 520, 12, 'rgba(255,248,236,0.85)');
  sparkle(ctx, 98, 790, 12, 'rgba(255,248,236,0.8)');
}

function gear(ctx: C, cx: number, cy: number, outer: number, body: number, fill: string, ink: string): void {
  gearPath(ctx, cx, cy, outer, body, 8);
  paint(ctx, fill, ink, 9);
  circle(ctx, cx, cy, outer * 0.3);
  paint(ctx, null, ink, 7);
}

function artRobot(ctx: C, t: Theme): void {
  const ink = t.outline;

  // Antenna.
  line(ctx, [600, 190, 600, 88], ink, 20);
  line(ctx, [600, 190, 600, 88], '#B8C7DD', 10);
  circle(ctx, 600, 66, 25);
  paint(ctx, '#FFD447', ink, 9);
  circle(ctx, 592, 57, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.fill();

  // Side boxes sit low, so they never crowd the star or triangle cards.
  for (const x of [68, 982]) {
    rr(ctx, x, 748, 150, 128, 28);
    paint(ctx, '#FFD447', ink, 10);
    rr(ctx, x + 24, 774, 48, 76, 14);
    paint(ctx, '#FF8A5B', ink, 7);
  }

  // Feet.
  for (const x of [384, 674]) {
    rr(ctx, x, 1000, 142, 142, 30);
    paint(ctx, '#A9BAD4', ink, 10);
    rr(ctx, x + 16, 1076, 110, 22, 9);
    paint(ctx, '#FFD447', ink, 6);
  }

  // Gears sit in the bottom corners, clear of the card top, so scanners do not
  // mistake them for QR eyes.
  gear(ctx, 92, 1104, 50, 37, '#FFD447', ink);
  circle(ctx, 1108, 1102, 36);
  paint(ctx, '#FF8A5B', ink, 9);
  line(ctx, [1090, 1102, 1126, 1102], ink, 7);
  line(ctx, [1108, 1084, 1108, 1120], ink, 7);
  sparkle(ctx, 92, 412, 16, '#FFFFFF');
  sparkle(ctx, 1112, 420, 14, '#FFFFFF');
  sparkle(ctx, 78, 676, 11, '#FFD447');
  sparkle(ctx, 1118, 680, 12, '#FFD447');
}

function miniDonut(ctx: C, cx: number, cy: number, r: number, ink: string): void {
  ring(ctx, cx, cy, r, r * 0.37);
  paint(ctx, '#E8AE6B', ink, 8);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.37, 0, Math.PI * 2);
  ctx.stroke();
  ring(ctx, cx, cy, r * 0.9, r * 0.43);
  ctx.fillStyle = '#FF86AF';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.43, 0, Math.PI * 2);
  ctx.stroke();
  const colors = ['#FFFFFF', '#FFE27A', '#8CE3D0', '#B9B2FF'];
  for (let i = 0; i < 4; i++) {
    const a = -1.9 + i * 0.8;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
    ctx.rotate(a + Math.PI / 2);
    rr(ctx, -r * 0.15, -r * 0.055, r * 0.3, r * 0.11, r * 0.055);
    ctx.fillStyle = colors[i];
    ctx.fill();
    ctx.restore();
  }
}

function artDonut(ctx: C, t: Theme): void {
  const ink = t.outline;

  // Frosting lobes along the top edge.
  const lobes = [250, 350, 450, 550, 650, 750, 850, 950];
  for (const x of lobes) {
    circle(ctx, x, 140, 62);
    ctx.fillStyle = ink;
    ctx.fill();
  }
  for (const x of lobes) {
    circle(ctx, x, 140, 52);
    ctx.fillStyle = '#FF86AF';
    ctx.fill();
  }
  const sprinkles: [number, number, number, string][] = [
    [310, 112, -0.5, '#FFFFFF'], [402, 102, 0.35, '#FFE27A'], [506, 116, -0.3, '#8CE3D0'],
    [606, 98, 0.25, '#FFFFFF'], [704, 114, -0.45, '#B9B2FF'], [802, 104, 0.4, '#FFE27A'],
    [896, 118, -0.25, '#FFFFFF'],
  ];
  for (const [x, y, rot, color] of sprinkles) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    rr(ctx, -16, -5, 32, 10, 5);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  // Cherry in the top-left corner.
  ctx.beginPath();
  ctx.moveTo(94, 66);
  ctx.quadraticCurveTo(110, 32, 142, 38);
  paint(ctx, null, ink, 8);
  ellipse(ctx, 148, 46, 22, 11, -0.3);
  paint(ctx, '#7DD69A', ink, 7);
  circle(ctx, 92, 98, 34);
  paint(ctx, '#FF5D73', ink, 9);
  ctx.beginPath();
  ctx.arc(92, 98, 19, Math.PI * 1.08, Math.PI * 1.55);
  paint(ctx, null, 'rgba(255,255,255,0.7)', 6);

  miniDonut(ctx, 1100, 98, 42, ink);

  // The donut peeking out under the card.
  const dcx = 600;
  const dcy = 1072;
  ring(ctx, dcx, dcy, 108, 42);
  paint(ctx, '#E8AE6B', ink, 10);
  ctx.beginPath();
  ctx.arc(dcx, dcy, 108, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(dcx, dcy, 42, 0, Math.PI * 2);
  ctx.stroke();
  ring(ctx, dcx, dcy, 98, 47);
  ctx.fillStyle = '#FF86AF';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(dcx, dcy, 98, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(dcx, dcy, 47, 0, Math.PI * 2);
  ctx.stroke();
  const ringSprinkles: [number, string][] = [
    [22, '#FFFFFF'], [55, '#FFE27A'], [86, '#8CE3D0'], [118, '#B9B2FF'], [152, '#FFFFFF'],
  ];
  for (const [deg, color] of ringSprinkles) {
    const a = (deg * Math.PI) / 180;
    ctx.save();
    ctx.translate(dcx + Math.cos(a) * 73, dcy + Math.sin(a) * 73);
    ctx.rotate(a + Math.PI / 2);
    rr(ctx, -15, -5, 30, 10, 5);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  // Loose sprinkles at the sides.
  const sides: [number, number, number, string][] = [
    [62, 846, -0.6, '#FFE27A'], [96, 930, 0.5, '#8CE3D0'], [56, 1128, 0.2, '#B9B2FF'],
    [1138, 846, 0.6, '#FFE27A'], [1104, 930, -0.5, '#8CE3D0'], [1144, 1128, -0.2, '#B9B2FF'],
  ];
  for (const [x, y, rot, color] of sides) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    rr(ctx, -20, -7, 40, 14, 7);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }
}

function artFlower(ctx: C, t: Theme): void {
  const ink = t.outline;

  // Twelve big petals radiating from behind the card.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const px = CX + Math.cos(a) * 478;
    const py = CY + Math.sin(a) * 478;
    ellipse(ctx, px, py, 112, 78, a);
    paint(ctx, i % 2 === 0 ? '#FFB3C9' : '#FFC6D6', ink, 9);
    ellipse(ctx, px, py, 78, 46, a);
    paint(ctx, i % 2 === 0 ? '#FFD7E3' : '#FFE3EB');
  }

  // Leaves below the bloom.
  leaf(ctx, 486, 1130, 134, 68, -0.22, '#5DBE80', ink, 9);
  leaf(ctx, 714, 1130, 134, 68, 0.22, '#5DBE80', ink, 9);
  leaf(ctx, 520, 1168, 86, 42, 0.18, '#8BD8A0', ink, 7);
  leaf(ctx, 680, 1168, 86, 42, -0.18, '#8BD8A0', ink, 7);

  tinyDaisy(ctx, 92, 98, 17, '#FFFFFF', '#FFD15C', 1);
  tinyDaisy(ctx, 1108, 98, 17, '#FFFFFF', '#FFD15C', 1);
  sparkle(ctx, 78, 486, 16, '#FFFFFF');
  sparkle(ctx, 1124, 500, 12, '#FFF2A8');
  sparkle(ctx, 86, 748, 12, '#FFF2A8');
  sparkle(ctx, 1120, 754, 15, '#FFFFFF');
}

function dpad(ctx: C, cx: number, cy: number, arm: number, thick: number, fill: string, ink: string): void {
  rr(ctx, cx - arm - 9, cy - thick / 2 - 9, arm * 2 + 18, thick + 18, thick / 2 + 8);
  ctx.fillStyle = ink;
  ctx.fill();
  rr(ctx, cx - thick / 2 - 9, cy - arm - 9, thick + 18, arm * 2 + 18, thick / 2 + 8);
  ctx.fill();
  rr(ctx, cx - arm, cy - thick / 2, arm * 2, thick, thick / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  rr(ctx, cx - thick / 2, cy - arm, thick, arm * 2, thick / 2);
  ctx.fill();
  rr(ctx, cx - arm + 8, cy - 4, arm * 2 - 16, 8, 4);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fill();
  rr(ctx, cx - 4, cy - arm + 8, 8, arm * 2 - 16, 4);
  ctx.fill();
}

function artGame(ctx: C, t: Theme): void {
  const ink = t.outline;

  // Top marquee.
  rr(ctx, 388, 48, 424, 164, 34);
  paint(ctx, '#FFD34E', ink, 10);
  rr(ctx, 414, 74, 372, 120, 22);
  paint(ctx, '#FFE58A', ink, 7);
  for (const [x, y, size, color] of [[500, 112, 25, '#FF6B7A'], [600, 102, 29, '#4ED6B8'], [700, 112, 25, '#FF6B7A']] as [number, number, number, string][]) {
    starPath(ctx, x, y, size, size * 0.48);
    paint(ctx, color, ink, 6);
  }

  // Coins in the top corners.
  for (const cx of [94, 1106]) {
    circle(ctx, cx, 98, 41);
    paint(ctx, '#FFD34E', ink, 9);
    circle(ctx, cx, 98, 28);
    paint(ctx, null, '#D9A62E', 5);
    starPath(ctx, cx, 98, 14, 6.5);
    ctx.fillStyle = '#FFF0A8';
    ctx.fill();
  }

  // D-pad on the left.
  dpad(ctx, 100, 600, 46, 34, '#51459A', ink);

  // A, B and C buttons on the right.
  const buttons: [number, number, number, string][] = [
    [1082, 568, 27, '#FF6B7A'], [1134, 616, 27, '#FFD34E'], [1084, 664, 25, '#4ED6B8'],
  ];
  for (const [cx, cy, r, color] of buttons) {
    circle(ctx, cx, cy, r);
    paint(ctx, color, ink, 9);
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.55, Math.PI * 1.08, Math.PI * 1.5);
    paint(ctx, null, 'rgba(255,255,255,0.55)', 5);
  }

  // Pixel hearts along the bottom edge.
  pixelHeart(ctx, 480, 1114, 8, '#FF6B7A', ink);
  pixelHeart(ctx, 600, 1098, 9, '#FFD34E', ink);
  pixelHeart(ctx, 720, 1114, 8, '#4ED6B8', ink);

  sparkle(ctx, 78, 432, 14, '#FFFFFF');
  sparkle(ctx, 1122, 402, 16, '#FFE27A');
  sparkle(ctx, 76, 860, 11, '#FFE27A');
}

export function paintScene(ctx: C, t: Theme): void {
  switch (t.id) {
    case 'kitty': artKitty(ctx, t); break;
    case 'rocket': artRocket(ctx, t); break;
    case 'dino': artDino(ctx, t); break;
    case 'coffee': artCoffee(ctx, t); break;
    case 'robot': artRobot(ctx, t); break;
    case 'donut': artDonut(ctx, t); break;
    case 'flower': artFlower(ctx, t); break;
    case 'game': artGame(ctx, t); break;
  }
}
