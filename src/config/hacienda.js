// Hacienda (정식 시즌 1-3, public release 2027-02-23 00:00 KST; test page before that). See specs/characters/hacienda.md.
export const HACIENDA_MODEL = 'hacienda/normal/model-motions.glb';

export const HACIENDA = {
  maxHealth: 8000, moveSpeedMultiplier: 1, maxAmmo: 3, reloadDuration: 1.4, attackCooldown: .6,
  // hexRadius: centre to corner. hexDelay: from placing the hexagon to its burst.
  attackRange: 8.5, hexRadius: 2.25, hexDelay: .3, hexDamage: 2100,
  attackPerceptionMinRange: 6, pursuesWhileLowHealth: true,
  projectileDodgeDuration: .28, projectileDodgeSpeedMultiplier: 1, projectileDodgeDetectionRange: 20, projectileDodgeThreatOnly: true,
  projectileDodgeCooldown: .9, projectileDodgeChance: .5,
  description: '육각형 구역을 깔아 자리를 차지하는 영역 장악형입니다.',
  basicAttack: { name: '육각형 구역', description: '8.5타일 안의 조준한 곳에 육각형 한 칸을 깝니다. 0.3초 뒤에 터져 칸 안의 적에게 2,100 피해를 줍니다. 벽 너머에도 깔 수 있습니다.' },
  ultimate: {
    name: '영역 확장', chargeRequired: 5, duration: 6, cells: 5, cameraZoom: 1.25,
    description: '6초 동안 일반 공격이 서로 맞닿은 육각형 5칸으로 넓어지고 화면이 넓게 보입니다. 같은 적이 여러 칸에 걸려도 피해는 한 번만 받습니다. 적에게 일반 공격을 5회 맞히면 충전됩니다.',
  },
  gadget: {
    name: '농장 울타리', kind: 'empowerAttack', effect: 'fence', cells: 2, instantCharge: .4, cooldown: 15, duration: 3, slowPercent: .4,
    summary: '궁극기를 바로 40%(2회분) 충전합니다. 다음 일반 공격은 나란히 붙은 육각형 2칸으로 깔리고, 터진 뒤 3초 동안 남아 안에 있는 적의 이동 속도를 40% 줄입니다. 탄약을 쓰지 않습니다.',
  },
};

// Hexagon centres around an aimed point. Five cells: three across the far row, two across the near row, all touching.
const FIVE = [[.6, -1], [.6, 0], [.6, 1], [-.9, -.5], [-.9, .5]]; // [forward × radius, side × cell width]
const PAIR = [[0, -.5], [0, .5]]; // 농장 울타리: side by side, the aimed point in the middle
export function hexCells(center, yaw, radius, count = 1) {
  if (count === 1) return [{ x: center.x, z: center.z }];
  const layout = count === 5 ? FIVE : count === 2 ? PAIR : null;
  if (layout) return layout.map(([f, s]) => { const ahead = f * radius, side = s * radius * Math.sqrt(3); return { x: center.x + Math.cos(yaw) * ahead - Math.sin(yaw) * side, z: center.z + Math.sin(yaw) * ahead + Math.cos(yaw) * side }; });
  return Array.from({ length: count }, (_, i) => {
    const angle = yaw + i * Math.PI * 2 / count;
    return { x: center.x + Math.cos(angle) * radius, z: center.z + Math.sin(angle) * radius };
  });
}
// Corners point along yaw + n × 60°.
export function insideHex(cell, yaw, radius, point) {
  const x = point.x - cell.x, z = point.z - cell.z, reach = radius * Math.sqrt(3) / 2 + 1e-9;
  for (let i = 0; i < 3; i++) { const angle = yaw + Math.PI / 6 + i * Math.PI / 3; if (Math.abs(x * Math.cos(angle) + z * Math.sin(angle)) > reach) return false; }
  return true;
}
