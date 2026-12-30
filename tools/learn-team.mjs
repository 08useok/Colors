// 스스로 배우는 팀 실험: 레드·그린·블루가 한 팀이 되어 녹아웃 3대3을 배운다. 게임에는 아직 쓰지 않는다.
//   node tools/learn-team.mjs train <초> <저장.json> [이어서 배울 파일]     없으면 1대1 두뇌(tools/learned/*-2.json)에서 시작한다
//   node tools/learn-team.mjs test <저장.json|bot|duel> <same|all|new> [경기 수]
//     같은 셋(same), 아무나 셋(all), 배울 때 만나지 않은 캐릭터 셋(new)과 3판 2선승
// 공정하게: 이동 속도·조준 오차는 기존 봇과 같고, 가젯과 변신은 쓰지 않는다.
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { TEAM_BRAIN_SIZE, createTeamPilot, teamBrain } from '../src/combat/learned-team.js';
import { duelTerrain } from '../src/config/ai-duel-maps.js';
import { TEAM_ARENA, knockoutSafeArea } from '../src/config/beta9-team-arena.js';
import { drawnEventMap } from '../src/config/drawn-event-maps.js';
import { insideMapRect, mapBlocked, mapSightBlocked, navigateEventMap } from '../src/config/event-maps.js';
import { KNOCKOUT_RULES } from '../src/config/knockout.js';
import { plazaArenaMap } from '../src/official/plaza-maps.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
import { atCharacterLevel } from './simulate-beta6-balance.mjs';

export const CREW = ['red', 'green', 'blue'], UNSEEN = ['pink', 'salmon', 'mint', 'brown', 'hacienda', 'cream', 'purple', 'chartreuse'];
const MAPS = [0, 1, 2].map(i => drawnEventMap('knockout', i) ?? plazaArenaMap('knockout', i)), config = atCharacterLevel(season9CycleConfig(), 6), SIZE = TEAM_BRAIN_SIZE, DT = 1 / 60;
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x ^= x + Math.imul(x ^ x >>> 7, 61 | x); return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const shuffle = (list, r) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const h = Math.floor(r() * (i + 1)); [a[i], a[h]] = [a[h], a[i]]; } return a; };
export function rivals(kind, seed) { const r = rng(seed * 7919 + 5), all = Object.keys(config).filter(i => !CREW.includes(i)); return kind === 'same' || kind === 'self' ? shuffle(CREW, r) : shuffle(kind === 'new' ? UNSEEN : kind === 'known' ? all.filter(i => !UNSEEN.includes(i)) : all, r).slice(0, 3); }
// 한 라운드. mine/theirs는 { 캐릭터: 두뇌 } 또는 null(기존 봇). 결과는 배우는 쪽 기준이고 own은 캐릭터마다 (준 피해 - 받은 피해).
// quick: 연습에서는 기존 봇이 길을 1초에 10번만 새로 찾아서 빨리 끝난다. 검사는 게임처럼 매 프레임 찾는다.
export function round(foes, mine, theirs, seed, map, quick = false) {
  const layout = MAPS[map], land = duelTerrain(layout), us = seed >> 1 & 1 ? 'a' : 'b', ours = shuffle(CREW, rng(seed ^ 0x77)), own = {}, plan = new Map(); let safe = null;
  const world = createBeta6Combat(config, { seed, aimError: seed % 2 ? .1 : .035, bounds: TEAM_ARENA.halfDepth - .6, transforms: false, gadgets: false, fleesAroundWalls: () => true, hidesAtLowHealth: () => true,
    blocked: (x, z, r = .55) => mapBlocked(layout, x, z, r), sightBlocked: (x, z, r) => mapSightBlocked(layout, x, z, r), walkable: (x, z) => !mapBlocked(layout, x, z, .5), bushAt: land.bushAt,
    destination(a, t) {
      const old = quick && plan.get(a); if (old && old.t === t && world.time < old.until && Math.hypot(old.to.x - a.x, old.to.z - a.z) > .8) return old.to === old.goal ? t : old.to;
      const goal = !safe || (Math.abs(a.x) < safe.x - 1.5 && Math.abs(a.z) < safe.z - 1.5) ? t : { x: a.x * .3, z: a.z * .3 }, to = navigateEventMap(layout, a, goal);
      if (quick && goal === t) plan.set(a, { t, goal, to, until: world.time + .1 }); return to;
    },
    retreatsAtLowHealth: (a, to, t) => to === t ? undefined : false,
    onEvent(e) { if (e.type !== 'damage' || !e.owner?.team || !e.target?.team || e.owner.team === e.target.team) return; const v = (e.amount ?? 0) / 6000; if (e.owner.team === us) own[e.owner.id] = (own[e.owner.id] ?? 0) + v; else if (e.target.team === us) own[e.target.id] = (own[e.target.id] ?? 0) - v; } });
  const team = { a: us === 'a' ? ours : foes, b: us === 'b' ? ours : foes }, brains = { [us]: mine, [us === 'a' ? 'b' : 'a']: theirs }, men = { a: [], b: [] }, pilots = [];
  for (const t of ['a', 'b']) team[t].forEach((id, i) => { const brain = brains[t]?.[id], man = world.add(id, { team: t, x: [-4, 0, 4][i], z: (t === 'a' ? -1 : 1) * TEAM_ARENA.spawnZ, automatic: !brain }); men[t].push(man); if (brain) pilots.push([createTeamPilot(brain, { land, first: pilots.length * .016 }), man, t]); });
  for (const p of pilots) { p.push(men[p[2]].filter(m => m !== p[1]), men[p[2] === 'a' ? 'b' : 'a']); }
  const all = [...men.a, ...men.b], up = t => men[t].filter(m => m.hp > 0 || m.encoreReviveAt).length, health = t => men[t].reduce((s, m) => s + Math.max(0, m.hp) / m.d.maxHealth, 0); let poison = KNOCKOUT_RULES.poisonStarts;
  while (world.time < KNOCKOUT_RULES.roundSeconds && up('a') && up('b')) {
    for (const [pilot, man, , friends, enemies] of pilots) pilot.step(world, man, friends, enemies, DT, safe);
    world.update(DT); const t = world.time; safe = t < KNOCKOUT_RULES.poisonStarts ? null : knockoutSafeArea(t);
    for (const m of all) if (m.hp > 0 && m.hp < m.d.maxHealth && t - m.combatAt >= 5) m.hp = Math.min(m.d.maxHealth, m.hp + m.d.maxHealth * .1 * DT);
    if (t >= poison) { poison++; for (const m of all) if (m.hp > 0 && (Math.abs(m.x) > safe.x || Math.abs(m.z) > safe.z)) { m.hp = Math.max(0, m.hp - m.d.maxHealth * .1); m.combatAt = t; } }
  }
  const them = us === 'a' ? 'b' : 'a', edge = up(us) - up(them) || health(us) - health(them);
  return { win: edge > 1e-6 ? 1 : edge < -1e-6 ? 0 : .5, edge: (up(us) - up(them) + health(us) - health(them)) / 6, own, time: world.time };
}
const play = (mine, [kind, theirs, seed, map]) => round(rivals(kind, seed), mine, theirs, seed, map, true);
// 3판 2선승 한 경기
const series = (mine, [kind, , seed, map]) => { const foes = rivals(kind, seed); let w = 0, l = 0; for (let i = 0; i < 5 && w < 2 && l < 2; i++) { const r = round(foes, mine, null, seed + i * 7919 * 4, map); if (r.win === 1) w++; else if (!r.win) l++; } return +(w > l); };
if (!isMainThread) {
  parentPort.on('message', ({ jobs }) => parentPort.postMessage(jobs.map(j => {
    if (j.series) return j.games.reduce((s, g) => s + series(j.mine, g), 0);
    const out = { win: 0, edge: 0, own: { red: 0, green: 0, blue: 0 } }; for (const g of j.games) { const r = play(j.mine, g); out.win += r.win / j.games.length; out.edge += r.edge / j.games.length; for (const id of CREW) out.own[id] += (r.own[id] ?? 0) / j.games.length; } return out;
  })));
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , mode, ...rest] = process.argv, crew = Array.from({ length: 4 }, () => new Worker(fileURLToPath(import.meta.url)));
  // 남는 일꾼이 다음 일을 가져간다.
  const run = jobs => new Promise((ok, no) => { const got = new Array(jobs.length); let next = 0, left = jobs.length; for (const c of crew) { const give = () => { c.removeAllListeners('message'); c.removeAllListeners('error'); if (next >= jobs.length) return; const i = next++; c.once('error', no); c.once('message', ([r]) => { got[i] = r; if (!--left) ok(got); give(); }); c.postMessage({ jobs: [jobs[i]] }); }; give(); } });
  const duel = () => Object.fromEntries(CREW.map(id => [id, teamBrain(JSON.parse(fs.readFileSync(new URL(`./learned/${id}-2.json`, import.meta.url))).w)]));
  if (mode === 'train') {
    const [seconds, file, from] = rest, old = from ? JSON.parse(fs.readFileSync(from)) : null, w = old?.w ?? duel(), random = rng(old ? old.gen * 131 + 7 : 4242), normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
    let gen = old?.gen ?? 0, played = old?.played ?? 0, step = 0; const log = old?.log ?? [], past = [], PAIRS = 24, GAMES = 6, SIGMA = .07, t0 = Date.now(), M = {}, V = {}; for (const id of CREW) { M[id] = new Array(SIZE).fill(0); V[id] = new Array(SIZE).fill(0); }
    const note = async () => { const each = {}; for (const kind of ['same', 'known']) { const r = await run(Array.from({ length: 24 }, (_, i) => ({ mine: w, games: Array.from({ length: 10 }, (_, g) => [kind, null, 910000000 + i * 10 + g, (i + g) % 3]) }))); each[kind] = r.reduce((s, v) => s + v.win, 0) / r.length; } log.push({ gen, played, ...each }); console.log(`세대 ${gen}  ${played}라운드  ${((Date.now() - t0) / 1000).toFixed(0)}초  같은 셋 ${(each.same * 100).toFixed(1)}%  아무나 ${(each.known * 100).toFixed(1)}%`); fs.writeFileSync(file, JSON.stringify({ gen, played, log, w: Object.fromEntries(CREW.map(id => [id, w[id].map(x => +x.toFixed(5))])) })); };
    if (!old) await note();
    while (Date.now() - t0 < seconds * 1000) {
      const base = 1 + Math.floor(random() * 8e8), games = Array.from({ length: GAMES }, (_, g) => { const map = Math.floor(random() * 3); return g === 5 && past.length ? ['self', past[Math.floor(random() * past.length)], base + g, map] : g % 3 === 1 ? ['same', null, base + g, map] : ['known', null, base + g, map]; });
      const noise = Array.from({ length: PAIRS }, () => Object.fromEntries(CREW.map(id => [id, Array.from({ length: SIZE }, normal)])));
      const got = await run(noise.flatMap(e => [1, -1].map(s => ({ games, mine: Object.fromEntries(CREW.map(id => [id, w[id].map((x, i) => x + s * SIGMA * e[id][i])])) }))));
      step++; gen++; played += got.length * GAMES;
      // 셋을 한꺼번에 흔들고, 저마다 팀 승패에 자기 몫(준 피해 - 받은 피해)을 조금 더한 점수로 배운다.
      for (const id of CREW) {
        const rank = new Array(got.length); got.map((g, i) => [g.win + .8 * g.edge + .12 * g.own[id], i]).sort((p, q) => p[0] - q[0]).forEach(([, i], k) => { rank[i] = k / (got.length - 1) - .5; });
        const m = M[id], v = V[id]; for (let i = 0; i < SIZE; i++) { let g = 0; for (let k = 0; k < PAIRS; k++) g += (rank[2 * k] - rank[2 * k + 1]) * noise[k][id][i]; g = g / (PAIRS * SIGMA) - .001 * w[id][i]; m[i] = .9 * m[i] + .1 * g; v[i] = .99 * v[i] + .01 * g * g; w[id][i] += .02 * (m[i] / (1 - .9 ** step)) / (Math.sqrt(v[i] / (1 - .99 ** step)) + 1e-8); }
      }
      if (gen % 10 === 0) { past.push(structuredClone(w)); if (past.length > 8) past.shift(); }
      if (gen % 20 === 0) await note();
    }
    await note();
  } else {
    const [who, kind, n = '1000'] = rest, mine = who === 'bot' ? null : who === 'duel' ? duel() : JSON.parse(fs.readFileSync(who)).w, N = +n;
    const r = await run(Array.from({ length: Math.ceil(N / 10) }, (_, i) => ({ series: true, mine, games: Array.from({ length: 10 }, (_, g) => [kind, null, 950000000 + i * 10 + g, (i + g) % 3]) })));
    console.log(who, kind, r.reduce((s, v) => s + v, 0) + ' / ' + N);
  }
  for (const c of crew) await c.terminate();
}
