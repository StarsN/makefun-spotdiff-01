# Twin Lanterns — Spot the Difference

![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/StarsN/makefun-spotdiff-01/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/StarsN/makefun-spotdiff-01/reward.svg)

An original spot-the-difference game built for the
[best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
competition on [make.fun](https://make.fun). Two near-identical hand-painted
pictures sit side by side; ring every change before the clock runs out.

## How to play

- Click a difference in **either** picture. A correct find rings the spot on
  both panels with a gold circle and a check badge, chimes, and scores points.
  Quick finds in a row build a combo worth extra points.
- A wrong click shakes the pictures, shows a red X, and costs **5 seconds**
  and 25 points — so no wild clicking.
- The big counter at the top always shows how many you have found and how
  many are **left**; the lantern row at the bottom lights up as you progress.
- Stuck? Press **H** (or the HINT button): a glowing dashed region appears
  around one hiding difference, for 50 points. Three hints per level.
- Finish a level to bank a time bonus (5 points per second to spare) and earn
  up to three stars for accuracy and hint-free hunting.

## Levels

1. **Harbor at Dusk** — 7 differences among gulls, sails and a lighthouse.
2. **Night Market** — 8 differences among lanterns, pickle jars and a cat.
3. **Observatory Garden** — 9 differences under the stars, ducks included.
4. **Snowy Station** — 10 quiet changes around the last train home.

Each scene is drawn entirely in code on a canvas (no images, no network),
and the right-hand panel quietly changes exactly the listed spots: things
vanish, change colour, tilt, flip, or sneak in where they were not before.

## Controls

| Input | Action |
| --- | --- |
| Mouse click | Mark a difference in either picture |
| Arrow keys / WASD | Move the keyboard crosshair |
| Tab | Switch the crosshair between pictures |
| Enter / Space | Mark at the crosshair |
| H | Hint |
| P / Esc | Pause |
| R | Restart level |
| M | Sound on/off |
| 1–4 | Pick a level on the title screen |

## Run it

Static files only, no build step:

```sh
node serve.ts   # then open http://localhost:8080
```

Or serve the `game/` folder with any static HTTP server and open
`game/index.html` in desktop Chrome. Everything plays offline.

## Source layout

- `game/src/levels.js` — the four levels and every hidden difference spot
- `game/src/scene-harbor.js`, `scene-market.js`, `scene-garden.js`,
  `scene-station.js` — one hand-painted scene each
- `game/src/scenes.js` — shared drawing helpers (lanterns, trees, glow…)
- `game/src/render.js` — HUD, panels, found rings, hint pulse, overlays
- `game/src/input.js` — mouse and keyboard
- `game/src/audio.js` — synthesised WebAudio bleeps
- `game/src/shots.js` — deterministic screenshot poses (`?shot=harbor` …)
- `game/src/main.js` — game state and rules

MIT licensed; see `LICENSE`.
