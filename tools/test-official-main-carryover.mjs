// Main account carry-over into the official save: characters and skins (union), level n → power n, trophies added, once.
import assert from 'node:assert/strict';
import { CARRY_CAPS, carryMainAccount, lastMainAccount } from '../src/official/main-carryover.js';
import { normalizeOfficial } from '../src/official/progression.js';

const store = data => ({ getItem: key => key in data ? data[key] : null });
const save = () => ({ ownedCharacters: ['red', 'green', 'blue'], ownedSkins: ['s1'], characterTrophies: { red: 10 }, coins: 3000, credits: 1500, official: normalizeOfficial({ power: { red: 4 } }) });
const opts = { characters: ['red', 'green', 'blue', 'pink', 'crimson'], skins: ['s1', 's2', 's3'] };
const main = { id: 'me', ownedCharacters: ['red', 'pink', 'nope'], ownedSkins: ['s2', 'unknown', 's1'], charLevels: { red: 3, pink: 6, crimson: 9, nope: 5 },
  charTrophies: { red: 120, pink: 40, nope: 999 }, coins: 99999, credits: 5000 };

const s = save();
const r = carryMainAccount(s, main, opts);
assert.deepEqual(r.characters, ['pink']);
assert.deepEqual(s.ownedCharacters, ['red', 'green', 'blue', 'pink']);
assert.deepEqual(s.ownedSkins, ['s1', 's2'], 'known skins only, union');
assert.equal(s.official.power.red, 4, 'power never lowered (main level 3 < power 4)');
assert.equal(s.official.power.pink, 6, 'level 6 → power 6');
assert.equal(s.official.power.crimson, 6, 'levels clamp to 1–6');
assert.equal(s.characterTrophies.red, 130); assert.equal(s.characterTrophies.pink, 40); assert.equal(r.trophies, 160);
assert.equal(s.coins, 3000 + 25000, 'coins over the cap: only 25,000'); assert.equal(s.credits, 1500 + 5000, 'credits under the cap: all');
assert.equal(r.coins, 25000); assert.equal(r.credits, 5000);
assert.equal(carryMainAccount(s, main, opts), null, 'once per account');
assert.deepEqual(normalizeOfficial(JSON.parse(JSON.stringify(s.official))).mainCarryover, ['me'], 'the mark survives saving');
assert.equal(s.coins, 28000, 'no second carry of coins');
assert.equal(carryMainAccount(save(), null, opts), null);
assert.deepEqual(CARRY_CAPS, { coins: 25000, credits: 10000 });
for (const [coins, credits, want] of [[24999, 9999, [24999, 9999]], [25000, 10000, [25000, 10000]], [25001, 10001, [25000, 10000]], [0, -5, [0, 0]]]) {
  const t = save(), got = carryMainAccount(t, { id: 'c', coins, credits }, opts);
  assert.deepEqual([got.coins, got.credits], want, `caps for ${coins}/${credits}`);
  assert.deepEqual([t.coins, t.credits], [3000 + want[0], 1500 + want[1]]);
}

// Which account: the session's active id, then the saved last account, else the only one.
const registry = { a: { id: 'a' }, b: { id: 'b', x: 1 } };
assert.equal(lastMainAccount(store({ skullCreekAccounts: JSON.stringify(registry) }), store({ skullCreekActiveAccountId: 'b' })).id, 'b');
assert.equal(lastMainAccount(store({ skullCreekAccounts: JSON.stringify(registry), skullCreekAccount: JSON.stringify({ id: 'b' }) }), store({})).x, 1, 'registry copy of the last account');
assert.equal(lastMainAccount(store({ skullCreekAccounts: JSON.stringify(registry) }), store({})), null, 'several accounts and no last one: none');
assert.equal(lastMainAccount(store({ skullCreekAccounts: JSON.stringify({ a: { id: 'a' } }) }), null).id, 'a');
console.log('PASS official main carry-over: characters, skins, level → power, trophies, once per account.');
