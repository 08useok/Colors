// Main Champions crown carry-over into the official save (Purple, every main account that played an event match).
import assert from 'node:assert/strict';
import { MAIN_CHAMPIONS_CROWN, MAIN_CHAMPIONS_ID, grantMainChampionsCrown, mainAccounts } from '../src/official/champions-carryover.js';
import { MAIN_CHAMPIONS, mainChampionsCrownSkin } from '../src/config/main-champions.js';

assert.equal(MAIN_CHAMPIONS_ID, MAIN_CHAMPIONS.id, 'same event id as the main game');
assert.equal(MAIN_CHAMPIONS_CROWN.id, mainChampionsCrownSkin('purple'), 'same skin id as the main game');
const storage = data => ({ getItem: key => key in data ? data[key] : null });
const fresh = () => ({ ownedSkins: [] });

let s = fresh();
assert.equal(grantMainChampionsCrown(s, storage({})), false, 'no main account: nothing');
assert.equal(grantMainChampionsCrown(s, storage({ skullCreekAccount: JSON.stringify({ id: 'a', ownedSkins: [] }) })), false, 'did not take part');
assert.deepEqual(s.ownedSkins, []);

s = fresh();
const registry = { a: { id: 'a' }, b: { id: 'b', mainChampionsParticipated: MAIN_CHAMPIONS.id } };
assert.equal(mainAccounts(storage({ skullCreekAccounts: JSON.stringify(registry) })).length, 2);
assert.equal(grantMainChampionsCrown(s, storage({ skullCreekAccounts: JSON.stringify(registry) })), true, 'a participant in the registry');
assert.deepEqual(s.ownedSkins, [MAIN_CHAMPIONS_CROWN.id]);
assert.equal(grantMainChampionsCrown(s, storage({ skullCreekAccounts: JSON.stringify(registry) })), false, 'only once');

s = fresh();
assert.equal(grantMainChampionsCrown(s, storage({ skullCreekAccount: JSON.stringify({ ownedSkins: [MAIN_CHAMPIONS_CROWN.id] }) })), true, 'crown already granted on the main page');
assert.equal(grantMainChampionsCrown(fresh(), storage({ skullCreekAccounts: '{broken' })), false, 'broken saves are ignored');
console.log('PASS official Champions crown: Purple crown carried over once for main Champions participants.');
