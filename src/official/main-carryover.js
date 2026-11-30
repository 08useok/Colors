// Main account carry-over into Official Season 1 (decided 11.30): from 12.1 the main site runs the official code, and
// the main account saved in this browser brings its progress into the official save once. The main save is left as is.
// Carried: owned characters and skins (union), character level 1–6 → power (level n = power n, never lowered),
// per-character trophies (added), and coins/credits added up to a cap (the rest is not carried). Wins/losses have no
// matching official field and are not carried. See specs/official-season-1.md (메인 계정 이월).
import { mainAccounts } from './champions-carryover.js?v=1';

const parse = (storage, key) => { try { return JSON.parse(storage.getItem(key) || 'null'); } catch { return null; } };
// The account to carry: the one main.js last used (session id, then the saved last account), else the only one.
export function lastMainAccount(storage, session) {
  const registry = parse(storage, 'skullCreekAccounts');
  const activeId = session?.getItem?.('skullCreekActiveAccountId');
  if (activeId && registry?.[activeId]) return registry[activeId];
  const last = parse(storage, 'skullCreekAccount');
  if (last && typeof last === 'object' && last.id) return registry?.[last.id] ?? last;
  const all = mainAccounts(storage).filter(a => a.id);
  return all.length === 1 ? all[0] : null;
}

// Coins up to one character's power 1 → 11 (22,375) rounded up; credits up to 10,000 (decided 11.30).
export const CARRY_CAPS = Object.freeze({ coins: 25000, credits: 10000 });
const level = v => Math.max(1, Math.min(6, Math.floor(Number(v) || 1)));
const count = v => Math.max(0, Math.floor(Number(v) || 0));
// state: the official save (betaState). characters: playable ids; skins: known skin ids. Returns a summary or null.
export function carryMainAccount(state, account, { characters, skins }) {
  if (!account?.id || typeof account.id !== 'string') return null;
  const official = state.official;
  if (official.mainCarryover.includes(account.id)) return null;
  const valid = new Set(characters), knownSkin = new Set(skins);
  const owned = (Array.isArray(account.ownedCharacters) ? account.ownedCharacters : []).filter(id => valid.has(id));
  const newCharacters = owned.filter(id => !state.ownedCharacters.includes(id));
  state.ownedCharacters = [...state.ownedCharacters, ...newCharacters];
  const newSkins = (Array.isArray(account.ownedSkins) ? account.ownedSkins : []).filter(id => knownSkin.has(id) && !state.ownedSkins.includes(id));
  state.ownedSkins = [...state.ownedSkins, ...newSkins];
  const powers = {};
  for (const [id, lv] of Object.entries(account.charLevels || {})) {
    if (!valid.has(id) || level(lv) <= (official.power[id] || 1)) continue;
    official.power[id] = powers[id] = level(lv);
  }
  let trophies = 0;
  state.characterTrophies ??= {};
  for (const [id, t] of Object.entries(account.charTrophies || {})) {
    if (!valid.has(id) || !count(t)) continue;
    state.characterTrophies[id] = count(state.characterTrophies[id]) + count(t); trophies += count(t);
  }
  const coins = Math.min(CARRY_CAPS.coins, count(account.coins)), credits = Math.min(CARRY_CAPS.credits, count(account.credits));
  state.coins = count(state.coins) + coins; state.credits = count(state.credits) + credits;
  official.mainCarryover.push(account.id);
  return { account: account.id, characters: newCharacters, skins: newSkins, powers, trophies, coins, credits };
}
