// Olive (정식 시즌 1-4, 2027-04-06 예정; test page before that). See specs/characters/olive.md.
export const OLIVE = {
  maxHealth: 8600, moveSpeedMultiplier: 1, maxAmmo: 3, reloadDuration: 1.6, attackCooldown: .6, attackWindup: .1,
  // panRadius: half of the 1.5-tile width. The pan passes through enemies, never through walls.
  attackRange: 7, bulletSpeed: 12, panReturnSpeed: 15, panDamage: 2000, panRadius: .75, panWallRadius: .3, panCatchAmmo: .5,
  attackPerceptionMinRange: 6.7, botAimLeadFactor: 1, botTrackTargetDuringWindup: true, botAvoidLandingZones: true, pursuesWhileLowHealth: true,
  projectileDodgeDuration: .28, projectileDodgeSpeedMultiplier: 1, projectileDodgeDetectionRange: 20, projectileDodgeThreatOnly: true,
  projectileDodgeCooldown: .9, projectileDodgeChance: .7,
  description: '식용유를 깔아 적을 늦추고, 되돌아오는 프라이팬으로 두 번 때리는 영역 장악형입니다.',
  basicAttack: { name: '회전 프라이팬', description: '프라이팬을 7타일까지 던집니다. 나갈 때와 돌아올 때 지나가는 모든 적에게 각각 2,000 피해를 줍니다. 벽을 통과하지 않습니다. 돌아온 프라이팬을 받으면 탄약 0.5칸을 얻습니다.' },
  ultimate: {
    name: '식용유 투하', chargeRequired: 8, range: 7, delay: .5, radius: 3, duration: 8, slowPercent: .25, panBonusDamage: 700, burnDamage: 500, burnDuration: 3,
    description: '7타일 안에 식용유를 던져 0.5초 뒤 반경 3타일 장판을 8초 동안 만듭니다. 장판 위의 적은 이동 속도가 25% 느려지고, 프라이팬에 맞을 때마다 700 피해를 더 받고 화상을 입습니다. 화상은 장판을 벗어나도 3초 동안 1초마다 500 피해를 주고, 다시 맞으면 겹치지 않고 3초로 늘어납니다. 장판은 1개만 둘 수 있습니다. 프라이팬을 8번 맞히면 충전됩니다. 나갈 때와 돌아올 때를 따로 세고, 여러 명을 맞혀도 한 번으로 셉니다.',
  },
  gadget: {
    name: '점화', kind: 'ignite', cooldown: 14, duration: 4, burnDamage: 500, panDamage: 500,
    summary: '깔아 둔 식용유에 불을 붙여 최대 4초 동안 1초마다 500 피해를 줍니다. 불이 꺼지면 장판도 사라집니다. 장판이 없으면 다음 프라이팬에 불이 붙어 맞힐 때마다 500 피해를 더 줍니다. 불에 닿은 적은 3초 동안 1초마다 500 피해를 주는 화상도 입습니다.',
  },
};
