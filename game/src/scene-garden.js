// Scene 3: Observatory Garden. drawGarden(ctx, alt) paints one 600x520 panel;
// alt=true applies the nine changes listed for this level in levels.js.

import { skyGradient, circle, ellipse, poly, line, fillRR, label, glow,
         stars, tree, windowLit, seeded } from './scenes.js';

function tulip(ctx, x, y, color) {
  line(ctx, x, y, x, y - 22, '#3f7a4a', 3);
  poly(ctx, [[x - 7, y - 34], [x - 7, y - 20], [x, y - 14], [x + 7, y - 20], [x + 7, y - 34],
             [x + 3, y - 27], [x, y - 33], [x - 3, y - 27]], color);
  ellipse(ctx, x - 7, y - 8, 8, 3.5, '#4a8a55', -0.6);
}

function duck(ctx, x, y, s, body = '#f7ead0') {
  ellipse(ctx, x, y, 22 * s, 12 * s, body);
  poly(ctx, [[x - 20 * s, y - 4 * s], [x - 32 * s, y - 14 * s], [x - 14 * s, y + 2 * s]], body);
  circle(ctx, x + 18 * s, y - 13 * s, 10 * s, body);
  poly(ctx, [[x + 26 * s, y - 14 * s], [x + 38 * s, y - 10 * s], [x + 26 * s, y - 7 * s]], '#e2a13c');
  circle(ctx, x + 20 * s, y - 15 * s, 2.2 * s, '#20301e');
  ellipse(ctx, x - 2 * s, y - 2 * s, 13 * s, 7 * s, 'rgba(160,140,110,0.55)', -0.25);
}

function owl(ctx, x, y) {
  ellipse(ctx, x, y, 17, 22, '#8a6a45');
  ellipse(ctx, x, y + 8, 11, 13, '#d9c39a');
  poly(ctx, [[x - 15, y - 16], [x - 8, y - 28], [x - 2, y - 17]], '#8a6a45');
  poly(ctx, [[x + 15, y - 16], [x + 8, y - 28], [x + 2, y - 17]], '#8a6a45');
  circle(ctx, x - 7, y - 8, 6.5, '#fdf6e3');
  circle(ctx, x + 7, y - 8, 6.5, '#fdf6e3');
  circle(ctx, x - 7, y - 8, 3, '#20301e');
  circle(ctx, x + 7, y - 8, 3, '#20301e');
  poly(ctx, [[x - 3, y - 1], [x + 3, y - 1], [x, y + 4]], '#e2a13c');
  line(ctx, x - 8, y + 22, x - 8, y + 27, '#e2a13c', 3);
  line(ctx, x + 8, y + 22, x + 8, y + 27, '#e2a13c', 3);
}

export function drawGarden(ctx, alt) {
  skyGradient(ctx, [[0, '#101736'], [0.6, '#1d2c56'], [1, '#2c4468']]);
  stars(ctx, 123, 150, 300);
  // a bright named star (fades in alt) + crescent moon
  if (!alt) {
    glow(ctx, 96, 70, 44, 'rgba(255,244,190,0.7)');
    poly(ctx, [[96, 44], [101, 64], [122, 70], [101, 76], [96, 96], [91, 76], [70, 70], [91, 64]], '#fff3c4');
  } else {
    circle(ctx, 96, 70, 2.4, 'rgba(255,255,255,0.65)');
  }
  circle(ctx, 548, 64, 24, '#f7ead0');
  circle(ctx, 536, 56, 21, '#141d42');
  // milky-way smudge
  ctx.save();
  ctx.translate(300, 90); ctx.rotate(-0.32);
  const mw = ctx.createRadialGradient(0, 0, 10, 0, 0, 260);
  mw.addColorStop(0, 'rgba(200,215,255,0.20)');
  mw.addColorStop(1, 'rgba(200,215,255,0)');
  ctx.fillStyle = mw;
  ctx.beginPath(); ctx.ellipse(0, 0, 280, 44, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // observatory building with dome (slit open / closed)
  fillRR(ctx, 356, 236, 168, 130, 6, '#5a6484');
  fillRR(ctx, 356, 236, 168, 16, 6, '#48516e');
  for (let x = 368; x < 516; x += 26) line(ctx, x, 258, x, 362, 'rgba(30,36,60,0.35)', 3);
  ctx.fillStyle = '#8fa3c4';
  ctx.beginPath(); ctx.arc(440, 238, 84, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,52,84,0.55)'; ctx.lineWidth = 3;
  for (const a of [0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45, 2.8]) {
    ctx.beginPath();
    ctx.moveTo(440 + Math.cos(a) * 84, 238 - Math.sin(a) * 84);
    ctx.lineTo(440 + Math.cos(a) * 20, 238 - Math.sin(a) * 84 + 66);
    ctx.stroke();
  }
  if (!alt) {
    poly(ctx, [[424, 238], [440, 150], [462, 152], [452, 238]], '#141d42');
    line(ctx, 446, 196, 486, 128, '#d9c39a', 13);
    line(ctx, 486, 128, 498, 106, '#b08d55', 17);
    circle(ctx, 500, 102, 10, '#7d8aa0');
  }
  fillRR(ctx, 428, 138, 24, 14, 4, '#48516e');
  windowLit(ctx, 382, 276, 24, 32, true);
  windowLit(ctx, 472, 276, 24, 32, true);
  fillRR(ctx, 426, 300, 30, 66, 12, '#3c2d20');
  circle(ctx, 448, 334, 3.5, '#ffd97a');
  label(ctx, 'OBSERVATORY', 440, 262, 14, '#dfe8fa');

  // lawn, path, pond
  ctx.fillStyle = '#234534';
  ctx.fillRect(0, 364, 600, 156);
  ellipse(ctx, 300, 520, 420, 120, '#2a5240');
  poly(ctx, [[428, 366], [456, 366], [500, 520], [380, 520]], '#8a7a5e');
  for (let i = 0; i < 6; i++) ellipse(ctx, 442 + (i % 2) * 10 - 5, 392 + i * 22, 26 - i, 7, '#77684f');
  ellipse(ctx, 330, 452, 128, 44, '#2c5a7d');
  ellipse(ctx, 330, 446, 116, 37, '#35709c');
  const rnd = seeded(55);
  for (let i = 0; i < 26; i++) {
    const px = 238 + rnd() * 180, py = 424 + rnd() * 50;
    ctx.globalAlpha = 0.25 + rnd() * 0.45;
    line(ctx, px, py, px + 14 + rnd() * 22, py, '#bcd6f5', 2.2);
  }
  ctx.globalAlpha = 1;
  ellipse(ctx, 272, 438, 17, 6, '#3f8a55');
  circle(ctx, 272, 434, 5, '#ff9db4');
  ellipse(ctx, 404, 466, 14, 5, '#357a4a');
  duck(ctx, 300, 448, 0.95);
  if (alt) duck(ctx, 380, 438, 0.8, '#cfe0ee');
  // reeds
  for (const x of [216, 228, 440, 452]) {
    line(ctx, x, 462, x - 4, 420, '#3f7a4a', 3.5);
    ellipse(ctx, x - 5, 414, 4, 11, '#8a5f38');
  }

  // big tree with the owl (owl gone in alt) + smaller trees
  tree(ctx, 116, 372, 1.35, '#2e5e43');
  tree(ctx, 116, 372, 1.2, '#35704e');
  line(ctx, 92, 268, 150, 256, '#4a3423', 9);
  if (!alt) owl(ctx, 120, 224);
  tree(ctx, 548, 380, 0.95, '#2e5e43');
  tree(ctx, 36, 392, 0.8, '#28503a');
  // fireflies (cluster shifts in alt)
  const ff = seeded(8);
  for (let i = 0; i < 26; i++) {
    const x = 30 + ff() * 540, y = 300 + ff() * 150;
    glow(ctx, x, y, 11, 'rgba(255,240,160,0.55)');
    circle(ctx, x, y, 2.2, '#fff3a8');
  }
  const cx = alt ? 486 : 532, cy = alt ? 300 : 238;
  for (const [dx, dy] of [[0, 0], [16, -12], [-14, -8], [8, 14], [-10, 12]]) {
    glow(ctx, cx + dx, cy + dy, 15, 'rgba(255,240,160,0.8)');
    circle(ctx, cx + dx, cy + dy, 3, '#fff8c8');
  }

  // brass telescope on the lawn (tilts in alt)
  const tilt = alt ? 0.42 : 0.78;
  ctx.save();
  ctx.translate(300, 300);
  ctx.rotate(-tilt);
  fillRR(ctx, -14, -13, 118, 26, 12, '#c9a24d');
  fillRR(ctx, 88, -16, 22, 32, 8, '#8c6f2e');
  circle(ctx, 112, 0, 12, '#9fd4e8');
  fillRR(ctx, -34, -7, 22, 14, 5, '#8c6f2e');
  ctx.restore();
  line(ctx, 300, 306, 268, 372, '#5a4630', 7);
  line(ctx, 300, 306, 334, 372, '#5a4630', 7);
  line(ctx, 300, 306, 300, 374, '#5a4630', 7);
  circle(ctx, 300, 302, 10, '#8c6f2e');
  // star chart board
  fillRR(ctx, 196, 316, 58, 44, 4, '#fdf6e3');
  ctx.strokeStyle = '#8a7a5e'; ctx.lineWidth = 3; ctx.strokeRect(196, 316, 58, 44);
  const sc = seeded(3);
  for (let i = 0; i < 12; i++) circle(ctx, 204 + sc() * 42, 324 + sc() * 28, 2, '#3a4a7d');
  line(ctx, 210, 348, 226, 334, '#3a4a7d', 1.8);
  line(ctx, 226, 334, 242, 342, '#3a4a7d', 1.8);
  line(ctx, 212, 360, 204, 384, '#5a4630', 5);
  line(ctx, 240, 360, 248, 384, '#5a4630', 5);

  // tulip bed (colour changes in alt)
  ellipse(ctx, 210, 404, 92, 26, '#3a2c20');
  const tulipColors = alt ? ['#9b59b6', '#7d4fa8', '#b07cc9'] : ['#e2543e', '#e2703a', '#d94f6d'];
  for (let i = 0; i < 11; i++) {
    tulip(ctx, 140 + i * 14, 408 - (i % 3) * 7, tulipColors[i % 3]);
  }
  ellipse(ctx, 540, 420, 56, 20, '#3a2c20');
  for (let i = 0; i < 6; i++) tulip(ctx, 502 + i * 15, 424 - (i % 2) * 6, ['#e2b13c', '#fdf6e3'][i % 2]);

  // bench with cushion (cushion gone in alt)
  fillRR(ctx, 52, 430, 112, 12, 5, '#6b4630');
  fillRR(ctx, 52, 408, 112, 10, 5, '#7a5230');
  fillRR(ctx, 52, 420, 112, 8, 4, '#6b4630');
  line(ctx, 62, 442, 58, 472, '#3c2a1c', 7);
  line(ctx, 154, 442, 158, 472, '#3c2a1c', 7);
  if (!alt) fillRR(ctx, 82, 414, 52, 20, 8, '#c94f6d');
  // garden sign (arrow turns in alt)
  line(ctx, 492, 366, 492, 316, '#5a4630', 7);
  ctx.save();
  ctx.translate(492, 330);
  if (alt) ctx.scale(-1, 1);
  poly(ctx, [[-44, -15], [30, -15], [46, 0], [30, 15], [-44, 15]], '#8a6a45');
  label(ctx, 'POND', -4, 1, 16, '#fdf6e3');
  ctx.restore();
  // stepping stones + mushrooms
  for (const [x, y] of [[90, 492], [150, 502], [214, 494]]) ellipse(ctx, x, y, 26, 8, '#6b7a8a');
  for (const [x, y] of [[560, 478], [578, 490]]) {
    fillRR(ctx, x - 4, y - 12, 8, 13, 3, '#f3e6cf');
    poly(ctx, [[x - 13, y - 10], [x + 13, y - 10], [x, y - 26]], '#c94f4f');
    circle(ctx, x - 5, y - 16, 2.6, '#fdf6e3');
    circle(ctx, x + 5, y - 14, 2.2, '#fdf6e3');
  }
}
