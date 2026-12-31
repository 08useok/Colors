// Official Season 1-3-2 event 「듀오 링 개막전」: window, test-page gate, stamps, rewards, save normalization.
import assert from 'node:assert/strict';
import * as D from '../src/official/duo-opening.js';
import { FACTORY_START, FACTORY_END, recordFactoryMatch } from '../src/official/factory-event.js';
import { normalizeOfficial } from '../src/official/progression.js';

const at = s => Date.parse(`${s}+09:00`), test = { test: true }, day = at('2027-03-05T12:00:00'), after = at('2027-03-16T00:00:00');
const fresh = () => ({ coins: 0, credits: 0, official: normalizeOfficial({}) });

// Dates, inside the factory event.
assert.deepEqual(['2027-03-01T23:59:59', '2027-03-02T00:00:00', '2027-03-15T23:59:59', '2027-03-16T00:00:00'].map(t => D.duoOpeningPhase(at(t))), ['before', 'open', 'open', 'ended']);
assert.ok(D.DUO_OPENING_START >= FACTORY_START && D.DUO_OPENING_END <= FACTORY_END);

// The public page stays off until its flag is turned on with the mode.
const s = fresh(), play = (r, now = day, options = test) => D.recordDuoOpeningMatch(s.official, { mode: 'duo', ...r }, now, options);
assert.equal(D.DUO_OPENING_PUBLIC, false);
assert.equal(D.duoOpeningActive(day), false);
assert.equal(play({ won: true }, day, {}), 0);
assert.equal(D.duoOpeningVisible(s.official.duoOpening, day), false);
assert.equal(D.duoOpeningVisible(s.official.duoOpening, day, test), true);

// Stamps: Duo Ring only, during the event only.
assert.equal(play({ won: true, mode: 'knockout' }), 0);
assert.equal(play({ won: true, abandoned: true }), 0);
assert.equal(play({ won: true }, at('2027-03-01T12:00:00')), 0);
assert.equal(play({ won: true }, after), 0);
assert.equal(play({ won: true }), 2);
assert.equal(play({}), 1);
assert.equal(D.claimDuoReward(s, 5).reason, 'locked');
assert.equal(D.duoOpeningReady(s.official.duoOpening, test), false);
assert.equal(play({ won: true }), 2);
assert.equal(D.duoOpeningReady(s.official.duoOpening, test), true);
assert.equal(D.duoOpeningVisible(s.official.duoOpening, after, test), true, 'an earned reward can be claimed after the event');
assert.equal(D.claimDuoReward(s, 5).ok, true);
assert.equal(s.coins, 1000);
assert.equal(D.claimDuoReward(s, 5).reason, 'claimed');
assert.equal(D.claimDuoReward(s, 7).reason, 'unknown');
assert.equal(D.duoOpeningVisible(s.official.duoOpening, after, test), false);

// Duo Ring matches still give factory parts.
assert.equal(recordFactoryMatch(s.official, { won: true, mode: 'duo' }, day).parts, 3 + 3);

// Everything: 15 wins fill the card, and the totals match the patch notes.
for (let i = 0; i < 20; i++) play({ won: true });
assert.equal(s.official.duoOpening.stamps, D.STAMPS_MAX);
for (const r of D.DUO_REWARDS.slice(1)) assert.equal(D.claimDuoReward(s, r.stamps).ok, true);
assert.deepEqual([s.coins, s.credits, s.official.gems], [11000, 1000, 30]);

// Saves survive a reload; broken or other events' data starts clean.
assert.deepEqual(normalizeOfficial(JSON.parse(JSON.stringify(s.official))).duoOpening, s.official.duoOpening);
assert.equal(D.normalizeDuoOpening({ id: 'other', stamps: 9 }).stamps, 0);
assert.deepEqual(D.normalizeDuoOpening({ id: D.DUO_OPENING_ID, stamps: 6, claimed: [5, 30, 'x'] }).claimed, [5]);
console.log('official duo opening: ok');
