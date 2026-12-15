// Twin Lanterns — Spot the Difference. Game state and rules: mark a
// difference in either picture, build combos, spend hints wisely, and
// beat the clock across four hand-painted scenes of rising difficulty.

import { LEVELS } from './levels.js';
import { drawGame } from './render.js';
import { bindInput } from './input.js';
import { shotNameFromUrl, applyShotPose } from './shots.js';
import * as sound from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  levels: LEVELS,
  mode: 'title',
  levelIdx: 0,
  level: LEVELS[0],
  found: new Set(),
  foundAt: {},
  score: 0,
  totalScore: 0,
  mistakes: 0,
  hintsLeft: LEVELS[0].hints,
  hintsUsed: 0,
  timeLeft: LEVELS[0].time,
  combo: 0,
  lastFindAt: -99,
  hintSpot: null,
  wrongMarks: [],
  popups: [],
  crosshair: { panel: 0, x: 300, y: 260, visible: false },
  shakeUntil: 0,
  message: '',
  stars: 0,
  lastBonus: 0,
  muted: false,
  shot: null,
};

let now = 0;

function startLevel(index, keepScore = false) {
  state.levelIdx = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.level = LEVELS[state.levelIdx];
  state.found = new Set();
  state.foundAt = {};
  state.mistakes = 0;
  state.hintsLeft = state.level.hints;
  state.hintsUsed = 0;
  state.timeLeft = state.level.time;
  state.combo = 0;
  state.hintSpot = null;
  state.wrongMarks = [];
  state.popups = [];
  state.message = state.level.tagline;
  if (!keepScore) {
    state.score = state.levelIdx === 0 ? 0 : state.totalScore;
  }
  state.mode = 'play';
}

function completeLevel() {
  state.lastBonus = Math.round(state.timeLeft) * 5;
  state.score += state.lastBonus;
  state.totalScore = state.score;
  state.stars = 1 + (state.mistakes <= 2 ? 1 : 0) + (state.hintsUsed === 0 ? 1 : 0);
  state.mode = state.levelIdx === LEVELS.length - 1 ? 'gameComplete' : 'levelComplete';
  sound.playWin();
}

function mark(panel, x, y) {
  if (state.mode !== 'play') return;
  const hit = state.level.diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 12);
  if (hit) {
    state.found.add(hit.id);
    state.foundAt[hit.id] = now;
    state.combo = now - state.lastFindAt < 12 ? state.combo + 1 : 1;
    state.lastFindAt = now;
    const points = 100 + (state.combo - 1) * 25;
    state.score += points;
    state.popups.push({ panel, x: hit.x, y: hit.y, text: `+${points}`, color: '#8fe3b0', until: now + 1.1 });
    state.message = `Found: ${hit.label}. ${state.level.diffs.length - state.found.size} to go.`;
    if (state.hintSpot && Math.hypot(state.hintSpot.x - hit.x, state.hintSpot.y - hit.y) < 4) {
      state.hintSpot = null;
    }
    sound.playFind(state.combo);
    if (state.found.size === state.level.diffs.length) completeLevel();
    return;
  }
  const already = state.level.diffs.some((d) =>
    state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 12);
  if (already) {
    state.message = 'That one is already ringed — keep hunting.';
    return;
  }
  state.mistakes += 1;
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.score = Math.max(0, state.score - 25);
  state.shakeUntil = now + 0.35;
  state.wrongMarks.push({ panel, x, y, until: now + 0.9 });
  state.popups.push({ panel, x, y, text: '-5s', color: '#ff8a70', until: now + 1.1 });
  state.message = 'No difference there — 5 seconds gone.';
  sound.playWrong();
  if (state.timeLeft <= 0) timeUp();
}

function useHint() {
  if (state.mode !== 'play' || state.hintsLeft <= 0) return;
  const remaining = state.level.diffs.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  state.hintSpot = { x: pick.x, y: pick.y, until: now + 4 };
  state.message = 'A lantern glows near one hiding difference… (-50)';
  sound.playHint();
}

function timeUp() {
  state.mode = 'timeUp';
  sound.playLose();
}

function advance() {
  if (state.mode === 'gameComplete') {
    state.totalScore = 0;
    startLevel(0);
  } else if (state.mode === 'levelComplete') {
    startLevel(state.levelIdx + 1, true);
  }
}

const actions = {
  startLevel(index) {
    state.totalScore = 0;
    state.score = 0;
    startLevel(index, true);
    sound.playClick();
  },
  mark,
  advance,
  button(id) {
    if (id === 'hint') useHint();
    else if (id === 'pause') {
      if (state.mode === 'play') state.mode = 'paused';
      else if (state.mode === 'paused') state.mode = 'play';
      sound.playClick();
    } else if (id === 'restart') {
      if (state.mode === 'gameComplete') { state.totalScore = 0; state.score = 0; startLevel(0, true); }
      else startLevel(state.levelIdx, state.levelIdx > 0);
      sound.playClick();
    } else if (id === 'sound') {
      state.muted = !state.muted;
      sound.setMuted(state.muted);
      if (!state.muted) sound.playClick();
    }
  },
};

bindInput(canvas, state, actions);

// Screenshot poses freeze the clock and animations at a fixed instant.
const shot = shotNameFromUrl(window.location.search);
if (shot) applyShotPose(state, shot, (i, keep) => startLevel(i, keep));

let last = performance.now();
function frame(t) {
  const dt = Math.min(0.1, (t - last) / 1000);
  last = t;
  now = state.shot ? 1000 : t / 1000;
  if (state.mode === 'play' && !state.shot) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      timeUp();
    }
  }
  drawGame(ctx, state, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
