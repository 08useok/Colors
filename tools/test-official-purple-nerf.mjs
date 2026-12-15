// Official 12.15 Purple nerf: 5000 HP (6000 at power 11), poison 500/s, ultimate after 3 basic hits,
// 12 thorns of 600 that poison like a needle. The beta definitions keep 6000 / 1250 / 16 × 550 without thorn poison.
import assert from 'node:assert/strict';
import { BETA_CHARACTERS } from '../src/config/beta-characters.js';
import { applyBeta7Balance } from '../src/config/beta7-balance.js';
import { applyBeta8Balance } from '../src/config/beta8-balance.js';
import { applyBeta9Balance, applyOfficialBalance } from '../src/config/beta9-balance.js';
import { powerMultiplier } from '../src/official/progression.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
const base = () => applyBeta9Balance(applyBeta8Balance(applyBeta7Balance(structuredClone(BETA_CHARACTERS))));
const official = applyOfficialBalance(base()), beta = base();
const p = official.purple, u = p.ultimate;
assert.equal(p.maxHealth, 5000); assert.equal(Math.round(p.maxHealth * powerMultiplier(11)), 6000, '6000 at power 11');
assert.equal(p.poisonDPS, 500); assert.equal(p.poisonDuration, 5);
assert.equal(u.chargeRequired, 3); assert.equal(u.projectileCount, 12); assert.equal(u.projectileDamage, 600); assert.equal(u.thornPoison, true);
assert.equal(official.chartreuse.poisonDPS, beta.chartreuse.poisonDPS, 'Chartreuse poison untouched');
assert.deepEqual([beta.purple.maxHealth, beta.purple.poisonDPS, beta.purple.ultimate.projectileCount, beta.purple.ultimate.thornPoison], [6000, 1250, 16, undefined]);
assert.match(p.basicAttack.description, /3회 적중으로 준비됩니다\. 독 피해는 초당 500이며/);
assert.match(p.ultimate.description, /가시 12발/); assert.match(p.ultimate.description, /한 발당 600 피해와 독침과 같은 독/);
assert.match(p.ultimate.descriptionEn, /fires 12 thorns/); assert.match(p.basicAttack.descriptionEn, /three hits charge it\. Poison deals 500/);
const run = (w, t) => { for (let i = 0; i < Math.round(t * 240); i++) w.update(1 / 240); };
for (const [defs, poisoned] of [[official, true], [beta, false]]) {
  defs.purple.purpleUltimateEnabled = true; defs.purple.ultimate.motionWindup = 0;
  const w = createBeta6Combat(defs, { bounds: 40 });
  const a = w.add('purple', { automatic: false, team: 1, charge: 8 }), far = w.add('red', { automatic: false, team: 2, x: 9, hp: 50000 });
  assert(w.cast(a, far, { point: { x: 0.1, z: 0 }, angle: 0 })); run(w, 1.2);
  assert.equal(w.projectiles.filter(q => q.kind === 'purpleThorn').length > 0 || far.hp < 50000, true);
  assert(far.hp < 50000, 'a thorn hits 9 tiles ahead');
  assert.equal(far.poisonUntil > 0, poisoned, poisoned ? 'official thorns poison' : 'beta thorns do not poison');
  if (poisoned) { const hp = far.hp; run(w, 2.05); assert(hp - far.hp >= 1000 && hp - far.hp < 2 * 1250, 'poison ticks at 500/s'); }
}
console.log('PASS official Purple nerf: 5000 HP (6000 at power 11), poison 500/s, 3-hit ultimate, 12 poisoning thorns of 600; beta values unchanged.');
