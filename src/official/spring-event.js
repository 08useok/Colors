// Official Season 1-4 event 「장터 도장」 (3.16–4.26 KST): each shop has one errand a day, and doing it gives that shop's
// stamp. Filled rows of a shop's card open rewards. Olive's and Clover's stalls open on 4.6. Pure functions over the saved
// `official.spring` block. Numbers confirmed by the user on 2027-01-02, see specs/official-season-1-4-theme.md.
import { SEASON_1_4 } from './season-theme.js?v=10';

export const SPRING_ID = 'official1-4-spring-2027';
export const SPRING_START = SEASON_1_4.start;
export const SPRING_END = SEASON_1_4.end;
const DAY = 86400e3;

const rewards = (every, key, amounts) => Object.freeze(amounts.map((amount, i) => Object.freeze({ stamps: every * (i + 1), [key]: amount })));
export const SHOPS = Object.freeze([
  { id: 'craft', icon: '🧶', name: '공예품 가게', from: SPRING_START, errand: 'play', goal: 3, rewards: rewards(4, 'coins', [1000, 2000, 3000, 4000, 6000]) },
  { id: 'bakery', icon: '🥐', name: '빵집', from: SPRING_START, errand: 'win', goal: 1, rewards: rewards(4, 'credits', [300, 500, 700, 900, 1200]) },
  { id: 'food', icon: '🍳', name: '음식 노점', from: SEASON_1_4.secondOpen, errand: 'mode', goal: 1, rewards: rewards(2, 'coins', [1000, 1500, 2000, 2500, 3000]) },
  { id: 'luck', icon: '🍀', name: '뽑기 노점', from: SEASON_1_4.secondOpen, errand: 'fighters', goal: 2, rewards: rewards(2, 'gems', [10, 15, 20, 25, 30]) },
].map(Object.freeze));
export const cardSize = shop => shop.rewards.at(-1).stamps;
export const GRAND_PRIZE = Object.freeze({ coins: 10000, gems: 20 }); // every card full

// The food stall asks for one of the modes that got a spring map, in turn.
export const SPRING_MODES = Object.freeze(['gemGrab', 'hotZone', 'chopWood', 'knockout']);
export const springMode = (now = Date.now()) => SPRING_MODES[Math.max(0, Math.floor((now - SPRING_START) / DAY)) % SPRING_MODES.length];
export const springPhase = (now = Date.now()) => now < SPRING_START ? 'before' : now >= SPRING_END ? 'ended' : 'open';
export const shopOpen = (shop, now = Date.now()) => now >= shop.from;
const kstDay = now => new Date(now + 9 * 3600e3).toISOString().slice(0, 10);

const n = v => Math.max(0, Math.floor(Number(v) || 0));
const emptyToday = day => ({ day, play: 0, win: 0, mode: 0, fighters: [] });
const progressOf = (today, errand) => errand === 'fighters' ? today.fighters.length : today[errand];
export function normalizeSpring(saved = {}) {
  const s = saved?.id === SPRING_ID ? saved : {}, today = emptyToday(typeof s.today?.day === 'string' ? s.today.day : null);
  for (const { errand, goal } of SHOPS) {
    if (errand === 'fighters') today.fighters = [...new Set((Array.isArray(s.today?.fighters) ? s.today.fighters : []).filter(id => typeof id === 'string' && /^[a-z]{1,20}$/.test(id)))].slice(0, goal);
    else today[errand] = Math.min(goal, n(s.today?.[errand]));
  }
  const stamps = Object.fromEntries(SHOPS.map(shop => [shop.id, Math.min(cardSize(shop), n(s.stamps?.[shop.id]))]));
  const claimed = Object.fromEntries(SHOPS.map(shop => [shop.id, shop.rewards.map(r => r.stamps).filter(at => at <= stamps[shop.id] && Array.isArray(s.claimed?.[shop.id]) && s.claimed[shop.id].includes(at))]));
  const event = { id: SPRING_ID, stamps, claimed, today, grand: false };
  event.grand = s.grand === true && cardsFull(event);
  return event;
}
export const cardsFull = event => SHOPS.every(shop => event.stamps[shop.id] >= cardSize(shop));

// Today's errand of each shop; a saved block from another day counts as empty.
export function errandsToday(event, now = Date.now()) {
  const today = event.today.day === kstDay(now) ? event.today : emptyToday(null);
  return SHOPS.map(shop => { const progress = progressOf(today, shop.errand); return { shop, open: shopOpen(shop, now), mode: shop.errand === 'mode' ? springMode(now) : null, progress, done: progress >= shop.goal }; });
}

// Counts a finished match and returns the shops that stamped the card.
export function recordSpringMatch(official, { won = false, abandoned = false, mode = null, character = null } = {}, now = Date.now()) {
  if (abandoned || springPhase(now) !== 'open') return [];
  const event = official.spring, day = kstDay(now), stamped = [];
  if (event.today.day !== day) event.today = emptyToday(day);
  const counts = { play: true, win: won, mode: mode === springMode(now), fighters: typeof character === 'string' && !event.today.fighters.includes(character) };
  for (const shop of SHOPS) {
    if (!shopOpen(shop, now) || !counts[shop.errand] || progressOf(event.today, shop.errand) >= shop.goal) continue;
    if (shop.errand === 'fighters') event.today.fighters.push(character); else event.today[shop.errand]++;
    if (progressOf(event.today, shop.errand) < shop.goal || event.stamps[shop.id] >= cardSize(shop)) continue;
    event.stamps[shop.id]++; stamped.push(shop);
  }
  return stamped;
}

function grant(state, reward) {
  state.coins = (state.coins || 0) + (reward.coins || 0);
  state.credits = (state.credits || 0) + (reward.credits || 0);
  state.official.gems += reward.gems || 0;
}
// Rewards already reached can still be claimed after the event ends.
export function claimSpring(state, shopId, stamps) {
  const event = state.official.spring, shop = SHOPS.find(s => s.id === shopId), reward = shop?.rewards.find(r => r.stamps === stamps);
  if (!reward) return { ok: false, reason: 'unknown' };
  if (event.claimed[shopId].includes(stamps)) return { ok: false, reason: 'claimed' };
  if (event.stamps[shopId] < stamps) return { ok: false, reason: 'locked' };
  event.claimed[shopId].push(stamps); grant(state, reward);
  return { ok: true, reward };
}
export const grandReady = event => !event.grand && cardsFull(event);
export function claimGrand(state) {
  const event = state.official.spring;
  if (!grandReady(event)) return { ok: false, reason: event.grand ? 'claimed' : 'locked' };
  event.grand = true; grant(state, GRAND_PRIZE);
  return { ok: true, reward: GRAND_PRIZE };
}
export const nextSpringReward = (event, shop) => shop.rewards.find(r => !event.claimed[shop.id].includes(r.stamps)) ?? null;
export const springReady = event => grandReady(event) || SHOPS.some(shop => shop.rewards.some(r => event.stamps[shop.id] >= r.stamps && !event.claimed[shop.id].includes(r.stamps)));
// The lobby button shows during the event, and afterwards only while something is left to claim.
export const springVisible = (event, now = Date.now()) => springPhase(now) === 'open' || springPhase(now) === 'ended' && springReady(event);
