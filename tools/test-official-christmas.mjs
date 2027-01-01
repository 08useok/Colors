// 크리스마스 이벤트는 끝났다. 모은 선물로 이미 열린 보상만 1월 30일까지 받을 수 있다.
import assert from 'node:assert/strict';
import { normalizeOfficial, GIFT_REWARDS, GIFT_CLAIM_END, leftoverGiftRewards, claimLeftoverGift } from '../src/official/progression.js';
import { SEASON_1_3 } from '../src/official/season-theme.js';
const now = Date.parse('2027-01-01T12:00:00+09:00'), id = 'official1-christmas-2026';
const player = christmas => ({ coins: 0, credits: 0, official: normalizeOfficial({ christmas }) });
assert.equal(GIFT_CLAIM_END, SEASON_1_3.start);
// 이벤트 때 저장한 기록(달력 포함)에서 안 받은 것만 남는다.
const s = player({ id, gifts: 80, trackClaimed: [5, 30], calendarClaimed: [1, 2] });
assert.deepEqual(leftoverGiftRewards(s.official, now).map(r => r.gifts), [15, 50, 75]);
assert.deepEqual(claimLeftoverGift(s, 15, now), { gifts: 15, credits: 300 }); assert.equal(s.credits, 300);
assert.equal(claimLeftoverGift(s, 15, now), null); assert.equal(claimLeftoverGift(s, 100, now), null); assert.equal(claimLeftoverGift(s, 7, now), null);
s.official = normalizeOfficial(JSON.parse(JSON.stringify(s.official)));
assert.deepEqual(leftoverGiftRewards(s.official, now).map(r => r.gifts), [50, 75]);
assert.equal(claimLeftoverGift(s, 50, GIFT_CLAIM_END), null); assert(claimLeftoverGift(s, 50, GIFT_CLAIM_END - 1)); assert.equal(s.coins, 2500);
// 모두 받으면 이벤트 때와 같은 합계, 새 플레이어와 다른 이벤트 기록은 받을 것이 없다.
const all = player({ id, gifts: 999 }); for (const r of GIFT_REWARDS) assert(claimLeftoverGift(all, r.gifts, now));
assert.deepEqual([all.coins, all.credits, all.official.gems], [18500, 2100, 70]); assert.equal(leftoverGiftRewards(all.official, now).length, 0);
for (const none of [undefined, { id: 'other', gifts: 200 }]) assert.equal(leftoverGiftRewards(player(none).official, now).length, 0);
console.log('PASS leftover Christmas rewards: claim once, until 1.30, totals unchanged');
