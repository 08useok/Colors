// Official 12.15 Gold 고장 지대: radius 4.5 → 6 tiles; enemies inside cannot basic attack, cast or use a gadget,
// and move at a fixed 50% instead of being locked in place. Season 8 / beta definitions keep the old full lock.
import assert from 'node:assert/strict';
import { BETA_CHARACTERS } from '../src/config/beta-characters.js';
import { applyBeta7Balance } from '../src/config/beta7-balance.js';
import { applyBeta8Balance } from '../src/config/beta8-balance.js';
import { applyBeta9Balance, applyOfficialBalance } from '../src/config/beta9-balance.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
const base = () => applyBeta9Balance(applyBeta8Balance(applyBeta7Balance(structuredClone(BETA_CHARACTERS))));
const official = applyOfficialBalance(base()), beta = base();
const u = official.gold.ultimate;
assert.equal(u.radius, 6); assert.equal(u.malfunction, true); assert.equal(beta.gold.ultimate.radius, 4.5); assert.equal(beta.gold.ultimate.malfunction, undefined);
assert.match(u.description, /반경 6타일/); assert.match(u.description, /일반 공격·궁극기·가젯을 쓰지 못하게 하고 이동속도를 50%로 고정/);
assert.match(u.descriptionEn, /6-tile/); assert.match(u.descriptionEn, /speed is fixed at 50%/);
const run = (w, t) => { for (let i = 0; i < Math.round(t * 240); i++) w.update(1 / 240); };
const setup = defs => {
  const w = createBeta6Combat(defs, { bounds: 40, gadgets: true });
  const g = w.add('gold', { automatic: false, team: 1, charge: 99 }), r = w.add('red', { automatic: false, team: 2, x: 5.5, hp: 50000, charge: 99 });
  assert(w.cast(g, r, { point: { x: 0, z: 0 }, angle: 0 }), 'gold casts'); run(w, 0.5);
  return { w, g, r };
};
{ // Official: 5.5 tiles away is inside the 6-tile field; no attack, no ultimate, no gadget, but still moves at half speed.
  const { w, g, r } = setup(official);
  assert(w.time < r.malfunctionUntil, 'red is malfunctioning'); assert(w.time >= r.lockUntil, 'not locked');
  assert.equal(w.fire(r, g, Math.PI), false, 'no basic attack');
  assert.equal(w.cast(r, g, { point: { x: 0, z: 0 }, angle: Math.PI }), false, 'no ultimate');
  assert.equal(w.gadget(r, { angle: Math.PI }), false, 'no gadget');
  assert.equal(r.slow, .5); assert(w.time < r.slowUntil, 'slowed to 50%');
  run(w, 4); assert(w.time >= r.malfunctionUntil, 'field ends after 4 s');
  assert.equal(w.fire(r, g, Math.PI), true, 'attacks again after the field');
}
{ // Beta / season 8 keeps the 4.5-tile full lock: 5.5 tiles away is outside.
  const { w, r } = setup(beta);
  assert(w.time >= r.lockUntil && w.time >= (r.malfunctionUntil ?? 0), 'outside the 4.5-tile field');
}
console.log('PASS official Gold 고장 지대: 6-tile field, no basic attack/ultimate/gadget inside, fixed 50% speed; beta keeps 4.5 tiles and the lock.');
