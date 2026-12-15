// Scene 4: Snowy Station. drawStation(ctx, alt) paints one 600x520 panel;
// alt=true applies the ten changes listed for this level in levels.js.

import { skyGradient, circle, ellipse, poly, line, fillRR, label, glow,
         stars, pine, windowLit, seeded } from './scenes.js';

function suitcase(ctx, x, y, w, h, color, strap) {
  fillRR(ctx, x, y, w, h, 7, color);
  fillRR(ctx, x + w / 2 - 13, y - 11, 26, 12, 6, 'rgba(0,0,0,0)');
  ctx.strokeStyle = strap; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(x + w / 2 - 13, y - 11, 26, 13, 6); ctx.stroke();
  line(ctx, x + w * 0.28, y + 3, x + w * 0.28, y + h - 3, strap, 6);
  line(ctx, x + w * 0.72, y + 3, x + w * 0.72, y + h - 3, strap, 6);
  fillRR(ctx, x + 6, y + 8, 18, 13, 2, '#fdf6e3');
}

function carriageWindow(ctx, x, y, lit) {
  fillRR(ctx, x - 3, y - 3, 52, 58, 9, '#2c3550');
  fillRR(ctx, x, y, 46, 52, 7, lit ? '#ffd97a' : '#232a42');
  if (lit) {
    glow(ctx, x + 23, y + 26, 42, 'rgba(255,205,100,0.35)');
    circle(ctx, x + 16, y + 30, 9, '#8a5f43');
    ellipse(ctx, x + 16, y + 48, 13, 9, '#5e4a7d');
  }
  line(ctx, x + 23, y, x + 23, y + 52, '#2c3550', 3);
}

export function drawStation(ctx, alt) {
  skyGradient(ctx, [[0, '#1b2447'], [0.55, '#33507d'], [1, '#5e7fa8']]);
  stars(ctx, 202, 70, 170);
  circle(ctx, 66, 58, 22, '#f7ead0');
  circle(ctx, 56, 50, 19, '#1e294e');
  // snowy hills + pines
  poly(ctx, [[0, 250], [120, 196], [260, 238], [420, 192], [600, 240], [600, 300], [0, 300]], '#aebfd9');
  poly(ctx, [[0, 276], [180, 232], [380, 268], [600, 238], [600, 320], [0, 320]], '#cfdceC');
  pine(ctx, 36, 268, 1.0, '#2e5e4e', '#eef4fb');
  pine(ctx, 566, 262, 1.1, '#2e5e4e', '#eef4fb');
  pine(ctx, 522, 282, 0.8, '#35705c', '#eef4fb');

  // station building + canopy roof
  fillRR(ctx, 96, 150, 408, 150, 6, '#6b4a5e');
  for (let x = 110; x < 500; x += 34) line(ctx, x, 156, x, 296, 'rgba(40,24,36,0.30)', 3);
  poly(ctx, [[76, 158], [524, 158], [486, 112], [114, 112]], '#46304a');
  poly(ctx, [[76, 158], [524, 158], [514, 146], [86, 146]], '#eef4fb');
  fillRR(ctx, 114, 106, 372, 12, 6, '#eef4fb');
  label(ctx, 'NORTHLIGHT STATION', 282, 182, 18, '#ffe9a8');
  // icicles along the canopy edge (one snaps off in alt)
  const icicles = [104, 140, 176, 212, 248, 352, 388, 424, 460, 496];
  for (const x of icicles) {
    if (alt && x === 104) continue;
    poly(ctx, [[x - 7, 158], [x + 7, 158], [x, 198]], 'rgba(215,238,252,0.95)');
  }
  // wreath on the canopy (bow vanishes in alt)
  ctx.strokeStyle = '#2e6b4a'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.arc(470, 146, 21, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circle(ctx, 470 + Math.cos(a) * 21, 146 + Math.sin(a) * 21, 3.4, '#c94f4f');
  }
  if (!alt) {
    poly(ctx, [[470, 168], [452, 156], [454, 176]], '#c94f6d');
    poly(ctx, [[470, 168], [488, 156], [486, 176]], '#c94f6d');
    circle(ctx, 470, 167, 5, '#a83a5c');
  }
  // station clock (hands jump in alt)
  glow(ctx, 300, 96, 56, 'rgba(255,240,200,0.30)');
  circle(ctx, 300, 96, 40, '#3c2d20');
  circle(ctx, 300, 96, 34, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 300 + Math.cos(a) * 27, 96 + Math.sin(a) * 27,
         300 + Math.cos(a) * 31, 96 + Math.sin(a) * 31, '#3c2d20', 3);
  }
  const hourA = alt ? -0.5 : -2.2, minA = alt ? 2.6 : 0.9;
  line(ctx, 300, 96, 300 + Math.cos(hourA) * 17, 96 + Math.sin(hourA) * 17, '#3c2d20', 6);
  line(ctx, 300, 96, 300 + Math.cos(minA) * 26, 96 + Math.sin(minA) * 26, '#8c3b3b', 4);
  circle(ctx, 300, 96, 4.5, '#3c2d20');
  // poster on the wall above the train (colour changes in alt)
  fillRR(ctx, 432, 168, 56, 38, 4, alt ? '#3f7fbf' : '#c94f6d');
  ctx.strokeStyle = '#fdf6e3'; ctx.lineWidth = 3; ctx.strokeRect(437, 173, 46, 28);
  circle(ctx, 450, 183, 7, '#ffd97a');
  poly(ctx, [[458, 199], [469, 181], [481, 199]], '#2e5e4e');
  label(ctx, 'SKI!', 460, 195, 11, '#fdf6e3');
  windowLit(ctx, 128, 192, 30, 34, true);
  fillRR(ctx, 196, 216, 40, 84, 16, '#3c2d20');
  circle(ctx, 228, 260, 4, '#ffd97a');

  // the train: locomotive nose right, two carriages left
  fillRR(ctx, 24, 238, 470, 108, 14, '#31556e');
  fillRR(ctx, 24, 238, 470, 26, 12, '#c94f4f');
  fillRR(ctx, 24, 322, 470, 14, 6, '#e2b13c');
  fillRR(ctx, 24, 228, 470, 14, 7, '#eef4fb');
  carriageWindow(ctx, 52, 278, true);
  carriageWindow(ctx, 128, 278, !alt);
  carriageWindow(ctx, 204, 278, true);
  carriageWindow(ctx, 376, 278, true);
  // carriage number plate (digit changes in alt)
  fillRR(ctx, 296, 252, 68, 40, 6, '#fdf6e3');
  label(ctx, alt ? 'No. 9' : 'No. 4', 330, 273, 24, '#31556e');
  // locomotive cab + chimney steam
  fillRR(ctx, 452, 206, 92, 140, 12, '#27455c');
  fillRR(ctx, 452, 196, 92, 16, 8, '#eef4fb');
  carriageWindow(ctx, 476, 224, true);
  fillRR(ctx, 528, 238, 34, 108, 10, '#31556e');
  circle(ctx, 552, 322, 13, '#ffd97a');
  glow(ctx, 556, 322, 46, 'rgba(255,220,130,0.55)');
  const steam = seeded(17);
  for (let i = 0; i < 12; i++) {
    ctx.globalAlpha = 0.5 - i * 0.03;
    circle(ctx, 540 + i * 4 + steam() * 14, 214 - i * 13, 10 + i * 2.2, '#eef4fb');
  }
  ctx.globalAlpha = 1;
  // wheels + rails
  for (const x of [76, 150, 252, 330, 420, 500]) {
    circle(ctx, x, 356, 19, '#232a42');
    circle(ctx, x, 356, 8, '#7d8aa0');
  }
  line(ctx, 0, 378, 600, 378, '#5a6a80', 5);
  for (let x = 8; x < 600; x += 34) fillRR(ctx, x, 380, 22, 7, 2, '#4a3a2c');

  // platform snow
  ctx.fillStyle = '#e8eff8';
  ctx.fillRect(0, 392, 600, 128);
  ellipse(ctx, 120, 520, 260, 60, '#f4f8fd');
  ellipse(ctx, 500, 516, 240, 54, '#dde8f4');
  // platform lamp (goes out in alt)
  line(ctx, 528, 470, 528, 322, '#2c3550', 7);
  line(ctx, 528, 322, 508, 306, '#2c3550', 6);
  if (!alt) glow(ctx, 528, 300, 58, 'rgba(255,220,130,0.6)');
  circle(ctx, 528, 300, 15, alt ? '#5a6a80' : '#ffe9a8');
  poly(ctx, [[510, 292], [546, 292], [528, 274]], '#2c3550');
  poly(ctx, [[510, 292], [546, 292], [540, 286], [516, 286]], '#eef4fb');

  // snowman (scarf vanishes in alt)
  circle(ctx, 84, 456, 34, '#ffffff');
  circle(ctx, 84, 404, 24, '#ffffff');
  circle(ctx, 84, 366, 17, '#ffffff');
  poly(ctx, [[84, 366], [112, 372], [84, 374]], '#e2703a');
  circle(ctx, 78, 360, 2.8, '#232a42');
  circle(ctx, 90, 360, 2.8, '#232a42');
  for (const y of [398, 414, 446, 464]) circle(ctx, 84, y, 3.6, '#232a42');
  line(ctx, 62, 404, 30, 378, '#6b4630', 6);
  line(ctx, 106, 404, 138, 384, '#6b4630', 6);
  fillRR(ctx, 66, 336, 36, 8, 3, '#232a42');
  fillRR(ctx, 72, 312, 24, 26, 3, '#232a42');
  fillRR(ctx, 72, 330, 24, 7, 2, '#c94f4f');
  if (!alt) {
    fillRR(ctx, 64, 380, 42, 13, 6, '#c94f6d');
    fillRR(ctx, 94, 390, 13, 34, 5, '#c94f6d');
    line(ctx, 96, 424, 96, 432, '#a83a5c', 3);
    line(ctx, 103, 424, 103, 432, '#a83a5c', 3);
  }
  // luggage pile (one case gone in alt)
  suitcase(ctx, 196, 448, 84, 52, '#8c5a3b', '#5e3a24');
  if (!alt) suitcase(ctx, 214, 402, 62, 44, '#3f7fbf', '#2c5a8a');
  suitcase(ctx, 292, 458, 66, 42, '#7a4a7e', '#55335c');
  // bench + waiting passenger silhouette
  fillRR(ctx, 384, 440, 104, 11, 5, '#6b4630');
  fillRR(ctx, 384, 418, 104, 9, 4, '#7a5230');
  line(ctx, 396, 451, 392, 478, '#3c2a1c', 7);
  line(ctx, 476, 451, 480, 478, '#3c2a1c', 7);
  circle(ctx, 430, 398, 13, '#e8b48c');
  poly(ctx, [[414, 392], [446, 392], [438, 372], [422, 372]], '#c94f4f');
  ellipse(ctx, 430, 374, 7, 7, '#fdf6e3');
  fillRR(ctx, 412, 410, 36, 38, 12, '#31556e');
  fillRR(ctx, 416, 444, 12, 30, 5, '#2c3550');
  fillRR(ctx, 434, 444, 12, 30, 5, '#2c3550');
  // footprints (appear in alt)
  if (alt) {
    for (let i = 0; i < 6; i++) {
      ellipse(ctx, 392 + i * 17, 492 - (i % 2) * 13, 8, 4.5, '#b9cadd', 0.4);
    }
  }
  // falling snow, identical on both panels
  const snow = seeded(99);
  for (let i = 0; i < 130; i++) {
    ctx.globalAlpha = 0.35 + snow() * 0.6;
    circle(ctx, snow() * 600, snow() * 520, 1.2 + snow() * 2.4, '#ffffff');
  }
  ctx.globalAlpha = 1;
}
