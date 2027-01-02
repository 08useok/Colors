// Official Season 1 progression: power 1–11, gems, battle pass and ranked mode.
// Pure functions over the saved `official` block so they can be tested without the page.
// See specs/official-season-1.md (배틀 시스템 · 배틀 패스 · 보석 · 파워 업그레이드 비용).
import { normalizeFactory } from './factory-event.js?v=1';
import { normalizeDuoOpening } from './duo-opening.js?v=1';
import { normalizeSpring } from './spring-event.js?v=2';
import { SEASON_SKIN_MODELS } from '../config/season-skin-models.js?v=12';

// ── Leftover Christmas gift rewards ──────────────────────────────────────
// 크리스마스 이벤트(2026-12-01 ~ 12-31)는 끝났다. 모은 선물로 이미 열린 보상만 1-3이 시작하기 전까지 받을 수 있다.
export const GIFT_CLAIM_END = Date.parse('2027-01-31T00:00:00+09:00');
export const GIFT_REWARDS = [
  { gifts: 5, coins: 1000 },
  { gifts: 15, credits: 300 },
  { gifts: 30, gems: 10 },
  { gifts: 50, coins: 2500 },
  { gifts: 75, credits: 600 },
  { gifts: 100, gems: 15 },
  { gifts: 125, coins: 5000 },
  { gifts: 150, credits: 1200 },
  { gifts: 175, gems: 15 },
  { gifts: 200, coins: 10000, gems: 30 },
];
const CHRISTMAS_ID = 'official1-christmas-2026';
function normalizeChristmas(saved) {
  const old = saved?.id === CHRISTMAS_ID ? saved : {};
  const claimed = Array.isArray(old.trackClaimed) ? old.trackClaimed.map(Number) : [];
  return {
    id: CHRISTMAS_ID,
    gifts: Math.min(200, Math.max(0, Math.floor(Number(old.gifts) || 0))),
    trackClaimed: GIFT_REWARDS.map(r => r.gifts).filter(gifts => claimed.includes(gifts)),
  };
}
// Rewards the player unlocked but has not taken yet; none after the deadline.
export function leftoverGiftRewards(official, now = Date.now()) {
  if (now >= GIFT_CLAIM_END) return [];
  const { gifts, trackClaimed } = official.christmas;
  return GIFT_REWARDS.filter(r => gifts >= r.gifts && !trackClaimed.includes(r.gifts));
}
export function claimLeftoverGift(state, gifts, now = Date.now()) {
  const reward = leftoverGiftRewards(state.official, now).find(r => r.gifts === gifts);
  if (!reward) return null;
  state.coins = (state.coins || 0) + (reward.coins || 0);
  state.credits = (state.credits || 0) + (reward.credits || 0);
  state.official.gems += reward.gems || 0;
  state.official.christmas.trackClaimed.push(gifts);
  return reward;
}

// ── Power 1–11 ──────────────────────────────────────────────────────────────
export const POWER_MAX = 11;
export const POWER_STEP = 0.02;          // +2% health and damage per power (power 11 = +20%)
export const GADGET_POWER = 7;           // gadget can be bought from power 7
export const GADGET_COST = 1000;         // coins to buy a character's gadget (once per character)
export const TRANSFORM_POWER = 11;       // transform unlocks at power 11
// Coins to go from power p to p + 1 (index p - 1). 1→2 costs 100, 10→11 costs 7,500; 22,375 in total.
export const POWER_UPGRADE_COSTS = Object.freeze([100, 225, 400, 650, 1000, 1500, 2250, 3250, 5500, 7500]);

const clampPower = p => Math.max(1, Math.min(POWER_MAX, Math.floor(Number(p) || 1)));
export const powerMultiplier = p => 1 + POWER_STEP * (clampPower(p) - 1);
export const powerOf = (official, id) => clampPower(official?.power?.[id]);
export const nextPowerCost = (official, id) => powerOf(official, id) >= POWER_MAX ? null : POWER_UPGRADE_COSTS[powerOf(official, id) - 1];
// Beta Champions winner reward (Crimson, decided 11.29): during Official Season 1 everyone who has Crimson uses its
// gadget from power 1 without buying it. After the season it is bought at power 7 like every other gadget.
// Official Season 1 runs 26 weeks (12.22 decision: eleven new characters by 05-18, season over before June):
// 2026-12-01 00:00 KST to 2027-06-01 00:00 KST (last day 05-31). Nothing ends the battle pass or ranked by date yet; ranked resets by RANKED_SEASON.
export const SEASON_START = Date.parse('2026-12-01T00:00:00+09:00');
export const SEASON_END = Date.parse('2027-06-01T00:00:00+09:00');
export const EARLY_GADGET = Object.freeze({ character: 'crimson', until: SEASON_END });
export const gadgetEarly = (id, now = Date.now()) => id === EARLY_GADGET.character && now < EARLY_GADGET.until;
export const gadgetOwned = (official, id, now = Date.now()) => !!official?.gadgets?.includes(id) || gadgetEarly(id, now);
// ── Gadget rollout (12.01) ──────────────────────────────────────────────────
// The public Official Season 1 opens gadgets by character rank: three every two weeks at 00:00 KST (the 6th has two).
// Players see the stages as 「1차 공개」 … 「6차 공개」 (12.10, so they do not read like season segments such as
// 정식 시즌 1-2); the stage ids '1-1' … '1-6' below are internal.
// Crimson (Champions reward), Black and White are open from the start. New characters launch with their gadget:
// add each one (e.g. Maroon) to GADGET_OPEN_FROM_START. Characters on neither list count as open.
// The test page (official.html) opens everything (`allOpen`). Opening is computed from the clock, not stored.
export const GADGET_OPEN_FROM_START = Object.freeze(['crimson', 'black', 'white', 'maroon', 'brown', 'tan', 'hacienda', 'beige', 'cream', 'clover', 'olive']);
export const GADGET_ROLLOUT = Object.freeze([
  ['1-1', '2026-12-01', ['pink', 'azure', 'red']],
  ['1-2', '2026-12-15', ['salmon', 'green', 'yellow']],
  ['1-3', '2026-12-29', ['cyan', 'orange', 'ivory']],
  ['1-4', '2027-01-12', ['chartreuse', 'purple', 'mint']],
  ['1-5', '2027-01-26', ['crystal', 'raspberry', 'lavender']],
  ['1-6', '2027-02-09', ['gold', 'blue']],
].map(([stage, day, characters]) => Object.freeze({ stage, at: Date.parse(`${day}T00:00:00+09:00`), characters: Object.freeze(characters) })));
export const gadgetStage = id => GADGET_ROLLOUT.find(s => s.characters.includes(id)) ?? null;
export const gadgetReleased = (id, now = Date.now(), allOpen = false) => allOpen || GADGET_OPEN_FROM_START.includes(id) || now >= (gadgetStage(id)?.at ?? -Infinity);
export const nextGadgetStage = (now = Date.now()) => GADGET_ROLLOUT.find(s => s.at > now) ?? null;
export const gadgetUnlocked = (official, id, now = Date.now(), allOpen = false) => gadgetReleased(id, now, allOpen)
  && (gadgetEarly(id, now) || (powerOf(official, id) >= GADGET_POWER && gadgetOwned(official, id, now)));
export const transformUnlocked = (official, id) => powerOf(official, id) >= TRANSFORM_POWER;

// state: the whole save (coins live on it); returns { ok, cost?, power?, reason? }.
export function upgradePower(state, id) {
  const official = state.official;
  const cost = nextPowerCost(official, id);
  if (cost == null) return { ok: false, reason: 'max' };
  if ((state.coins || 0) < cost) return { ok: false, reason: 'coins', cost };
  state.coins -= cost;
  official.power[id] = powerOf(official, id) + 1;
  return { ok: true, cost, power: official.power[id] };
}

// Gadget purchase: power 7 or higher, not owned yet, 1,000 coins. Returns { ok, cost?, reason? }.
// reason 'unreleased' also returns the gadget's rollout `stage`.
export function buyGadget(state, id, now = Date.now(), allOpen = false) {
  const official = state.official;
  if (gadgetOwned(official, id, now)) return { ok: false, reason: 'owned' };
  if (!gadgetReleased(id, now, allOpen)) return { ok: false, reason: 'unreleased', stage: gadgetStage(id) };
  if (powerOf(official, id) < GADGET_POWER) return { ok: false, reason: 'power' };
  if ((state.coins || 0) < GADGET_COST) return { ok: false, reason: 'coins', cost: GADGET_COST };
  state.coins -= GADGET_COST;
  official.gadgets.push(id);
  return { ok: true, cost: GADGET_COST };
}
// Public page, on load: gadgets owned for characters whose stage has not opened are taken back. A bought gadget is
// refunded 1,000 coins once per character (logged in official.gadgetRefunds); gadgets the 11.27 migration granted free
// (official.gadgetsLegacy) and repeats are taken back without a refund. Returns { refunded, locked, coins }.
export function applyGadgetRollout(state, now = Date.now()) {
  const official = state.official, refunded = [], locked = [];
  for (const id of [...official.gadgets]) {
    if (gadgetReleased(id, now)) continue;
    official.gadgets = official.gadgets.filter(g => g !== id);
    if (official.gadgetsLegacy.includes(id) || official.gadgetRefunds.some(r => r.id === id)) { locked.push(id); continue; }
    state.coins = (state.coins || 0) + GADGET_COST;
    official.gadgetRefunds.push({ id, coins: GADGET_COST, at: now });
    refunded.push(id);
  }
  return { refunded, locked, coins: refunded.length * GADGET_COST };
}
// Gadgets became a purchase on 11.27. Saves from before (no `gadgets` list) keep the gadget of every character
// already at power 7; after that the list only grows by buying.
function normalizeGadgets(saved) {
  const owned = Array.isArray(saved.gadgets) ? saved.gadgets.filter(id => typeof id === 'string')
    : Object.entries(saved.power || {}).filter(([, p]) => clampPower(p) >= GADGET_POWER).map(([id]) => id);
  return [...new Set(owned)];
}
// The gadgets that migration granted free (kept so the 12.01 rollout locks them without a refund).
const normalizeGadgetsLegacy = saved => Array.isArray(saved.gadgets)
  ? [...new Set(Array.isArray(saved.gadgetsLegacy) ? saved.gadgetsLegacy.filter(id => typeof id === 'string') : [])] : normalizeGadgets(saved);
const normalizeGadgetRefunds = list => (Array.isArray(list) ? list : []).filter(r => typeof r?.id === 'string')
  .map(r => ({ id: r.id, coins: Math.max(0, Math.floor(Number(r.coins) || 0)), at: Math.max(0, Math.floor(Number(r.at) || 0)) }));

// ── Character Road (11.27) ──────────────────────────────────────────────────
// Official characters are bought only here, in this order, with credits: buying a step opens the next one.
// Prices keep the old character prices (희귀 200, 영웅 900); characters already owned are skipped.
export const CHARACTER_ROAD = Object.freeze([
  ['red', 0], ['green', 0], ['blue', 0],
  ['orange', 200], ['yellow', 200], ['cyan', 200], ['purple', 200], ['pink', 200],
  ['crimson', 900], ['gold', 900], ['ivory', 900],
  ['chartreuse', 900], ['mint', 900], ['azure', 900], ['crystal', 900], ['lavender', 900], ['salmon', 900], ['raspberry', 900],
].map(([id, price]) => Object.freeze({ id, price })));
export const roadNext = state => CHARACTER_ROAD.find(step => !state.ownedCharacters?.includes(step.id)) ?? null;
// Returns { ok, cost?, reason? } with reason 'owned' | 'done' | 'locked' | 'credits'.
export function buyRoadCharacter(state, id) {
  if (state.ownedCharacters.includes(id)) return { ok: false, reason: 'owned' };
  const next = roadNext(state);
  if (!next) return { ok: false, reason: 'done' };
  if (next.id !== id) return { ok: false, reason: 'locked' };
  if ((state.credits || 0) < next.price) return { ok: false, reason: 'credits', cost: next.price };
  state.credits -= next.price;
  state.ownedCharacters.push(id);
  return { ok: true, cost: next.price };
}

// ── Black · White (public Official Season 1, 11.30) ───────────────────────────
// Not owned at launch. Black: the 30-win challenge from 12/1 00:00 KST, or 900 credits from 12/8 00:00 KST.
// White: 900 credits from 12/8 only. Buying Black first ends the challenge without a second copy.
// The test page (official.html) still gives both for free.
export const BLACK_WHITE = Object.freeze(['black', 'white']);
export const BLACK_WHITE_PRICE = 900;
export const BLACK_WHITE_CHALLENGE_WINS = 30;
export const BLACK_WHITE_CHALLENGE_REWARD = 'black';
export const BLACK_WHITE_CHALLENGE_START = Date.parse('2026-12-01T00:00:00+09:00');
export const BLACK_WHITE_SALE_AT = Date.parse('2026-12-08T00:00:00+09:00');
function normalizeBlackWhite(saved = {}) {
  return {
    wins: Math.min(BLACK_WHITE_CHALLENGE_WINS, Math.max(0, Math.floor(Number(saved.wins) || 0))),
    claimed: saved.claimed === BLACK_WHITE_CHALLENGE_REWARD ? saved.claimed : null,
    bought: [...new Set(Array.isArray(saved.bought) ? saved.bought.filter(id => BLACK_WHITE.includes(id)) : [])],
  };
}
// Characters of the two that this save really earned (challenge pick or purchase).
export const blackWhiteAcquired = official => [...new Set([official?.blackWhite?.claimed, ...(official?.blackWhite?.bought || [])].filter(Boolean))];
export const blackWhiteForSale = (now = Date.now()) => now >= BLACK_WHITE_SALE_AT;
// The challenge is over once Black was claimed or bought.
const challengeDone = bw => !!bw.claimed || bw.bought.includes(BLACK_WHITE_CHALLENGE_REWARD);
export const blackWhiteChallengeReady = official => !challengeDone(official.blackWhite) && official.blackWhite.wins >= BLACK_WHITE_CHALLENGE_WINS;
// One win, any mode, from 12/1; stops counting once the challenge is over. Returns true when it counted.
export function recordBlackWhiteWin(official, { won = false, abandoned = false } = {}, now = Date.now()) {
  const bw = official.blackWhite;
  if (!won || abandoned || now < BLACK_WHITE_CHALLENGE_START || challengeDone(bw) || bw.wins >= BLACK_WHITE_CHALLENGE_WINS) return false;
  bw.wins += 1;
  return true;
}
// 30-win reward (Black). Returns { ok, reason? } with reason 'claimed' | 'owned' | 'locked'.
export function claimBlackWhite(state) {
  const bw = state.official.blackWhite, id = BLACK_WHITE_CHALLENGE_REWARD;
  if (bw.claimed) return { ok: false, reason: 'claimed' };
  if (state.ownedCharacters.includes(id) || bw.bought.includes(id)) return { ok: false, reason: 'owned' };
  if (bw.wins < BLACK_WHITE_CHALLENGE_WINS) return { ok: false, reason: 'locked' };
  bw.claimed = id;
  state.ownedCharacters.push(id);
  return { ok: true };
}
// Returns { ok, cost?, reason? } with reason 'unknown' | 'owned' | 'locked' | 'credits'.
export function buyBlackWhite(state, id, now = Date.now()) {
  if (!BLACK_WHITE.includes(id)) return { ok: false, reason: 'unknown' };
  if (state.ownedCharacters.includes(id)) return { ok: false, reason: 'owned' };
  if (!blackWhiteForSale(now)) return { ok: false, reason: 'locked' };
  if ((state.credits || 0) < BLACK_WHITE_PRICE) return { ok: false, reason: 'credits', cost: BLACK_WHITE_PRICE };
  state.credits -= BLACK_WHITE_PRICE;
  state.official.blackWhite.bought.push(id);
  state.ownedCharacters.push(id);
  return { ok: true, cost: BLACK_WHITE_PRICE };
}

// ── New characters sold on the Character Road page (Maroon 12.10, Brown 12.24, Tan 12.28, Hacienda 12.29, Beige/Cream 01.02, Clover/Olive 01.02) ──
// Each opens on the public page at its release time (00:00 KST) for credits, without a challenge; its gadget opens
// with it (GADGET_OPEN_FROM_START). The test page (official.html) has them free. Add the next character here.
export const NEW_CHARACTERS = Object.freeze({
  maroon: Object.freeze({ at: Date.parse('2026-12-29T00:00:00+09:00'), price: 900, day: '12월 29일' }),
  brown: Object.freeze({ at: Date.parse('2027-02-02T00:00:00+09:00'), price: 900, day: '2월 2일' }),
  tan: Object.freeze({ at: Date.parse('2027-02-23T00:00:00+09:00'), price: 1900, day: '2월 23일' }),
  hacienda: Object.freeze({ at: Date.parse('2027-02-23T00:00:00+09:00'), price: 1900, day: '2월 23일' }),
  beige: Object.freeze({ at: Date.parse('2027-03-16T00:00:00+09:00'), price: 1900, day: '3월 16일' }),
  cream: Object.freeze({ at: Date.parse('2027-03-16T00:00:00+09:00'), price: 1900, day: '3월 16일' }),
  clover: Object.freeze({ at: Date.parse('2027-04-06T00:00:00+09:00'), price: 1900, day: '4월 6일' }),
  olive: Object.freeze({ at: Date.parse('2027-04-06T00:00:00+09:00'), price: 1900, day: '4월 6일' }),
});
export const newCharacterReleased = (id, now = Date.now()) => now >= (NEW_CHARACTERS[id]?.at ?? Infinity);
// Returns { ok, cost?, reason? } with reason 'owned' | 'locked' | 'credits'.
export function buyNewCharacter(state, id, now = Date.now()) {
  if (state.ownedCharacters.includes(id)) return { ok: false, reason: 'owned' };
  if (!newCharacterReleased(id, now)) return { ok: false, reason: 'locked' };
  const { price } = NEW_CHARACTERS[id];
  if ((state.credits || 0) < price) return { ok: false, reason: 'credits', cost: price };
  state.credits -= price;
  if (!state.official.charactersBought.includes(id)) state.official.charactersBought.push(id);
  state.ownedCharacters.push(id);
  return { ok: true, cost: price };
}

// ── Gems ────────────────────────────────────────────────────────────────────
export const DAILY_GEMS = 5;
export const GEM_PACKAGES = Object.freeze([30, 80, 170, 360, 950]); // shop display only — no real payment yet
export const GEM_EXCHANGES = Object.freeze([
  { id: 'coins-small', gems: 30, coins: 300 },
  { id: 'coins-large', gems: 80, coins: 900 },
  { id: 'credits-small', gems: 30, credits: 150 },
  { id: 'credits-large', gems: 80, credits: 450 },
]);
const localDay = now => { const d = new Date(now); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const dailyGemsReady = (official, now = Date.now()) => official.dailyGemDay !== localDay(now);
export function claimDailyGems(official, now = Date.now()) {
  if (!dailyGemsReady(official, now)) return 0;
  official.dailyGemDay = localDay(now); official.gems += DAILY_GEMS;
  return DAILY_GEMS;
}
// Shop skins cost coins; the ones with a gem price can be bought with gems instead.
export function buyShopSkin(state, skin, currency = 'coins') {
  if (state.ownedSkins.includes(skin.id)) return { ok: false, reason: 'owned' };
  if (currency === 'gems') {
    if (!skin.gems) return { ok: false, reason: 'currency' };
    if (state.official.gems < skin.gems) return { ok: false, reason: 'gems' };
    state.official.gems -= skin.gems;
  } else {
    if (state.coins < skin.cost) return { ok: false, reason: 'coins' };
    state.coins -= skin.cost;
  }
  state.ownedSkins.push(skin.id);
  return { ok: true };
}
export function exchangeGems(state, exchangeId) {
  const exchange = GEM_EXCHANGES.find(e => e.id === exchangeId);
  if (!exchange) return { ok: false, reason: 'unknown' };
  if (state.official.gems < exchange.gems) return { ok: false, reason: 'gems' };
  state.official.gems -= exchange.gems;
  state.coins = (state.coins || 0) + (exchange.coins || 0);
  state.credits = (state.credits || 0) + (exchange.credits || 0);
  return { ok: true, exchange };
}

// ── Win star reward ─────────────────────────────────────────────────────────
// Every win gives one star; opening it rolls a grade, then pays that grade's coins or credits (50/50).
// Official uses 12 grades (the beta's 10 plus 11 고귀 and 12 영광), about 2,080 coins per win on average (2,410 with "한 번에 사용"); tiers 1–10 match the beta.
export const STAR_REWARD_TIERS = Object.freeze([
  Object.freeze({ id: 'common', name: '일반', credits: 100, coins: 250 }),
  Object.freeze({ id: 'rare', name: '희귀', credits: 150, coins: 400 }),
  Object.freeze({ id: 'epic', name: '초희귀', credits: 250, coins: 700 }),
  Object.freeze({ id: 'mythic', name: '신화', credits: 400, coins: 1200 }),
  Object.freeze({ id: 'legendary', name: '전설', credits: 600, coins: 2000 }),
  Object.freeze({ id: 'unique', name: '유니크', credits: 900, coins: 3200 }),
  Object.freeze({ id: 'ultra', name: '울트라 전설', credits: 1400, coins: 5000 }),
  Object.freeze({ id: 'transcend', name: '초월', credits: 2100, coins: 8000 }),
  Object.freeze({ id: 'unknown', name: '???', credits: 3200, coins: 12000 }),
  Object.freeze({ id: 'absolute', name: '절대', credits: 5000, coins: 20000 }),
  Object.freeze({ id: 'exalted', name: '고귀', credits: 6000, coins: 25000 }),
  Object.freeze({ id: 'glorious', name: '영광', credits: 7500, coins: 30000 }),
]);
// Extra upgrade jump on top of the beta's 1–10 step weights, so a single jump can reach 영광 from 희귀.
export const STAR_EXTRA_JUMPS = Object.freeze([Object.freeze({ steps: 11, weight: 0.5 })]);

// ── Battle pass ─────────────────────────────────────────────────────────────
export const PASS_TIERS = 50;
export const PASS_XP_PER_TIER = 100;
export const PASS_PREMIUM_COST = 169;
// Match XP: a win is worth more, abandoning gives nothing.
export const passXpForMatch = ({ won = false, draw = false, abandoned = false } = {}) => abandoned ? 0 : won ? 40 : draw ? 25 : 20;

// Free track: mostly coins, credits every 5th tier, 10 gems on tiers 10/20/30/40/50 (50 per season).
// Premium track: more coins, season skins on 15 and 45, 900 credits on 30 (was a new character until 11.30).
function freeReward(tier) {
  if (tier % 10 === 0) return { gems: 10 };
  if (tier % 5 === 0) return { credits: 100 };
  return { coins: 40 + Math.floor(tier / 10) * 10 };
}
const PASS_SKIN_REWARDS = { 15: 'official1_red_santa', 45: 'official1_green_elf' };
const LEGACY_PASS_SKINS = { 'official1-premium-skin-1': 15, 'official1-premium-skin-2': 45 };

function premiumReward(tier) {
  if (tier === 30) return { credits: 900 };
  const skin = PASS_SKIN_REWARDS[tier];
  if (skin) return { skin, label: SEASON_SKIN_MODELS[skin].name };
  if (tier % 5 === 0) return { credits: 200 };
  return { coins: 80 + Math.floor(tier / 10) * 20 };
}
export const PASS_REWARDS = Object.freeze(Array.from({ length: PASS_TIERS }, (_, i) => Object.freeze({ tier: i + 1, free: freeReward(i + 1), premium: premiumReward(i + 1) })));
export const passTier = official => Math.min(PASS_TIERS, Math.floor((official.pass.xp || 0) / PASS_XP_PER_TIER));
// After tier 50 every 500 XP earns one bonus: 10 gems, and 10 more with the premium pass (20 per season).
export const PASS_BONUS = Object.freeze({ xp: 500, max: 20, gems: 10 });
const PASS_TIER_XP = PASS_TIERS * PASS_XP_PER_TIER, PASS_MAX_XP = PASS_TIER_XP + PASS_BONUS.max * PASS_BONUS.xp;
export const passBonusEarned = official => Math.max(0, Math.floor(((official.pass.xp || 0) - PASS_TIER_XP) / PASS_BONUS.xp));
// Premium bonuses earned before buying the pass stay claimable, like the tiers.
export function passBonusReady(official) {
  const earned = passBonusEarned(official), { free, premium } = official.pass.bonusClaimed;
  return { free: earned - free, premium: official.pass.premium ? earned - premium : 0 };
}
export function claimPassBonus(official) {
  const ready = passBonusReady(official), gems = (ready.free + ready.premium) * PASS_BONUS.gems;
  official.pass.bonusClaimed.free += ready.free; official.pass.bonusClaimed.premium += ready.premium;
  official.gems += gems;
  return gems;
}
export function addPassXp(official, xp) { official.pass.xp = Math.min(PASS_MAX_XP, (official.pass.xp || 0) + Math.max(0, xp)); return passTier(official); }
export function buyPremiumPass(official) {
  if (official.pass.premium) return { ok: false, reason: 'owned' };
  if (official.gems < PASS_PREMIUM_COST) return { ok: false, reason: 'gems' };
  official.gems -= PASS_PREMIUM_COST; official.pass.premium = true;
  return { ok: true };
}
function grantPassSkin(state, id) {
  state.ownedSkins ??= [];
  if (!state.ownedSkins.includes(id)) state.ownedSkins.push(id);
}

// Earlier saves recorded claims against placeholder IDs while the skin assets were pending.
export function migrateOfficialPassSkins(state) {
  const { pass, pendingRewards } = state.official;
  for (const tier of pass.claimed.premium) {
    if (PASS_SKIN_REWARDS[tier]) grantPassSkin(state, PASS_SKIN_REWARDS[tier]);
  }
  state.official.pendingRewards = pendingRewards.filter(id => {
    if (!Object.hasOwn(LEGACY_PASS_SKINS, id)) return true;
    grantPassSkin(state, PASS_SKIN_REWARDS[LEGACY_PASS_SKINS[id]]);
    return false;
  });
}

// Grants the reward and marks its tier claimed in the same save.
export function claimPassReward(state, tier, track) {
  const official = state.official, pass = official.pass;
  const entry = PASS_REWARDS[tier - 1];
  if (!entry || !['free', 'premium'].includes(track)) return { ok: false, reason: 'unknown' };
  if (tier > passTier(official)) return { ok: false, reason: 'locked' };
  if (track === 'premium' && !pass.premium) return { ok: false, reason: 'premium' };
  if (pass.claimed[track].includes(tier)) return { ok: false, reason: 'claimed' };
  const reward = entry[track];
  state.coins = (state.coins || 0) + (reward.coins || 0);
  state.credits = (state.credits || 0) + (reward.credits || 0);
  official.gems += reward.gems || 0;
  if (reward.skin) grantPassSkin(state, reward.skin);
  if (reward.character) official.pendingRewards.push(reward.character);
  pass.claimed[track].push(tier);
  return { ok: true, reward };
}

// ── Ranked (경쟁전) ─────────────────────────────────────────────────────────
export const RANKED_SEASON = 1;              // bump to reset everyone's rank for a new season
export const RANKED_MODES = Object.freeze(['gemGrab', 'knockout', 'hotZone']);
export const RANKS = Object.freeze([
  { id: 'bronze', name: '브론즈', min: 0 },
  { id: 'silver', name: '실버', min: 300 },
  { id: 'gold', name: '골드', min: 600 },
  { id: 'diamond', name: '다이아몬드', min: 1000 },
  { id: 'mythic', name: '신화', min: 1500 },
  { id: 'legendary', name: '전설', min: 2100 },
  { id: 'master', name: '마스터', min: 2800 },
]);
export const RANKED_WIN = 25, RANKED_LOSS = 15, RANKED_DRAW = 0;
export const rankOf = points => [...RANKS].reverse().find(r => points >= r.min);
export const rankedEligible = (state, id) => state.ownedCharacters?.includes(id) && powerOf(state.official, id) >= POWER_MAX;
// Losses never drop you below the floor of your current rank's tier start (Bronze 0).
export function recordRanked(official, { won = false, draw = false, abandoned = false } = {}) {
  const ranked = official.ranked;
  const before = ranked.points;
  const delta = abandoned ? -RANKED_LOSS : won ? RANKED_WIN : draw ? RANKED_DRAW : -RANKED_LOSS;
  ranked.points = Math.max(0, before + delta);
  ranked[won ? 'wins' : draw ? 'draws' : 'losses']++;
  ranked.best = Math.max(ranked.best, ranked.points);
  return { delta: ranked.points - before, rank: rankOf(ranked.points), promoted: rankOf(ranked.points).min > rankOf(before).min };
}

// ── Save block ──────────────────────────────────────────────────────────────
const n = v => Math.max(0, Math.floor(Number(v) || 0));
const tiers = list => [...new Set((Array.isArray(list) ? list : []).map(Number).filter(t => t >= 1 && t <= PASS_TIERS))];
export function normalizeOfficial(saved = {}) {
  const ranked = saved.ranked?.season === RANKED_SEASON ? saved.ranked : {};
  const passXp = Math.min(PASS_MAX_XP, n(saved.pass?.xp)), bonusEarned = passBonusEarned({ pass: { xp: passXp } });
  const bonus = track => Math.min(bonusEarned, n(saved.pass?.bonusClaimed?.[track]));
  return {
    power: Object.fromEntries(Object.entries(saved.power || {}).map(([id, p]) => [id, clampPower(p)])),
    gadgets: normalizeGadgets(saved),
    gadgetsLegacy: normalizeGadgetsLegacy(saved),
    gadgetRefunds: normalizeGadgetRefunds(saved.gadgetRefunds),
    gems: n(saved.gems),
    dailyGemDay: typeof saved.dailyGemDay === 'string' ? saved.dailyGemDay : null,
    pass: { xp: passXp, bonusClaimed: { free: bonus('free'), premium: bonus('premium') }, premium: saved.pass?.premium === true, claimed: { free: tiers(saved.pass?.claimed?.free), premium: tiers(saved.pass?.claimed?.premium) } },
    // 'black-or-white' was the tier-30 reward before 11.30; Black and White are now earned another way.
    pendingRewards: Array.isArray(saved.pendingRewards) ? saved.pendingRewards.filter(r => typeof r === 'string' && r !== 'black-or-white') : [],
    ranked: { season: RANKED_SEASON, points: n(ranked.points), best: n(ranked.best), wins: n(ranked.wins), losses: n(ranked.losses), draws: n(ranked.draws) },
    christmas: normalizeChristmas(saved.christmas),
    factory: normalizeFactory(saved.factory),
    duoOpening: normalizeDuoOpening(saved.duoOpening),
    spring: normalizeSpring(saved.spring),
    blackWhite: normalizeBlackWhite(saved.blackWhite),
    aiDuel: { cleared: Math.min(5, n(saved.aiDuel?.cleared)), map: ['open', 'walls', 'water', 'grass'].includes(saved.aiDuel?.map) ? saved.aiDuel.map : 'open', beaten: [...new Set((Array.isArray(saved.aiDuel?.beaten) ? saved.aiDuel.beaten : []).filter(id => typeof id === 'string' && /^[a-z]{1,20}$/.test(id)))].slice(0, 60) }, // AI 대결에서 깬 단계, 고른 맵, 「상대 고르기」에서 이긴 상대 (official/ai-duel.js)
    // Characters bought outside the Character Road (NEW_CHARACTERS).
    charactersBought: [...new Set((Array.isArray(saved.charactersBought) ? saved.charactersBought : []).filter(id => typeof id === 'string'))],
    // Main account ids already carried into this save (official/main-carryover.js), so each is carried once.
    mainCarryover: Array.isArray(saved.mainCarryover) ? [...new Set(saved.mainCarryover.filter(id => typeof id === 'string'))] : [],
  };
}
