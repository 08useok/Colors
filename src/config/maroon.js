export const MAROON_MODEL = 'maroon/normal/model-motions.glb';
export const MAROON = {
  maxHealth: 11000, moveSpeedMultiplier: 1.3, maxAmmo: 3, reloadDuration: 1.2, attackCooldown: .55,
  attackRange: 3.5, attackOffset: 1.5, attackRadius: 2,
  attackDamage: 1300, pursuesWhileLowHealth: true, attackImpactTimes: [4 / 30, 10 / 30],
  description: '가드로 버티고 원투로 반격하는 근접 탱커입니다. 정식 테스트판에서 시험할 수 있습니다.',
  basicAttack: { name: '카운터 원투', description: '조준 방향 앞 1.5타일을 중심으로 반경 2타일 안의 적을 두 번 때려 타격당 1,300 피해를 줍니다.' },
  ultimate: {
    name: '챔피언의 라운드', chargeRequired: 5, range: 7, duration: 2, knockback: 5, damageReduction: .5,
    description: '조준 방향으로 1·1·5타일을 전진하며 1,100·1,100·1,800 피해를 줍니다. 전진 중 받는 피해가 50% 감소하고, 타격마다 적을 1·1·5타일 밀어냅니다.',
    stages: [
      { distance: 1, seconds: .5, damage: 1100, knockback: 1 },
      { distance: 1, seconds: .5, damage: 1100, knockback: 1 },
      { distance: 5, seconds: 1, damage: 1800, knockback: 5, finisher: true },
    ],
  },
  gadget: {
    name: '카운터 가드', kind: 'guard', cooldown: 18, duration: 1.8, damageReduction: .7, counterDamage: 600,
    summary: '1.8초 동안 받는 피해가 70% 감소합니다. 피해를 받으면 다음으로 적중한 일반 공격 타격의 피해가 600 증가합니다.',
  },
};
