export const MAROON_MODEL = 'maroon/normal/model-motions.glb';
export const MAROON = {
  maxHealth: 11000, moveSpeedMultiplier: 1.3, maxAmmo: 3, reloadDuration: 1.2, attackCooldown: .55,
  attackRange: 3.5, attackOffset: 1.5, attackRadius: 2,
  attackDamage: 1300, pursuesWhileLowHealth: true, attackImpactTimes: [4 / 30, 10 / 30],
  description: '가드로 버티고 원투로 반격하는 근접 탱커입니다.',
  basicAttack: { name: '카운터 원투', description: '조준 방향 앞 1.5타일을 중심으로 반경 2타일 안의 적을 두 번 때립니다. 타격당 1,300, 두 타격이 모두 적중하면 2,600 피해를 줍니다.' },
  ultimate: {
    name: '챔피언의 라운드', chargeRequired: 5, range: 7, duration: 2, knockback: 5, damageReduction: .5,
    description: '2초 동안 조준 방향으로 1·1·5타일을 전진하며 1,100·1,100·1,800 피해를 줍니다. 받는 피해가 50% 감소하고, 타격마다 적을 1·1·5타일 밀어냅니다. 이동 경로에 있는 파괴 가능한 벽을 부숩니다. 적에게 일반 공격을 5회 맞히면 충전됩니다.',
    stages: [
      { distance: 1, seconds: .5, damage: 1100, knockback: 1 },
      { distance: 1, seconds: .5, damage: 1100, knockback: 1 },
      { distance: 5, seconds: 1, damage: 1800, knockback: 5, finisher: true },
    ],
  },
  gadget: {
    name: '카운터 가드', kind: 'guard', cooldown: 18, duration: 1.8, damageReduction: .7, counterDamage: 600,
    summary: '1.8초 동안 받는 피해가 70% 감소합니다. 가드 중 피해를 받으면 다음에 적중하는 일반 공격 타격에 추가 피해 600이 붙습니다. 추가 피해는 한 번만 적용되며, 공격이 빗나가도 유지됩니다.',
  },
};
