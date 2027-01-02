// AI 대결의 두뇌와 조종사 검사.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { BRAIN_SIZE, createLearnedPilot, growBrain, think } from '../src/combat/learned-bot.js';
import { AI_DUEL_MAPS, duelTerrain } from '../src/config/ai-duel-maps.js';
import { mapBlocked, mapSightBlocked } from '../src/config/event-maps.js';
import { LEARNED_BRAINS } from '../src/config/learned-brains.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
import { atCharacterLevel } from './simulate-beta6-balance.mjs';
const config = atCharacterLevel(season9CycleConfig(), 6);
assert.deepEqual(Object.keys(LEARNED_BRAINS).sort(), ['red-1', 'green-1', ...[...Object.keys(season9CycleConfig()).filter(id => !['clover', 'olive'].includes(id)), 'black', 'white'].map(id => `${id}-2`)].sort()); // 클로버·올리브는 아직 배우지 않았다
for (const [name, brain] of Object.entries(LEARNED_BRAINS)) {
  assert.equal(brain.w.length, BRAIN_SIZE); assert(brain.w.every(Number.isFinite));
  assert.deepEqual(brain.w, JSON.parse(fs.readFileSync(new URL(`./learned/${name}.json`, import.meta.url))).w, `${name}: learned-brains.js is out of date`);
}
{ // 지형을 모르던 옛 두뇌를 늘려도 판단이 같다.
  const old = Array.from({ length: 32 * 16 + 17 * 4 }, (_, i) => Math.sin(i * 1.7)), x = Array.from({ length: 47 }, (_, i) => Math.cos(i)); assert.equal(growBrain(old).length, BRAIN_SIZE);
  const flat = x.map((v, i) => i < 31 ? v : 0); assert.deepEqual(think(growBrain(old), x), think(growBrain(old), flat));
}
function duel(id, foe, fps, seed, still) {
  const world = createBeta6Combat(config, { seed, aimError: .05, bounds: 29.5 }), pilot = createLearnedPilot(LEARNED_BRAINS[id + '-2'].w, { halfX: 19, halfZ: 29 });
  const a = world.add(id, { z: 7, automatic: false, team: 'b' }), b = world.add(foe, { z: -7, automatic: !still, team: 'a' });
  for (let i = 0; i < 40 * fps && a.hp > 0 && b.hp > 0; i++) { pilot.step(world, a, b, 1 / fps); world.update(1 / fps); assert(Math.abs(a.x) <= 29.5 && Math.abs(a.z) <= 29.5); }
  return b.hp <= 0 && a.hp > 0;
}
// 화면 속도(30·60·144fps)가 달라도 비슷하게 싸우고, 가만히 있는 상대는 확실히 쓰러뜨린다.
for (const id of ['red', 'green', 'blue']) {
  const wins = fps => Array.from({ length: 40 }, (_, i) => duel(id, 'red', fps, 100 + i)).filter(Boolean).length, rates = [30, 60, 144].map(wins);
  assert(Math.min(...rates) >= 20, `${id} ${rates}`);
  const still = ['cyan', 'lavender', 'gold', 'crimson'].map(foe => Array.from({ length: 10 }, (_, i) => duel(id, foe, 60, 300 + i, true)).filter(Boolean).length);
  assert(Math.min(...still) >= 9, `${id} standing targets ${still}`);
  console.log(id, '레드 봇 상대 40판(30·60·144fps)', rates.join(), '· 가만히 있는 상대', still.join());
}
{ // 숨은 블랙은 마지막으로 본 자리만 안다.
  const c = { ...config, black: { ...config.cyan } }, world = createBeta6Combat(c, { seed: 1, bounds: 29.5 }), pilot = createLearnedPilot(LEARNED_BRAINS['red-2'].w);
  const a = world.add('red', { z: 9, automatic: false, team: 'b' }), b = world.add('black', { z: -9, automatic: false, team: 'a' }); a.charge = 99;
  for (let i = 0; i < 60; i++) { pilot.step(world, a, b, 1 / 60); world.update(1 / 60); }
  assert.equal(a.attackCount, 0); assert.equal(a.castCount, 0);
}
// 맵 4종: 벽과 물에 들어가지 않고, 멀리 돌아가야 하는 곳의 가만히 있는 상대도 찾아가 쓰러뜨린다.
for (const [index, m] of AI_DUEL_MAPS.entries()) for (const name of ['red-2', 'green-2', 'blue-2']) {
  let won = 0;
  for (let i = 0; i < 8; i++) {
    const layout = m.layout(), land = duelTerrain(layout), id = name.split('-')[0];
    const world = createBeta6Combat(config, { seed: 40 + i, aimError: .05, bounds: 29.5, blocked: (x, z, r = .55) => mapBlocked(layout, x, z, r), sightBlocked: (x, z, r) => mapSightBlocked(layout, x, z, r), bushAt: land.bushAt });
    const pilot = createLearnedPilot(LEARNED_BRAINS[name].w, { halfX: 19, halfZ: 29, land: () => land }), spots = land.free.map((ok, k) => ok ? { x: -19 + (k % 20) * 2, z: -29 + Math.floor(k / 20) * 2 } : null).filter(p => p && p.z < 0);
    const a = world.add(id, { z: m.start, automatic: false, team: 'b' }), b = world.add(['cyan', 'gold'][i % 2], { ...spots[(i * 37 + index) % spots.length], automatic: false, team: 'a' });
    for (let f = 0; f < 45 * 60 && b.hp > 0; f++) { pilot.step(world, a, b, 1 / 60); world.update(1 / 60); assert(!land.blocked(a.x, a.z), `${m.id} ${name} inside a wall`); }
    won += b.hp <= 0;
  }
  assert(won >= 7, `${m.id} ${name} standing target ${won}/8`);
}
console.log('learned bot passed');
