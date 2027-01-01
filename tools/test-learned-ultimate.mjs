// 시안·블루 봇의 궁극기를 배운 두뇌가 정한다: 쓰고, 나머지 캐릭터와 옵션이 없는 경기는 그대로다.
import assert from 'node:assert/strict'; import fs from 'node:fs';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { createUltimateJudge, learnedUltimateIds } from '../src/combat/learned-bot.js';
import { LEARNED_BRAINS } from '../src/config/learned-brains.js';
import { liveConfig } from './learn-bot.mjs';
const defs = liveConfig(), brains = Object.fromEntries(learnedUltimateIds(false).map(id => [id, LEARNED_BRAINS[`${id}-2`].w]));
function play(id, learned) { let ults = 0; const judge = createUltimateJudge(brains); const w = createBeta6Combat(defs, { seed: 5, bounds: 19, gadgets: true, aimError: .035, learnedUltimate: learned ? (a, t) => judge(w, a, t) : undefined, onEvent: e => { if (e.type === 'ultimate' && e.owner.id === id) ults++; } });
  const a = w.add(id, { team: 'a', x: -6 }), b = w.add(id === 'blue' ? 'red' : 'gold', { team: 'b', x: 6 }); for (let i = 0; i < 60 * 25; i++) { a.hp = Math.max(a.hp, a.d.maxHealth * .5); b.hp = Math.max(b.hp, b.d.maxHealth * .5); w.update(1 / 60); assert.equal(a.automatic, true); } return [ults, a.x, a.z, b.hp]; }
assert(play('cyan', true)[0] > play('cyan', false)[0], 'cyan uses it'); assert(play('blue', true)[0] > play('blue', false)[0], 'blue uses it');
assert.deepEqual(play('mint', true), play('mint', false), 'others unchanged');
assert.deepEqual([learnedUltimateIds(true), learnedUltimateIds(false)], [['cyan'], ['cyan', 'blue']]);
assert(/function botUltimateJudge\(freeForAll\) \{\s+if \(!IS_OFFICIAL_TEST \|\| aiDuel\) return undefined;/.test(fs.readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8')), 'test page only');
console.log('PASS learned ultimate: cyan and blue bots use it, others and the public page unchanged');
