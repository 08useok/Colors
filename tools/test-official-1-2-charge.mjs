// 정식 시즌 1-2 (12.29): everyone except Purple and Gold gains 20% less ultimate charge from basic hits,
// and their damaging ultimates hit 20% harder (rounded to 100).
import assert from 'node:assert/strict';
import { BETA_CHARACTERS } from '../src/config/beta-characters.js';
import { BLACK_WHITE_CHARACTERS } from '../src/config/black-white.js';
import { MAROON } from '../src/config/maroon.js';
import { RASPBERRY_CHARACTER } from '../src/config/raspberry.js';
import { applyBeta7Balance } from '../src/config/beta7-balance.js';
import { applyBeta8Balance } from '../src/config/beta8-balance.js';
import { applyBeta9Balance, applyOfficialBalance, applyOfficial12Balance } from '../src/config/beta9-balance.js';
import { BETA9_PATCH_NOTES } from '../src/config/beta9-patch-notes.js';
import { SEASON_1_2 } from '../src/official/season-theme.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
const make = () => { const s = applyBeta8Balance(applyBeta7Balance(structuredClone(BETA_CHARACTERS))); s.raspberry = structuredClone(RASPBERRY_CHARACTER); const c = applyOfficialBalance(Object.assign(applyBeta9Balance(s), structuredClone(BLACK_WHITE_CHARACTERS))); c.maroon = structuredClone(MAROON); return c; };
const before = make(), after = applyOfficial12Balance(applyOfficial12Balance(make())); // applying twice changes nothing more
for (const id of Object.keys(after)) {
  const old = before[id].basicUltimateChargeMultiplier ?? 1, now = after[id].basicUltimateChargeMultiplier;
  if (id === 'purple' || id === 'gold') assert.equal(now ?? 1, old, `${id} excluded`);
  else if (id === 'white') assert.equal(now, 1.04, 'white: -20%, then +30%');
  else assert.equal(now, Math.round(old * 0.8 * 1000) / 1000, `${id} -20%`);
}
assert.deepEqual(after.orange.ultimateChargeShare, { bomb: 0.08, juice: 0.04 });
assert.match(after.blue.basicAttack.description, /일반 공격 7회 적중으로/); assert.match(after.blue.basicAttack.descriptionEn, /seven basic hits charge/);
assert.match(after.cyan.ultimate.description, /일반 공격 4회 적중으로/);
assert.equal(after.blue.special.description, before.blue.special.description, 'ultimate-hit recharge text untouched');
// Engine: a basic hit charges 20% less.
const charged = defs => { const w = createBeta6Combat(defs, { bounds: 40 }); const a = w.add('yellow', { automatic: false, team: 1 }), b = w.add('red', { automatic: false, team: 2, x: 4, hp: 50000 }); a.next = 0; assert(w.fire(a, b, 0), 'fires'); for (let i = 0; i < 240; i++) w.update(1 / 240); return a.charge; };
const c0 = charged(before), c1 = charged(after);
assert(c0 > 0 && Math.abs(c1 / c0 - 0.8) < 1e-9, `engine charge ${c0} → ${c1}`);
// Damaging ultimates +20%, rounded to 100; Purple, Gold and non-damaging ultimates unchanged.
const ult = (c, path) => path.split('.').reduce((o, k) => o?.[k], c);
for (const [id, path, value] of [['lavender', 'special.damagePerSecond', 1200], ['blue', 'special.damage', 2400], ['orange', 'ultimate.damage', 2100],
  ['yellow', 'ultimate.connectionDamage', 1800], ['cyan', 'ultimate.damage', 6200], ['crimson', 'ultimate.damage', 8100], ['crimson', 'ultimateDamage', 8100],
  ['ivory', 'ultimate.damageMultiplier', 1.5], ['mint', 'special.damagePerSecond', 700], ['azure', 'ultimate.damage', 2400], ['salmon', 'ultimate.damage', 3600],
  ['salmon', 'ultimate.landingDamage', 700], ['raspberry', 'ultimate.damage', 700], ['black', 'ultimate.damage', 1400], ['white', 'ultimate.damage', 4400],
  ['white', 'ultimate.bugDamage', 1000], ['maroon', 'ultimate.stages.0.damage', 1300], ['maroon', 'ultimate.stages.2.damage', 2200],
  ['purple', 'ultimate.damage', before.purple.ultimate.damage], ['purple', 'ultimate.projectileDamage', 600], ['gold', 'ultimate.tickDamage', before.gold.ultimate.tickDamage],
  ['crystal', 'ultimate.executionFixedAmount', 28000]]) assert.equal(ult(after[id], path), value, `${id} ${path}`);
for (const id of ['red', 'green', 'pink', 'chartreuse']) assert.deepEqual(after[id].ultimate ?? after[id].special, before[id].ultimate ?? before[id].special, `${id} ultimate untouched`);
assert.match(after.cyan.ultimate.description, /6200 피해/); assert.match(after.cyan.ultimate.descriptionEn, /dealing 6200 damage/);
assert.match(after.lavender.special.description, /매초 1200 피해/); assert.match(after.yellow.ultimate.description, /구간당 1800 피해/);
assert.match(after.salmon.ultimate.description, /3600 피해/); assert.match(after.salmon.ultimate.description, /추가 700 피해/); assert.match(after.salmon.ultimate.description, /체력 900/);
assert.match(after.maroon.ultimate.description, /1,300·1,300·2,200 피해/); assert.match(after.black.ultimate.description, /1,400 피해를 3회/);
assert.match(after.white.ultimate.description, /4,400 피해/); assert.match(after.ivory.ultimate.description, /피해가 50% 증가/);
// Engine: Azure's wave now deals 2400.
const wave = defs => { const w = createBeta6Combat(defs, { bounds: 40 }); const a = w.add('azure', { automatic: false, team: 1 }), b = w.add('red', { automatic: false, team: 2, x: 4, hp: 50000 }); a.charge = 99; a.next = 0; const hp = b.hp; assert(w.cast(a, b), 'azure casts'); for (let i = 0; i < 960 && b.hp === hp; i++) w.update(1 / 240); return hp - b.hp; };
const w0 = wave(before), w1 = wave(after);
assert(w0 > 0 && Math.abs(w1 / w0 - 1.2) < 1e-9, `engine azure wave ${w0} → ${w1}`);
const note = BETA9_PATCH_NOTES.updates.find(u => u.date === '2026.12.29');
assert.equal(Date.parse(note.showFrom), SEASON_1_2.start, 'patch note opens with 1-2');
console.log(`PASS 정식 시즌 1-2: basic-hit ultimate charge ×0.8 (engine ${c0} → ${c1}) and damaging ultimates +20% (Azure wave ${w0} → ${w1}) for all but Purple/Gold, texts and 12.29 note.`);
