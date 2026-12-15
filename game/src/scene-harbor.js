// Scene 1: Harbor at Dusk. drawHarbor(ctx, alt) paints one 600x520 panel;
// alt=true applies the seven changes listed for this level in levels.js.

import { skyGradient, circle, ellipse, poly, line, fillRR, label, glow,
         cloud, lantern, windowLit, seeded } from './scenes.js';

function gull(ctx, x, y, s, color = '#2e2a4a') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

function boat(ctx, x, y, s, hull, sailColor, stripe) {
  line(ctx, x, y - 118 * s, x, y, '#4a3423', 5 * s);
  poly(ctx, [[x + 4 * s, y - 112 * s], [x + 4 * s, y - 14 * s], [x + 62 * s, y - 14 * s]], sailColor);
  if (stripe) poly(ctx, [[x + 4 * s, y - 62 * s], [x + 4 * s, y - 38 * s], [x + 36 * s, y - 38 * s], [x + 24 * s, y - 62 * s]], stripe);
  poly(ctx, [[x - 4 * s, y - 100 * s], [x - 4 * s, y - 14 * s], [x - 46 * s, y - 14 * s]], '#f3e6cf');
  poly(ctx, [[x - 74 * s, y], [x + 78 * s, y], [x + 54 * s, y + 30 * s], [x - 50 * s, y + 30 * s]], hull);
  fillRR(ctx, x - 74 * s, y - 6 * s, 152 * s, 9 * s, 4, '#6b4630');
  circle(ctx, x - 30 * s, y + 13 * s, 6 * s, '#ffd97a');
  circle(ctx, x + 2 * s, y + 13 * s, 6 * s, '#ffd97a');
  circle(ctx, x + 34 * s, y + 13 * s, 6 * s, '#ffd97a');
}

function crate(ctx, x, y, s, color = '#9a6b40') {
  fillRR(ctx, x, y, 44 * s, 44 * s, 3, color);
  ctx.strokeStyle = 'rgba(70,45,25,0.8)';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y + 2, 40 * s, 40 * s);
  line(ctx, x + 3, y + 3, x + 41 * s, y + 41 * s, 'rgba(70,45,25,0.55)', 3);
  line(ctx, x + 41 * s, y + 3, x + 3, y + 41 * s, 'rgba(70,45,25,0.55)', 3);
}

function barrel(ctx, x, y, color = '#7c4f2e') {
  ellipse(ctx, x, y - 34, 17, 7, '#96683f');
  fillRR(ctx, x - 17, y - 34, 34, 36, 6, color);
  line(ctx, x - 17, y - 22, x + 17, y - 22, '#3f2c1c', 4);
  line(ctx, x - 17, y - 8, x + 17, y - 8, '#3f2c1c', 4);
}

export function drawHarbor(ctx, alt) {
  skyGradient(ctx, [[0, '#2c2a5e'], [0.42, '#7a4a7e'], [0.68, '#e2703a'], [0.8, '#f7b267']]);
  // setting sun + clouds
  glow(ctx, 120, 300, 150, 'rgba(255,170,80,0.5)');
  circle(ctx, 120, 300, 46, '#ffd97a');
  circle(ctx, 120, 300, 38, '#ffe9a8');
  cloud(ctx, 150, 84, 1.0, 'rgba(70,50,105,0.85)');
  cloud(ctx, 420, 56, 0.8, 'rgba(86,58,115,0.8)');
  cloud(ctx, 300, 138, 0.65, 'rgba(120,70,110,0.55)');
  cloud(ctx, 540, 150, 0.7, 'rgba(90,60,115,0.6)');
  // gulls (one flies off in the alt panel)
  gull(ctx, 220, 96, 0.9);
  gull(ctx, 258, 122, 0.7);
  if (!alt) gull(ctx, 312, 66, 1.15);
  gull(ctx, 372, 104, 0.8);
  gull(ctx, 120, 170, 0.65);
  // distant headland
  poly(ctx, [[0, 330], [90, 292], [210, 318], [300, 300], [600, 326], [600, 360], [0, 360]], '#43305e');
  // sea
  const sea = ctx.createLinearGradient(0, 340, 0, 520);
  sea.addColorStop(0, '#31517d');
  sea.addColorStop(1, '#16283f');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 344, 600, 176);
  const rnd = seeded(77);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 600, y = 352 + rnd() * 150, w = 12 + rnd() * 34;
    ctx.globalAlpha = 0.16 + rnd() * 0.4;
    line(ctx, x, y, x + w, y, i % 3 ? '#bcd6f5' : '#ffcf8a', 2.4);
  }
  ctx.globalAlpha = 1;
  // sun path on the water
  for (let i = 0; i < 9; i++) {
    ctx.globalAlpha = 0.5 - i * 0.045;
    line(ctx, 84 + (i % 3) * 14, 360 + i * 16, 156 - (i % 2) * 18, 360 + i * 16, '#ffcf8a', 4);
  }
  ctx.globalAlpha = 1;

  // lighthouse on its rock (lamp lit / dark)
  poly(ctx, [[452, 360], [600, 360], [600, 420], [470, 404]], '#33284a');
  poly(ctx, [[486, 344], [538, 344], [528, 168], [496, 168]], '#f2ead8');
  poly(ctx, [[492, 288], [533, 288], [530, 244], [495, 244]], '#c94f4f');
  poly(ctx, [[498, 206], [527, 206], [525, 176], [500, 176]], '#c94f4f');
  fillRR(ctx, 488, 152, 48, 18, 3, '#3c2d20');
  if (!alt) {
    glow(ctx, 512, 104, 88, 'rgba(255,220,130,0.65)');
    poly(ctx, [[512, 104], [356, 62], [368, 116]], 'rgba(255,226,150,0.30)');
  }
  fillRR(ctx, 496, 86, 32, 40, 4, '#3c2d20');
  fillRR(ctx, 501, 91, 22, 30, 3, alt ? '#232a42' : '#ffe9a8');
  poly(ctx, [[492, 88], [532, 88], [512, 62]], '#8c3b3b');
  circle(ctx, 512, 58, 5, '#8c3b3b');
  windowLit(ctx, 503, 262, 16, 22, true);
  fillRR(ctx, 502, 308, 20, 36, 8, '#4a3423');

  // fisherman's hut with lit windows (one goes out)
  fillRR(ctx, 396, 286, 92, 66, 4, '#6b4a5e');
  poly(ctx, [[388, 290], [496, 290], [442, 252]], '#46304a');
  windowLit(ctx, 406, 302, 20, 24, true);
  windowLit(ctx, 456, 288, 20, 24, !alt);
  fillRR(ctx, 432, 310, 20, 42, 3, '#3c2d20');
  label(ctx, 'FISH', 442, 276, 15, '#ffd97a');

  // boats: the big one loses its sail stripe; mast flag changes colour
  boat(ctx, 168, 392, 1.05, '#8c3b3b', '#fdf6e3', alt ? null : '#e2703a');
  ellipse(ctx, 168, 438, 86, 9, 'rgba(10,20,40,0.35)');
  boat(ctx, 356, 356, 0.72, '#2e5e6b', '#f3e6cf', '#2e5e6b');
  poly(ctx, [[356, 272], [356, 252], [388, 262]], alt ? '#3f7fbf' : '#e2b13c');
  line(ctx, 356, 252, 356, 272, '#4a3423', 3);
  // tiny rowboat
  poly(ctx, [[36, 452], [118, 452], [100, 472], [52, 472]], '#5e4630');
  line(ctx, 70, 452, 44, 428, '#8a6a45', 4);
  line(ctx, 88, 452, 116, 430, '#8a6a45', 4);

  // pier in the foreground
  ctx.fillStyle = '#4c3626';
  ctx.fillRect(0, 478, 600, 42);
  for (let x = 6; x < 600; x += 46) line(ctx, x, 480, x, 520, 'rgba(20,12,6,0.6)', 3);
  line(ctx, 0, 480, 600, 480, '#7a5a3a', 5);
  for (const x of [40, 190, 330, 470, 566]) fillRR(ctx, x, 452, 12, 34, 3, '#3c2a1c');
  // pier lantern (missing in alt) + a second one that stays
  line(ctx, 72, 478, 72, 428, '#2c2118', 6);
  if (!alt) lantern(ctx, 72, 414, 0.95, '#ffb84d');
  line(ctx, 566, 478, 566, 436, '#2c2118', 6);
  lantern(ctx, 566, 424, 0.8, '#ff9d5c');
  // crates and barrels on the pier (one barrel gone in alt)
  crate(ctx, 250, 436, 1);
  crate(ctx, 296, 436, 1, '#8a5f38');
  crate(ctx, 272, 394, 1, '#a5764a');
  if (!alt) barrel(ctx, 438, 486);
  barrel(ctx, 478, 486, '#6b4630');
  barrel(ctx, 130, 488, '#7c4f2e');
  // coiled rope + bucket
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 5;
  for (const r of [16, 11, 6]) { ctx.beginPath(); ctx.arc(356, 494, r, 0, Math.PI * 2); ctx.stroke(); }
  poly(ctx, [[196, 470], [220, 470], [215, 492], [201, 492]], '#7d8aa0');
}
