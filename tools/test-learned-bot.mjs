// AI 대결의 두뇌와 조종사 검사.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { BRAIN_SIZE, createLearnedPilot } from '../src/combat/learned-bot.js';
import { LEARNED_BRAINS } from '../src/config/learned-brains.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
import { atCharacterLevel } from './simulate-beta6-balance.mjs';
const config = atCharacterLevel(season9CycleConfig(), 6);
assert.deepEqual(Object.keys(LEARNED_BRAINS), ['red-1', 'green-1', 'red-2', 'green-2', 'blue-2']);
for (const [name, brain] of Object.entries(LEARNED_BRAINS)) {
  assert.equal(brain.w.length, BRAIN_SIZE); assert(brain.w.every(Number.isFinite));
  assert.deepEqual(brain.w, JSON.parse(fs.readFileSync(new URL(`./learned/${name}.json`, import.meta.url))).w, `${name}: learned-brains.js is out of date`);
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
console.log('learned bot passed');
