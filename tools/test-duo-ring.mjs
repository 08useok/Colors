// 듀오 링(2대2): 라운드 시간, 독 구역, 맵 3종의 대칭·시작 자리·길.
import assert from 'node:assert/strict';
import { DUO_ARENA, DUO_BORDER, DUO_MAPS, DUO_RULES, DUO_SPAWNS, duoSafeArea } from '../src/config/duo-ring.js';
import { duelTerrain } from '../src/config/ai-duel-maps.js';
import { KNOCKOUT_RULES, createKnockoutMatch, advanceKnockout } from '../src/config/knockout.js';
const fighters = () => ['a', 'a', 'b', 'b'].map(team => ({ team, health: 100, maxHealth: 100, dead: false }));
{ // 60초에 라운드가 끝나고, 2라운드를 먼저 이기면 끝난다. 규칙을 주지 않으면 녹아웃의 90초 그대로다.
  const m = createKnockoutMatch(0, DUO_RULES); let f = fighters();
  assert.equal(advanceKnockout(m, f, 3), 'start'); f[3].health = 40;
  assert.equal(advanceKnockout(m, f, 62.9), null); assert.equal(advanceKnockout(m, f, 63), 'round-end'); assert.equal(m.lastWinner, 'a'); assert.equal(m.lastReason, 'timeout');
  assert.equal(advanceKnockout(m, f, 66), 'next-round'); f = fighters(); assert.equal(advanceKnockout(m, f, 69), 'start');
  f[2].dead = true; assert.equal(advanceKnockout(m, f, 70), null, '한 명이 남으면 계속'); f[3].dead = true; assert.equal(advanceKnockout(m, f, 71), 'match-end'); assert.equal(m.winner, 'a');
  const k = createKnockoutMatch(), g = fighters(); assert.equal(k.rules, KNOCKOUT_RULES); advanceKnockout(k, g, 3); assert.equal(advanceKnockout(k, g, 92.9), null); assert.equal(advanceKnockout(k, g, 93), 'round-end');
}
assert.deepEqual(duoSafeArea(30), { x: 14.5, z: 19.5 }); assert.deepEqual(duoSafeArea(55), { x: 0, z: 0 }); assert(DUO_RULES.poisonCloses < DUO_RULES.roundSeconds);
assert.equal(DUO_MAPS.length, 3); assert.equal(DUO_BORDER.length, 4);
for (const m of DUO_MAPS) {
  const l = m.layout(), t = duelTerrain(l); assert.deepEqual([l.halfWidth, l.halfDepth], [DUO_ARENA.halfWidth, DUO_ARENA.halfDepth]);
  for (const row of m.rows) assert.equal(row, [...row].reverse().join(''), `${m.id}: 좌우가 다르다`);
  for (const [x, z] of [...DUO_SPAWNS, [0, 0]]) for (const [dx, dz] of [[0, 0], [1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2]]) assert(!t.blocked(x + dx, z + dz), `${m.id} ${x},${z}`);
  for (const [x, z] of DUO_SPAWNS) assert(!t.bushAt(x, z));
  const f = t.field(t.cell({ x: 0, z: 0 })); t.free.forEach((ok, i) => ok && assert(f[i] >= 0, `${m.id} cell ${i} unreachable`));
}
console.log('duo ring passed');
