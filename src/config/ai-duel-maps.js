// AI 대결 맵 4종(40 x 60 팀 경기장). 위쪽 절반만 그리고 아래쪽은 180° 돌린 같은 그림이다. 기호는 drawn-map.js.
// start는 두 사람이 시작하는 z 거리. 그 자리와 가운데 4칸은 비워 둔다.
import { drawnTeamMap, mirrorDrawnRows } from './drawn-map.js';
import { insideMapRect, mapBlocked, mapSightBlocked } from './event-maps.js?v=6';
const map = (id, name, icon, text, start, top) => Object.freeze({ id, name, icon, text, start, rows: mirrorDrawnRows(top), layout: () => drawnTeamMap(mirrorDrawnRows(top), { id: `ai-duel-${id}`, name, profile: id }) });
const E = '                    ';
export const AI_DUEL_MAPS = Object.freeze([
  map('open', '오픈 링', '🏟️', '가릴 것이 없어 사거리와 피하는 실력이 중요해요.', 7, Array(15).fill(E)),
  map('walls', '벽 미로', '🧱', '벽이 많아 공격을 막고 모퉁이에서 기습하기 좋아요.', 13, [
    E,
    '  ---   ----   ---  ',
    '  |              |  ',
    '  |  ##      ##  |  ',
    '     ##      ##     ',
    ' ---     ##     --- ',
    '     |        |     ',
    '     |        |     ',
    '  ## |        | ##  ',
    '  ##            ##  ',
    '      --------      ',
    '  |              |  ',
    '  |  ##      ##  |  ',
    '  |  ##      ##  |  ',
    E,
  ]),
  map('water', '호수 다리', '🌊', '물은 걸어서 못 건너지만 공격은 지나가요. 다리를 조심하세요.', 13, [
    E,
    '   ~~~~      ~~~~   ',
    '   ~~~~      ~~~~   ',
    E,
    ' ~~~            ~~~ ',
    ' ~~~   ~~~~~~   ~~~ ',
    ' ~~~   ~~~~~~   ~~~ ',
    E,
    E,
    '    ~~~~    ~~~~    ',
    '    ~~~~    ~~~~    ',
    '    ~~~~    ~~~~    ',
    E,
    ' ~~~~~        ~~~~~ ',
    ' ~~~~~        ~~~~~ ',
  ]),
  map('grass', '풀숲', '🌿', '풀 속에 있으면 3타일 밖에서는 보이지 않아요. 숨어서 다가가세요.', 13, [
    E,
    '  ****   **   ****  ',
    '  ****   **   ****  ',
    E,
    '    ****    ****    ',
    ' ** ****    **** ** ',
    ' **              ** ',
    '      ********      ',
    '  ***          ***  ',
    '  ***   ****   ***  ',
    '        ****        ',
    ' ****          **** ',
    ' ****  **  **  **** ',
    '       **  **       ',
    '  ***          ***  ',
  ]),
]);
export const aiDuelMap = id => AI_DUEL_MAPS.find(m => m.id === id) ?? AI_DUEL_MAPS[0];

// 배운 봇의 지형 감각: 걸을 수 있는지, 보이는지, 돌아가는 길, 가까운 풀.
const CELL = 2, R = .55, made = new WeakMap(), DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
export function duelTerrain(layout) {
  let got = made.get(layout); if (got) return got;
  const cols = Math.round(layout.halfWidth * 2 / CELL), rows = Math.round(layout.halfDepth * 2 / CELL), plain = !layout.walls.length && !layout.lakes.length;
  const at = (c, r) => ({ x: -layout.halfWidth + (c + .5) * CELL, z: -layout.halfDepth + (r + .5) * CELL }), clampTo = (v, n) => Math.max(0, Math.min(n - 1, v));
  const cell = p => clampTo(Math.floor((p.x + layout.halfWidth) / CELL), cols) + clampTo(Math.floor((p.z + layout.halfDepth) / CELL), rows) * cols;
  const blocked = (x, z) => mapBlocked(layout, x, z, R);
  const free = Array.from({ length: cols * rows }, (_, i) => { const p = at(i % cols, Math.floor(i / cols)); return !blocked(p.x, p.z); });
  const next = free.map((ok, i) => { if (!ok) return []; const c = i % cols, r = Math.floor(i / cols), open = (x, y) => x >= 0 && y >= 0 && x < cols && y < rows && free[y * cols + x];
    return DIRS.filter(([x, y]) => open(c + x, r + y) && open(c + x, r) && open(c, r + y)).map(([x, y]) => (r + y) * cols + c + x); });
  const fields = new Map();
  const field = goal => { let f = fields.get(goal); if (f) return f; f = new Int16Array(cols * rows).fill(-1); f[goal] = 0; const queue = [goal]; for (let h = 0; h < queue.length; h++) for (const n of next[queue[h]]) if (f[n] < 0) { f[n] = f[queue[h]] + 1; queue.push(n); } fields.set(goal, f); return f; };
  const line = (a, b, test, step) => { const d = Math.hypot(b.x - a.x, b.z - a.z), n = Math.ceil(d / step); for (let i = 1; i < n; i++) if (test(a.x + (b.x - a.x) * i / n, a.z + (b.z - a.z) * i / n)) return false; return true; };
  got = {
    blocked, plain, free, cols, rows, field, cell,
    sight: (a, b) => !layout.walls.length || line(a, b, (x, z) => mapSightBlocked(layout, x, z, .1), .5),
    // 걸어서 b로 가려면 지금 향할 곳. 똑바로 갈 수 있으면 b.
    way(a, b) {
      if (plain || line(a, b, blocked, .4)) return b;
      const f = field(cell(b)), here = cell(a), from = f[here] < 0 ? Infinity : f[here]; let best = -1, low = from;
      for (const n of next[here]) if (f[n] >= 0 && f[n] < low) { low = f[n]; best = n; }
      return best < 0 ? b : at(best % cols, Math.floor(best / cols));
    },
    // 각도 yaw로 막히지 않고 걸을 수 있는 거리(최대 6).
    room(a, yaw) { const c = Math.cos(yaw), s = Math.sin(yaw); for (let d = .75; d <= 6; d += .75) if (blocked(a.x + c * d, a.z + s * d)) return d - .75; return 6; },
    bush(a) { let best = null, low = Infinity; for (const b of layout.bushes) { const x = Math.max(b.x - b.width / 2 + .5, Math.min(b.x + b.width / 2 - .5, a.x)), z = Math.max(b.z - b.depth / 2 + .5, Math.min(b.z + b.depth / 2 - .5, a.z)), d = Math.hypot(x - a.x, z - a.z); if (d < low) { low = d; best = { x, z }; } } return best; },
    bushes: layout.bushes.flatMap(b => { const out = []; for (let x = b.x - b.width / 2 + 1; x < b.x + b.width / 2; x += 2) for (let z = b.z - b.depth / 2 + 1; z < b.z + b.depth / 2; z += 2) out.push({ x, z }); return out; }),
    bushAt: (x, z) => layout.bushes.some(b => insideMapRect(x, z, b)),
  };
  made.set(layout, got); return got;
}
