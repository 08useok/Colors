import { BETA_CHAMPIONS, migrateBetaChampions } from '../src/config/beta-champions-rules.js';
import { createChampionsStore } from './champions-match-store.js';

// Keep the deployed state and ticket keys so active matches and prior results survive a deployment.
export const { get: getBetaChampions, start: startBetaChampions, finish: finishBetaChampions } = createChampionsStore({
  rules: BETA_CHAMPIONS,
  stateKey: 'champions:' + BETA_CHAMPIONS.id,
  ticketPrefix: 'champions-ticket:',
  prepareState: migrateBetaChampions,
  opensMessage: '생존전은 11월 2일 오후 6시(KST)에 시작합니다.',
  closedMessage: '베타 챔피언스가 끝났습니다.',
});
