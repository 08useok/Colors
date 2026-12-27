// 정식 시즌 1-2 캐릭터 조정: 퍼플 체력 6000·독침 11타일·가시 360도, 옐로 전기구슬 -10%(파워별 100 단위 반올림), 화잇 벌레 추적 무한, 마룬 1600.
import assert from 'node:assert/strict';
import { BETA_CHARACTERS } from '../src/config/beta-characters.js';
import { BLACK_WHITE_CHARACTERS } from '../src/config/black-white.js';
import { MAROON } from '../src/config/maroon.js';
import { applyBeta7Balance } from '../src/config/beta7-balance.js';
import { applyBeta8Balance } from '../src/config/beta8-balance.js';
import { applyBeta9Balance, applyOfficialBalance, applyOfficial12Balance } from '../src/config/beta9-balance.js';
import { powerMultiplier } from '../src/official/progression.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
const make = () => { const c = applyOfficialBalance(Object.assign(applyBeta9Balance(applyBeta8Balance(applyBeta7Balance(structuredClone(BETA_CHARACTERS)))), structuredClone(BLACK_WHITE_CHARACTERS))); c.maroon = structuredClone(MAROON); c.purple.purpleUltimateEnabled = true; return c; };
const before = make(), after = applyOfficial12Balance(applyOfficial12Balance(make()));
const run = (w, t) => { for (let i = 0; i < Math.round(t * 120); i++) w.update(1 / 120); };
// Purple
assert.equal(before.purple.needleRange, 13); assert.equal(after.purple.needleRange, 11);
assert.equal(before.purple.maxHealth, 5000);
assert.deepEqual([after.purple.maxHealth, after.purple.ultimate.damage, after.purple.ultimate.projectileCount], [6000, 5000, 12]);
assert.match(after.purple.ultimate.description, /가시 12발을 사방 360도로 고르게 발사합니다/); assert.match(after.purple.ultimate.descriptionEn, /12 thorns evenly in all directions/);
const thornYaws = defs => { defs.purple.ultimate.motionWindup = 0; const w = createBeta6Combat(defs, { bounds: 60 }); const a = w.add('purple', { automatic: false, team: 1, charge: 8 }), b = w.add('red', { automatic: false, team: 2, x: 40, hp: 50000 }); assert(w.cast(a, b, { point: { x: .1, z: 0 }, angle: 0 })); for (let i = 0; i < 60 && !w.projectiles.some(p => p.kind === 'purpleThorn'); i++) w.update(1 / 120); return w.projectiles.filter(p => p.kind === 'purpleThorn').slice(0, 12).map(p => (p.yaw + Math.PI * 4) % (Math.PI * 2)).sort((x, y) => x - y); };
const ring = thornYaws(structuredClone(after)); assert.equal(ring.length, 12);
ring.forEach((y, i) => { const gap = (ring[(i + 1) % 12] - y + Math.PI * 2) % (Math.PI * 2); assert(Math.abs(gap - Math.PI / 6) < 1e-6, `gap ${gap}`); });
// Yellow: one ball at power 1 and at every power is a multiple of 100.
const ball = (defs, power) => { const w = createBeta6Combat(defs, { bounds: 40, aimError: 0 }); const a = w.add('yellow', { automatic: false, team: 1, next: 0, powerMultiplier: powerMultiplier(power) }), b = w.add('red', { automatic: false, team: 2, x: 5, hp: 50000 }); assert(w.fire(a, b, 0)); run(w, 1); return Math.round((50000 - b.hp) * 1000) / 1000; };
assert.equal(ball(before, 1), 2700); assert.equal(ball(before, 11), 3240);
assert.equal(ball(after, 1), 2400); assert.equal(ball(after, 11), 2900);
for (let p = 1; p <= 11; p++) assert.equal(ball(after, p) % 100, 0, `power ${p}`);
assert.equal(after.yellow.ultimate.connectionDamage, 1800);
// White: a bug 30 tiles away walks to the enemy.
const bug = defs => { const w = createBeta6Combat(defs, { bounds: 60, aimError: 0 }); const a = w.add('white', { automatic: false, team: 1, next: 0 }); const aim = w.add('red', { automatic: false, team: 2, x: 5, hp: 1 }); const far = w.add('red', { automatic: false, team: 2, x: 35, hp: 50000 }); assert(w.fire(a, aim, 0)); run(w, 1.2); const x0 = w.actors.find(b => b.isWhiteBug)?.x; run(w, 1); return { moved: w.actors.find(b => b.isWhiteBug).x - x0, far }; };
assert(bug(before).moved < .1); assert(bug(after).moved > 5);
assert.match(after.white.basicAttack.description, /거리와 상관없이/); assert.equal(after.white.bugLimit, 6);
// White's ultimate: exact values; applying twice changes nothing more.
assert.deepEqual([after.white.ultimate.damage, after.white.ultimate.bugDamage], [6400, 1300]); assert.match(after.white.ultimate.description, /6,400 피해/);
assert.deepEqual([before.white.bugDamage, after.white.bugDamage], [300, 300]);
// White's HP and bottle damage.
assert.deepEqual([before.white.maxHealth, before.white.bottleDamage], [6200, 1400]); assert.deepEqual([after.white.maxHealth, after.white.bottleDamage], [6200, 2700]);
assert.match(after.white.basicAttack.description, /2,700 피해를 주고 흰 벌레/);
// White's charge: exactly six bottle hits fill the ultimate.
assert.equal(after.white.basicUltimateChargeMultiplier, 1); assert.equal(after.white.ultimate.chargeRequired, 6);
{ const w = createBeta6Combat(structuredClone(after), { bounds: 40, aimError: 0 }); const a = w.add('white', { automatic: false, team: 1, next: 0 });
  for (let n = 1; n <= 6; n++) { const b = w.add('red', { automatic: false, team: 2, x: 5, hp: 50000 }); a.ammo = 3; a.next = 0; assert(w.fire(a, b, 0)); for (let i = 0; i < 240 && a.charge < n; i++) w.update(1 / 120); assert.equal(a.charge, n, 'bottle ' + n); b.hp = 0; run(w, 1); } }
// Green: the gadget adds 130% to the next throw's damage and gives 50% more ultimate charge, once; no mark or slow.
{ assert.equal(before.green.gadget, undefined); assert.equal(after.green.gadget.cooldown, 11);
  const volley = (defs, use) => { const w = createBeta6Combat(structuredClone(defs), { bounds: 40, aimError: 0, gadgets: true }); const a = w.add('green', { automatic: false, team: 1, next: 0 }), b = w.add('red', { automatic: false, team: 2, x: 3, hp: 900000 });
    const once = () => { const hp = b.hp, c = a.charge; a.ammo = 3; a.next = 0; assert(w.fire(a, b, 0)); run(w, 2.5); return [hp - b.hp, a.charge - c]; };
    if (use) { assert(w.gadget(a)); assert.equal(a.empoweredAttack, 'powerThrow'); } const first = once(); assert.equal(a.empoweredAttack ?? null, null); assert(!(b.slowUntil > 0)); return [first, once()]; };
  const [plain] = volley(after, false), [strong, next] = volley(after, true); assert(plain[0] > 0 && plain[1] > 0);
  assert(Math.abs(strong[0] / plain[0] - 2.3) < 1e-9, `damage ${plain[0]} → ${strong[0]}`); assert(Math.abs(strong[1] / plain[1] - 1.5) < 1e-9, `charge ${plain[1]} → ${strong[1]}`); assert(Math.abs(next[0] - plain[0]) < 1e-6, 'only one throw'); }
// Maroon
assert.equal(after.maroon.attackDamage, 1600); assert.match(after.maroon.basicAttack.description, /타격당 1,600, 두 타격이 모두 적중하면 3,200/);
assert.deepEqual([before.crimson.moveSpeedMultiplier, after.crimson.moveSpeedMultiplier, after.crimson.maxHealth], [1.4, 1.2, 13000]);
assert.equal(before.crimson.ultimateChargeOnHit, undefined); assert.equal((after.crimson.ultimate.description.match(/6번 맞으면/g) ?? []).length, 1);
{ // Crimson: enemy hits charge the ultimate, six fill it, and hits within 0.3 s count once.
  const w = createBeta6Combat(after, { bounds: 19 }), c = w.add('crimson', { automatic: false, team: 'a', x: 0, z: 0 }), foe = w.add('red', { automatic: false, team: 'b', x: 9, z: 0 });
  const rest = () => { for (let i = 0; i < 18; i++) w.update(1 / 60); };
  w.hit(foe, c, 100); assert.equal(c.charge, .5); w.hit(foe, c, 100); assert.equal(c.charge, .5, 'one charge per 0.3 s');
  for (let i = 0; i < 5; i++) { rest(); w.hit(foe, c, 100); } assert.equal(c.charge, after.crimson.ultimate.chargeRequired ?? after.crimson.ultimateChargeRequired);
}
{ // Salmon: four captures fill the ultimate (five before), and the gadget adds 30% at once. Bots press it at 70% or less.
  const captures = (defs, gadget) => { const w = createBeta6Combat(defs, { bounds: 30, gadgets: true }), a = w.add('salmon', { automatic: false, next: 0, team: 'a' }), b = w.add('red', { automatic: false, team: 'b', x: 6, hp: 1e6 }); if (gadget) assert(w.gadget(a));
    let n = 0; const start = a.charge; while (a.charge < 20 && n < 9) { a.next = 0; a.ammo = 5; assert(w.fire(a, b)); for (let i = 0; i < 180; i++) { w.update(1 / 60); b.x = 6; b.z = 0; } n++; } return [start, n]; };
  assert.deepEqual([captures(before), captures(after), captures(after, true)], [[0, 5], [0, 4], [6, 3]]); assert.match(after.salmon.basicAttack.description, /궁 5포인트 회복/); assert.match(after.salmon.gadget.summary, /즉시 30% 충전/);
  const bot = charge => { const w = createBeta6Combat(after, { bounds: 30, gadgets: true }), a = w.add('salmon', { team: 'a', charge }); w.add('red', { automatic: false, team: 'b', x: 6, hp: 1e6 }); a.next = 99; w.update(1 / 60); return a.gadgetReadyAt > 0; };
  assert.deepEqual([0, 14, 15].map(bot), [true, true, false]);
}
console.log('PASS 정식 시즌 1-2 캐릭터: 퍼플 사거리 11·가시 360도, 옐로 2400/2900, 화잇 벌레 무한 추적, 마룬 1600.');
