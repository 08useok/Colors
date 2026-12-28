// Official Season 1-3 factory event: window, parts, daily orders, machines, masterpiece, 설날 gifts, save normalization.
import assert from 'node:assert/strict';
import * as F from '../src/official/factory-event.js';
import { SEASON_1_3 } from '../src/official/season-theme.js';
import { modeOpen } from '../src/config/mode-rotation.js';
import { normalizeOfficial } from '../src/official/progression.js';

const at = s => Date.parse(`${s}+09:00`);
const fresh = () => ({ coins: 0, credits: 0, official: normalizeOfficial({}) });
const d1 = at('2027-01-31T12:00:00'), d2 = at('2027-02-01T12:00:00');

// The event runs for the whole 1-3 segment.
assert.deepEqual([F.FACTORY_START, F.FACTORY_END], [SEASON_1_3.start, SEASON_1_3.end]);
assert.equal(F.factoryPhase(at('2027-01-30T23:59:59')), 'before');
assert.equal(F.factoryPhase(at('2027-01-31T00:00:00')), 'open');
assert.equal(F.factoryPhase(at('2027-03-15T23:59:59')), 'open');
assert.equal(F.factoryPhase(at('2027-03-16T00:00:00')), 'ended');

// Order mode turns every KST midnight.
assert.equal(F.orderMode(d1), 'knockout');
assert.equal(F.orderMode(at('2027-01-31T23:59:59')), 'knockout');
assert.equal(F.orderMode(at('2027-02-01T00:00:00')), 'soccer');
assert.equal(F.orderMode(at('2027-02-04T09:00:00')), 'knockout');

// The order's mode is open for at least 12 hours of its day (the lobby rotates modes every 6 hours).
for (let day = F.FACTORY_START; day < F.FACTORY_END; day += 24 * 3600e3) {
  const mode = F.orderMode(day), hours = Array.from({ length: 24 }, (_, h) => mode === 'showdown' || modeOpen(mode, day + h * 3600e3)).filter(Boolean).length;
  assert.ok(hours >= 12, `${F.kstDay(day)} ${mode}: ${hours}h`);
}

// Matches and daily orders.
const s = fresh(), play = (r, now = d1) => F.recordFactoryMatch(s.official, r, now);
assert.equal(play({ won: true }, at('2027-01-30T12:00:00')).parts, 0);
assert.equal(play({ won: true, abandoned: true, mode: 'knockout' }).parts, 0);
assert.deepEqual(s.official.factory.orders, { day: null, play: 0, win: 0, mode: 0 });
assert.deepEqual(play({ mode: 'showdown' }), { parts: 1, orders: [] });
assert.deepEqual(play({ won: true, mode: 'knockout' }), { parts: 3 + 3 + 4, orders: ['win', 'mode'] });
assert.deepEqual(play({ draw: true }), { parts: 2 + 3, orders: ['play'] });
assert.deepEqual(play({ won: true, mode: 'knockout' }), { parts: 3, orders: [] });
assert.ok(F.todayOrders(s.official.factory, d1).every(o => o.done));
assert.ok(F.todayOrders(s.official.factory, d2).every(o => !o.done && o.progress === 0));
assert.deepEqual(play({ won: true, mode: 'knockout' }, d2), { parts: 6, orders: ['win'] });
assert.equal(play({ won: true }, at('2027-03-16T00:00:00')).parts, 0);
assert.equal(F.partsLeft(s.official.factory), 25);

// Production: in order, spends parts, and still works after the event ends.
assert.equal(F.produce(s, 'coins', d2).reward.coins, 1000);
assert.equal(F.partsLeft(s.official.factory), 15);
assert.deepEqual(F.produce(s, 'coins', d2), { ok: false, reason: 'parts', missing: 5 });
assert.equal(F.produce(s, 'nope', d2).ok, false);
const after = at('2027-03-20T12:00:00');
assert.equal(F.factoryVisible(s.official.factory, after), true);
assert.equal(F.produce(s, 'gems', after).ok, true);
assert.equal(s.official.gems, 10);
assert.equal(F.factoryVisible(s.official.factory, after), false);
assert.equal(F.factoryVisible(fresh().official.factory, at('2027-01-30T12:00:00')), false);
assert.equal(F.factoryVisible(fresh().official.factory, d1), true);

// Full run: exactly PARTS_MAX pays for everything, then the masterpiece once.
const all = fresh(); all.official.factory.earned = F.PARTS_MAX - 1;
assert.equal(F.recordFactoryMatch(all.official, { won: true }, d1).parts, 1);
assert.equal(F.claimMasterpiece(all).reason, 'locked');
for (const m of F.MACHINES) for (const _ of m.products) assert.equal(F.produce(all, m.id, d1).ok, true);
assert.equal(F.partsLeft(all.official.factory), 0);
assert.equal(F.produce(all, 'coins', d1).reason, 'complete');
assert.equal(F.factoryReady(all.official.factory, d1), true);
assert.equal(F.claimMasterpiece(all).ok, true);
assert.equal(F.claimMasterpiece(all).reason, 'claimed');
assert.equal(F.factoryReady(all.official.factory, d1), false);
// Totals (keep in sync with specs/official-season-1.md).
assert.equal(F.PARTS_MAX, 450);
assert.deepEqual([all.coins, all.credits, all.official.gems], [36000, 3600, 120]);

// 설날 gifts: only on their own day.
const h = fresh(), seol = at('2027-02-07T08:00:00');
assert.equal(F.claimSeollal(h, '2027-02-06', seol).reason, 'missed');
assert.equal(F.claimSeollal(h, '2027-02-08', seol).reason, 'locked');
assert.equal(F.seollalReady(h.official.factory, seol), true);
assert.equal(F.claimSeollal(h, '2027-02-07', seol).ok, true);
assert.equal(F.claimSeollal(h, '2027-02-07', seol).reason, 'claimed');
assert.equal(F.seollalReady(h.official.factory, seol), false);
assert.deepEqual([h.coins, h.official.gems], [5000, 10]);
assert.equal(F.kstDay(F.SEOLLAL_START), F.SEOLLAL_GIFTS[0].day);
assert.equal(F.kstDay(F.SEOLLAL_END - 1), F.SEOLLAL_GIFTS.at(-1).day);
const sum = key => F.SEOLLAL_GIFTS.reduce((t, g) => t + (g[key] || 0), 0);
assert.deepEqual([sum('coins'), sum('credits'), sum('gems')], [8000, 300, 10]);

// Save round trip; broken or foreign saves are repaired.
assert.deepEqual(normalizeOfficial(JSON.parse(JSON.stringify(all.official))).factory, all.official.factory);
assert.deepEqual(normalizeOfficial(JSON.parse(JSON.stringify(s.official))).factory, s.official.factory);
assert.equal(normalizeOfficial({ factory: { id: 'other', earned: 99 } }).factory.earned, 0);
const broken = F.normalizeFactory({ id: F.FACTORY_ID, earned: 5, levels: { coins: 9, gems: -2 }, masterpiece: true, seollal: ['x', '2027-02-06'] });
assert.deepEqual([F.partsLeft(broken), broken.levels.coins, broken.levels.gems, broken.masterpiece, broken.seollal], [0, 5, 0, false, ['2027-02-06']]);
console.log('official factory event: ok');
