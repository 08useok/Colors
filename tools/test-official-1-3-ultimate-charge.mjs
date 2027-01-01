// 정식 시즌 1-3: 궁극기가 너무 늦게 차던 네 명. 한 명을 계속 맞혀 가득 찰 때까지의 공격 횟수를 센다.
import assert from 'node:assert/strict';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { ULTIMATE_CHARGE_1_3 } from '../src/config/beta9-balance.js';
import { liveConfig } from './learn-bot.mjs';
const defs = liveConfig(), want = { pink: 10, chartreuse: 6, black: 5, green: 2 };
assert.deepEqual(Object.keys(ULTIMATE_CHARGE_1_3).sort(), Object.keys(want).sort());
for (const [id, hits] of Object.entries(want)) {
  const w = createBeta6Combat(defs, { bounds: 60, gadgets: false, aimError: 0 }), a = w.add(id, { automatic: false, next: 0, team: 'a' }), b = w.add('crimson', { automatic: false, next: 1e9, x: 1.4, team: 'b' }); let n = 0;
  while (a.charge < a.u.chargeRequired - 1e-9 && n < 60) { a.ammo = 3; b.hp = b.d.maxHealth; b.x = 1.4; b.z = a.x = a.z = 0; if (w.fire(a, b)) n++; for (let i = 0; i < 90; i++) w.update(1 / 60); }
  assert.equal(a.u.chargeRequired, ULTIMATE_CHARGE_1_3[id]); assert.equal(n, hits, id);
}
console.log('PASS 1-3 ultimate charge: ' + JSON.stringify(want));
