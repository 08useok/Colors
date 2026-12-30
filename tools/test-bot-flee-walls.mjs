// 체력이 낮은 봇이 벽·맵 끝을 등지고 있어도 그 자리에 붙어 있지 않고 숨을 곳을 찾아가거나 트인 쪽으로 돌아서 도망친다(정식 테스트판의 fleesAroundWalls).
import assert from 'node:assert/strict'; import fs from 'node:fs';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { insideMapRect, mapBlocked, mapSightBlocked, navigateEventMap } from '../src/config/event-maps.js';
import { plazaArenaMap } from '../src/official/plaza-maps.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
const config = season9CycleConfig(), layout = plazaArenaMap('gemGrab', 0);
// 적에게 훤히 보이는 채로 1.5초 동안 0.7타일도 못 움직인 시간(초)과 숨어 있던 시간
const exposed = (a, b) => { const gap = Math.hypot(b.x - a.x, b.z - a.z); if (gap > 3 && layout.bushes.some(r => insideMapRect(a.x, a.z, r))) return false; for (let d = .4; d < gap; d += .4) if (mapSightBlocked(layout, a.x + (b.x - a.x) * d / gap, a.z + (b.z - a.z) * d / gap, .1)) return false; return true; };
function stuck(on, spot, foeAt, id) {
  const w = createBeta6Combat(config, { seed: 7, aimError: .1, bounds: 29.5, fleesAroundWalls: () => on, hidesAtLowHealth: () => on, bushAt: (x, z) => layout.bushes.some(q => insideMapRect(x, z, q)), blocked: (x, z, r = .1) => mapBlocked(layout, x, z, r), sightBlocked: (x, z, r) => mapSightBlocked(layout, x, z, r), destination: (a, t) => Math.hypot(a.x - t.x, a.z - t.z) < 6 ? t : navigateEventMap(layout, a, { x: 0, z: 0 }) });
  const bot = w.add(id, { ...spot, team: 'a' }), foe = w.add('gold', { ...foeAt, team: 'b', automatic: false }), trail = []; let time = 0, hid = 0;
  for (let f = 0; f < 60 * 8; f++) {
    bot.hp = bot.d.maxHealth * .4; bot.ammo = 0; w.update(1 / 60); trail.push([bot.x, bot.z]); if (trail.length > 90) trail.shift();
    assert(!mapBlocked(layout, bot.x, bot.z, .3), 'inside a wall');
    if (!exposed(bot, foe)) hid += 1 / 60;
    else if (trail.length === 90 && Math.hypot(bot.x - trail[0][0], bot.z - trail[0][1]) < .7) time += 1 / 60;
  }
  return [time, hid];
}
let before = 0, after = 0, hidBefore = 0, hidAfter = 0, n = 0;
for (const wall of layout.walls) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { // 벽을 등지고 4타일 앞에 적이 있다
  const at = k => ({ x: wall.x + dx * (wall.width / 2 + k), z: wall.z + dz * (wall.depth / 2 + k) }), spot = at(.8), foe = at(4.8);
  if ([spot, foe].some(p => Math.abs(p.x) > 18 || Math.abs(p.z) > 28 || mapBlocked(layout, p.x, p.z, .6))) continue;
  n++; const old = stuck(false, spot, foe, 'cyan'), now = stuck(true, spot, foe, 'cyan'); before += old[0]; hidBefore += old[1]; after += now[0]; hidAfter += now[1];
}
console.log(`벽을 등진 자리 ${n}곳, 8초 중 보이는 채로 멈춘 시간 평균 ${(before / n).toFixed(1)} → ${(after / n).toFixed(1)}초, 숨은 시간 ${(hidBefore / n).toFixed(1)} → ${(hidAfter / n).toFixed(1)}초`);
assert(n >= 10 && after < before * .5, 'cornered bots still press into walls');
assert(hidAfter > hidBefore * 1.5, 'low-health bots do not hide');
assert.match(fs.readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8'), /fleesAroundWalls: \(\) => IS_OFFICIAL_TEST/);
console.log('PASS low-health bots flee around walls');
