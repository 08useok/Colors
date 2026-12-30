// 듀오 링: 2대2 녹아웃(정식 테스트판). 규칙과 맵 3종. 라운드 진행은 knockout.js를 그대로 쓴다. specs/duo-ring.md.
// 맵은 2타일 칸으로 그린 30 x 40 경기장의 위쪽 절반이다. 아래쪽은 180° 돌린 같은 그림이고, 기호는 drawn-map.js.
import { drawnMap, mirrorDrawnRows } from './drawn-map.js';

export const DUO_RULES = Object.freeze({ winsRequired: 2, countdown: 3, intermission: 3, roundSeconds: 60, poisonStarts: 30, poisonCloses: 55 });
export const DUO_ARENA = Object.freeze({ halfWidth: 15, halfDepth: 20, spawnZ: 17 });
// 나, 짝, 상대 둘의 시작 자리 [x, z].
export const DUO_SPAWNS = Object.freeze([[-4, -17], [4, -17], [-4, 17], [4, 17]]);
// 경기장 둘레의 벽(부서지지 않는다).
export const DUO_BORDER = Object.freeze([{ x: -15.3, z: 0, width: .6, depth: 41.2 }, { x: 15.3, z: 0, width: .6, depth: 41.2 }, { x: 0, z: -20.3, width: 30, depth: .6 }, { x: 0, z: 20.3, width: 30, depth: .6 }]);

// 독이 없는 가운데 직사각형. poisonStarts부터 줄어 poisonCloses에 사라진다.
export function duoSafeArea(elapsed) {
  const t = Math.max(0, Math.min(1, (DUO_RULES.poisonCloses - elapsed) / (DUO_RULES.poisonCloses - DUO_RULES.poisonStarts)));
  return { x: (DUO_ARENA.halfWidth - .5) * t, z: (DUO_ARENA.halfDepth - .5) * t };
}

const map = (id, name, icon, text, top) => { const rows = mirrorDrawnRows(top); return Object.freeze({ id, name, icon, text, rows, layout: () => drawnMap(rows, { id: `duo-${id}`, name, profile: id }) }); };
const E = '               ';
export const DUO_MAPS = Object.freeze([
  map('pillars', '쌍둥이 기둥', '🧱', '기둥 뒤에 숨거나 돌아가며 싸우기 좋아요.', [
    E,
    E,
    '  **       **  ',
    '  ##  ---  ##  ',
    E,
    '***   ***   ***',
    '***         ***',
    '    ##   ##    ',
    '    ##   ##    ',
    '  *         *  ',
  ]),
  map('ponds', '연못 다리', '🌊', '물은 걸어서 못 건너지만 공격은 지나가요.', [
    E,
    E,
    '   --     --   ',
    E,
    ' ~~~  ***  ~~~ ',
    ' ~~~       ~~~ ',
    E,
    '     ~~~~~     ',
    '  #         #  ',
    '  #  *   *  #  ',
  ]),
  map('grove', '풀숲 골목', '🌿', '풀이 많아서 둘이 나눠 숨어 기습하기 좋아요.', [
    E,
    E,
    '  |   ***   |  ',
    '  |   ***   |  ',
    E,
    ' ****  #  **** ',
    ' ****  #  **** ',
    E,
    '---  ** **  ---',
    '     ** **     ',
  ]),
]);
