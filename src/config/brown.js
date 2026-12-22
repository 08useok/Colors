// Brown (정식 시즌 1-3, release 2027-02-02; test page only until then). See specs/characters/brown.md.
// No Brown model yet: White's rig tinted brown stands in until his own model is made.
export const BROWN_STAND_IN = { model: 'white/normal/classic-locomotion.glb', tint: 0x9a5a22 };

export const BROWN = {
  maxHealth: 8000, moveSpeedMultiplier: 1, maxAmmo: 3, reloadDuration: 1.4, attackCooldown: .6,
  attackRange: 11, gearSpeed: 20, gearDamage: 1800, gearRadius: .3, gearMaxHits: 3, gearBounceRange: 5,
  // Bots keep the enemy at the edge of the range and dodge shots like the other ranged characters.
  attackPerceptionMinRange: 10, pursuesWhileLowHealth: true,
  projectileDodgeDuration: .28, projectileDodgeSpeedMultiplier: 1, projectileDodgeDetectionRange: 20, projectileDodgeThreatOnly: true,
  projectileDodgeCooldown: .9, projectileDodgeChance: .5,
  description: '튕기는 톱니로 견제하고 회복 장치로 자리를 지키는 중거리 지원형입니다.',
  basicAttack: { name: '튕기는 톱니', description: '11타일까지 톱니를 던져 1,800 피해를 줍니다. 톱니는 맞은 적에게서 5타일 안의 가장 가까운 다른 적에게 튕기며, 최대 3명까지 맞힙니다. 벽을 통과하지 않습니다.' },
  ultimate: {
    name: '회복 장치', chargeRequired: 5, range: 6, radius: 4.5, deviceHealth: 5000, healPerSecond: 1000, healInterval: .5,
    description: '6타일 안에 체력 5,000인 회복 장치를 설치합니다. 반경 4.5타일 안의 아군과 브라운을 초당 1,000 회복하고 부서질 때까지 남습니다. 한 번에 1개만 둘 수 있습니다. 적에게 일반 공격을 5회 맞히면 충전됩니다.',
  },
  gadget: {
    name: '긴급 보호', kind: 'stationGuard', cooldown: 15, duration: 3, damageReduction: .4,
    summary: '3초 동안 브라운과 회복 장치 범위 안의 아군이 받는 피해가 40% 감소합니다. 장치가 없어도 브라운은 보호받습니다.',
  },
};
