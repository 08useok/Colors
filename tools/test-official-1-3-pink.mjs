// 정식 시즌 1-3 핑크: 음표 2400 → 2700, 가젯 「비상 하트」(자신·6타일 안 아군 3초 피해 35% 감소 + 독 무효·해독).
import assert from 'node:assert/strict';
import { BETA_CHARACTERS } from '../src/config/beta-characters.js';
import { applyBeta7Balance } from '../src/config/beta7-balance.js';
import { applyBeta8Balance } from '../src/config/beta8-balance.js';
import { applyBeta9Balance, applyOfficialBalance, applyOfficial12Balance, applyOfficial13Balance, GADGET_CHARGE_1_3, ULTIMATE_CHARGE_1_3 } from '../src/config/beta9-balance.js';
import { MAROON } from '../src/config/maroon.js';
import { BETA9_PATCH_NOTES } from '../src/config/beta9-patch-notes.js';
import { SEASON_1_2, SEASON_1_3 } from '../src/official/season-theme.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
const make = () => applyOfficial12Balance(applyOfficialBalance(applyBeta9Balance(applyBeta8Balance(applyBeta7Balance(structuredClone(BETA_CHARACTERS))))));
const before = make(), after = applyOfficial13Balance(applyOfficial13Balance(make()));
assert.equal(before.pink.healCircleDamage, 2400); assert.equal(after.pink.healCircleDamage, 2700); assert.equal(before.pink.gadget.poisonImmune, undefined);
// 쓰면 충전되는 가젯은 test-official-1-3-gadget-charge.mjs가 확인하므로 그 부분만 떼고 비교한다.
const plain = (defs, id) => { if (!GADGET_CHARGE_1_3.ids.includes(id)) return defs[id]; const { instantCharge, ...gadget } = defs[id].gadget; assert.equal(instantCharge, .3); return { ...defs[id], gadget: { ...gadget, summary: gadget.summary.replace(' 쓰면 궁극기를 바로 30% 충전합니다.', '') } }; };
for (const id of Object.keys(before)) if (!['cyan' /* test-official-1-3-cyan.mjs */, 'pink', 'azure', 'blue', 'crystal', 'gold', 'salmon', 'maroon', 'crimson'].includes(id)) assert.deepEqual({ ...plain(after, id), moveSpeedMultiplier: 0 }, { ...before[id], moveSpeedMultiplier: 0, ...(ULTIMATE_CHARGE_1_3[id] ? { ultimate: { ...before[id].ultimate, chargeRequired: ULTIMATE_CHARGE_1_3[id] } } : {}) }, `${id} untouched except the 1-3 speed tier`);
// 애저는 서프 대시 피해와 그 설명만 바뀐다.
assert.deepEqual([before.azure.surfDamage, after.azure.surfDamage], [3000, 2800]); assert(after.azure.basicAttack.description.includes('2800 피해'));
assert.deepEqual({ ...after.azure, moveSpeedMultiplier: 0, surfDamage: 0, basicAttack: 0, gadget: 0 }, { ...before.azure, moveSpeedMultiplier: 0, surfDamage: 0, basicAttack: 0, gadget: 0 });
assert.deepEqual([before.azure.gadget.damageReduction ?? .2, after.azure.gadget.damageReduction], [.2, .3]); assert(after.azure.gadget.summary.includes('30%') && !after.azure.gadget.summary.includes('20%'));
// 골드와 살몬은 체력만 바뀐다.
for (const id of ['gold', 'salmon']) assert.deepEqual([before[id].maxHealth, after[id].maxHealth, { ...after[id], maxHealth: 0, ...(id === 'gold' ? { gadget: 0 } : {}) }], [7000, 7300, { ...before[id], maxHealth: 0, ...(id === 'gold' ? { gadget: 0 } : {}) }]); // 골드의 가젯은 test-official-1-3-gold.mjs
// 마룬과 크림슨도 체력만 바뀐다(크림슨 가젯의 충전은 plain이 떼어 낸다).
for (const [id, was, now] of [['maroon', 11000, 11600], ['crimson', 13000, 12400]]) { const old = id === 'maroon' ? { maroon: applyOfficial12Balance({ maroon: structuredClone(MAROON) }).maroon } : before, cur = id === 'maroon' ? applyOfficial13Balance(structuredClone(old)) : after;
  assert.deepEqual([old[id].maxHealth, cur[id].maxHealth, { ...plain(cur, id), maxHealth: 0, moveSpeedMultiplier: 0 }], [was, now, { ...old[id], maxHealth: 0, moveSpeedMultiplier: 0 }]); }
// 블루는 구슬 사거리와 그 설명만 바뀐다.
// 크리스탈은 봇이 돌진을 피한 뒤 더 달아나는 시간만 없앤다(능력은 그대로, 속도는 1.05 → 1 등급).
assert.deepEqual({ ...after.crystal, ultimate: { ...after.crystal.ultimate, telegraphEscapeDuration: 2 }, moveSpeedMultiplier: 1.05 }, before.crystal);
assert.deepEqual([before.crystal.ultimate.telegraphEscapeDuration, after.crystal.ultimate.telegraphEscapeDuration], [2, 0]);
assert.deepEqual([before.blue.bulletRange, after.blue.bulletRange], [20, 15]); assert(after.blue.basicAttack.description.includes('사거리 15타일') && after.blue.basicAttack.descriptionEn.includes('15 tiles'));
assert.deepEqual({ ...after.blue, bulletRange: 0, basicAttack: 0 }, { ...before.blue, bulletRange: 0, basicAttack: 0 });
assert.equal(SEASON_1_3.start, SEASON_1_2.end);
const run = (w, t) => { for (let i = 0; i < Math.round(t * 120); i++) w.update(1 / 120); };
const world = () => { const events = [], w = createBeta6Combat(structuredClone(after), { bounds: 40, gadgets: true, aimError: 0, onEvent: e => events.push(e) });
  const still = { automatic: false, next: 0 };
  return { w, events, pink: w.add('pink', { ...still, team: 1 }), ally: w.add('red', { ...still, team: 1, x: 3, hp: 5000 }), far: w.add('red', { ...still, team: 1, x: -9, hp: 5000 }), foe: w.add('purple', { ...still, team: 2, x: 5 }) }; };
const needle = (w, foe, target) => { foe.ammo = 3; foe.next = 0; foe.index = 0; /* needles, not the vial */ assert(w.fire(foe, target, Math.PI)); };
// Without the gadget the needles poison; the gadget clears it, blocks new poison for 3 s and then lets it through again.
{ const { w, events, pink, ally, far, foe } = world();
  needle(w, foe, ally); run(w, .5); assert(ally.poisonUntil > w.time, 'poisoned first');
  far.poisonOwner = foe; far.poisonUntil = w.time + 4; far.poisonNext = w.time + 1;
  assert(w.gadget(pink)); assert.equal(pink.gadgetReadyAt, w.time + 17);
  assert.deepEqual(events.find(e => e.type === 'allyGuard').targets, [pink, ally]);
  assert.equal(ally.poisonUntil, 0, 'cured'); assert(far.poisonUntil > w.time, 'out of range keeps its poison');
  ally.hp = 5000; const hp = ally.hp; needle(w, foe, ally); run(w, .6);
  const guarded = hp - ally.hp; assert(guarded > 0, 'needles still hurt'); assert.equal(ally.poisonUntil, 0, 'immune');
  run(w, 2.7); ally.hp = 5000; needle(w, foe, ally); run(w, .6);
  assert(ally.poisonUntil > w.time, 'poison works again after 3 s');
  assert(Math.abs(guarded / (5000 - ally.hp) - .65) < 1e-6, `damage cut 35% (${guarded} vs ${5000 - ally.hp})`); }
// Gadget guards do not add up: Brown's running 40% wins over Pink's 35%.
{ const { w, pink, ally } = world(); ally.allyGuardUntil = 3; ally.allyGuardReduction = .4; assert(w.gadget(pink)); assert(Math.abs(w.damageReductionFor(ally) - .4) < 1e-9); assert(Math.abs(w.damageReductionFor(pink) - .35) < 1e-9); }
// Before 1-3 the base gadget guards but does not touch poison.
{ const w = createBeta6Combat(structuredClone(before), { bounds: 40, gadgets: true }), pink = w.add('pink', { automatic: false, team: 1 }); pink.poisonUntil = 4; assert(w.gadget(pink)); assert.equal(pink.poisonUntil, 4); assert(Math.abs(w.damageReductionFor(pink) - .35) < 1e-9); }
const note = BETA9_PATCH_NOTES.updates.find(u => u.date === '2027.01.31');
assert.equal(Date.parse(note.showFrom), SEASON_1_3.start);
assert.deepEqual([before.pink.ultimate.chargeRequired, after.pink.ultimate.chargeRequired, after.pink.basicUltimateChargeMultiplier], [10, 4, .4], '앙코르 25번 → 10번 적중');
console.log('PASS 정식 시즌 1-3 핑크: 음표 2700, 비상 하트 35% 감소·해독·독 무효 3초');
