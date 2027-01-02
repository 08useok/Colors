// Official Season 1-4 event 「장터 도장」: dates, one stamp a day per shop, rewards and totals, save normalization.
import assert from 'node:assert/strict';
import * as M from '../src/official/spring-event.js';
import { normalizeOfficial } from '../src/official/progression.js';

const at = s => Date.parse(`${s}+09:00`), HOUR = 3600e3, DAY = 24 * HOUR;
const fresh = () => ({ coins: 0, credits: 0, official: normalizeOfficial({}) });
const d1 = at('2027-03-16T12:00:00'), late = at('2027-04-06T00:00:00'), after = at('2027-04-27T00:00:00');
assert.deepEqual(['2027-03-15T23:59:59', '2027-03-16T00:00:00', '2027-04-26T23:59:59', '2027-04-27T00:00:00'].map(t => M.springPhase(at(t))), ['before', 'open', 'open', 'ended']);

const s = fresh(), e = () => s.official.spring, play = (r, now = d1) => M.recordSpringMatch(s.official, { character: 'red', ...r }, now).map(x => x.id);
assert.deepEqual(play({ won: true }, at('2027-03-15T12:00:00')), []);
assert.deepEqual(play({ won: true, abandoned: true }), []);
assert.deepEqual(play({ won: true }), ['bakery'], 'one win stamps the bakery');
assert.deepEqual(play({ won: true }), [], 'only once a day');
assert.deepEqual(play({}), ['craft'], 'third match stamps the craft shop');
assert.deepEqual(play({ won: true, character: 'blue', mode: M.springMode(d1) }), [], 'the two stalls are still closed');
assert.deepEqual(e().stamps, { craft: 1, bakery: 1, food: 0, luck: 0 });
assert.deepEqual(M.errandsToday(e(), d1 + DAY).map(x => x.progress), [0, 0, 0, 0], 'new errands at midnight');
assert.deepEqual(play({ won: true }, at('2027-03-16T23:59:59')), []); assert.deepEqual(play({ won: true }, at('2027-03-17T00:00:00')), ['bakery']);

// 4.6: the stalls open; the mode of the day and two different fighters.
const mode = M.springMode(late), other = M.SPRING_MODES.find(m => m !== mode);
assert.deepEqual(play({ mode: other }, late - 1).filter(x => x === 'food' || x === 'luck'), []);
assert.deepEqual(play({ mode: other }, late), []); assert.deepEqual(play({ mode: other }, late + 1), [], 'the same fighter twice is not two');
assert.deepEqual(play({ mode, character: 'blue' }, late + 2), ['craft', 'food', 'luck']);
assert.deepEqual([0, 1, 2, 3, 4].map(i => M.springMode(M.SPRING_START + i * DAY)), [...M.SPRING_MODES, M.SPRING_MODES[0]]);

// Half the open days are enough to fill every card, and the totals match the patch notes.
const all = fresh();
for (let i = 1; i < 42; i += 2) for (const character of ['red', 'blue', 'green']) M.recordSpringMatch(all.official, { won: true, mode: M.springMode(M.SPRING_START + i * DAY), character }, M.SPRING_START + i * DAY);
assert.deepEqual(all.official.spring.stamps, { craft: 20, bakery: 20, food: 10, luck: 10 });
assert.equal(M.claimSpring(all, 'craft', 5).reason, 'unknown');
assert.equal(M.claimSpring(fresh(), 'craft', 4).reason, 'locked'); assert.equal(M.claimGrand(fresh()).reason, 'locked');
assert.equal(M.springVisible(all.official.spring, after), true, 'rewards can be claimed after the event');
for (const shop of M.SHOPS) for (const r of shop.rewards) assert.equal(M.claimSpring(all, shop.id, r.stamps).ok, true);
assert.equal(M.claimSpring(all, 'craft', 4).reason, 'claimed');
assert.equal(M.claimGrand(all).ok, true); assert.equal(M.claimGrand(all).reason, 'claimed');
assert.deepEqual([all.coins, all.credits, all.official.gems], [36000, 3600, 120], 'same totals as the factory event');
assert.equal(M.springVisible(all.official.spring, after), false); assert.equal(M.springReady(all.official.spring), false);
assert.equal(M.springVisible(fresh().official.spring, at('2027-03-15T12:00:00')), false);

// Saves survive a reload; broken or other events' data starts clean.
assert.deepEqual(normalizeOfficial(JSON.parse(JSON.stringify(all.official))).spring, all.official.spring);
assert.deepEqual(normalizeOfficial(JSON.parse(JSON.stringify(s.official))).spring, s.official.spring);
const broken = M.normalizeSpring({ id: M.SPRING_ID, stamps: { craft: 99, luck: -3 }, claimed: { craft: [4, 7, 'x'], bakery: [4] }, grand: true, today: { fighters: ['red', 'red', 5, '<b>'] } });
assert.deepEqual([broken.stamps.craft, broken.stamps.luck, broken.claimed.craft, broken.claimed.bakery, broken.grand, broken.today.fighters], [20, 0, [4], [], false, ['red']]);
assert.equal(M.normalizeSpring({ id: 'other', stamps: { craft: 5 } }).stamps.craft, 0);
console.log('official spring event: ok');
