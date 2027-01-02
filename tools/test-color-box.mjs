// 컬러 상자: 확률, 항상 나오는 코인, 중복 없는 가젯·스킨, 대신 주는 보상, 보석 추가 보상에서 넘어오는 횟수.
import assert from 'node:assert/strict';
import * as P from '../src/official/progression.js';
import * as B from '../src/official/color-box.js';
const now = B.COLOR_BOX_START + 1000, skins = [{ id: 'a', character: 'red', rarity: 'epic', cost: 2500 }, { id: 'b', character: 'blue', rarity: 'epic', cost: 2500 },
  { id: 'c', character: 'red', rarity: 'hero', cost: 5000 }, { id: 'd', character: 'red', rarity: 'epic', cost: 0, previewOnly: true }];
const fresh = (pass = {}) => ({ coins: 0, credits: 0, ownedCharacters: ['red'], ownedSkins: [], official: P.normalizeOfficial({ pass }) });
const fixed = (...values) => () => values.shift() ?? 0;
const opt = random => ({ gadgetIds: ['red', 'blue'], skins, now, random });
assert.equal(B.COLOR_BOX_EXTRAS.reduce((s, e) => s + e.chance, 0), 100);
{ // 종류별 지급
  let s = fresh(), r = B.rollColorBox(s, opt(fixed(0, 0))); assert.equal(s.coins, 1030); assert.equal(r.kind, 'coins');
  s = fresh(); B.rollColorBox(s, opt(fixed(.9999, .5))); assert.deepEqual([s.coins, s.credits], [500, 500]);
  s = fresh(); B.rollColorBox(s, opt(fixed(0, .7))); assert.deepEqual([s.coins, s.official.gems], [30, 10]);
  s = fresh(); r = B.rollColorBox(s, opt(fixed(0, .9, .99))); assert.equal(r.gadget, 'red'); assert(s.official.gadgets.includes('red'));
  r = B.rollColorBox(s, opt(fixed(0, .9))); assert(r.replaced && !r.gadget); assert.equal(s.coins, 30 + 30 + 1000);
  s = fresh(); r = B.rollColorBox(s, opt(fixed(0, .97, .99))); assert.equal(r.skin, 'a'); assert.deepEqual(s.ownedSkins, ['a']);
  r = B.rollColorBox(s, opt(fixed(0, .97))); assert(r.replaced); assert.equal(s.official.gems, 225); assert.deepEqual(s.ownedSkins, ['a']);
}
{ // 표시한 확률과 실제 확률
  let seed = 7; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647, n = 200000, seen = {}; let low = 999, high = 0;
  for (let i = 0; i < n; i++) { const s = { coins: 0, credits: 0, ownedCharacters: [], ownedSkins: [], official: { gems: 0, gadgets: [] } }, r = B.rollColorBox(s, opt(random)); seen[r.kind] = (seen[r.kind] ?? 0) + 1; low = Math.min(low, r.coins); high = Math.max(high, r.coins); assert.equal(r.coins % 10, 0); }
  for (const e of B.COLOR_BOX_EXTRAS) assert(Math.abs(seen[e.kind] / n * 100 - e.chance) < .5, `${e.kind} ${seen[e.kind]}`);
  assert.deepEqual([low, high], [30, 500]);
}
{ // 보석으로 2번 받은 뒤 남은 3번은 상자가 된다. 프리미엄은 지난 차례까지 1개씩 더.
  const s = fresh({ xp: 5000 + 2500, bonusClaimed: { free: 2, premium: 0 } });
  assert.equal(B.colorBoxCount(s.official), 3); assert(B.openColorBox(s, opt())); assert.equal(B.colorBoxCount(s.official), 2);
  s.official.pass.premium = true; assert.equal(B.colorBoxCount(s.official), 7);
  s.official = P.normalizeOfficial(JSON.parse(JSON.stringify(s.official))); assert.equal(B.colorBoxCount(s.official), 7);
  let n = 0; while (B.openColorBox(s, opt())) n++; assert.equal(n, 7); assert.equal(P.claimPassBonus(s.official), 0);
}
console.log('color box passed');
