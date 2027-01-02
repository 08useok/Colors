// 퍼플이 「독성 대도약」으로 떠 있는 동안: 투사체는 아래로 지나가 뒤의 아군에게 닿고, 어떤 공격에도 맞지 않는다. 걸려 있던 독만 이어진다.
import assert from 'node:assert/strict';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
import { atCharacterLevel } from './simulate-beta6-balance.mjs';
const D = atCharacterLevel(season9CycleConfig(), 6), DT = 1 / 60, still = { automatic: false };
{ // 퍼플이 뛴 자리로 블루의 구슬이 지나가 뒤의 레드가 맞는다
  const w = createBeta6Combat(D, { seed: 3, aimError: 0, bounds: 30 }), p = w.add('purple', { ...still, team: 'a', x: 0 }), back = w.add('red', { ...still, team: 'a', x: 4 }), foe = w.add('blue', { ...still, team: 'b', x: -6 });
  p.charge = 99; assert(w.cast(p, foe, { point: { x: 0, z: .5 }, angle: Math.PI / 2 })); while (!p.leap) w.update(DT); w.update(DT); foe.next = 0; assert(w.fire(foe, back, 0));
  let passed = false; while (p.leap) { w.update(DT); if (w.projectiles.some(b => b.owner === foe && b.x > 1)) passed = true; }
  for (let i = 0; i < 40; i++) w.update(DT);
  assert(passed, 'the shot flies on under Purple'); assert.equal(p.hp, p.d.maxHealth); assert(back.hp < back.d.maxHealth, 'the ally behind is hit');
}
let air = 0, ground = 0; // 모든 캐릭터가 계속 공격해도 떠 있는 동안에는 맞지 않는다
for (const id of Object.keys(D)) if (id !== 'purple') for (let s = 0; s < 12; s++) {
  let p; const w = createBeta6Combat(D, { seed: s, aimError: 0, bounds: 30, onEvent(e) { if (e.type === 'damage' && e.target === p) { if (p.leap) air++; else ground++; } } });
  p = w.add('purple', { ...still, team: 'a' }); const foe = w.add(id, { x: 5, team: 'b' }); p.charge = 99; foe.charge = s % 2 ? 99 : 0; let cast = false;
  for (let i = 0; i < 160; i++) { p.hp = p.d.maxHealth; if (!cast && w.time > .4 + s * .1) cast = w.cast(p, foe); if (p.leap) { p.poisonUntil = 0; p.burn = null; } w.update(DT); }
}
assert.equal(air, 0, `hit ${air} times in the air`); assert(ground > 0);
console.log('PASS purple leap: shots pass under, no hits in the air');
