// 스스로 배우는 봇 실험: 작은 신경망이 1대1을 반복하며 이동·공격·궁극기 시점을 배운다(진화 전략). 게임에는 연결되어 있지 않다.
//   node tools/learn-bot.mjs train <캐릭터> <초> <저장.json> <상대,상대> [이어서 배울 파일]
//   node tools/learn-bot.mjs test <저장.json> [상대,상대]     배울 때 쓰지 않은 경기 400판씩
// 공정하게: 이동 속도·조준 오차는 기존 봇과 같고, 1초에 10번만 판단하며, 변신과 가젯은 쓰지 않는다.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
import { atCharacterLevel } from './simulate-beta6-balance.mjs';

const IN = 31, HID = 16, OUT = 4;
export const SIZE = (IN + 1) * HID + (HID + 1) * OUT;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function think(w, x) {
  const h = new Array(HID), out = [0, 0, 0, 0]; let k = 0;
  for (let i = 0; i < HID; i++) { let s = w[k++]; for (let j = 0; j < IN; j++) s += w[k++] * x[j]; h[i] = Math.tanh(s); }
  for (let i = 0; i < OUT; i++) { let s = w[k++]; for (let j = 0; j < HID; j++) s += w[k++] * h[j]; out[i] = s; }
  return out;
}
// 상대를 바라보는 방향이 앞이 되도록 돌려서 본다.
export function sense(world, a, b, bounds) {
  const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1, c = dx / d, s = dz / d, t = world.time;
  const turn = (x, z) => [x * c + z * s, -x * s + z * c], center = turn(-a.x, -a.z), v = turn(b.vx, b.vz), need = o => o.u ? clamp(o.charge / o.u.chargeRequired, 0, 1) : 0;
  const x = [d / 10 - 1, a.hp / a.d.maxHealth * 2 - 1, b.hp / b.d.maxHealth * 2 - 1, a.ammo / a.d.maxAmmo, b.ammo / b.d.maxAmmo, need(a), need(b),
    t >= a.next ? 1 : 0, clamp(b.next - t, 0, 1), t < a.guardUntil ? 1 : 0, t < b.guardUntil ? 1 : 0, t < a.slowUntil ? 1 : 0, v[0] / 10, v[1] / 10, center[0] / bounds, center[1] / bounds, clamp(t / 45, 0, 1),
    world.range(a) / 10 - .5, world.range(b) / 10 - .5, b.d.moveSpeedMultiplier - 1, b.d.maxHealth / 5000 - 1.5];
  const near = world.projectiles.filter(p => p.owner === b && t >= p.start).map(p => ({ p, gap: Math.hypot(p.x - a.x, p.z - a.z) })).filter(o => o.gap < 9).sort((m, n) => m.gap - n.gap);
  for (let i = 0; i < 2; i++) {
    const o = near[i]; if (!o) { x.push(0, 0, 0, 0, 0); continue; }
    const at = turn(o.p.x - a.x, o.p.z - a.z), go = turn(Math.cos(o.p.yaw) * o.p.speed, Math.sin(o.p.yaw) * o.p.speed);
    x.push(1, at[0] / 6, at[1] / 6, go[0] / 20, go[1] / 20);
  }
  return x;
}
function steer(world, a, b, w, frame, bounds, mind) {
  if (a.hp <= 0) return;
  if (frame % 6 === mind.offset) mind.out = think(w, sense(world, a, b, bounds));
  const [f, s, fire, cast] = mind.out, t = world.time;
  if (cast > 0) world.cast(a, b);
  if (fire > 0) world.fire(a, b);
  const free = t >= a.lockUntil && t >= a.frozenUntil && !(t < (a.rootedUntil ?? 0)) && !a.wave && !a.dash && !a.leap && !a.flight && !a.pull && !a.pulling, size = Math.hypot(f, s);
  const speed = free && size > .2 ? 8 * a.d.moveSpeedMultiplier * (t < a.slowUntil ? 1 - a.slow : 1) * world.gunSpeed(a) : 0;
  const yaw = Math.atan2(b.z - a.z, b.x - a.x), c = Math.cos(yaw), n = Math.sin(yaw), px = a.x, pz = a.z;
  if (speed) { a.x = clamp(a.x + (f * c - s * n) / size * speed / 60, -bounds, bounds); a.z = clamp(a.z + (f * n + s * c) / size * speed / 60, -bounds, bounds); }
  if (free) { a.vx = (a.x - px) * 60; a.vz = (a.z - pz) * 60; a.angle = yaw; }
}
// 한 판. 결과는 왼쪽(배우는 쪽) 기준. rival이 있으면 상대도 신경망이 조종한다.
export function match(config, id, foe, w, rival, seed, watch) {
  const distance = [10, 13, 16][seed % 3], side = seed % 2 ? 1 : -1, bounds = 20;
  const world = createBeta6Combat(config, { seed, aimError: seed % 4 < 2 ? .035 : .1, bounds, transforms: false, gadgets: false, suddenDeath: { start: 30, end: 45, startRadius: 40, endRadius: 8, damagePerSecond: .25 } });
  // 먼저 들어온 쪽이 먼저 움직이므로 네 판마다 자리와 순서를 모두 바꾼다.
  const mine = () => world.add(id, { x: -side * distance / 2, automatic: !w, team: 'a' }), theirs = () => world.add(foe, { x: side * distance / 2, automatic: !rival, team: 'b' });
  let a, b; if (seed % 8 < 4) { a = mine(); b = theirs(); } else { b = theirs(); a = mine(); }
  const m = { offset: 0, out: [0, 0, 0, 0] }, n = { offset: 3, out: [0, 0, 0, 0] };
  for (let f = 0; f < 45 * 60 && a.hp > 0 && b.hp > 0; f++) { if (w) steer(world, a, b, w, f, bounds, m); if (rival) steer(world, b, a, rival, f, bounds, n); world.update(1 / 60); watch?.(world, a, b, m); }
  const gap = Math.max(0, a.hp) / a.d.maxHealth - Math.max(0, b.hp) / b.d.maxHealth;
  return { win: b.hp <= 0 && a.hp > 0 ? 1 : a.hp <= 0 && b.hp > 0 ? 0 : gap > 0 ? 1 : gap < 0 ? 0 : .5, gap, time: world.time };
}
const definitions = () => atCharacterLevel(season9CycleConfig(), 6);
if (!isMainThread) {
  const config = definitions();
  parentPort.on('message', ({ id: job, jobs }) => parentPort.postMessage({ job, out: jobs.map(j => { let win = 0, gap = 0; for (const [foe, rival, seed] of j.games) { const r = match(config, j.id, foe, j.w, rival, seed); win += r.win; gap += r.gap; } return { win: win / j.games.length, gap: gap / j.games.length }; }) }));
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , mode, ...rest] = process.argv, crew = Array.from({ length: 4 }, () => new Worker(fileURLToPath(import.meta.url), { workerData }));
  const run = async jobs => { const parts = crew.map((_, i) => jobs.filter((_, k) => k % 4 === i)); const got = await Promise.all(crew.map((c, i) => new Promise((ok, no) => { c.once('message', m => { c.off('error', no); ok(m.out); }); c.once('error', no); c.postMessage({ id: i, jobs: parts[i] }); }))); return jobs.map((_, k) => got[k % 4][Math.floor(k / 4)]); };
  // 검사용 시드는 배울 때 쓰지 않는 구간에서만 뽑는다.
  const exam = async (id, foe, w, n = 400) => { const r = await run(Array.from({ length: 8 }, (_, i) => ({ id, w, games: Array.from({ length: n / 8 }, (_, g) => [foe, null, 900000000 + i * n / 8 + g]) }))); return r.reduce((s, v) => s + v.win, 0) / r.length; };
  if (mode === 'train') {
    const [id, seconds, file, pool, from] = rest, foes = pool.split(','), old = from ? JSON.parse(fs.readFileSync(from)) : null; let r0 = 12345;
    const random = () => { r0 |= 0; r0 = r0 + 0x6D2B79F5 | 0; let x = Math.imul(r0 ^ r0 >>> 15, 1 | r0); x ^= x + Math.imul(x ^ x >>> 7, 61 | x); return ((x ^ x >>> 14) >>> 0) / 4294967296; };
    const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
    let w = old?.w ?? Array.from({ length: SIZE }, () => normal() * .2), gen = old?.gen ?? 0, played = old?.played ?? 0; const log = old?.log ?? [], m = new Array(SIZE).fill(0), v = new Array(SIZE).fill(0), past = old ? [w.slice()] : [], PAIRS = 32, GAMES = 16, SIGMA = .1, t0 = Date.now(); let step = 0;
    const note = async () => { const each = []; for (const f of foes) each.push(await exam(id, f, w, 80)); const win = each.reduce((s, v) => s + v, 0) / each.length; log.push({ gen, played, win }); console.log(`세대 ${gen}  ${played}판  기존 봇들 상대 평균 ${(win * 100).toFixed(1)}%`); fs.writeFileSync(file, JSON.stringify({ id, gen, played, log, w: w.map(x => +x.toFixed(5)) })); };
    if (!old) await note();
    while (Date.now() - t0 < seconds * 1000) {
      const base = 1 + Math.floor(random() * 8e8), games = Array.from({ length: GAMES }, (_, g) => past.length && g % 8 === 7 ? [id, past[Math.floor(random() * past.length)], base + g] : [foes[Math.floor(random() * foes.length)], null, base + g]); // 여덟 판 중 한 판은 예전의 자신과
      const noise = Array.from({ length: PAIRS }, () => Array.from({ length: SIZE }, normal));
      const got = await run(noise.flatMap(e => [1, -1].map(s => ({ id, games, w: w.map((x, i) => x + s * SIGMA * e[i]) }))));
      const score = got.map(g => g.win + .5 * g.gap), rank = new Array(score.length); score.map((s, i) => [s, i]).sort((p, q) => p[0] - q[0]).forEach(([, i], k) => { rank[i] = k / (score.length - 1) - .5; });
      step++; gen++; played += got.length * GAMES;
      for (let i = 0; i < SIZE; i++) { let g = 0; for (let k = 0; k < PAIRS; k++) g += (rank[2 * k] - rank[2 * k + 1]) * noise[k][i]; g = g / (PAIRS * SIGMA) - .002 * w[i]; m[i] = .9 * m[i] + .1 * g; v[i] = .99 * v[i] + .01 * g * g; w[i] += .04 * (m[i] / (1 - .9 ** step)) / (Math.sqrt(v[i] / (1 - .99 ** step)) + 1e-8); }
      if (gen % 10 === 0) { past.push(w.slice()); if (past.length > 12) past.shift(); }
      if (gen % 20 === 0) await note();
    }
    await note();
  } else {
    const saved = JSON.parse(fs.readFileSync(rest[0]));
    for (const foe of (rest[1] ?? saved.id).split(',')) console.log(foe, '배운 봇', (await exam(saved.id, foe, saved.w) * 100).toFixed(1) + '%', '· 기존 봇', (await exam(saved.id, foe, null) * 100).toFixed(1) + '%');
  }
  for (const c of crew) await c.terminate();
}
