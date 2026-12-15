// Scene 2: Night Market. drawMarket(ctx, alt) paints one 600x520 panel;
// alt=true applies the eight changes listed for this level in levels.js.

import { skyGradient, circle, ellipse, poly, line, fillRR, label, glow,
         stars, lantern, bunting, seeded } from './scenes.js';

function stall(ctx, x, y, w, awningA, awningB, body) {
  fillRR(ctx, x, y, w, 150, 6, body);
  fillRR(ctx, x + 8, y + 34, w - 16, 108, 4, 'rgba(0,0,0,0.28)');
  // striped awning with a scalloped edge
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const sx = x - 8 + (i * (w + 16)) / stripes;
    const sw = (w + 16) / stripes;
    poly(ctx, [[sx, y + 4], [sx + sw, y + 4], [sx + sw - 5, y - 36], [sx + 5, y - 36]],
         i % 2 ? awningA : awningB);
    ctx.fillStyle = i % 2 ? awningA : awningB;
    ctx.beginPath();
    ctx.arc(sx + sw / 2, y + 4, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  line(ctx, x + 6, y + 6, x + 6, y + 150, '#3c2a1c', 7);
  line(ctx, x + w - 6, y + 6, x + w - 6, y + 150, '#3c2a1c', 7);
  // counter
  fillRR(ctx, x - 4, y + 104, w + 8, 16, 4, '#7a5230');
  fillRR(ctx, x - 4, y + 120, w + 8, 34, 4, '#5e3f24');
}

function jar(ctx, x, y, s, fill) {
  fillRR(ctx, x - 13 * s, y - 34 * s, 26 * s, 36 * s, 6 * s, 'rgba(210,230,240,0.85)');
  fillRR(ctx, x - 10 * s, y - 24 * s, 20 * s, 24 * s, 5 * s, fill);
  fillRR(ctx, x - 14 * s, y - 40 * s, 28 * s, 8 * s, 3, '#8c3b3b');
  circle(ctx, x - 4 * s, y - 14 * s, 3.4 * s, 'rgba(255,255,255,0.7)');
}

function cat(ctx, x, y, fur, stripe) {
  ellipse(ctx, x, y, 30, 17, fur);                       // body
  circle(ctx, x + 28, y - 14, 15, fur);                  // head
  poly(ctx, [[x + 17, y - 24], [x + 21, y - 38], [x + 27, y - 25]], fur);
  poly(ctx, [[x + 31, y - 26], [x + 39, y - 37], [x + 41, y - 22]], fur);
  ctx.strokeStyle = fur; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x - 34, y - 8, 17, Math.PI * 0.4, Math.PI * 1.5); ctx.stroke();
  for (const dx of [-16, -4, 8]) line(ctx, x + dx, y - 15, x + dx - 3, y + 8, stripe, 4);
  circle(ctx, x + 24, y - 15, 2.6, '#20301e');
  circle(ctx, x + 34, y - 15, 2.6, '#20301e');
  poly(ctx, [[x + 28, y - 9], [x + 32, y - 9], [x + 30, y - 6]], '#e28aa0');
  line(ctx, x + 14, y + 14, x + 26, y + 14, fur, 7);
  line(ctx, x - 18, y + 14, x - 6, y + 14, fur, 7);
}

function stool(ctx, x, y, color) {
  fillRR(ctx, x - 22, y - 34, 44, 10, 4, color);
  line(ctx, x - 16, y - 24, x - 20, y, '#4a3423', 6);
  line(ctx, x + 16, y - 24, x + 20, y, '#4a3423', 6);
  line(ctx, x - 18, y - 10, x + 18, y - 10, '#4a3423', 4);
}

export function drawMarket(ctx, alt) {
  skyGradient(ctx, [[0, '#141a3d'], [0.55, '#2c2456'], [1, '#4a2c52']]);
  stars(ctx, 41, 90, 200);
  // moon (shrinks in alt)
  glow(ctx, 528, 62, 70, 'rgba(255,240,200,0.35)');
  circle(ctx, 528, 62, alt ? 17 : 27, '#f7ead0');
  circle(ctx, 528 - (alt ? 6 : 10), 56, alt ? 4 : 6, '#e3d3ae');
  circle(ctx, 536, 72, alt ? 3 : 5, '#e3d3ae');
  // rooftops behind the stalls
  poly(ctx, [[0, 210], [70, 150], [150, 210]], '#1d1a3d');
  poly(ctx, [[120, 210], [230, 132], [340, 210]], '#241d45');
  poly(ctx, [[330, 210], [450, 140], [600, 210], [600, 230], [330, 230]], '#1d1a3d');
  const rnd = seeded(9);
  for (let i = 0; i < 16; i++) {
    const x = 20 + rnd() * 560, y = 168 + rnd() * 34;
    fillRR(ctx, x, y, 12, 16, 2, rnd() > 0.35 ? '#ffd97a' : '#2c3550');
  }
  // strings of lanterns across the street
  bunting(ctx, -6, 92, 300, 66, ['#e2703a', '#e2b13c', '#3f9d8c', '#c94f6d'], 34, 11);
  bunting(ctx, 300, 66, 606, 96, ['#3f9d8c', '#c94f6d', '#e2b13c', '#e2703a'], 34, 11);
  lantern(ctx, 196, 118, 0.85, '#ff9d5c');
  lantern(ctx, 402, 108, 0.8, '#ffd166');
  if (!alt) lantern(ctx, 462, 196, 0.95, '#ff7d9c');
  lantern(ctx, 60, 210, 0.8, '#ffd166');

  // three stalls; the middle awning changes its stripes in alt
  stall(ctx, 26, 238, 168, '#c94f4f', '#f3e6cf', '#5e3a4a');
  stall(ctx, 222, 226, 196, alt ? '#3f7fbf' : '#3f9d8c', '#f3e6cf', '#3a4a5e');
  stall(ctx, 438, 244, 150, '#e2a13c', '#7a4a7e', '#4a3a5e');

  // noodle sign on the left stall (flips in alt)
  fillRR(ctx, 76, 122, 84, 56, 8, '#8c3b3b');
  ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 3;
  ctx.strokeRect(82, 128, 72, 44);
  label(ctx, alt ? 'SOUP' : 'NOODLE', 118, 144, alt ? 21 : 19, '#ffe9a8');
  label(ctx, alt ? 'hot!' : 'fresh!', 118, 166, 14, '#ffd9c9');

  // left stall goods: dumpling steamers + bowls
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, 76, 322 - i * 17, 34, 11, '#c9a86a');
    fillRR(ctx, 42, 316 - i * 17, 68, 13, 5, '#b08d55');
  }
  ellipse(ctx, 76, 268, 36, 12, '#d9ba7d');
  circle(ctx, 64, 264, 7, '#fdf6e3'); circle(ctx, 80, 262, 7, '#fdf6e3'); circle(ctx, 94, 265, 6, '#fdf6e3');
  for (const x of [138, 164]) {
    poly(ctx, [[x - 15, 330], [x + 15, 330], [x + 9, 346], [x - 9, 346]], '#3f7fbf');
    ellipse(ctx, x, 330, 15, 5, '#f7d9a0');
  }
  // the market cat (changes colour in alt)
  cat(ctx, 96, 330 + 66, alt ? '#8a8fa8' : '#e08a3c', alt ? '#5a5e78' : '#b35f22');

  // middle stall: pickle jars (one gone in alt) + hanging peppers
  jar(ctx, 252, 356, 1, '#7fae4c');
  if (!alt) jar(ctx, 286, 356, 1, '#c94f4f');
  jar(ctx, 320, 356, 1, '#e2a13c');
  jar(ctx, 354, 356, 0.9, '#9b59b6');
  label(ctx, 'PICKLES', 320, 292, 17, '#ffe9a8');
  for (let i = 0; i < 5; i++) {
    const x = 240 + i * 20;
    line(ctx, x, 262, x, 282, '#4a6b3a', 2.5);
    ellipse(ctx, x, 292, 6, 12, i % 2 ? '#c94f4f' : '#e2703a');
  }
  // right stall: fruit piles + price tag (number changes in alt)
  for (const [cx, col] of [[472, '#e2703a'], [516, '#c94f6d'], [556, '#e2b13c']]) {
    for (const [dx, dy] of [[-16, 0], [0, 0], [16, 0], [-8, -14], [8, -14], [0, -27]]) {
      circle(ctx, cx + dx, 344 + dy, 11, col);
      line(ctx, cx + dx, 334 + dy, cx + dx + 3, 328 + dy, '#4a6b3a', 2.5);
    }
  }
  fillRR(ctx, 410, 318, 56, 40, 5, '#fdf6e3');
  label(ctx, alt ? '9' : '5', 438, 334, 26, '#8c3b3b');
  label(ctx, 'coins', 438, 352, 12, '#6b5a45');

  // street
  ctx.fillStyle = '#2e2440';
  ctx.fillRect(0, 420, 600, 100);
  const rnd2 = seeded(31);
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = 0.25 + rnd2() * 0.4;
    ellipse(ctx, rnd2() * 600, 428 + rnd2() * 84, 16 + rnd2() * 22, 5 + rnd2() * 4, '#4a3a63');
  }
  ctx.globalAlpha = 1;
  glow(ctx, 110, 430, 120, 'rgba(255,180,90,0.20)');
  glow(ctx, 320, 424, 130, 'rgba(255,190,100,0.20)');
  glow(ctx, 510, 430, 110, 'rgba(255,170,90,0.18)');
  // stools and crates (extra stool in alt)
  stool(ctx, 180, 478, '#c94f4f');
  stool(ctx, 392, 486, '#3f9d8c');
  if (alt) stool(ctx, 520, 486, '#e2a13c');
  fillRR(ctx, 28, 446, 52, 40, 4, '#7a5230');
  fillRR(ctx, 36, 414, 40, 34, 4, '#8a5f38');
  circle(ctx, 48, 410, 9, '#e2703a'); circle(ctx, 66, 408, 9, '#e2b13c');
  // sleeping dog by the middle stall
  ellipse(ctx, 300, 478, 34, 14, '#9a7a55');
  circle(ctx, 332, 470, 13, '#9a7a55');
  ellipse(ctx, 326, 458, 6, 10, '#7a5c3d', 0.5);
  line(ctx, 324, 468, 332, 468, '#3c2a1c', 2.5);
}
