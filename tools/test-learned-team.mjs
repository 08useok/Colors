// 녹아웃 3대3을 배운 팀 AI 확인: 두뇌 크기, 1대1 두뇌에서 늘리기, 같은 시드는 같은 결과, 기존 봇 팀보다 잘하는지.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TEAM_BRAIN_SIZE, teamBrain } from '../src/combat/learned-team.js';
import { CREW, rivals, round } from './learn-team.mjs';

const read = f => JSON.parse(fs.readFileSync(new URL(`./learned/${f}.json`, import.meta.url))), team = read('team-knockout').w;
for (const id of CREW) { assert.equal(team[id].length, TEAM_BRAIN_SIZE); assert(team[id].every(Number.isFinite)); assert.equal(teamBrain(read(`${id}-2`).w).length, TEAM_BRAIN_SIZE); }
const one = s => round(rivals('all', s), team, null, s, s % 3);
assert.deepEqual(one(77), one(77), 'same seed, same round');
let ai = 0, bots = 0; const N = 60;
for (let s = 960000000; s < 960000000 + N; s++) { ai += one(s).win; bots += round(rivals('all', s), null, null, s, s % 3).win; }
console.log(`아무나 셋 상대 ${N}라운드: 팀 AI ${ai}승 · 기존 봇 ${bots}승`);
assert(ai >= N * .6 && ai > bots, 'the learned team beats ordinary bots');
// 게임에는 아직 쓰지 않는다.
assert(!/learned-team/.test(fs.readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8')));
console.log('PASS learned team');
