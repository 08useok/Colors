// 정식 시즌 1-2 (12.29): everyone except Purple and Gold gains 20% less ultimate charge from basic hits.
import assert from 'node:assert/strict';
import { BETA_CHARACTERS } from '../src/config/beta-characters.js';
import { BLACK_WHITE_CHARACTERS } from '../src/config/black-white.js';
import { MAROON } from '../src/config/maroon.js';
import { applyBeta7Balance } from '../src/config/beta7-balance.js';
import { applyBeta8Balance } from '../src/config/beta8-balance.js';
import { applyBeta9Balance, applyOfficialBalance, applyOfficial12Balance } from '../src/config/beta9-balance.js';
import { BETA9_PATCH_NOTES } from '../src/config/beta9-patch-notes.js';
import { SEASON_1_2 } from '../src/official/season-theme.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
const make = () => { const c = applyOfficialBalance(Object.assign(applyBeta9Balance(applyBeta8Balance(applyBeta7Balance(structuredClone(BETA_CHARACTERS)))), structuredClone(BLACK_WHITE_CHARACTERS))); c.maroon = structuredClone(MAROON); return c; };
const before = make(), after = applyOfficial12Balance(applyOfficial12Balance(make())); // applying twice changes nothing more
for (const id of Object.keys(after)) {
  const old = before[id].basicUltimateChargeMultiplier ?? 1, now = after[id].basicUltimateChargeMultiplier;
  if (id === 'purple' || id === 'gold') assert.equal(now ?? 1, old, `${id} excluded`);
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
const note = BETA9_PATCH_NOTES.updates.find(u => u.date === '2026.12.29');
assert.equal(Date.parse(note.showFrom), SEASON_1_2.start, 'patch note opens with 1-2');
console.log(`PASS 정식 시즌 1-2 charge: basic-hit ultimate charge ×0.8 for all but Purple/Gold (engine ${c0} → ${c1}), texts and 12.29 note.`);
