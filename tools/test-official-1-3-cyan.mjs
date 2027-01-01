// 정식 시즌 1-3 시안: 「질풍 강타」 피해 6,200 → 4,000, 사거리는 넉백(8타일)의 1.5배. 1-2까지는 그대로다.
import assert from 'node:assert/strict';
import { officialCharacters } from '../src/wiki-data/official-live.js';
import { wikiCharacters } from '../src/wiki-data/current.js';
import { applyOfficial13Balance } from '../src/config/beta9-balance.js';
const at = d => Date.parse(d + 'T00:00:00+09:00'), before = officialCharacters(wikiCharacters('official'), at('2027-01-31') - 1).cyan, after = officialCharacters(wikiCharacters('official'), at('2027-01-31')).cyan, a = before.ultimate, b = after.ultimate;
assert.deepEqual([a.damage, a.range, a.knockback, b.damage, b.range, b.knockback], [6200, 10.5, 8, 4000, 12, 8]); assert.equal(b.range, b.knockback * 1.5);
assert.deepEqual([b.chargeRequired, b.projectileRadius, after.maxHealth, after.spreadLineDamage], [a.chargeRequired, a.projectileRadius, before.maxHealth, before.spreadLineDamage]);
assert.match(a.description, /6200 피해/); assert.match(b.description, /전방 12타일까지 강풍을 발사해 4000 피해/); assert.match(b.descriptionEn, /up to 12 tiles forward, dealing 4000 damage/);
const twice = structuredClone(after); applyOfficial13Balance({ cyan: twice }); assert.deepEqual([twice.ultimate.damage, twice.ultimate.range, twice.ultimate.description], [b.damage, b.range, b.description], 'safe to apply twice');
console.log('PASS 1-3 cyan: Gale Strike 4,000 damage, 12 tiles');
