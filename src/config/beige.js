// Beige (정식 시즌 1-4, public release 2027-03-16 00:00 KST; test page before that). See specs/characters/beige.md.
export const BEIGE_MODEL = 'beige/normal/model-motions.glb';

export const BEIGE = {
  maxHealth: 7600, moveSpeedMultiplier: 1, maxAmmo: 3, reloadDuration: 1.7, attackCooldown: .5,
  // needleRadius: half of the 0.4-tile width.
  attackRange: 10, bulletSpeed: 24, needleDamage: 2500, needleRadius: .2,
  attackPerceptionMinRange: 8, pursuesWhileLowHealth: true,
  projectileDodgeDuration: .28, projectileDodgeSpeedMultiplier: 1, projectileDodgeDetectionRange: 20, projectileDodgeThreatOnly: true,
  projectileDodgeCooldown: .9, projectileDodgeChance: .5,
  description: '바늘로 견제하다가 실타래로 적 한 명을 끌어오는 포획형입니다.',
  basicAttack: { name: '바늘 투척', description: '10타일까지 바늘을 던져 처음 맞은 적에게 2,500 피해를 줍니다. 벽과 적을 통과하지 않습니다.' },
  ultimate: {
    name: '실타래 포획', chargeRequired: 3, range: 12, radius: .4, speed: 22, damage: 1200, rechargePerHit: 0,
    pullSpeed: 14, pullDistance: 1.5, stunDuration: .3, pullLimit: 2.5,
    description: '12타일까지 실타래를 던져 처음 맞은 적에게 1,200 피해를 주고 베이지 앞 1.5타일까지 끌어온 뒤 0.3초 기절시킵니다. 끌려오는 적은 움직이거나 공격할 수 없습니다. 끌어오는 동안 베이지는 움직일 수 있지만 공격할 수 없습니다. 벽을 통과하지 않습니다. 적에게 일반 공격을 3회 맞히면 충전됩니다.',
  },
  gadget: {
    name: '찌르기', kind: 'stab', cooldown: 16, range: 2.5, width: .8, delay: .1, damage: 3000, stunDuration: .4,
    summary: '앞쪽 2.5타일 안의 적 한 명을 큰 바늘로 찔러 3,000 피해를 주고 0.4초 기절시킵니다. 탄약을 쓰지 않습니다. 쓰면 궁극기를 바로 30% 충전합니다.', instantCharge: .3,
  },
};
