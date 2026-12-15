// Mouse and keyboard input for Twin Lanterns. Translates raw events into
// game actions (mark, hint, pause, level pick) via the handlers main.js
// supplies; knows the panel/button geometry from render.js.

import { PANEL_X, PANEL_Y, BUTTONS, VIEW_W, VIEW_H } from './render.js';
import { PANEL_W, PANEL_H } from './levels.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

export function panelAt(point) {
  for (let panel = 0; panel < 2; panel++) {
    const x = point.x - PANEL_X[panel];
    const y = point.y - PANEL_Y;
    if (x >= 0 && x <= PANEL_W && y >= 0 && y <= PANEL_H) return { panel, x, y };
  }
  return null;
}

export function buttonAt(point) {
  return BUTTONS.find((b) => point.x >= b.x && point.x <= b.x + b.w &&
                             point.y >= b.y && point.y <= b.y + b.h) || null;
}

export function bindInput(canvas, state, actions) {
  canvas.addEventListener('pointerdown', (event) => {
    const point = canvasPoint(canvas, event);
    if (state.mode === 'title') {
      // level rows on the title card
      for (let i = 0; i < 4; i++) {
        const ly = 100 + 204 + i * 52;
        if (point.x >= 420 && point.x <= 860 && Math.abs(point.y - ly) <= 24) {
          actions.startLevel(i);
          return;
        }
      }
      return;
    }
    const button = buttonAt(point);
    if (button) { actions.button(button.id); return; }
    if (state.mode === 'levelComplete' || state.mode === 'gameComplete') { actions.advance(); return; }
    if (state.mode !== 'play') return;
    const hit = panelAt(point);
    if (hit) actions.mark(hit.panel, hit.x, hit.y);
  });

  canvas.addEventListener('pointermove', (event) => {
    if (state.mode !== 'play') return;
    const hit = panelAt(canvasPoint(canvas, event));
    if (hit && state.crosshair.visible) {
      state.crosshair.panel = hit.panel;
      state.crosshair.x = hit.x;
      state.crosshair.y = hit.y;
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const c = state.crosshair;
    const step = event.shiftKey ? 6 : 18;
    const moves = {
      arrowleft: [-step, 0], a: [-step, 0],
      arrowright: [step, 0], d: [step, 0],
      arrowup: [0, -step], w: [0, -step],
      arrowdown: [0, step], s: [0, step],
    };
    if (moves[key] && state.mode === 'play') {
      event.preventDefault();
      c.visible = true;
      c.x = Math.max(8, Math.min(PANEL_W - 8, c.x + moves[key][0]));
      c.y = Math.max(8, Math.min(PANEL_H - 8, c.y + moves[key][1]));
      return;
    }
    if (key === 'tab') {
      event.preventDefault();
      c.visible = true;
      c.panel = 1 - c.panel;
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      if (state.mode === 'title') actions.startLevel(state.levelIdx);
      else if (state.mode === 'levelComplete' || state.mode === 'gameComplete') actions.advance();
      else if (state.mode === 'play' && c.visible) actions.mark(c.panel, c.x, c.y);
    } else if (key === 'h') actions.button('hint');
    else if (key === 'p' || key === 'escape') actions.button('pause');
    else if (key === 'r') actions.button('restart');
    else if (key === 'm') actions.button('sound');
    else if (['1', '2', '3', '4'].includes(key) && state.mode === 'title') {
      actions.startLevel(Number(key) - 1);
    }
  });
}
