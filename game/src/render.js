// Rendering for Twin Lanterns: backdrop, HUD (counter, clock, score),
// the two picture panels with found rings, hint pulse, crosshair, and the
// title / pause / level-complete overlays. Pure drawing, no game rules.

import { PANEL_W, PANEL_H } from './levels.js';
import { drawHarbor } from './scene-harbor.js';
import { drawMarket } from './scene-market.js';
import { drawGarden } from './scene-garden.js';
import { drawStation } from './scene-station.js';
import { fillRR, circle, line, label, glow, lantern } from './scenes.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_X = [24, 656];
export const PANEL_Y = 84;

const PAINTERS = { harbor: drawHarbor, market: drawMarket, garden: drawGarden, station: drawStation };

export const BUTTONS = [
  { id: 'hint',    x: 24,   y: 632, w: 150, h: 52, text: 'HINT  (H)' },
  { id: 'pause',   x: 188,  y: 632, w: 132, h: 52, text: 'PAUSE  (P)' },
  { id: 'restart', x: 334,  y: 632, w: 150, h: 52, text: 'RESTART  (R)' },
  { id: 'sound',   x: 1106, y: 632, w: 150, h: 52, text: 'SOUND  (M)' },
];

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function backdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#171c3d');
  g.addColorStop(0.6, '#10142b');
  g.addColorStop(1, '#0b0e22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  lantern(ctx, 1262, 34, 0.55, '#ffb84d');
  lantern(ctx, 18, 34, 0.55, '#ff9d5c');
}

function drawHud(ctx, state) {
  const level = state.level;
  const found = state.found.size;
  const left = level.diffs.length - found;
  label(ctx, 'TWIN LANTERNS', 196, 26, 25, '#ffd97a', 'center');
  label(ctx, `Level ${state.levelIdx + 1} of 4 · ${level.name}`, 196, 56, 17, '#cdd8f5', 'center', 'normal');
  // the big remaining counter, centre stage
  fillRR(ctx, 428, 8, 424, 62, 16, '#232a52');
  ctx.strokeStyle = '#e2b13c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(428, 8, 424, 62, 16); ctx.stroke();
  label(ctx, `FOUND ${found}/${level.diffs.length}`, 566, 40, 36, '#ffffff');
  label(ctx, `${left} LEFT`, 758, 40, 36, left <= 2 ? '#ff9d5c' : '#8fe3b0');
  // score + clock on the right
  label(ctx, `SCORE ${state.score}`, 1010, 24, 21, '#ffd97a');
  const frac = Math.max(0, Math.min(1, state.timeLeft / level.time));
  fillRR(ctx, 892, 40, 196, 16, 8, '#2c3550');
  fillRR(ctx, 892, 40, Math.max(16, 196 * frac), 16, 8, state.timeLeft < 30 ? '#e2543e' : '#3f9d8c');
  label(ctx, formatClock(state.timeLeft), 1140, 48, 27, state.timeLeft < 30 ? '#ff8a70' : '#ffffff');
  label(ctx, 'TIME', 1140, 20, 13, '#8fa3c4');
}

function drawPanel(ctx, state, panel, now) {
  const x = PANEL_X[panel];
  let shakeX = 0;
  if (state.shakeUntil > now) shakeX = Math.sin(now * 70) * 5;
  ctx.save();
  ctx.translate(x + shakeX, PANEL_Y);
  ctx.beginPath(); ctx.roundRect(0, 0, PANEL_W, PANEL_H, 14); ctx.clip();
  PAINTERS[state.level.scene](ctx, panel === 1);
  // found rings on BOTH panels, with a check badge
  for (const d of state.level.diffs) {
    if (!state.found.has(d.id)) continue;
    const age = now - (state.foundAt[d.id] ?? -10);
    const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.22 : 1;
    const r = (d.r + 7) * pop;
    ctx.strokeStyle = 'rgba(20,16,40,0.85)'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(d.x, d.y, r - 4, 0, Math.PI * 2); ctx.stroke();
    const bx = d.x + r * 0.72, by = d.y - r * 0.72;
    circle(ctx, bx, by, 13, '#2e9e5b');
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 6, by + 0.5); ctx.lineTo(bx - 1.5, by + 5); ctx.lineTo(bx + 6.5, by - 5);
    ctx.stroke();
  }
  // hint pulse: a dashed region around one hiding difference
  if (state.hintSpot && state.hintSpot.until > now) {
    const h = state.hintSpot;
    const pulse = 0.5 + 0.5 * Math.sin(now * 6);
    const hx = Math.max(8, Math.min(PANEL_W - 188, h.x - 90));
    const hy = Math.max(8, Math.min(PANEL_H - 188, h.y - 90));
    ctx.fillStyle = `rgba(255,210,60,${0.10 + pulse * 0.10})`;
    ctx.fillRect(hx, hy, 180, 180);
    ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 4;
    ctx.setLineDash([14, 9]);
    ctx.strokeRect(hx, hy, 180, 180);
    ctx.setLineDash([]);
    fillRR(ctx, hx + 52, hy - 2, 76, 26, 8, '#ffd23c');
    label(ctx, 'HINT', hx + 90, hy + 11, 16, '#3c2a10');
  }
  // wrong-click X marks
  for (const w of state.wrongMarks) {
    if (w.panel !== panel || w.until <= now) continue;
    const a = Math.min(1, (w.until - now) / 0.5);
    ctx.globalAlpha = a;
    line(ctx, w.x - 15, w.y - 15, w.x + 15, w.y + 15, '#ff5147', 7);
    line(ctx, w.x + 15, w.y - 15, w.x - 15, w.y + 15, '#ff5147', 7);
    ctx.globalAlpha = 1;
  }
  // keyboard crosshair
  const c = state.crosshair;
  if (c.visible && c.panel === panel && state.mode === 'play') {
    glow(ctx, c.x, c.y, 40, 'rgba(255,230,150,0.35)');
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(c.x, c.y, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(c.x, c.y, 29, 0, Math.PI * 2); ctx.stroke();
    line(ctx, c.x - 38, c.y, c.x - 14, c.y, '#ffffff', 3);
    line(ctx, c.x + 14, c.y, c.x + 38, c.y, '#ffffff', 3);
    line(ctx, c.x, c.y - 38, c.x, c.y - 14, '#ffffff', 3);
    line(ctx, c.x, c.y + 14, c.x, c.y + 38, '#ffffff', 3);
    circle(ctx, c.x, c.y, 3.5, '#ffd23c');
  }
  // floating score popups
  for (const p of state.popups) {
    if (p.panel !== panel || p.until <= now) continue;
    const rise = (1 - (p.until - now) / 1.1) * 44;
    ctx.globalAlpha = Math.min(1, (p.until - now) / 0.4);
    label(ctx, p.text, p.x, p.y - 46 - rise, 26, p.color);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // frame + caption
  ctx.strokeStyle = panel === state.crosshair.panel && state.crosshair.visible ? '#ffd23c' : '#e2b13c';
  ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.roundRect(x + shakeX, PANEL_Y, PANEL_W, PANEL_H, 14); ctx.stroke();
  fillRR(ctx, x + 14, PANEL_Y + PANEL_H - 36, 132, 26, 8, 'rgba(16,20,43,0.82)');
  label(ctx, panel === 0 ? 'PICTURE A' : 'PICTURE B', x + 80, PANEL_Y + PANEL_H - 22, 15, '#ffd97a');
}

function drawBottom(ctx, state) {
  for (const b of BUTTONS) {
    const active = b.id !== 'hint' || (state.hintsLeft > 0 && state.mode === 'play');
    fillRR(ctx, b.x, b.y, b.w, b.h, 12, active ? '#2c3560' : '#1d2342');
    ctx.strokeStyle = active ? '#8fa3c4' : '#3a4470'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 12); ctx.stroke();
    const text = b.id === 'hint' ? `HINT x${state.hintsLeft}  (H)`
      : b.id === 'sound' ? (state.muted ? 'MUTED  (M)' : 'SOUND  (M)')
      : b.id === 'pause' && state.mode === 'paused' ? 'RESUME  (P)'
      : b.text;
    label(ctx, text, b.x + b.w / 2, b.y + b.h / 2 + 1, 17, active ? '#e8eefc' : '#6b7a9e');
  }
  // progress lanterns: one per difference, lit when found
  const diffs = state.level.diffs;
  const spacing = diffs.length > 8 ? 32 : 42;
  const startX = 640 - ((diffs.length - 1) * spacing) / 2;
  diffs.forEach((d, i) => {
    const x = startX + i * spacing;
    if (state.found.has(d.id)) {
      glow(ctx, x, 650, 26, 'rgba(255,200,80,0.55)');
      circle(ctx, x, 650, 12, '#ffb84d');
      circle(ctx, x, 650, 6, '#fff3c4');
    } else {
      ctx.strokeStyle = '#5a6a94'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(x, 650, 11, 0, Math.PI * 2); ctx.stroke();
    }
  });
  label(ctx, state.message || 'Click a difference in either picture. Wrong clicks cost 5 seconds.',
        640, 688, 17, '#cdd8f5', 'center', 'normal');
  label(ctx, `Mistakes ${state.mistakes}   Combo x${Math.max(1, state.combo)}`,
        640, 712, 15, '#8fa3c4', 'center', 'normal');
}

function overlayCard(ctx, w, h) {
  ctx.fillStyle = 'rgba(8,10,26,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = (VIEW_W - w) / 2, y = (VIEW_H - h) / 2;
  fillRR(ctx, x, y, w, h, 22, '#1d2447');
  ctx.strokeStyle = '#e2b13c'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.stroke();
  lantern(ctx, x + 52, y + 58, 0.9, '#ffb84d');
  lantern(ctx, x + w - 52, y + 58, 0.9, '#ff9d5c');
  return { x, y };
}

function drawTitle(ctx, state) {
  const { y } = overlayCard(ctx, 760, 520);
  label(ctx, 'TWIN LANTERNS', 640, y + 72, 54, '#ffd97a');
  label(ctx, 'Spot the Difference', 640, y + 118, 30, '#ffffff');
  label(ctx, 'Two near-identical pictures. Ring every change before the clock runs out.',
        640, y + 158, 18, '#cdd8f5', 'center', 'normal');
  state.levels.forEach((l, i) => {
    const ly = y + 204 + i * 52;
    fillRR(ctx, 420, ly - 22, 440, 44, 12, i === state.levelIdx ? '#2e3a6e' : '#232a52');
    label(ctx, `${i + 1}.  ${l.name}`, 452, ly, 20, '#ffffff', 'left');
    label(ctx, `${l.diffs.length} differences`, 828, ly, 17, '#ffd97a', 'right', 'normal');
  });
  label(ctx, 'Click a level (or press 1-4) to start · H hint · P pause · M sound',
        640, y + 448, 17, '#8fa3c4', 'center', 'normal');
  label(ctx, 'Keyboard: arrows/WASD aim, Tab switches picture, Enter marks.',
        640, y + 478, 17, '#8fa3c4', 'center', 'normal');
}

function starsRow(ctx, cx, y, earned) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 72;
    ctx.fillStyle = i < earned ? '#ffd23c' : '#3a4470';
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const r = k % 2 ? 15 : 34;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }
}

function drawEndCard(ctx, state) {
  const { y } = overlayCard(ctx, 680, 440);
  if (state.mode === 'paused') {
    label(ctx, 'PAUSED', 640, y + 110, 48, '#ffd97a');
    label(ctx, 'The lanterns wait for you.', 640, y + 168, 20, '#cdd8f5', 'center', 'normal');
    label(ctx, 'Press P or click RESUME to keep hunting.', 640, y + 240, 19, '#ffffff', 'center', 'normal');
    return;
  }
  if (state.mode === 'timeUp') {
    label(ctx, 'TIME UP', 640, y + 96, 48, '#ff8a70');
    label(ctx, `${state.level.diffs.length - state.found.size} differences stayed hidden in ${state.level.name}.`,
          640, y + 152, 20, '#cdd8f5', 'center', 'normal');
    label(ctx, `Score ${state.score}`, 640, y + 212, 30, '#ffd97a');
    label(ctx, 'Press R to try this level again.', 640, y + 300, 19, '#ffffff', 'center', 'normal');
    return;
  }
  const done = state.mode === 'gameComplete';
  label(ctx, done ? 'ALL LANTERNS LIT!' : 'LEVEL COMPLETE', 640, y + 84, 44, '#ffd97a');
  starsRow(ctx, 640, y + 156, state.stars);
  label(ctx, done ? 'You found every difference in all four scenes.'
                  : `${state.level.name} solved with ${formatClock(state.timeLeft)} to spare.`,
        640, y + 216, 20, '#cdd8f5', 'center', 'normal');
  label(ctx, `Time bonus +${state.lastBonus}    Score ${state.score}`, 640, y + 262, 24, '#ffffff');
  label(ctx, done ? 'Press R to play again from the harbor.'
                  : 'Press Enter for the next scene.',
        640, y + 336, 19, '#8fe3b0', 'center', 'normal');
}

export function drawGame(ctx, state, now) {
  backdrop(ctx);
  drawHud(ctx, state);
  drawPanel(ctx, state, 0, now);
  drawPanel(ctx, state, 1, now);
  drawBottom(ctx, state);
  if (state.mode === 'title') drawTitle(ctx, state);
  else if (state.mode !== 'play') drawEndCard(ctx, state);
}
