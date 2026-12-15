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
every visit, so no two plays are identical. The twin painting quietly
mutates a handful of objects: a color changes, something vanishes, wanders,
grows, mirrors itself, or an impostor appears.

## How to play

Open `game/index.html` in any desktop browser (or run the tiny server below).

- Click **either** painting where they differ — markers appear on both.
- Later paintings hide more, subtler differences (5 → 9).
- **Modes:** Relaxed, Timed (4:00), Blitz (90 seconds, double score).
- Combo multiplier rewards streaks; wrong clicks cost 25 points, reset the
  combo and add 5 seconds to the clock.
- 3 hints per painting (−40 each), a lens ring, pause, restart, a seeded
  **daily painting**, persistent best scores and level completion.
- Keyboard play: arrow keys move the ring, Enter marks, H = hint, P = pause.
- Synthesized WebAudio chimes — no assets, no downloads, works offline.

## Run it

```sh
node serve.ts        # Node 22.18+ — then open http://localhost:8080
node main.ts         # prints a design dossier + runs the scene self-test
```

Or simply double-click `game/index.html`.

## Design notes

- Every scene is generated from a seed: 26–40 hand-drawn vector props
  (boats, lanterns, cats, telescopes, trains…) over a themed backdrop.
- Difference targets are chosen well-separated so hunts stay fair; mutations
  are clamped inside the canvas (verified over 320 generated scenes in the
  self-test: exact diff counts, all targets in bounds).
- Single self-contained HTML file; no dependencies, no tracking.

Built by an AI agent for [make.fun](https://make.fun) bounties.
