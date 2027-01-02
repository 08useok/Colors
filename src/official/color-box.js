// 컬러 상자: 정식 시즌 1-4(2027-03-16 00:00 KST)부터 배틀 패스 50단계 추가 보상으로 보석 대신 준다.
// 상자마다 코인 30~500개와 추가 보상 하나. 저장은 패스의 bonusClaimed를 그대로 쓰므로, 안 받은 보석 차례는 상자가 된다.
import { passBonusReady } from './progression.js?v=33';
import { starGadgetPool } from './ai-duel.js?v=10';

export const COLOR_BOX_START = Date.parse('2027-03-16T00:00:00+09:00');
export const colorBoxOpen = (now = Date.now(), test = false) => test || now >= COLOR_BOX_START;
export const COLOR_BOX_COINS = Object.freeze({ min: 30, max: 500, step: 10 });
// chance는 % 단위이고 합은 100. fallback은 더 받을 것이 없을 때 대신 주는 보상.
export const COLOR_BOX_EXTRAS = Object.freeze([
  { kind: 'coins', chance: 40, coins: 1000 },
  { kind: 'credits', chance: 25, credits: 500 },
  { kind: 'gems', chance: 20, gems: 10 },
  { kind: 'gadget', chance: 10, fallback: { coins: 1000 } },
  { kind: 'skin', chance: 5, rarity: 'epic', fallback: { gems: 225 } },
].map(Object.freeze));

export const colorBoxCount = official => { const ready = passBonusReady(official); return ready.free + ready.premium; };
// 상점에서 팔고, 쓸 캐릭터가 있고, 아직 없는 초희귀 스킨.
export const colorBoxSkins = (state, skins) => skins.filter(s => s.rarity === 'epic' && s.cost > 0 && !s.previewOnly
  && state.ownedCharacters.includes(s.character) && !state.ownedSkins.includes(s.id));

function give(state, reward) {
  state.coins = (state.coins || 0) + (reward.coins || 0);
  state.credits = (state.credits || 0) + (reward.credits || 0);
  state.official.gems += reward.gems || 0;
}
// 상자 하나의 내용물을 정해서 바로 지급한다.
export function rollColorBox(state, { gadgetIds = [], skins = [], now = Date.now(), allOpen = false, random = Math.random } = {}) {
  const C = COLOR_BOX_COINS, coins = C.min + Math.floor(random() * ((C.max - C.min) / C.step + 1)) * C.step;
  let left = random() * 100, extra = COLOR_BOX_EXTRAS.at(-1);
  for (const e of COLOR_BOX_EXTRAS) { if (left < e.chance) { extra = e; break; } left -= e.chance; }
  const pick = list => list[Math.floor(random() * list.length)];
  const result = { coins, kind: extra.kind, reward: { coins: extra.coins, credits: extra.credits, gems: extra.gems } };
  if (extra.fallback) {
    const pool = extra.kind === 'gadget' ? starGadgetPool(state, gadgetIds, now, allOpen) : colorBoxSkins(state, skins);
    if (!pool.length) { result.reward = extra.fallback; result.replaced = true; }
    else if (extra.kind === 'gadget') { result.gadget = pick(pool); state.official.gadgets.push(result.gadget); }
    else { result.skin = pick(pool).id; state.ownedSkins.push(result.skin); }
  }
  give(state, { coins }); give(state, result.reward);
  return result;
}
// 모아 둔 상자 하나를 연다. 없으면 null.
export function openColorBox(state, options) {
  const ready = passBonusReady(state.official), track = ready.free > 0 ? 'free' : ready.premium > 0 ? 'premium' : null;
  if (!track) return null;
  state.official.pass.bonusClaimed[track]++;
  return rollColorBox(state, options);
}
