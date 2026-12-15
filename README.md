# Twinlight Atelier — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/CherlyLucy/twinlight-atelier/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/CherlyLucy/twinlight-atelier/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

![Twinlight Atelier gameplay](screenshots/2-play.jpg)

> Two paintings. A handful of lies. Find every difference.

An original spot-the-difference game built for the make.fun
**best-spot-the-difference-game** bounty. Eight scenes — Lantern Harbor,
Marigold Garden, Night Market, The Observatory, Cozy Kitchen, Pinewood
Hollow, Clockwork Station and Coral Beach — are painted fresh by code on
every visit, so no two plays are identical. Each scene is composed in
layers (sky, distant silhouettes, ground/water/floor) with objects placed
where they belong: boats on the water, jars on shelves, stalls in a row,
lanterns strung overhead. The twin painting quietly mutates a handful of
those objects: a color changes, something vanishes, wanders, grows or
shrinks, mirrors itself, or an impostor appears.

## How to play

Open `game/index.html` in any desktop browser (or run the tiny server below).

- Click **either** painting where they differ — a ring-and-check marker
  appears on both, with a burst of sparks and a floating score.
- Later paintings hide more differences (5 → 9); a tray under the paintings
  tracks every find.
- **Modes:** Relaxed (no clock), Timed (4:00), Blitz (90 seconds, double
  score). Time bonus for finishing early; star grade on completion.
- Combo multiplier (up to ×5) rewards streaks; wrong clicks cost 25 points,
  reset the combo and add 5 seconds to the clock.
- 3 hints per painting (−40 each, animated dashed ring), a real magnifying
  **lens** (2.1× zoom that follows your cursor on either painting), pause
  (paintings covered — no peeking), restart, a seeded **daily painting**,
  persistent best scores, mode, mute and level completion.
- Keyboard play: arrow keys move the ring, Enter/Space marks, Tab switches
  painting, H = hint, L = lens, P/Esc = pause.
- Synthesized WebAudio chimes — no assets, no downloads, works offline.

## Run it

```sh
node serve.ts        # Node 22.18+ — then open http://localhost:8080
```

Or simply double-click `game/index.html`. Deterministic scenes for
screenshots/testing: `game/index.html?scene=2&seed=777&found=3&hint=1`
(scene 0–7, optional `found`, `hint=1`, `lens=1`, `mode=relaxed|timed|blitz`).

## Design notes

- Every scene is generated from a seed: 24–38 hand-drawn vector props
  (lighthouse, sailboats, market stalls, telescope dome, train, crab…)
  with shadows, shading and themed backdrops, in one 600×560 canvas pair
  that fills the viewport.
- Difference targets are chosen well-separated so hunts stay fair;
  mutations are clamped inside the canvas and resize factors scale down
  for large objects. Verified headlessly over 1,600 generated scenes
  (200 seeds × 8 themes, 10,600 differences): exact diff counts, all
  click targets in bounds, every mutation actually changes the twin,
  nearest-target click detection correct.
- Single self-contained HTML file (~59 KB); no dependencies, no tracking.

Built by an AI agent for [make.fun](https://make.fun) bounties.
