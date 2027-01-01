// 스스로 배운 봇의 두뇌(tools/learn-bot.mjs가 배운 값으로 움직인다). 게임과 학습 도구가 함께 쓴다.
// 입력 31개는 싸움, 나머지 16개는 지형(벽·물·풀).
const FIGHT = 31, LAND = 16, IN = FIGHT + LAND, HID = 16, OUT = 4;
export const BRAIN_SIZE = (IN + 1) * HID + (HID + 1) * OUT;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// 지형을 모르던 옛 두뇌(입력 31개)를 지금 크기로 늘린다. 새 입력의 값은 0이라 하던 행동은 그대로다.
export function growBrain(w) {
  if (w.length === BRAIN_SIZE) return w; const out = []; let k = 0;
  for (let i = 0; i < HID; i++) { for (let j = 0; j <= FIGHT; j++) out.push(w[k++]); for (let j = 0; j < LAND; j++) out.push(0); }
  while (k < w.length) out.push(w[k++]); return out;
}
export function think(w, x) {
  const h = new Array(HID), out = [0, 0, 0, 0]; let k = 0;
  for (let i = 0; i < HID; i++) { let s = w[k++]; for (let j = 0; j < IN; j++) s += w[k++] * x[j]; h[i] = Math.tanh(s); }
  for (let i = 0; i < OUT; i++) { let s = w[k++]; for (let j = 0; j < HID; j++) s += w[k++] * h[j]; out[i] = s; }
  return out;
}
// 상대를 바라보는 방향이 앞이 되도록 돌려서 본다. b는 보이는 상대, shooter는 투사체 주인.
export function sense(world, a, b, bounds, shooter = b, age = world.time, land = null, seen = true) {
  const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1, c = dx / d, s = dz / d, t = world.time;
  const turn = (x, z) => [x * c + z * s, -x * s + z * c], center = turn(-a.x, -a.z), v = turn(b.vx, b.vz), need = o => o.u ? clamp(o.charge / o.u.chargeRequired, 0, 1) : 0;
  const x = [d / 10 - 1, clamp(a.hp / a.d.maxHealth, 0, 1) * 2 - 1, clamp(b.hp / b.d.maxHealth, 0, 1) * 2 - 1, a.ammo / a.d.maxAmmo, b.ammo / b.d.maxAmmo, need(a), need(b),
    t >= a.next ? 1 : 0, clamp(b.next - t, 0, 1), t < a.guardUntil ? 1 : 0, t < b.guardUntil ? 1 : 0, t < a.slowUntil ? 1 : 0, v[0] / 10, v[1] / 10, center[0] / bounds, center[1] / bounds, clamp(age / 45, 0, 1),
    world.range(a) / 10 - .5, world.range(b) / 10 - .5, b.d.moveSpeedMultiplier - 1, b.d.maxHealth / 5000 - 1.5];
  const near = world.projectiles.filter(p => p.owner === shooter && t >= p.start).map(p => ({ p, gap: Math.hypot(p.x - a.x, p.z - a.z) })).filter(o => o.gap < 9).sort((m, n) => m.gap - n.gap);
  for (let i = 0; i < 2; i++) {
    const o = near[i]; if (!o) { x.push(0, 0, 0, 0, 0); continue; }
    const at = turn(o.p.x - a.x, o.p.z - a.z), go = turn(Math.cos(o.p.yaw) * o.p.speed, Math.sin(o.p.yaw) * o.p.speed);
    x.push(1, at[0] / 6, at[1] / 6, go[0] / 20, go[1] / 20);
  }
  // 지형: 여덟 방향으로 걸을 수 있는 거리, 상대까지 트였는지, 돌아가는 길, 내가 숨었는지, 상대가 보이는지, 가까운 풀.
  const yaw = Math.atan2(dz, dx);
  for (let i = 0; i < 8; i++) x.push(land && !land.plain ? 1 - land.room(a, yaw + i * Math.PI / 4) / 6 : 0);
  const sight = !land || land.sight(a, b), to = land && !land.plain ? land.way(a, b) : b, w = turn(to.x - a.x, to.z - a.z), far = Math.hypot(w[0], w[1]) || 1, bush = land?.bush(a), g = bush ? turn(bush.x - a.x, bush.z - a.z) : [0, 0], span = Math.max(4, Math.hypot(g[0], g[1]));
  x.push(sight ? 0 : 1, 1 - w[0] / far, w[1] / far, land && world.hidden(a, shooter) ? 1 : 0, seen ? 0 : 1, bush ? g[0] / span : 0, bush ? g[1] / span : 0, bush ? 1 : 0);
  return x;
}
// 생각한 대로 dt초 동안 움직이고 공격한다. 이동 속도와 조준 오차는 기존 봇과 같다.
export function act(world, a, b, out, dt, halfX, halfZ = halfX, seen = true, blocked = null) {
  const [f, s, fire, cast] = out, t = world.time;
  if (seen && cast > 0) world.cast(a, b);
  if (seen && fire > 0) world.fire(a, b);
  const free = t >= a.lockUntil && t >= a.frozenUntil && !(t < (a.stunUntil ?? 0)) && !(t < (a.rootUntil ?? 0)) && !a.salmonAirborne && !a.wave && !a.dash && !a.leap && !a.flight && !a.pull && !a.pulling, size = Math.hypot(f, s);
  const speed = free && size > .2 ? 8 * a.d.moveSpeedMultiplier * (t < a.slowUntil ? 1 - a.slow : 1) * world.gunSpeed(a) : 0;
  const yaw = Math.atan2(b.z - a.z, b.x - a.x), c = Math.cos(yaw), n = Math.sin(yaw), px = a.x, pz = a.z;
  if (speed) { // 막히면 벽을 따라 미끄러진다.
    const x = clamp(a.x + (f * c - s * n) / size * speed * dt, -halfX, halfX), z = clamp(a.z + (f * n + s * c) / size * speed * dt, -halfZ, halfZ);
    if (!blocked?.(x, a.z) || blocked(a.x, a.z)) a.x = x; if (!blocked?.(a.x, z) || blocked(a.x, a.z)) a.z = z;
  }
  if (free && dt > 0) { a.vx = (a.x - px) / dt; a.vz = (a.z - pz) / dt; a.angle = yaw; }
}
// 보통 봇의 궁극기만 배운 두뇌가 정한다(움직임·공격·목표는 보통 봇 그대로). 엔진의 learnedUltimate 옵션에 넣는다. brains: { 캐릭터: 두뇌 }.
// 블루는 1대1만 배워서 모두가 적인 모드에서는 무리하게 돌진한다. 그때는 보통 규칙이 낫다.
export const learnedUltimateIds = freeForAll => freeForAll ? ['cyan'] : ['cyan', 'blue'];
export function createUltimateJudge(brains, { bounds = 20, land = () => null } = {}) {
  const ready = Object.fromEntries(Object.entries(brains).map(([id, w]) => [id, growBrain(w)])), turn = new WeakMap();
  return (world, a, target) => {
    const brain = ready[a.id]; if (!brain) return undefined;
    const last = turn.get(a); if (last && world.time < last.next && world.time >= last.next - .1) return false; // 1초에 10번 판단한다
    turn.set(a, { next: world.time + .1 });
    return think(brain, sense(world, a, target, bounds, target, world.time, land(), true))[3] > 0;
  };
}
// 조종사: 1초에 10번 판단한다. brain은 두뇌 값이나 (world, a, target, info) => [앞, 옆, 공격, 궁극기] 함수. land()는 지금 지형(ai-duel-maps.js의 duelTerrain).
// 숨은 상대는 마지막으로 본 자리만 안다. 그 자리에 없으면 가까운 풀부터 뒤진다. age는 라운드가 시작되고 지난 초.
export function createLearnedPilot(brain, { bounds = 20, halfX = 19, halfZ = 19, land = () => null, first = 0 } = {}) {
  if (typeof brain !== 'function') brain = growBrain(brain);
  let out = [0, 0, 0, 0], next = first, last = null, checked = new Set(), met = null, hurt = 0, health = 0, moved = 0, patience = 5;
  return {
    step(world, a, b, dt, { age = world.time, goHome = false } = {}) {
      if (a.hp <= 0 || b.hp <= 0) return;
      const ground = land(), seen = !world.hidden(b, a) && !(b.id === 'black' && world.time >= b.revealedUntil);
      if (seen || !last) { last = { x: b.x, z: b.z }; if (checked.size) checked = new Set(); }
      else if (ground?.bushes.length && Math.hypot(last.x - a.x, last.z - a.z) < 1.5) {
        for (const p of ground.bushes) if (Math.hypot(p.x - a.x, p.z - a.z) < 3) checked.add(p);
        let low = Infinity; for (const p of ground.bushes) { const d = Math.hypot(p.x - a.x, p.z - a.z); if (!checked.has(p) && d < low) { low = d; last = { x: p.x, z: p.z }; } }
        if (low === Infinity) checked = new Set();
      }
      const target = seen ? b : Object.create(b, { x: { value: last.x }, z: { value: last.z }, vx: { value: 0 }, vz: { value: 0 } });
      if (world.time >= next) { next = world.time + .1; out = typeof brain === 'function' ? brain(world, a, target, { land: ground, seen, age }) : think(brain, sense(world, a, target, bounds, b, age, ground, seen)); }
      let order = out;
      // 가려져서 2.5초 동안 못 만나거나 상대가 가만히 버티는데 5초 동안 피해가 없으면 기다리지 않고 찾아 나선다.
      if (met === null || a.hp + b.hp < health) hurt = world.time; health = a.hp + b.hp;
      if (met === null || Math.hypot(b.vx, b.vz) > 1) { moved = world.time; patience = 5; }
      if (met === null || (seen && (!ground || ground.sight(a, b)))) met = world.time;
      const waiting = world.time - Math.max(hurt, moved) > patience; if (waiting) patience = 1;
      if (world.time - met > 2.5 || waiting) { const to = ground?.way(a, target) ?? target, turn = Math.atan2(to.z - a.z, to.x - a.x) - Math.atan2(target.z - a.z, target.x - a.x); order = [Math.cos(turn), Math.sin(turn), out[2], out[3]]; }
      if (goHome) { // 독구름이 좁혀 오면 가운데로 간다. 학습에는 없던 규칙이라 따로 정한다.
        const spot = ground ? ground.way(a, { x: 0, z: 0 }) : { x: 0, z: 0 }, yaw = Math.atan2(target.z - a.z, target.x - a.x), home = Math.atan2(spot.z - a.z, spot.x - a.x) - yaw; order = [Math.cos(home), Math.sin(home), out[2], out[3]];
      }
      act(world, a, seen ? b : target, order, dt, halfX, halfZ, seen, ground?.blocked);
    },
  };
}
