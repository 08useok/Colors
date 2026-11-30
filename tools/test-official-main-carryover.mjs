// Main account carry-over into the official save: characters and skins (union), level n → power n, trophies added, once.
import assert from 'node:assert/strict';
import { carryMainAccount, lastMainAccount } from '../src/official/main-carryover.js';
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
assert.equal(s.coins, 3000); assert.equal(s.credits, 1500, 'coins and credits are not carried');
assert.equal(carryMainAccount(s, main, opts), null, 'once per account');
assert.deepEqual(normalizeOfficial(JSON.parse(JSON.stringify(s.official))).mainCarryover, ['me'], 'the mark survives saving');
assert.equal(carryMainAccount(save(), null, opts), null);

// Which account: the session's active id, then the saved last account, else the only one.
const registry = { a: { id: 'a' }, b: { id: 'b', x: 1 } };
assert.equal(lastMainAccount(store({ skullCreekAccounts: JSON.stringify(registry) }), store({ skullCreekActiveAccountId: 'b' })).id, 'b');
assert.equal(lastMainAccount(store({ skullCreekAccounts: JSON.stringify(registry), skullCreekAccount: JSON.stringify({ id: 'b' }) }), store({})).x, 1, 'registry copy of the last account');
assert.equal(lastMainAccount(store({ skullCreekAccounts: JSON.stringify(registry) }), store({})), null, 'several accounts and no last one: none');
assert.equal(lastMainAccount(store({ skullCreekAccounts: JSON.stringify({ a: { id: 'a' } }) }), null).id, 'a');
console.log('PASS official main carry-over: characters, skins, level → power, trophies, once per account.');
