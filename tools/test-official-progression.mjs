// Official Season 1 progression: power, gems, battle pass, ranked.
import assert from 'node:assert/strict';
import * as P from '../src/official/progression.js';
import { season9Definitions } from './simulate-beta9-team-modes.mjs';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';

const fresh = () => ({ coins: 10000, credits: 0, ownedCharacters: ['red', 'blue'], official: P.normalizeOfficial({}) });

{ // Win star: 12 official grades (11 고귀, 12 영광), 250 … 30,000 coins.
  assert.equal(P.STAR_REWARD_TIERS.length, 12);
  assert.deepEqual(P.STAR_REWARD_TIERS.slice(-2).map(t => t.name), ['고귀', '영광']);
  assert.equal(P.STAR_REWARD_TIERS[0].coins, 250); assert.equal(P.STAR_REWARD_TIERS.at(-1).coins, 30000);
  assert(P.STAR_REWARD_TIERS.every((t, i, a) => i === 0 || (t.coins > a[i - 1].coins && t.credits > a[i - 1].credits)));
}
{ // Power: +2% per level, 11 = +20%; costs 100 … 7,500 (22,375 total); gadget at 7, transform at 11.
  assert.equal(P.powerMultiplier(1), 1);
  assert(Math.abs(P.powerMultiplier(11) - 1.2) < 1e-12);
  assert.equal(P.POWER_UPGRADE_COSTS[0], 100); assert.equal(P.POWER_UPGRADE_COSTS.at(-1), 7500);
  assert.equal(P.POWER_UPGRADE_COSTS.reduce((a, b) => a + b), 22375);
  const s = fresh(); s.coins = 30000;
  assert.equal(P.powerOf(s.official, 'red'), 1);
  for (let p = 1; p < 7; p++) assert.equal(P.upgradePower(s, 'red').ok, true);
  assert.equal(P.powerOf(s.official, 'red'), 7);
  assert(!P.gadgetUnlocked(s.official, 'red') && !P.transformUnlocked(s.official, 'red'));
  while (P.upgradePower(s, 'red').ok);
  assert.equal(P.powerOf(s.official, 'red'), 11);
  assert(P.transformUnlocked(s.official, 'red'));
  assert.equal(s.coins, 30000 - 22375);
  assert.equal(P.upgradePower(s, 'red').reason, 'max');
  s.coins = 5; assert.equal(P.upgradePower(s, 'blue').reason, 'coins');
}
{ // Black · White: 30 wins from 12/1 → Black (once); 900 credits each from 12/8; buying Black first ends the challenge.
  const s = fresh(); s.credits = 2000;
  const nov30 = Date.parse('2026-11-30T23:00:00+09:00'), dec1 = P.BLACK_WHITE_CHALLENGE_START, dec8 = P.BLACK_WHITE_SALE_AT;
  assert.deepEqual(s.official.blackWhite, { wins: 0, claimed: null, bought: [] });
  assert.equal(P.recordBlackWhiteWin(s.official, { won: true }, nov30), false);
  assert.equal(P.recordBlackWhiteWin(s.official, { won: false }, dec1), false);
  assert.equal(P.recordBlackWhiteWin(s.official, { won: true, abandoned: true }, dec1), false);
  assert.equal(P.claimBlackWhite(s).reason, 'locked');
  for (let i = 0; i < 35; i++) P.recordBlackWhiteWin(s.official, { won: true }, dec1 + i);
  assert.equal(s.official.blackWhite.wins, 30);
  assert.equal(P.buyBlackWhite(s, 'white', dec8 - 1).reason, 'locked');
  assert.deepEqual(P.claimBlackWhite(s), { ok: true });
  assert(s.ownedCharacters.includes('black') && !s.ownedCharacters.includes('white'));
  assert.equal(P.claimBlackWhite(s).reason, 'claimed');
  assert.equal(P.buyBlackWhite(s, 'black', dec8).reason, 'owned');
  assert.deepEqual(P.buyBlackWhite(s, 'white', dec8), { ok: true, cost: 900 });
  assert.equal(s.credits, 1100);
  assert.deepEqual(P.blackWhiteAcquired(s.official).sort(), ['black', 'white']);
  assert.deepEqual(P.normalizeOfficial(JSON.parse(JSON.stringify(s.official))).blackWhite, { wins: 30, claimed: 'black', bought: ['white'] });
  assert.equal(P.normalizeOfficial({ blackWhite: { claimed: 'white' } }).blackWhite.claimed, null);
  const b = fresh(); b.credits = 900;
  assert.deepEqual(P.buyBlackWhite(b, 'black', dec8), { ok: true, cost: 900 });
  assert.equal(P.recordBlackWhiteWin(b.official, { won: true }, dec8), false);
  b.official.blackWhite.wins = 30; assert.equal(P.blackWhiteChallengeReady(b.official), false);
  assert.equal(P.claimBlackWhite(b).reason, 'owned');
  assert.equal(b.ownedCharacters.filter(id => id === 'black').length, 1);
  const t = fresh(); t.credits = 100; assert.equal(P.buyBlackWhite(t, 'black', dec8).reason, 'credits');
}
{ // Gadget rollout: Crimson/Black/White open; 17 others in 6 stages, two weeks apart; locked = no buy/use; refund once.
  assert.deepEqual(P.GADGET_ROLLOUT.map(s => s.characters.length), [3, 3, 3, 3, 3, 2]);
  assert.equal(new Set(P.GADGET_ROLLOUT.flatMap(s => s.characters).concat(P.GADGET_OPEN_FROM_START)).size, 28);
  assert(P.gadgetReleased('maroon', P.SEASON_START), 'Maroon launches with its gadget');
  assert.equal(P.GADGET_ROLLOUT[0].at, P.SEASON_START);
  assert(P.GADGET_ROLLOUT.every((s, i) => i === 0 || s.at - P.GADGET_ROLLOUT[i - 1].at === 14 * 86400e3));
  assert(P.GADGET_ROLLOUT.at(-1).at < P.SEASON_END);
  const d1215 = Date.parse('2026-12-15T00:00:00+09:00');
  assert(!P.gadgetReleased('salmon', d1215 - 1) && P.gadgetReleased('salmon', d1215));
  assert(P.gadgetReleased('red', P.SEASON_START) && !P.gadgetReleased('blue', P.SEASON_START));
  assert(P.gadgetReleased('black', 0) && P.gadgetReleased('white', 0) && P.gadgetReleased('crimson', 0));
  assert(P.gadgetReleased('maroon', 0), 'characters on neither list are open');
  assert(P.gadgetReleased('blue', P.SEASON_START, true), 'test page opens everything');
  assert.equal(P.nextGadgetStage(P.SEASON_START).stage, '1-2'); assert.equal(P.nextGadgetStage(P.GADGET_ROLLOUT.at(-1).at), null);
  const s = fresh(); s.official.power.salmon = 7; s.official.power.red = 7; s.official.power.gold = 7;
  assert.deepEqual(P.buyGadget(s, 'salmon', d1215 - 1), { ok: false, reason: 'unreleased', stage: P.gadgetStage('salmon') });
  assert.equal(P.buyGadget(s, 'salmon', d1215 - 1, true).ok, true); // bought on the test page (same rules otherwise)
  assert(!P.gadgetUnlocked(s.official, 'salmon', d1215 - 1) && P.gadgetUnlocked(s.official, 'salmon', d1215 - 1, true));
  assert(P.gadgetUnlocked(s.official, 'salmon', d1215), 'opens by the clock alone');
  s.official.gadgets.push('red', 'gold'); s.official.gadgetsLegacy = ['gold'];
  const coins = s.coins;
  assert.deepEqual(P.applyGadgetRollout(s, d1215 - 1), { refunded: ['salmon'], locked: ['gold'], coins: 1000 });
  assert.equal(s.coins, coins + 1000); assert.deepEqual(s.official.gadgets, ['red']);
  assert.deepEqual(P.applyGadgetRollout(s, d1215 - 1), { refunded: [], locked: [], coins: 0 });
  s.official.gadgets.push('salmon'); // e.g. the clock moved
  assert.deepEqual(P.applyGadgetRollout(s, d1215 - 1), { refunded: [], locked: ['salmon'], coins: 0 }, 'refund once per character');
  s.official.gadgets.push('salmon'); assert.deepEqual(P.applyGadgetRollout(s, d1215).refunded, []); assert(s.official.gadgets.includes('salmon'));
  const back = P.normalizeOfficial(JSON.parse(JSON.stringify(s.official)));
  assert.deepEqual(back.gadgetRefunds.map(r => [r.id, r.coins]), [['salmon', 1000]]); assert.deepEqual(back.gadgetsLegacy, ['gold']);
  assert.deepEqual(P.normalizeOfficial({ power: { gold: 9, red: 3 } }).gadgetsLegacy, ['gold']);
  assert.deepEqual(P.normalizeOfficial({ power: { gold: 9 }, gadgets: ['gold'] }).gadgetsLegacy, []);
}
// New characters on the public page: credits from their release (00:00 KST), no challenge, gadget opens with them.
for (const [id, at, price] of [['maroon', '2026-12-29', 900], ['brown', '2027-02-02', 900], ['tan', '2027-02-23', 1900], ['hacienda', '2027-02-23', 1900], ['beige', '2027-03-16', 1900], ['cream', '2027-03-16', 1900], ['clover', '2027-04-06', 1900], ['olive', '2027-04-06', 1900]]) {
  const release = Date.parse(`${at}T00:00:00+09:00`), s = fresh(); s.credits = price + 100;
  assert.equal(P.NEW_CHARACTERS[id].at, release); assert(P.GADGET_OPEN_FROM_START.includes(id));
  assert.equal(P.newCharacterReleased(id, release - 1), false); assert.equal(P.newCharacterReleased(id, release), true);
  assert.deepEqual(P.buyNewCharacter(s, id, release - 1), { ok: false, reason: 'locked' }); assert.equal(s.credits, price + 100);
  assert.deepEqual(P.buyNewCharacter(s, id, release), { ok: true, cost: price });
  assert.equal(s.credits, 100); assert(s.ownedCharacters.includes(id));
  assert.equal(P.buyNewCharacter(s, id, release).reason, 'owned');
  assert.deepEqual(P.normalizeOfficial(JSON.parse(JSON.stringify(s.official))).charactersBought, [id]);
  const t = fresh(); t.credits = 899; assert.equal(P.buyNewCharacter(t, id, release).reason, 'credits');
}
assert.equal(P.newCharacterReleased('indigo', 4e12), false, 'a character without a release entry is never sold');
assert.equal(P.buyNewCharacter(fresh(), 'indigo').reason, 'locked');
{ // Character Road: fixed order, credits, already-owned characters are skipped; 10,000 credits for all 15.
  assert.equal(P.CHARACTER_ROAD.reduce((a, s) => a + s.price, 0), 10000);
  const s = fresh(); s.ownedCharacters = ['red', 'green', 'blue', 'cyan']; s.credits = 500;
  assert.equal(P.roadNext(s).id, 'orange');
  assert.equal(P.buyRoadCharacter(s, 'yellow').reason, 'locked');
  assert.equal(P.buyRoadCharacter(s, 'cyan').reason, 'owned');
  assert.deepEqual(P.buyRoadCharacter(s, 'orange'), { ok: true, cost: 200 });
  assert.equal(P.roadNext(s).id, 'yellow');
  assert.equal(P.buyRoadCharacter(s, 'yellow').ok, true);
  assert.equal(P.roadNext(s).id, 'purple');
  assert.equal(P.buyRoadCharacter(s, 'purple').reason, 'credits');
  assert.equal(s.credits, 100);
  s.ownedCharacters = P.CHARACTER_ROAD.map(step => step.id); assert.equal(P.roadNext(s), null);
}
{ // Gadget: bought for 1,000 coins from power 7, once; saves from before 11.27 keep gadgets of power-7+ characters.
  const s = fresh();
  assert.equal(P.buyGadget(s, 'red', P.SEASON_START).reason, 'power');
  s.official.power.red = 7;
  assert(!P.gadgetUnlocked(s.official, 'red'));
  assert.deepEqual(P.buyGadget(s, 'red', P.SEASON_START), { ok: true, cost: 1000 });
  assert.equal(s.coins, 9000); assert(P.gadgetUnlocked(s.official, 'red', P.SEASON_START));
  assert.equal(P.buyGadget(s, 'red', P.SEASON_START).reason, 'owned');
  s.coins = 999; s.official.power.blue = 9; assert.equal(P.buyGadget(s, 'blue', P.SEASON_START, true).reason, 'coins');
  assert.deepEqual(P.normalizeOfficial({ power: { red: 7, blue: 6, pink: 11 } }).gadgets, ['red', 'pink']);
  assert.deepEqual(P.normalizeOfficial({ power: { red: 7 }, gadgets: [] }).gadgets, []);
  assert.deepEqual(P.normalizeOfficial(JSON.parse(JSON.stringify(s.official))).gadgets, ['red']);
}
{ // Gems: 5 a day once per local day; exchanges; shop packages are display-only data.
  const s = fresh(), day = new Date(2026, 10, 8, 10).getTime();
  assert.equal(P.claimDailyGems(s.official, day), 5);
  assert.equal(P.claimDailyGems(s.official, day + 3600e3), 0, 'same day');
  assert.equal(P.claimDailyGems(s.official, day + 86400e3), 5, 'next day');
  assert.equal(s.official.gems, 10);
  assert.equal(P.exchangeGems(s, 'coins-small').reason, 'gems');
  s.official.gems = 30; const coins = s.coins;
  assert.equal(P.exchangeGems(s, 'coins-small').ok, true);
  assert.equal(s.coins, coins + 300); assert.equal(s.official.gems, 0);
  assert.deepEqual([...P.GEM_PACKAGES], [30, 80, 170, 360, 950]);
}
{ // Battle pass: 50 tiers, 100 XP each; free 50 gems/season; premium 169 gems, tier 30 900 credits, 2 skins.
  assert.equal(P.PASS_REWARDS.length, 50);
  assert.equal(P.PASS_REWARDS.reduce((sum, r) => sum + (r.free.gems || 0), 0), 50);
  assert.deepEqual(P.PASS_REWARDS[29].premium, { credits: 900 });
  assert(P.PASS_REWARDS.every(r => !r.premium.character && !r.free.character));
  assert.equal(P.PASS_REWARDS.filter(r => r.premium.skin).length, 2);
  const s = fresh();
  assert.equal(P.passXpForMatch({ won: true }), 40); assert.equal(P.passXpForMatch({ abandoned: true }), 0);
  assert.equal(P.claimPassReward(s, 1, 'free').reason, 'locked');
  P.addPassXp(s.official, 250);
  assert.equal(P.passTier(s.official), 2);
  const coins = s.coins;
  assert.equal(P.claimPassReward(s, 1, 'free').ok, true);
  assert.equal(s.coins, coins + P.PASS_REWARDS[0].free.coins);
  assert.equal(P.claimPassReward(s, 1, 'free').reason, 'claimed');
  assert.equal(P.claimPassReward(s, 1, 'premium').reason, 'premium');
  assert.equal(P.buyPremiumPass(s.official).reason, 'gems');
  s.official.gems = 200;
  assert.equal(P.buyPremiumPass(s.official).ok, true); assert.equal(s.official.gems, 31);
  assert.equal(P.claimPassReward(s, 1, 'premium').ok, true);
  P.addPassXp(s.official, 1e9);
  assert.equal(P.passTier(s.official), 50); assert.equal(P.passBonusEarned(s.official), 20);
  const credits = s.credits;
  assert.equal(P.claimPassReward(s, 30, 'premium').ok, true);
  assert.equal(s.credits, credits + 900); assert.deepEqual(s.official.pendingRewards, []);
  assert.equal(P.claimPassReward(s, 15, 'premium').ok, true);
  assert.equal(P.claimPassReward(s, 45, 'premium').ok, true);
  assert.deepEqual(s.ownedSkins, ['official1_red_santa', 'official1_green_elf']);
  assert.equal(P.claimPassReward(s, 15, 'premium').reason, 'claimed');
  assert.deepEqual(s.official.pendingRewards, []);
  const oldSave = { ownedSkins: ['alpha_red'], official: P.normalizeOfficial({
    pass: { premium: true, claimed: { premium: [45] } },
    pendingRewards: ['black-or-white', 'official1-premium-skin-1', 'official1-premium-skin-1', 'future-reward'],
  }) };
  P.migrateOfficialPassSkins(oldSave);
  P.migrateOfficialPassSkins(oldSave);
  assert.deepEqual(oldSave.ownedSkins.sort(), ['alpha_red', 'official1_green_elf', 'official1_red_santa']);
  assert.deepEqual(oldSave.official.pendingRewards, ['future-reward']);
}
{ // Ranked: power-11 owned characters only; +25 / -15, never below 0; ranks; season reset.
  const s = fresh();
  assert.equal(P.rankedEligible(s, 'red'), false);
  s.official.power.red = 11;
  assert.equal(P.rankedEligible(s, 'red'), true);
  s.official.power.green = 11;
  assert.equal(P.rankedEligible(s, 'green'), false, 'must own the character');
  assert.equal(P.recordRanked(s.official, { won: false }).delta, 0, 'floor at 0');
  for (let i = 0; i < 12; i++) P.recordRanked(s.official, { won: true });
  assert.equal(s.official.ranked.points, 300);
  assert.equal(P.rankOf(300).id, 'silver');
  assert.equal(P.recordRanked(s.official, { won: false }).delta, -15);
  assert.equal(P.rankOf(0).id, 'bronze'); assert.equal(P.rankOf(5000).id, 'master');
  const old = P.normalizeOfficial({ ranked: { season: P.RANKED_SEASON - 1, points: 900 } });
  assert.equal(old.ranked.points, 0, 'new season resets rank');
  assert.equal(P.normalizeOfficial({ ranked: { season: P.RANKED_SEASON, points: 900 } }).ranked.points, 900);
}
{ // Save block survives garbage.
  const o = P.normalizeOfficial({ power: { red: 99, blue: -3 }, gems: -5, pass: { xp: 1e12, claimed: { free: [0, 1, 1, 51] } } });
  assert.equal(o.power.red, 11); assert.equal(o.power.blue, 1); assert.equal(o.gems, 0);
  assert.equal(o.pass.xp, 15000); assert.deepEqual(o.pass.bonusClaimed, { free: 0, premium: 0 }); assert.deepEqual(o.pass.claimed.free, [1]);
}
{ // Engine: a power-11 fighter has 20% more health and deals 20% more damage; others unchanged.
  const defs = season9Definitions();
  const w = createBeta6Combat(defs, { bounds: 19.4 });
  const strong = w.add('red', { automatic: false, team: 'a', x: 0, z: 0, powerMultiplier: P.powerMultiplier(11) });
  const plain = w.add('red', { automatic: false, team: 'b', x: 3, z: 0 });
  assert(Math.abs(strong.hp - defs.red.maxHealth * 1.2) < 1e-6 && Math.abs(strong.d.maxHealth - defs.red.maxHealth * 1.2) < 1e-6);
  assert.equal(plain.hp, defs.red.maxHealth); assert.equal(defs.red.maxHealth, plain.d.maxHealth, 'shared table untouched');
  assert(Math.abs(w.hit(strong, plain, 1000) - 1200) < 1e-6);
  assert(Math.abs(w.hit(plain, strong, 1000) - 1000) < 1e-6);
}
// Beta Champions winner: Crimson's gadget is free from power 1 during Official Season 1, then bought at power 7.
{
  const o = P.normalizeOfficial({}), inSeason = Date.parse('2026-12-05T12:00:00+09:00'), after = P.SEASON_END;
  assert.equal(P.SEASON_END, Date.parse('2027-06-01T00:00:00+09:00'));
  assert.equal((P.SEASON_END - P.SEASON_START) / 86400e3, 182); // 26 weeks
  assert.equal(P.EARLY_GADGET.until, P.SEASON_END);
  assert(P.gadgetEarly('crimson', Date.parse('2027-05-31T23:59:00+09:00')));
  assert.equal(P.EARLY_GADGET.character, 'crimson');
  assert.equal(P.gadgetUnlocked(o, 'crimson', inSeason), true, 'power 1, not bought: usable in season 1');
  assert.equal(P.gadgetOwned(o, 'crimson', inSeason), true);
  assert.equal(P.gadgetUnlocked(o, 'red', inSeason), false, 'other characters unchanged');
  assert.equal(P.gadgetUnlocked(o, 'crimson', after), false, 'after season 1: back to power 7 + purchase');
  assert.equal(P.gadgetOwned(o, 'crimson', after), false);
}
{ // After tier 50: 10 gems per 500 XP, doubled by the premium pass, at most 20 times; a save keeps what was claimed.
  let o = P.normalizeOfficial({ pass: { xp: 5000 } });
  P.addPassXp(o, 499); assert.equal(P.claimPassBonus(o), 0);
  P.addPassXp(o, 1); assert.equal(P.claimPassBonus(o), 10); assert.equal(P.claimPassBonus(o), 0);
  o = P.normalizeOfficial(JSON.parse(JSON.stringify(o))); assert.equal(P.claimPassBonus(o), 0);
  o.pass.premium = true; assert.equal(P.claimPassBonus(o), 10, 'premium share of an earlier bonus');
  P.addPassXp(o, 1e9); assert.equal(P.claimPassBonus(o), 380); assert.equal(o.gems, 400);
  P.addPassXp(o, 1e9); assert.equal(P.claimPassBonus(o), 0);
  assert.deepEqual(P.normalizeOfficial({ pass: { xp: 5600, bonusClaimed: { free: 99, premium: -1 } } }).pass.bonusClaimed, { free: 1, premium: 0 });
}
console.log('PASS official progression: power 1-11 (+2%/level, gadget 7, transform 11), gems, battle pass 50 tiers, ranked.');
