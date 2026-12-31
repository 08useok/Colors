// 정식 시즌 1-3-2 event 「듀오 링 개막전」 (3.2–3.15 KST): each Duo Ring match gives stamps, and stamps open five rewards.
// It runs beside the factory event, so it stays small (about a quarter of the factory's rewards). Pure functions over the
// saved `official.duoOpening` block. The test page follows the dates; the public page waits for DUO_OPENING_PUBLIC,
// which must stay false until the Duo Ring mode itself is public. See specs/official-season-1.md (듀오 링 개막전).

export const DUO_OPENING_ID = 'official1-3-2-duo-opening-2027';
export const DUO_OPENING_PUBLIC = false;
export const DUO_OPENING_START = Date.parse('2027-03-02T00:00:00+09:00');
export const DUO_OPENING_END = Date.parse('2027-03-16T00:00:00+09:00');
export const DUO_SEGMENT = Object.freeze({ name: '정식 시즌 1-3-2', label: 'SEASON 1-3-2' });

export const DUO_REWARDS = Object.freeze([
  { stamps: 5, coins: 1000 },
  { stamps: 10, credits: 300 },
  { stamps: 15, coins: 3000 },
  { stamps: 20, credits: 700 },
  { stamps: 30, coins: 7000, gems: 30 },
].map(Object.freeze));
export const STAMPS_MAX = DUO_REWARDS.at(-1).stamps;

export const duoOpeningOn = ({ test = false } = {}) => test || DUO_OPENING_PUBLIC;
export const duoOpeningPhase = (now = Date.now()) => now < DUO_OPENING_START ? 'before' : now >= DUO_OPENING_END ? 'ended' : 'open';
export const duoOpeningActive = (now = Date.now(), options = {}) => duoOpeningOn(options) && duoOpeningPhase(now) === 'open';
// Stamps per Duo Ring match: win 2, loss or draw 1, abandoning 0.
export const stampsForMatch = ({ won = false, abandoned = false } = {}) => abandoned ? 0 : won ? 2 : 1;

export function normalizeDuoOpening(saved = {}) {
  const s = saved?.id === DUO_OPENING_ID ? saved : {};
  const stamps = Math.min(STAMPS_MAX, Math.max(0, Math.floor(Number(s.stamps) || 0)));
  return { id: DUO_OPENING_ID, stamps,
    claimed: DUO_REWARDS.map(r => r.stamps).filter(at => at <= stamps && Array.isArray(s.claimed) && s.claimed.includes(at)) };
}

// Counts a finished match and returns the stamps added; only Duo Ring matches during the event count.
export function recordDuoOpeningMatch(official, { won = false, abandoned = false, mode = null } = {}, now = Date.now(), options = {}) {
  if (mode !== 'duo' || !duoOpeningActive(now, options)) return 0;
  const event = official.duoOpening, before = event.stamps;
  event.stamps = Math.min(STAMPS_MAX, before + stampsForMatch({ won, abandoned }));
  return event.stamps - before;
}

// Rewards already reached can still be claimed after the event ends.
export function claimDuoReward(state, stamps) {
  const event = state.official.duoOpening, reward = DUO_REWARDS.find(r => r.stamps === stamps);
  if (!reward) return { ok: false, reason: 'unknown' };
  if (event.claimed.includes(stamps)) return { ok: false, reason: 'claimed' };
  if (event.stamps < stamps) return { ok: false, reason: 'locked' };
  event.claimed.push(stamps);
  state.coins = (state.coins || 0) + (reward.coins || 0);
  state.credits = (state.credits || 0) + (reward.credits || 0);
  state.official.gems += reward.gems || 0;
  return { ok: true, reward };
}

export const duoOpeningReady = (event, options = {}) => duoOpeningOn(options) && DUO_REWARDS.some(r => event.stamps >= r.stamps && !event.claimed.includes(r.stamps));
// The lobby button shows during the event, and afterwards only while a reward is left to claim.
export const duoOpeningVisible = (event, now = Date.now(), options = {}) => duoOpeningActive(now, options) || duoOpeningReady(event, options);
