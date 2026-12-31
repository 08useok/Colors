// AI 대결 단계와 보상, 별 보상에서 나오는 가젯. 저장: official.aiDuel = { cleared, map, beaten } , daily.topRewards.
import { STAR_REWARD_TIERS, gadgetOwned, gadgetReleased } from './progression.js?v=29';
// brain은 config/learned-brains.js의 이름. drops는 별 보상 개수, top은 최상위 등급(영광) 확정 별 1개. health는 AI의 체력 배율.
export const AI_DUEL_STAGES = Object.freeze([
  { character: 'red', brain: 'red-1', health: 1, drops: 1 },
  { character: 'green', brain: 'green-1', health: 1, drops: 10 },
  { character: 'red', brain: 'red-2', health: 1, drops: 25 },
  { character: 'green', brain: 'green-2', health: 1, drops: 50 },
  { character: 'blue', brain: 'blue-2', health: 1.5, drops: 0, top: 1 },
].map((stage, i) => Object.freeze({ stage: i + 1, top: 0, ...stage })));
const normalizeBeaten = list => [...new Set((Array.isArray(list) ? list : []).filter(id => typeof id === 'string' && /^[a-z]{1,20}$/.test(id)))].slice(0, 60);
export const normalizeAiDuel = saved => ({ cleared: Math.min(AI_DUEL_STAGES.length, Math.max(0, Math.floor(Number(saved?.cleared)) || 0)), map: ['open', 'walls', 'water', 'grass'].includes(saved?.map) ? saved.map : 'open', beaten: normalizeBeaten(saved?.beaten) });
export const aiDuelRewardText = s => s.top ? `최상위 등급 「${STAR_REWARD_TIERS.at(-1).name}」 별 보상 ${s.top}개` : `별 보상 ${s.drops}개`;
export const aiDuelOpen = (state, stage) => stage >= 1 && stage <= AI_DUEL_STAGES.length && stage <= state.official.aiDuel.cleared + 1;
// 처음 깬 단계만 보상을 준다. 받은 것이 없으면 null.
export function clearAiDuelStage(state, stage) {
  if (stage !== state.official.aiDuel.cleared + 1) return null;
  const s = AI_DUEL_STAGES[stage - 1]; if (!s) return null;
  state.official.aiDuel.cleared = stage;
  state.daily.pendingRewards = (state.daily.pendingRewards || 0) + s.drops;
  state.daily.topRewards = (state.daily.topRewards || 0) + s.top;
  return s;
}
// 「상대 고르기」: 단계와 상관없이 고른 캐릭터의 AI와 연습한다. 보상은 없고 이긴 상대만 표시한다.
export const freeDuel = id => ({ stage: 0, character: id, brain: `${id}-2`, health: 1, drops: 0, top: 0 });
export function markAiBeaten(state, id) { const list = state.official.aiDuel.beaten; if (list.includes(id)) return false; list.push(id); return true; }
// 별 보상의 코인·크레딧에 덤으로 가젯이 나올 확률(등급 순서대로 12개).
export const STAR_GADGET_CHANCE = Object.freeze([.02, .02, .03, .05, .05, .1, .1, .2, .2, .5, .5, 1]);
// 나올 수 있는 가젯: 공개됐고, 캐릭터가 있고, 아직 가젯이 없는 것.
export const starGadgetPool = (state, gadgetIds, now = Date.now(), allOpen = false) => gadgetIds.filter(id =>
  state.ownedCharacters.includes(id) && gadgetReleased(id, now, allOpen) && !gadgetOwned(state.official, id, now));
export function rollStarGadget(state, tierIndex, gadgetIds, { now = Date.now(), allOpen = false, random = Math.random } = {}) {
  if (random() >= (STAR_GADGET_CHANCE[tierIndex] ?? 0)) return null;
  const pool = starGadgetPool(state, gadgetIds, now, allOpen);
  if (!pool.length) return null;
  const id = pool[Math.floor(random() * pool.length)];
  state.official.gadgets.push(id);
  return id;
}
