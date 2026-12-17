// 마룬 「챔피언의 라운드」 (12.17): every hit knocks back by its own distance, 1 · 1 · 5 tiles (before: only the finisher, 3).
import assert from 'node:assert/strict';
import { MAROON } from '../src/config/maroon.js';
import { BETA_CHARACTERS } from '../src/config/beta-characters.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
assert.deepEqual(MAROON.ultimate.stages.map(s => s.knockback), [1, 1, 5]);
assert.match(MAROON.ultimate.description, /타격마다 적을 1·1·5타일 밀어냅니다/);
// Puts a Red at x, casts toward +x and returns where the Red is each time Maroon punches, plus at the end.
function round(x) {
  const defs = { ...structuredClone(BETA_CHARACTERS), maroon: structuredClone(MAROON) };
  const marks = [];
  let b;
  const w = createBeta6Combat(defs, { bounds: 60, onEvent: e => { if (e.type === 'maroonPunch') marks.push(b.x); } });
  const a = w.add('maroon', { automatic: false, team: 1, x: 0, z: 0 });
  b = w.add('red', { automatic: false, team: 2, x, z: 0 });
  b.hp = 500000; a.angle = 0; a.charge = 99;
  assert(w.cast(a, b, { angle: 0 }), 'Maroon casts');
  for (let i = 0; i < 960; i++) w.update(1 / 240);
  return [...marks, b.x];
}
// Close target: hits 1 and 2 each push it 1 tile (the finisher lands further ahead, as before).
const near = round(2.5);
assert(Math.abs(near[1] - near[0] - 1) < 1e-6 && Math.abs(near[2] - near[1] - 1) < 1e-6, `1-tile pushes ${near}`);
// Target where the finisher lands: pushed 5 tiles.
const far = round(8.5);
assert(Math.abs(far[3] - far[2] - 5) < 1e-6, `finisher push ${far}`);
console.log(`PASS Maroon 챔피언의 라운드 knockback: 1 · 1 · 5 tiles (near ${near.map(v => v.toFixed(1)).join('→')}, far ${far.map(v => v.toFixed(1)).join('→')}).`);
