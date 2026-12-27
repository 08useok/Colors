// 크림슨 변신 「자아분열」: 두 갈래 체력, 아군 공격, 적에게 무적, 회복·맵 피해, 부활, 테스트판 전용.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { season9Definitions } from './simulate-beta9-team-modes.mjs';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { TRANSFORMS } from '../src/config/transforms.js';
import { CRIMSON_TRANSFORM as T } from '../src/config/crimson-transform.js';

assert.equal(TRANSFORMS.crimson, undefined, 'the public build has no Crimson transform');
const page = readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8');
assert.match(page, /if \(IS_OFFICIAL_TEST\) TRANSFORMS\.crimson = CRIMSON_TRANSFORM;/);
assert.match(page, /id === "crimson" && goldRushState\.ranked/);
TRANSFORMS.crimson = T;

const defs = season9Definitions(), near = (a, b, m) => assert(Math.abs(a - b) < 1e-6, `${m}: ${a} != ${b}`);
const step = (w, s) => { for (let i = 0; i < Math.round(s * 60); i++) w.update(1 / 60); };
function setup(data = {}, extra = {}) {
  const events = [], w = createBeta6Combat(defs, { bounds: 19.4, transforms: true, onEvent: e => events.push(e), ...extra });
  const c = w.add('crimson', { automatic: false, team: 'a', x: 0, z: 0, ...data });
  const ally = w.add('red', { automatic: false, team: 'a', x: -2, z: 0 }), foe = w.add('red', { automatic: false, team: 'b', x: 2, z: 0 });
  c.transformCharge = 1; return { w, c, ally, foe, events };
}
{ // The total stays the same: half goes to the ally side, the rest to the enemy side.
  assert.equal(T.splitShare, .5); defs.crimson = { ...defs.crimson, maxHealth: 13000 }; // official value
  const { w, c } = setup(); w.transform(c); near(c.hp, 13000, 'total kept'); near(c.split.ally, 6500, 'ally half'); near(c.split.enemy, 6500, 'enemy half');
  const p = setup({ powerMultiplier: 1.2 }); p.w.transform(p.c); near(p.c.split.ally, 7800, 'power 11 half');
}
defs.crimson = { ...defs.crimson, maxHealth: 12000 }; // round halves (6,000 each) for the checks below
const sum = c => near(c.hp, c.split.ally + c.split.enemy, 'hp is the sum');

{ // Halves keep the health share, scale with power, and last after the 6 seconds.
  const { w, c } = setup(); c.hp = c.d.maxHealth / 2; assert(w.transform(c));
  near(c.split.ally, 3000, 'ally half'); near(c.split.enemy, 3000, 'enemy half'); assert.equal(c.d.maxHealth, 12000);
  step(w, 6.2); assert(w.time > c.transformUntil && c.split); sum(c); near(c.hp, 6000, 'no health lost at the end');
  const p = setup({ powerMultiplier: 1.2 }); p.w.transform(p.c); near(p.c.hp, 14400, 'power 11 total');
}
{ // Enemies take only the enemy half, without overflow; then he is immune to them.
  const { w, c, ally, foe, events } = setup(); w.transform(c);
  assert(w.hit(foe, c, 1000) > 0); near(c.split.ally, 6000, 'ally half untouched'); sum(c);
  w.hit(foe, c, 1e6); assert.equal(c.split.enemy, 0); near(c.hp, 6000, 'no overflow'); assert.equal(c.d.maxHealth, 6000);
  assert.equal(events.filter(e => e.type === 'splitBreak').length, 1);
  step(w, 7); assert.equal(w.hit(foe, c, 1e6), 0); near(c.hp, 6000, 'immune after the transform ends too');
  const gauge = ally.charge; assert(w.hit(ally, c, 1000, true) > 0); near(c.hp, 5000, 'ally hit'); assert.equal(ally.charge, gauge, 'no charge from teammates');
  w.hit(ally, c, 1e6); assert.equal(c.hp, 0, 'down when the ally half is gone');
}
{ // The ally half alone brings him down, and the damage event carries all remaining health.
  const { w, c, ally, events } = setup(); w.transform(c); w.hit(ally, c, 1e6);
  assert.equal(c.hp, 0); near(events.filter(e => e.type === 'damage').at(-1).amount, 12000, 'event amount');
}
{ // Before the transform teammates cannot hurt him; teammates never hurt each other.
  const { w, c, ally } = setup(); assert.equal(w.hit(ally, c, 1000), 0); w.transform(c); assert.equal(w.hit(c, ally, 1000), 0);
}
{ // Heals fill the ally half first and never bring back a broken half; map damage takes the enemy half first.
  const { w, c, ally, foe } = setup(); w.transform(c); w.hit(ally, c, 1000); w.hit(foe, c, 1000);
  const { ally: a0, enemy: e0 } = c.split; c.hp += 1500; w.update(1 / 60);
  near(c.split.ally, 6000, 'ally filled'); near(c.split.enemy, e0 + 1500 - (6000 - a0), 'rest to enemy half'); sum(c);
  c.hp -= 6500; w.update(1 / 60); assert.equal(c.split.enemy, 0); sum(c); const hp = c.hp; c.hp += 100; w.update(1 / 60);
  assert.equal(c.split.enemy, 0); near(c.split.ally, hp + 100, 'heal'); c.hp = 0; w.update(1 / 60); assert.equal(c.hp, 0);
}
{ // Every character's real attacks and ultimates can hurt a split teammate, without crowd control, except Pink (she heals).
  for (const id of Object.keys(defs)) {
    if (id === 'pink') continue;
    const { w, c, foe, ally } = setup({}, { gadgets: false }); w.remove(ally); foe.x = 4; foe.d = { ...foe.d, maxHealth: 1e9 }; foe.hp = 1e9; w.transform(c);
    const mate = w.add(id, { automatic: false, team: 'a', x: -1.5, z: 0 }); c.x = id === 'salmon' ? 3.4 : 1.2; const x = c.x;
    for (let i = 0; i < 480 && c.hp > 0; i++) { mate.ammo = Math.max(mate.ammo, 1); w.fire(mate, foe); w.update(1 / 60); }
    assert(c.split.ally < 6000 || c.hp <= 0, `${id} attack reaches a split teammate`); near(c.split.enemy, 6000, `${id} leaves the enemy half`);
    assert.equal(c.x, x, `${id} does not push`); assert(!(c.slowUntil > w.time) && !(c.frozenUntil > w.time) && !(c.rootUntil > w.time), `${id} no control`);
  }
}
{ // Modes without teams: no immunity. The breaking hit does not overflow; the next one takes the ally half.
  const { w, c, foe, events } = setup({ team: null }); foe.team = null; w.transform(c);
  w.hit(foe, c, 1e6); assert.equal(c.split.enemy, 0); near(c.hp, 6000, 'solo: no overflow'); step(w, 7);
  assert(w.hit(foe, c, 1000) > 0); near(c.split.ally, 5000, 'solo: ally half'); sum(c); assert.equal(events.filter(e => e.type === 'splitBreak').length, 1);
  w.hit(foe, c, 1e6); assert.equal(c.hp, 0, 'solo: enemies can finish him');
}
{ // Bots prefer an enemy they can hurt.
  const { w, c, foe } = setup(); const other = w.add('red', { automatic: false, team: 'a', x: 9, z: 0 });
  foe.automatic = true; w.transform(c); w.hit(foe, c, 1e6); w.actors.splice(w.actors.findIndex(a => a.x === -2), 1); w.update(1 / 60); assert.equal(foe.target, other);
}
{ // Falling ends the split: an encore revive uses his normal health.
  const { w, c, ally } = setup(), pink = w.add('pink', { automatic: false, team: 'a', x: 0, z: 3 }); w.transform(c);
  c.encoreUntil = w.time + 5; c.encoreOwner = pink; w.hit(ally, c, 1e6); step(w, 5);
  assert(c.hp > 0 && !c.split); assert.equal(c.d.maxHealth, defs.crimson.maxHealth);
}
{ // Enemy bots keep away from him while he is transformed, and go back to fighting afterwards.
  const { w, c, foe, ally } = setup(); const gap = () => Math.hypot(foe.x - c.x, foe.z - c.z);
  foe.automatic = true; w.actors.splice(w.actors.indexOf(ally), 1); foe.x = 4; w.transform(c); const from = gap(); step(w, 1.5);
  assert(gap() > from + 1.5, 'backs off'); step(w, 3); assert(gap() > T.avoidDistance - .5, 'keeps the distance');
  step(w, 5); assert(!w.transformed?.(c)); assert(gap() < T.avoidDistance - .5, 'comes back once it ends');
}
{ // They pick another enemy over the transformed Crimson, and teammates do not run from him.
  const { w, c, foe, ally } = setup(); const other = w.add('red', { automatic: false, team: 'a', x: 9, z: 0 });
  w.actors.splice(w.actors.indexOf(ally), 1); foe.automatic = true; w.transform(c); w.update(1 / 60); assert.equal(foe.target, other);
  const mate = w.add('red', { automatic: true, team: 'a', x: -3, z: 0 }); w.update(1 / 60); assert(!mate.avoidingSplit); assert(foe.avoidingSplit);
}
{ // Soccer Kick bots hold their ground instead (options.standsGround) but still pick another target.
  const { w, c, foe, ally } = setup({}, { standsGround: () => true }); const other = w.add('red', { automatic: false, team: 'a', x: 9, z: 0 });
  w.actors.splice(w.actors.indexOf(ally), 1); foe.automatic = true; w.transform(c); w.update(1 / 60); assert(!foe.avoidingSplit); assert.equal(foe.target, other);
}
assert.match(page, /standsGround: \(\) => goldRushState\.mode === "soccer"/);
console.log('PASS crimson split: halves, no overflow, enemy immunity, no immunity without teams, teammate damage, heals, map damage, revive, bots keep away, test page only.');
