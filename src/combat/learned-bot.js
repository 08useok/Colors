// 스스로 배운 봇의 두뇌(tools/learn-bot.mjs가 배운 값으로 움직인다). 게임과 학습 도구가 함께 쓴다.
const IN = 31, HID = 16, OUT = 4;
export const BRAIN_SIZE = (IN + 1) * HID + (HID + 1) * OUT;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function think(w, x) {
  const h = new Array(HID), out = [0, 0, 0, 0]; let k = 0;
  for (let i = 0; i < HID; i++) { let s = w[k++]; for (let j = 0; j < IN; j++) s += w[k++] * x[j]; h[i] = Math.tanh(s); }
  for (let i = 0; i < OUT; i++) { let s = w[k++]; for (let j = 0; j < HID; j++) s += w[k++] * h[j]; out[i] = s; }
  return out;
}
// 상대를 바라보는 방향이 앞이 되도록 돌려서 본다. b는 보이는 상대, shooter는 투사체 주인.
export function sense(world, a, b, bounds, shooter = b, age = world.time) {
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
  return x;
}
// 생각한 대로 dt초 동안 움직이고 공격한다. 이동 속도와 조준 오차는 기존 봇과 같다.
export function act(world, a, b, out, dt, halfX, halfZ = halfX, seen = true) {
  const [f, s, fire, cast] = out, t = world.time;
  if (seen && cast > 0) world.cast(a, b);
  if (seen && fire > 0) world.fire(a, b);
  const free = t >= a.lockUntil && t >= a.frozenUntil && !(t < (a.stunUntil ?? 0)) && !(t < (a.rootUntil ?? 0)) && !a.salmonAirborne && !a.wave && !a.dash && !a.leap && !a.flight && !a.pull && !a.pulling, size = Math.hypot(f, s);
  const speed = free && size > .2 ? 8 * a.d.moveSpeedMultiplier * (t < a.slowUntil ? 1 - a.slow : 1) * world.gunSpeed(a) : 0;
  const yaw = Math.atan2(b.z - a.z, b.x - a.x), c = Math.cos(yaw), n = Math.sin(yaw), px = a.x, pz = a.z;
  if (speed) { a.x = clamp(a.x + (f * c - s * n) / size * speed * dt, -halfX, halfX); a.z = clamp(a.z + (f * n + s * c) / size * speed * dt, -halfZ, halfZ); }
  if (free && dt > 0) { a.vx = (a.x - px) / dt; a.vz = (a.z - pz) / dt; a.angle = yaw; }
}
// 게임용 조종사: 1초에 10번 판단한다. 숨은 상대는 마지막으로 본 자리로만 안다. age는 라운드가 시작되고 지난 초.
export function createLearnedPilot(brain, { bounds = 20, halfX = 19, halfZ = 19 } = {}) {
  let out = [0, 0, 0, 0], next = 0, last = null;
  return {
    step(world, a, b, dt, { age = world.time, goHome = false } = {}) {
      if (a.hp <= 0 || b.hp <= 0) return;
      const seen = !world.hidden(b, a) && !(b.id === 'black' && world.time >= b.revealedUntil);
      if (seen || !last) last = { x: b.x, z: b.z };
      const target = seen ? b : Object.create(b, { x: { value: last.x }, z: { value: last.z }, vx: { value: 0 }, vz: { value: 0 } });
      if (world.time >= next) { next = world.time + .1; out = think(brain, sense(world, a, target, bounds, b, age)); }
      let order = out;
      if (goHome) { // 독구름이 좁혀 오면 가운데로 간다. 학습에는 없던 규칙이라 따로 정한다.
        const yaw = Math.atan2(target.z - a.z, target.x - a.x), home = Math.atan2(-a.z, -a.x) - yaw; order = [Math.cos(home), Math.sin(home), out[2], out[3]];
      }
      act(world, a, seen ? b : target, order, dt, halfX, halfZ, seen);
    },
  };
}
