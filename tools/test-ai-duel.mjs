// AI 대결 단계·보상·대응법과 별 보상 가젯.
import assert from 'node:assert/strict';
import { AI_DUEL_STAGES, aiDuelOpen, aiDuelRewardText, clearAiDuelStage, freeDuel, markAiBeaten, normalizeAiDuel, rollStarGadget, starGadgetPool, STAR_GADGET_CHANCE } from '../src/official/ai-duel.js';
import { STAR_REWARD_TIERS, normalizeOfficial } from '../src/official/progression.js';
import { LEARNED_BRAINS } from '../src/config/learned-brains.js';
import { CHARACTER_TIPS, STAGE_TIPS, aiDuelTips } from '../src/config/ai-duel-tips.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
assert.deepEqual(AI_DUEL_STAGES.map(s => s.drops), [1, 10, 25, 50, 0]); assert.equal(AI_DUEL_STAGES[4].top, 1);
assert.equal(aiDuelRewardText(AI_DUEL_STAGES[4]), '최상위 등급 「영광」 별 보상 1개');
for (const s of AI_DUEL_STAGES) assert(LEARNED_BRAINS[s.brain], s.brain);
const save = () => ({ coins: 0, credits: 0, ownedCharacters: ['red', 'green', 'gold'], daily: {}, official: normalizeOfficial({}) });
{ // 순서대로만 열리고 보상은 한 번
  const state = save(); assert(aiDuelOpen(state, 1)); assert(!aiDuelOpen(state, 2)); assert.equal(clearAiDuelStage(state, 2), null);
  for (let i = 1; i <= 5; i++) { assert(clearAiDuelStage(state, i)); assert.equal(clearAiDuelStage(state, i), null); }
  assert.equal(state.daily.pendingRewards, 86); assert.equal(state.daily.topRewards, 1); assert(!aiDuelOpen(state, 6));
  assert.equal(normalizeOfficial(JSON.parse(JSON.stringify(state.official))).aiDuel.cleared, 5); assert.equal(normalizeAiDuel({ cleared: 99 }).cleared, 5); assert.equal(normalizeAiDuel(null).cleared, 0);
}
{ // 가젯: 확률표, 가진 캐릭터의 없는 가젯만, 공개된 것만
  assert.equal(STAR_GADGET_CHANCE.length, STAR_REWARD_TIERS.length); assert.equal(STAR_GADGET_CHANCE.at(-1), 1); assert(STAR_GADGET_CHANCE.every((v, i, a) => !i || v >= a[i - 1]));
  const state = save(), ids = ['red', 'green', 'gold', 'blue'], at = Date.parse('2026-12-29T12:00:00+09:00');
  assert.deepEqual(starGadgetPool(state, ids, at), ['red', 'green']); assert.deepEqual(starGadgetPool(state, ids, at, true), ['red', 'green', 'gold']);
  assert.equal(rollStarGadget(state, 0, ids, { now: at, random: () => .5 }), null);
  const got = [0, 0, 0].map(() => rollStarGadget(state, 11, ids, { now: at, allOpen: true, random: () => .3 })); assert.equal(new Set(got).size, 3);
  assert.equal(rollStarGadget(state, 11, ids, { now: at, allOpen: true, random: () => .3 }), null); assert.equal(state.official.gadgets.length, 3);
}
{ // 대응법: 모든 캐릭터에 레드·그린 상대가 하나씩
  const ids = [...Object.keys(season9CycleConfig()), 'black', 'white'];
  assert.deepEqual(Object.keys(CHARACTER_TIPS).sort(), ids.sort()); assert.equal(STAGE_TIPS.length, AI_DUEL_STAGES.length);
  for (const id of ids) for (const stage of AI_DUEL_STAGES) { const tips = aiDuelTips(id, stage); assert.equal(tips.length, 5); assert(tips.every(t => typeof t === 'string' && t.length > 10), id); assert.equal(CHARACTER_TIPS[id][stage.character], tips[0]); }
}
{ // 상대 고르기: 모든 캐릭터가 저마다의 두뇌를 갖고, 보상과 단계는 건드리지 않으며, 이긴 상대는 저장된다
  const ids = [...Object.keys(season9CycleConfig()), 'black', 'white'].filter(id => !['clover', 'olive'].includes(id)); assert.equal(ids.length, 26); // 클로버·올리브는 아직 배우지 않았다
  for (const id of ids) { const info = freeDuel(id), brain = LEARNED_BRAINS[info.brain]; assert(brain, id); assert.equal(brain.w.length, LEARNED_BRAINS['red-2'].w.length, id); assert(brain.w.every(Number.isFinite), id); assert.equal(info.character, id); assert.equal(info.health, 1); assert.equal(info.stage, 0); assert.deepEqual(aiDuelTips('red', info).filter(t => t === undefined), []); }
  assert.equal(new Set(ids.map(id => LEARNED_BRAINS[`${id}-2`].w.join())).size, 26, '두뇌가 겹치지 않는다');
  const state = save(), before = JSON.stringify([state.daily, state.coins, state.official.aiDuel.cleared]);
  assert(markAiBeaten(state, 'pink')); assert(!markAiBeaten(state, 'pink')); assert(markAiBeaten(state, 'tan')); assert.equal(JSON.stringify([state.daily, state.coins, state.official.aiDuel.cleared]), before);
  assert.deepEqual(normalizeOfficial(JSON.parse(JSON.stringify(state.official))).aiDuel.beaten, ['pink', 'tan']);
  assert.deepEqual(normalizeAiDuel({ beaten: ['pink', 'pink', 3, '<b>', null] }).beaten, ['pink']); assert.deepEqual(normalizeAiDuel({ cleared: 2 }).beaten, []); assert.deepEqual(normalizeOfficial({ aiDuel: { cleared: 2 } }).aiDuel.beaten, []);
}
{ // 두뇌 파일을 부르는 곳의 버전이 모두 같아야 옛 두뇌가 남지 않는다.
  const src = (await import('node:fs')).readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8');
  assert.equal(new Set(src.match(/learned-brains\.js\?v=\d+/g)).size, 1);
}
console.log('ai duel passed');
