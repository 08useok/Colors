import assert from 'node:assert/strict';
import { AI_DUEL_MAPS, duelTerrain, aiDuelMap } from '../src/config/ai-duel-maps.js';
assert.deepEqual(AI_DUEL_MAPS.map(m => m.id), ['open', 'walls', 'water', 'grass']); assert.equal(aiDuelMap('?').id, 'open');
const area = list => list.reduce((s, r) => s + r.width * r.depth, 0) / 2400, share = {};
for (const m of AI_DUEL_MAPS) {
  for (const row of m.rows) assert.equal(row.replaceAll('A', ' ').replaceAll('B', ' '), [...row].reverse().join(''), `${m.id}: 좌우가 다르다 ${row}`);
  const l = m.layout(), t = duelTerrain(l); share[m.id] = { walls: area(l.walls), lakes: area(l.lakes), bushes: area(l.bushes) };
  for (const z of [-m.start, m.start]) for (const [x, y] of [[0, 0], [1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]]) assert(!t.blocked(x, z + y), `${m.id} start`);
  for (const [x, z] of [[0, 0], [2, 2], [-2, 2], [2, -2], [-2, -2]]) assert(!t.blocked(x, z), `${m.id} centre`);
  assert(!t.bushAt(0, m.start) && !t.bushAt(0, -m.start), `${m.id} start hidden`);
  const f = t.field(t.cell({ x: 0, z: m.start })); t.free.forEach((ok, i) => ok && assert(f[i] >= 0, `${m.id} cell ${i} unreachable`));
  for (let i = 0; i < t.free.length; i++) if (t.free[i]) { // 어디서든 길을 따라가면 도착한다
    const p = { x: -19 + (i % 20) * 2, z: -29 + Math.floor(i / 20) * 2 }, goal = { x: 0, z: m.start }; let n = 0;
    while (Math.hypot(p.x - goal.x, p.z - goal.z) > .3 && n++ < 3000) { const w = t.way(p, goal), d = Math.hypot(w.x - p.x, w.z - p.z) || 1, s = Math.min(.15, d), x = p.x + (w.x - p.x) / d * s, z = p.z + (w.z - p.z) / d * s; if (!t.blocked(x, p.z)) p.x = x; if (!t.blocked(p.x, z)) p.z = z; }
    assert(n < 3000, `${m.id} stuck from cell ${i} at ${p.x.toFixed(1)},${p.z.toFixed(1)}`);
  }
}
assert(share.walls.walls > .1 && share.water.lakes > .15 && share.grass.bushes > .2); assert.deepEqual(share.open, { walls: 0, lakes: 0, bushes: 0 });
console.log('ai duel maps passed', JSON.stringify(share, (k, v) => typeof v === 'number' ? +v.toFixed(2) : v));
