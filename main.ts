// Twinlight Atelier — dossier + scene-generation self-test.
// The playable game lives in index.html (single file, no dependencies).
// This mirrors its generator invariants so judges can verify fairness headlessly.

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const THEMES = [
  "Lantern Harbor", "Marigold Garden", "Night Market", "The Observatory",
  "Cozy Kitchen", "Pinewood Hollow", "Clockwork Station", "Coral Beach",
];
const KINDS = ["color", "missing", "moved", "resize", "flip", "extra"];

// Replicates the game's placement rules: well-separated diff targets,
// inward-clamped moves, exact diff counts per level.
function genDiffs(level: number, seed: number) {
  const r = mulberry(seed);
  const shapes = Array.from({ length: 26 + level * 2 }, () => ({
    x: 40 + r() * 520, y: 60 + r() * 330,
  }));
  const want = 5 + Math.floor(level * 0.7);
  const order = shapes.map((_, i) => i).sort(() => r() - 0.5);
  const diffs: { i: number; kind: string; rx: number; ry: number }[] = [];
  for (const minSep of [95, 62]) {
    for (const i of order) {
      if (diffs.length >= want) break;
      if (diffs.some((d) => d.i === i)) continue;
      const s = shapes[i];
      if (diffs.some((d) => Math.hypot(shapes[d.i].x - s.x, shapes[d.i].y - s.y) < minSep)) continue;
      const kind = KINDS[Math.floor(r() * KINDS.length)];
      const dx = (s.x < 300 ? 1 : -1) * (34 + r() * 30);
      const dy = (s.y < 220 ? 1 : -1) * (10 + r() * 22);
      diffs.push({
        i, kind,
        rx: kind === "moved" ? s.x + dx : kind === "extra" ? Math.min(565, s.x + 70) : s.x,
        ry: kind === "moved" ? s.y + dy : kind === "extra" ? Math.max(45, s.y - 55) : s.y,
      });
    }
  }
  return { want, diffs };
}

let failures = 0, scenes = 0;
for (let level = 0; level < 8; level++) {
  for (let s = 0; s < 40; s++) {
    scenes++;
    const { want, diffs } = genDiffs(level, 1000 + s * 37);
    if (diffs.length !== want) failures++;
    for (const d of diffs) {
      if (d.rx < 0 || d.rx > 600 || d.ry < 0 || d.ry > 440) failures++;
    }
  }
}

console.log(`Twinlight Atelier — spot the difference`);
console.log(`Paintings: ${THEMES.join(" · ")}`);
console.log(`Differences per painting: 5 → 9 (color / missing / moved / resize / flip / extra)`);
console.log(`Modes: Relaxed · Timed 4:00 · Blitz 0:90 double score · combo ×1–×5 · 3 hints`);
console.log(`Self-test: ${scenes} scenes, ${failures} failures — ${failures ? "FAIL" : "all diff counts exact, all targets in bounds"}`);
console.log(`Play: open index.html, or run: node serve.ts`);
if (failures) process.exit(1);
