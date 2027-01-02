// Clover (정식 시즌 1-4, 2027-04-06 예정; test page before that). See specs/characters/clover.md.
export const CLOVER = {
  maxHealth: 7200, moveSpeedMultiplier: 1, maxAmmo: 3, reloadDuration: 1.2, attackCooldown: .35,
  // cloverRadius: half of the 0.7-tile width.
  attackRange: 9, bulletSpeed: 18, cloverDamage: 2000, cloverRadius: .35,
  // 행운 지수: +1~5 at random per basic hit, one orbiting clover each, 36 at most; lost only on death.
  luckPerHit: 5, luckMax: 36,
  orbits: [{ count: 2, radius: 1, spin: 180 }, { count: 8, radius: 2, spin: -135 }, { count: 18, radius: 3, spin: 90 }, { count: 8, radius: 4, spin: -60 }],
  orbitDamage: 300, orbitInterval: .5, orbitHitLimit: 3, orbitSize: .35,
  // Bots only: from this much luck on they walk in so the clovers reach.
  botCloseLuck: 28, botCloseDistance: 2.5, attackPerceptionMinRange: 8.5, botAimLeadFactor: .5, pursuesWhileLowHealth: true,
  projectileDodgeDuration: .28, projectileDodgeSpeedMultiplier: 1, projectileDodgeDetectionRange: 20, projectileDodgeThreatOnly: true,
  projectileDodgeCooldown: 1.2, projectileDodgeChance: .4,
  description: '공격을 맞힐수록 몸 주위를 도는 클로버가 늘어나, 처음에는 멀리서 견제하고 나중에는 다가가 압박하는 성장형입니다.',
  basicAttack: { name: '클로버 투척', description: '9타일까지 클로버를 던져 처음 맞은 적에게 2,000 피해를 줍니다. 벽과 적을 통과하지 않습니다. 맞힐 때마다 행운 지수가 1~5 늘고, 지수 1마다 클로버 1개가 몸 주위를 돕니다(최대 36개, 가장 먼 것은 4타일). 도는 클로버에 닿은 적은 0.5초마다 클로버 1개당 300, 최대 900 피해를 받습니다. 행운 지수는 쓰러질 때만 사라집니다.' },
  ultimate: {
    name: '행운의 회전', chargeRequired: 6, duration: 5, speedBonus: .5,
    description: '5초 동안 이동 속도와 클로버의 회전 속도가 50% 빨라집니다. 행운 지수는 줄지 않습니다. 적에게 일반 공격을 6회 맞히면 충전됩니다.',
  },
  gadget: {
    name: '행운 증폭', kind: 'luckBoost', cooldown: 14, hits: 3, duration: 10, luckPerHit: 5, fullLuckCharge: 1 / 3,
    summary: '10초 안에 맞히는 다음 일반 공격 3회는 행운 지수를 무조건 5씩 올립니다. 행운 지수가 36이면 대신 궁극기를 바로 33.3% 충전합니다.',
  },
};
