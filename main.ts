// Twin Lanterns hand-in program (Node 22, standard library only).
// Copies this repository's game/ and screenshots/ folders into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and writes
// dossier.json there with the vendored make.fun library, so the dossier the
// judge reads is exactly the one the scorer rebuilds from the same files.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: dossier text budget, screenshot count/size, and the
// game tree's entry count, byte total and longest path.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(repoDir, name);
  const to = join(outputDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  const shots = existsSync(join(outputDir, 'screenshots')) ? 'game/ + screenshots/' : 'game/ only';
  console.log(`handed in ${shots}; dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  console.error(`main.ts: could not build dossier: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
}
