// Cream (정식 시즌 1-4, public release 2027-03-16 00:00 KST; test page before that). See specs/characters/cream.md.
export const CREAM_MODEL = 'cream/normal/model-motions.glb';

export const CREAM = {
  maxHealth: 6300, moveSpeedMultiplier: 1, maxAmmo: 3, reloadDuration: 1.5, attackCooldown: .5, attackWindup: .1,
  attackRange: 9, throwSpeed: 18, creamDamage: 2600, creamRadius: 2.25,
  // Bots only: the distance they keep and how often they dodge. Tuned so an assassin (Green) still beats this thrower.
  attackPerceptionMinRange: 7.6, pursuesWhileLowHealth: true,
  // Bots fly away at or below this share of health, or when an enemy is this close.
  botFleeHealth: .5, botFleeRange: 3.5,
  projectileDodgeDuration: .28, projectileDodgeSpeedMultiplier: 1, projectileDodgeDetectionRange: 20, projectileDodgeThreatOnly: true,
  projectileDodgeCooldown: .9, projectileDodgeChance: 1,
  description: '벽 너머로 크림 병을 빠르게 연달아 던지고 위험할 때 날아서 빠져나가는 투척수입니다.',
  basicAttack: { name: '크림 병 투척', description: '9타일 안의 조준한 곳에 크림 병을 빠르게 던집니다. 떨어진 곳의 반경 2.25타일 안에 있는 적에게 2,600 피해를 줍니다. 벽 너머로도 던질 수 있습니다.' },
  ultimate: {
    name: '도망치기', chargeRequired: 5, motionWindup: .1, duration: 1, speed: 8, range: 8, height: 2.6,
    description: '1초 동안 날아올라 최대 8타일을 이동합니다. 나는 동안 방향을 바꿀 수 있고 벽을 넘으며 새로 들어오는 공격을 받지 않습니다. 이미 걸린 독과 독가스 피해는 받습니다. 나는 동안에는 공격과 가젯을 쓸 수 없습니다. 적에게 일반 공격을 5회 맞히면 충전됩니다.',
  },
  gadget: {
    name: '깨진 유리병', kind: 'empowerAttack', effect: 'brokenGlass', cooldown: 14, shards: 8, shardRange: 2.5, shardSpeed: 14, shardDamage: 600, shardHitLimit: 2,
    // 끝까지 날아간 조각은 바닥에 남는다: groundDelay초 뒤부터 조각 주위 groundRadius타일의 적에게 groundInterval초마다 shardDamage(여러 조각이 겹쳐도 한 번).
    groundRadius: 1, groundDelay: .5, groundInterval: 1,
    summary: '다음 크림 병이 떨어질 때 유리 조각 8개가 사방 2.5타일로 튑니다. 조각마다 600 피해를 주며 같은 적은 최대 2개까지 맞습니다. 적에게 맞지 않고 끝까지 날아간 조각은 바닥에 남아, 밟고 있는 적에게 1초마다 600 피해를 줍니다. 바닥의 조각은 가젯을 다시 쓰거나 크림이 쓰러지면 사라집니다. 조각은 궁극기를 충전하지 않습니다.',
  },
};
