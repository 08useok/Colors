// Durable Object storage for the main game's Champions (separate key and tickets from the beta event).
import { MAIN_CHAMPIONS as R } from '../src/config/main-champions.js';

import { createChampionsStore } from './champions-match-store.js';
// One-time fixes to the live state, applied once and remembered in state.fixes.
// crystal-r1: the 11.17 first cut eliminated Crystal by roster order while Knockout had no games yet.
export function applyMainChampionsFixes(state) {
  state.fixes ??= [];
  if (!state.fixes.includes('crystal-r1')) {
    const i = state.eliminations.findIndex(e => e.character === 'crystal' && e.phase === 'survival' && e.round === 1);
    if (i >= 0 && state.phase === 'survival') {
      const { mode } = state.eliminations[i];
      state.eliminations.splice(i, 1);
      if (!state.groups[mode].includes('crystal')) state.groups[mode].push('crystal');
    }
    state.fixes.push('crystal-r1');
  }
  return state;
}
export const { get: getMainChampions, start: startMainChampions, finish: finishMainChampions } = createChampionsStore({
  rules: R,
  stateKey: 'main-champions:' + R.id,
  ticketPrefix: 'main-champions-ticket:',
  prepareState: applyMainChampionsFixes,
  opensMessage: '메인 챔피언스는 11월 16일 오후 6시 10분(KST)에 시작합니다.',
  closedMessage: '메인 챔피언스가 끝났습니다.',
});
