// 정식 시즌 1-2 가젯 버프: 모든 가젯의 재사용 대기시간 -1초, 피해·지속시간·사거리·범위 증가. 피해 감소율 등은 그대로.
import assert from 'node:assert/strict';
import { season9Definitions } from './simulate-beta9-team-modes.mjs';
import { applyOfficialBalance, applyOfficial12Balance, applyOfficial13Balance } from '../src/config/beta9-balance.js';
import { GADGETS } from '../src/config/gadgets.js';
import { BLACK_WHITE_CHARACTERS } from '../src/config/black-white.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
const make = () => applyOfficialBalance({ ...structuredClone(season9Definitions()), ...structuredClone(BLACK_WHITE_CHARACTERS) });
const defs = applyOfficial12Balance(applyOfficial12Balance(make())), kept = JSON.stringify(GADGETS);
const UP = ['range', 'stunDuration', 'duration', 'detectRange', 'damageBonus', 'chainRange', 'chainDamage', 'poisonBonus', 'poisonDpsMultiplier', 'radius', 'knockback', 'distance', 'damage', 'iceBonus', 'rangeMultiplier', 'bugs'];
assert.deepEqual(Object.keys(GADGETS).filter(id => !defs[id]?.gadget), [], 'every gadget is buffed');
for (const [id, base] of Object.entries(GADGETS)) {
  const g = defs[id].gadget; assert.equal(g.cooldown, base.cooldown - 1, id + ' cooldown'); assert.equal(g.kind, base.kind, id);
  if (id === 'green') continue; // 1-2부터 효과가 다른 가젯이다
  let raised = 0;
  for (const [key, value] of Object.entries(base)) {
    if (typeof value !== 'number' || key === 'cooldown') continue;
    if (g[key] !== value) { assert(UP.includes(key) && g[key] > value, `${id}.${key} ${value} → ${g[key]}`); raised++;
      const shown = ['damageBonus', 'chainDamage'].includes(key) ? `${Math.round(g[key] * 100)}%` : key === 'rangeMultiplier' ? `${Math.round((g[key] - 1) * 100)}%` : String(g[key]);
      assert(g.summary.includes(shown), `${id} text shows ${key} ${shown}`); }
  }
  assert(raised > 0, id + ' got stronger');
}
assert.equal(JSON.stringify(GADGETS), kept, 'the old values stay for before 1-2');
assert.equal(applyOfficial13Balance(defs).pink.gadget.cooldown, 17); assert.deepEqual([defs.pink.gadget.radius, defs.pink.gadget.duration], [6, 3]);

const world = () => createBeta6Combat(defs, { bounds: 40, gadgets: true, aimError: 0 }), still = { automatic: false, next: 0 };
const run = (w, s) => { for (let i = 0; i < Math.round(s * 60); i++) w.update(1 / 60); };
{ const w = world(), a = w.add('red', { ...still, team: 'a' }), b = w.add('cyan', { ...still, x: 5, team: 'b' }); assert(w.gadget(a, { angle: 0 })); assert.equal(b.lockUntil, 1.5); }
{ const w = world(), a = w.add('gold', { ...still, team: 'a' }), b = w.add('red', { ...still, x: 6.5, team: 'b' }), hp = b.hp; assert(w.gadget(a, { angle: 0 })); run(w, .6); assert.equal(hp - b.hp, 800); assert(Math.abs(a.charge - 1.8) < 1e-9, '30% on use (1-3), nothing from the hit'); }
{ const w = world(), a = w.add('black', { ...still, team: 'a' }); assert(w.gadget(a, { angle: 0 })); assert(Math.abs(a.x - 6) < .3); run(w, 12.9); assert(!w.gadget(a, { angle: Math.PI })); run(w, .2); assert(w.gadget(a, { angle: Math.PI })); }
{ const bite = gadget => { const w = world(), a = w.add('purple', { ...still, team: 'a' }), b = w.add('red', { ...still, x: 4, team: 'b', hp: 200000 }); if (gadget) assert(w.gadget(a)); w.fire(a, b); run(w, .5); const left = b.poisonUntil - w.time, hp = b.hp; run(w, 1.02); return [left, hp - b.hp]; };
  const [plain, tick] = bite(false), [long, strong] = bite(true); assert(Math.abs(long - plain - 2) < .05); assert(Math.abs(strong / tick - 3) < 1e-6); }
{ // Mint 급속 냉각: an enemy already frozen, or frozen by the volley, thaws with 50 ice left; one more hit freezes it again.
  const shoot = (frozen, gadget) => { const w = world(), a = w.add('mint', { ...still, team: 'a' }), b = w.add('red', { ...still, x: 3, team: 'b', hp: 200000 }); if (frozen) b.frozenUntil = 1; if (gadget) assert(w.gadget(a)); w.fire(a, b, 0); run(w, .6); return { w, a, b }; };
  assert.equal(shoot(true, false).b.ice, 0); assert.equal(shoot(true, true).b.ice, 50);
  const { w, a, b } = shoot(false, true); assert(b.frozenUntil > w.time && b.ice === 50, 'frozen by the volley'); run(w, 2.1); assert(w.time > b.frozenUntil && b.ice === 50);
  w.fire(a, b, 0); run(w, .3); assert(b.frozenUntil > w.time, 'one hit freezes again');
  const bot = frozen => { const w = world(), a = w.add('mint', { team: 'a' }), b = w.add('red', { ...still, x: 5, team: 'b', hp: 200000 }); a.next = 99; if (frozen) b.frozenUntil = 1; run(w, .1); return a.gadgetReadyAt; };
  assert.equal(bot(false), 0); assert(bot(true) > 0, 'bots use it on a frozen enemy'); }
console.log('PASS gadget buff: 20 gadgets recharge 1 s sooner and got stronger, texts match, base values untouched');
