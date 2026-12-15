// Deterministic screenshot poses (?shot=harbor|market|garden|station).
// Each pose drops the game mid-hunt: several differences already ringed on
// both panels, several still hiding, and the remaining counter on show.
// The clock is frozen in shot mode so renders are identical every time.

export const SHOT_POSES = {
  harbor:  { level: 0, found: 4, timeLeft: 84,  score: 1240, mistakes: 1, hintsLeft: 2 },
  market:  { level: 1, found: 5, timeLeft: 97,  score: 2680, mistakes: 2, hintsLeft: 1, hint: true },
  garden:  { level: 2, found: 3, timeLeft: 121, score: 3910, mistakes: 0, hintsLeft: 3, crosshair: true },
  station: { level: 3, found: 6, timeLeft: 68,  score: 5740, mistakes: 3, hintsLeft: 1 },
};

export function shotNameFromUrl(search) {
  const name = new URLSearchParams(search).get('shot');
  return name && SHOT_POSES[name] ? name : null;
}

export function applyShotPose(state, name, startLevel) {
  const pose = SHOT_POSES[name];
  if (!pose) return false;
  startLevel(pose.level, true);
  const level = state.level;
  state.found = new Set(level.diffs.slice(0, pose.found).map((d) => d.id));
  state.foundAt = {};
  for (const d of level.diffs.slice(0, pose.found)) state.foundAt[d.id] = -10;
  state.timeLeft = pose.timeLeft;
  state.score = pose.score;
  state.totalScore = pose.score;
  state.mistakes = pose.mistakes;
  state.hintsLeft = pose.hintsLeft;
  state.combo = 2;
  state.mode = 'play';
  state.shot = name;
  if (pose.hint) {
    const next = level.diffs[pose.found];
    state.hintSpot = { x: next.x, y: next.y, until: Infinity };
  }
  if (pose.crosshair) {
    state.crosshair = { panel: 1, x: 356, y: 300, visible: true };
  }
  return true;
}
