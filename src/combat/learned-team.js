// 녹아웃 3대3을 스스로 배운 팀의 두뇌(tools/learn-team.mjs가 배운 값으로 움직인다). 1대1 두뇌(learned-bot.js)의 입력 47개에
// 나머지 적 둘, 우리 편 둘, 남은 인원, 독구름을 더해서 본다. 누구를 노릴지도 배운다.
import { act, growBrain, sense } from './learned-bot.js';
const BASE = 47, TEAM = 26, IN = BASE + TEAM, HID = 16, OUT = 4, PICK = 5;
export const TEAM_BRAIN_SIZE = (IN + 1) * HID + (HID + 1) * OUT + PICK;
// 1대1 두뇌에서 시작한다. 새 입력의 값은 0이고, 노리는 상대는 가까운 적부터라서 하던 행동은 그대로다.
export function teamBrain(w) {
  if (w.length === TEAM_BRAIN_SIZE) return w; const old = growBrain(w), out = []; let k = 0;
  for (let i = 0; i < HID; i++) { for (let j = 0; j <= BASE; j++) out.push(old[k++]); for (let j = 0; j < TEAM; j++) out.push(0); }
  while (k < old.length) out.push(old[k++]); return out.concat([1, 0, .8, .15, 0]);
}
function think(w, x) {
  const h = new Array(HID), out = [0, 0, 0, 0]; let k = 0;
  for (let i = 0; i < HID; i++) { let s = w[k++]; for (let j = 0; j < IN; j++) s += w[k++] * x[j]; h[i] = Math.tanh(s); }
  for (let i = 0; i < OUT; i++) { let s = w[k++]; for (let j = 0; j < HID; j++) s += w[k++] * h[j]; out[i] = s; }
  return out;
}
const gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), life = a => Math.max(0, a.hp) / a.d.maxHealth;
// 한 명을 조종한다. 1초에 10번 판단한다. friends와 foes는 자신을 뺀 우리 편과 적 전원, safe는 독구름이 없는 직사각형(없으면 null).
export function createTeamPilot(brain, { land, halfX = 19, halfZ = 29, first = 0 }) {
  brain = teamBrain(brain); const last = new Map(), pick = brain.slice(-PICK); let out = [0, 0, 0, 0], next = first, target = null, met = first;
  return {
    step(world, a, friends, foes, dt, safe = null) {
      if (a.hp <= 0) return; const t = world.time, seen = b => !world.hidden(b, a) && !(b.id === 'black' && t >= b.revealedUntil);
      if (t >= next || !target || target.hp <= 0) {
        next = t + .1; const alive = foes.filter(b => b.hp > 0); if (!alive.length) return;
        for (const b of alive) if (seen(b) || !last.has(b)) last.set(b, { x: b.x, z: b.z });
        // 낮을수록 먼저 노린다: 거리, 체력, 벽에 가려짐, 바꾸기 귀찮음, 우리 편도 가까운지.
        const cost = b => { const p = last.get(b), near = friends.reduce((s, f) => f.hp > 0 ? Math.min(s, gap(f, p)) : s, 20); return pick[0] * gap(a, p) / 10 + pick[1] * life(b) + pick[2] * (land.sight(a, p) ? 0 : 1) - pick[3] * (b === target ? 1 : 0) + pick[4] * near / 10 + (seen(b) ? 0 : 1); };
        target = alive.map(b => [cost(b), b]).sort((p, q) => p[0] - q[0])[0][1];
        const ghost = b => { const p = last.get(b); return seen(b) ? b : Object.create(b, { x: { value: p.x }, z: { value: p.z }, vx: { value: 0 }, vz: { value: 0 } }); }, b = ghost(target), near = [];
        for (const p of world.projectiles) if (p.owner?.team && p.owner.team !== a.team && t >= p.start && Math.hypot(p.x - a.x, p.z - a.z) < 9) near.push({ x: p.x, z: p.z, yaw: p.yaw, speed: p.speed, start: p.start, owner: target });
        const x = sense({ time: t, projectiles: near, range: world.range, hidden: world.hidden }, a, b, 20, target, t, land, seen(target));
        const d = gap(a, b) || 1, c = (b.x - a.x) / d, s = (b.z - a.z) / d, turn = (u, v) => [u * c + v * s, -u * s + v * c], size = v => Math.max(-1.5, Math.min(1.5, v / 12));
        const list = (all, count, extra) => { for (let i = 0; i < count; i++) { const o = all[i]; if (!o) { x.push(0, 0, 0, 0, 0, ...(extra ? [0] : [])); continue; } const p = extra ? ghost(o) : o, q = turn(p.x - a.x, p.z - a.z); x.push(1, size(q[0]), size(q[1]), life(o), gap(a, p) <= world.range(o) ? 1 : 0); if (extra) x.push(seen(o) ? 1 : 0); } };
        const mates = friends.filter(f => f.hp > 0).sort((p, q) => gap(a, p) - gap(a, q));
        list(alive.filter(o => o !== target).sort((p, q) => gap(a, last.get(p)) - gap(a, last.get(q))), 2, true); list(mates, 2, false);
        const home = turn(-a.x, -a.z), far = Math.hypot(home[0], home[1]) || 1, room = safe ? Math.min(safe.x - Math.abs(a.x), safe.z - Math.abs(a.z)) : 10;
        x.push((mates.length + 1 - alive.length) / 2, home[0] / far, home[1] / far, Math.max(-1, Math.min(1, room / 10)));
        out = think(brain, x);
      }
      const see = seen(target), p = last.get(target), b = see ? target : Object.create(target, { x: { value: p.x }, z: { value: p.z }, vx: { value: 0 }, vz: { value: 0 } }); let order = out;
      if (see && land.sight(a, b)) met = t;
      const head = to => { const y = Math.atan2(to.z - a.z, to.x - a.x) - Math.atan2(b.z - a.z, b.x - a.x); return [Math.cos(y), Math.sin(y), out[2], out[3]]; };
      if (t - met > 2.5) order = head(land.way(a, b)); // 한동안 못 만나면 찾아 나선다.
      if (safe && (Math.abs(a.x) > safe.x - 1.5 || Math.abs(a.z) > safe.z - 1.5)) order = head(land.way(a, { x: 0, z: 0 })); // 독구름은 규칙으로 피한다.
      act(world, a, b, order, dt, halfX, halfZ, see, land.blocked);
    },
  };
}
