// Main Champions (Season 8) carry-over into Official Season 1: the event ended 11.30 with Purple as champion, and every
// main account that played an event match gets Purple's "챔피언스 왕관". The main game granted it on its own page; from
// 12.1 the main site runs the official code, so the official save picks it up from the main accounts in this browser.
export const MAIN_CHAMPIONS_ID = 'main-s8-champions-2026';   // config/main-champions.js MAIN_CHAMPIONS.id
export const MAIN_CHAMPIONS_CROWN = Object.freeze({
  id: 'crown_main_champions_purple', name: '챔피언스 왕관', nameEn: 'Champions Crown', character: 'purple',
  season: 'mainChampions', rarity: 'legendary', cost: 0,
  desc: '메인 시즌 8 챔피언스 우승 기념 왕관', descEn: 'Crown for the Main Season 8 Champions winner',
});

const parse = (storage, key) => { try { return JSON.parse(storage.getItem(key) || 'null'); } catch { return null; } };
// Main accounts saved in this browser (the registry and the last active account), as main.js stores them.
export function mainAccounts(storage) {
  const registry = parse(storage, 'skullCreekAccounts'), last = parse(storage, 'skullCreekAccount');
  const list = registry && typeof registry === 'object' && !Array.isArray(registry) ? Object.values(registry) : [];
  if (last && typeof last === 'object') list.push(last);
  return list.filter(a => a && typeof a === 'object');
}
export const tookPartInMainChampions = account =>
  account.mainChampionsParticipated === MAIN_CHAMPIONS_ID || (Array.isArray(account.ownedSkins) && account.ownedSkins.includes(MAIN_CHAMPIONS_CROWN.id));

// Adds the crown to the official save once; returns true when it was newly granted.
export function grantMainChampionsCrown(state, storage) {
  if (state.ownedSkins.includes(MAIN_CHAMPIONS_CROWN.id)) return false;
  if (!mainAccounts(storage).some(tookPartInMainChampions)) return false;
  state.ownedSkins.push(MAIN_CHAMPIONS_CROWN.id);
  return true;
}
