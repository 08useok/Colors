// 정식 시즌 1-3 시안: 「질풍 강타」 피해 6,200 → 4,000, 사거리는 넉백(8타일)의 1.5배. 1-2까지는 그대로다.
import assert from 'node:assert/strict';
import { officialCharacters } from '../src/wiki-data/official-live.js';
import { wikiCharacters } from '../src/wiki-data/current.js';
import { applyOfficial13Balance } from '../src/config/beta9-balance.js';
const at = d => Date.parse(d + 'T00:00:00+09:00'), before = officialCharacters(wikiCharacters('official'), at('2027-01-31') - 1).cyan, after = officialCharacters(wikiCharacters('official'), at('2027-01-31')).cyan, a = before.ultimate, b = after.ultimate;
assert.deepEqual([a.damage, a.range, a.knockback, b.damage, b.range, b.knockback], [6200, 10.5, 8, 4000, 12, 8]); assert.equal(b.range, b.knockback * 1.5);
assert.deepEqual([a.chargeRequired, before.basicUltimateChargeMultiplier, b.chargeRequired, after.basicUltimateChargeMultiplier], [1.5, .4, 14, 1]);
assert.match(b.description, /알약을 14대 맞히면 충전됩니다\.$/); assert.match(b.descriptionEn, /Charged by 14 pill hits\.$/); assert.match(after.basicAttack.description, /알약이 1대 맞을 때마다 궁극기를 1칸/); assert.match(after.basicAttack.descriptionEn, /1 ultimate charge per pill that hits/);
assert.deepEqual([b.projectileRadius, after.maxHealth, after.spreadLineDamage], [a.projectileRadius, before.maxHealth, before.spreadLineDamage]);
assert.match(a.description, /6200 피해/); assert.match(b.description, /전방 12타일까지 강풍을 발사해 4000 피해/); assert.match(b.descriptionEn, /up to 12 tiles forward, dealing 4000 damage/);
const twice = structuredClone(after); applyOfficial13Balance({ cyan: twice }); assert.deepEqual([twice.ultimate.damage, twice.ultimate.range, twice.ultimate.description], [b.damage, b.range, b.description], 'safe to apply twice');
console.log('PASS 1-3 cyan: Gale Strike 4,000 damage, 12 tiles, 14 pill hits');
{ // 엔진에서 세기: 적 한 명에게 공격마다 2대, 일곱 번째 공격에 가득 찬다.
  const { createBeta6Combat } = await import('../src/combat/beta6-combat.js'), { liveConfig } = await import('./learn-bot.mjs');
  const w = createBeta6Combat(liveConfig(), { bounds: 60, gadgets: false, aimError: 0 }), c = w.add('cyan', { automatic: false, team: 'a', next: 0 }), foe = w.add('crimson', { automatic: false, next: 1e9, x: 4, team: 'b' }); let shots = 0;
  while (c.charge < c.u.chargeRequired - 1e-9 && shots < 30) { c.ammo = 3; foe.hp = foe.d.maxHealth; foe.x = 4; if (w.fire(c, foe)) shots++; for (let i = 0; i < 45; i++) w.update(1 / 60); }
  assert.deepEqual([shots, c.charge], [7, 14]);
}
