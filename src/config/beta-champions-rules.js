import { championsCutAt, createChampionsRules } from './champions-rules.js?v=2';

const day = 86400000;
const fastCut = Date.parse('2026-11-27T18:10:00+09:00');
const roundDurationAt = due => due >= fastCut ? day : 3 * day;
const betaRules = createChampionsRules({
  id: 'beta9-final-2026',
  start: Date.parse('2026-11-02T18:00:00+09:00'),
  roundMs: 3 * day,
  swapRound: 3,
  finalSize: 10,
  finalCut: 2,
  tournamentSize: 4,
  groups: [
    { id: 'gemGrab', name: '젬 그랩', characters: ['red', 'green', 'blue', 'orange', 'pink', 'gold', 'mint', 'lavender', 'salmon'] },
    { id: 'knockout', name: 'KNOCKOUT', characters: ['purple', 'ivory', 'raspberry', 'yellow', 'cyan', 'crimson', 'chartreuse', 'azure', 'crystal'] },
  ],
  cutWithoutNewResults: true,
  reverseRosterTies: true,
  roundDurationAt,
  // The winner's existing Official gadget is usable from power 1 by everyone during Official Season 1 (official/progression.js EARLY_GADGET).
  rewardFor: character => ({ character, type: 'gadget', status: 'earlyUnlock', season: 'official1' }),
});

export function migrateBetaChampions(state) {
  state.fixes ??= [];
  if (!state.fixes.includes('fast-finish-1127')) {
    if (state.phase === 'final' && state.nextEliminationAt > fastCut) state.nextEliminationAt = fastCut;
    state.fixes.push('fast-finish-1127');
  }
  if (state.reward?.type === 'newAbility' || state.reward?.status === 'awaitingGadgetDesign') {
    state.reward = { ...state.reward, type: 'gadget', status: 'earlyUnlock', season: 'official1' };
  }
  return state;
}

export const BETA_CHAMPIONS = {
  ...betaRules,
  snapshot(state, now) {
    const snapshot = betaRules.snapshot(state, now);
    const { finalSize, finalCut, tournamentSize } = snapshot.format;
    return {
      ...snapshot,
      roundDays: roundDurationAt(championsCutAt(state.nextEliminationAt) - 1) / day,
      format: { finalSize, finalCut, tournamentSize },
    };
  },
};
