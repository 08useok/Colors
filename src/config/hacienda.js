// Hacienda (정식 시즌 1-3, release 2027-02-23; test page only until then). See specs/characters/hacienda.md.
// No model of their own yet: White's rig tinted mustard gold stands in.
export const HACIENDA_STAND_IN = { model: 'white/normal/classic-locomotion.glb', tint: 0x9e8022 };

export const HACIENDA = {
  maxHealth: 8000, moveSpeedMultiplier: 1, maxAmmo: 3, reloadDuration: 1.4, attackCooldown: .6,
  // hexRadius: centre to corner. hexDelay: from placing the hexagon to its burst.
  attackRange: 7, hexRadius: 1.5, hexDelay: .5, hexDamage: 2000,
  attackPerceptionMinRange: 6, pursuesWhileLowHealth: true,
  projectileDodgeDuration: .28, projectileDodgeSpeedMultiplier: 1, projectileDodgeDetectionRange: 20, projectileDodgeThreatOnly: true,
  projectileDodgeCooldown: .9, projectileDodgeChance: .5,
  description: '육각형 구역을 깔아 자리를 차지하는 영역 장악형입니다.',
  basicAttack: { name: '육각형 구역', description: '7타일 안의 조준한 곳에 육각형 한 칸을 깝니다. 0.5초 뒤에 터져 칸 안의 적에게 2,000 피해를 줍니다. 벽 너머에도 깔 수 있습니다.' },
  ultimate: {
    name: '영역 확장', chargeRequired: 5, duration: 6, cells: 3, cameraZoom: 1.25,
    description: '6초 동안 일반 공격이 서로 맞닿은 육각형 3칸으로 넓어지고 화면이 넓게 보입니다. 같은 적이 여러 칸에 걸려도 피해는 한 번만 받습니다. 적에게 일반 공격을 5회 맞히면 충전됩니다.',
  },
  gadget: {
    name: '농장 울타리', kind: 'empowerAttack', effect: 'fence', cooldown: 15, duration: 3, slowPercent: .4,
    summary: '다음 일반 공격의 육각형이 터진 뒤 3초 동안 남아 안에 있는 적의 이동 속도를 40% 줄입니다. 탄약을 쓰지 않습니다.',
  },
};

// Hexagon centres around an aimed point. Three cells meet at that point, each touching the other two.
export function hexCells(center, yaw, radius, count = 1) {
  if (count === 1) return [{ x: center.x, z: center.z }];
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
