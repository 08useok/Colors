// Tan (정식 시즌 1-3, public release 2027-02-23 00:00 KST; test page before that). See specs/characters/tan.md.
export const TAN_MODEL = 'tan/normal/model-motions-60k.glb';

// Five guns, pistol to minigun. The ultimate moves up one step; the engine copies the current gun onto the fighter's
// own definition (a.d). damage is per bullet; maxHealthShare adds that share of the target's max health per bullet.
export const TAN_GUNS = [
  { name: '권총', perk: '치고 빠지기', maxAmmo: 3, reloadDuration: 1.1, attackCooldown: .45, attackRange: 10, attackPerceptionMinRange: 9,
    bulletSpeed: 34, damage: 2000, count: 1, hasteDuration: 1.5, hasteSpeed: .2 },
  { name: '기관단총', perk: '빠른 장전', maxAmmo: 3, reloadDuration: .7, attackCooldown: .4, attackRange: 9, attackPerceptionMinRange: 8,
    bulletSpeed: 34, damage: 800, count: 4, interval: .06, quickReload: true },
  { name: '산탄총', perk: '밀쳐내기', maxAmmo: 2, reloadDuration: 1.4, attackCooldown: .7, attackRange: 6, attackPerceptionMinRange: 4,
    bulletSpeed: 32, damage: 1200, count: 5, spread: Math.PI / 6, pushHits: 3, pushDistance: 1.5 },
  { name: '돌격소총', perk: '관통', maxAmmo: 3, reloadDuration: 1.3, attackCooldown: .55, attackRange: 11, attackPerceptionMinRange: 10,
    bulletSpeed: 40, damage: 1100, count: 4, interval: .08, pierce: 1 },
  // One gauge of 48 bullets fired while the attack is held: every "attack" is one bullet. It refills after a short pause.
  { name: '미니건', perk: '철갑탄', stream: true, maxAmmo: 48, reloadDuration: 3 / 48, reloadDelay: .5, attackCooldown: 1 / 12, attackRange: 10, attackPerceptionMinRange: 7,
    bulletSpeed: 40, damage: 600, count: 1, hitsPerCharge: 12, maxHealthShare: .01, guardPierce: .5, firingSlow: .2 },
];

const { name: pistolName, perk: pistolPerk, ...PISTOL } = TAN_GUNS[0];
export const TAN = {
  // The pistol's numbers double as the starting definition.
  ...PISTOL, maxHealth: 8000, moveSpeedMultiplier: 1, guns: TAN_GUNS, bulletRadius: .16,
  pursuesWhileLowHealth: true,
  projectileDodgeDuration: .28, projectileDodgeSpeedMultiplier: 1, projectileDodgeDetectionRange: 20, projectileDodgeThreatOnly: true,
  projectileDodgeCooldown: .9, projectileDodgeChance: .5,
  description: '궁극기로 총을 바꿔 가며 강해지고, 단계가 높아질수록 탱커를 잘 잡는 원거리 딜러입니다.',
  basicAttack: { name: '다섯 자루의 총', description: '권총으로 시작해 기관단총, 산탄총, 돌격소총, 미니건 순서로 바뀝니다. 권총은 10타일까지 2,000 피해를 주고, 맞히면 1.5초 동안 20% 빨라집니다. 기관단총은 9타일까지 800 피해를 4발 쏘며 재장전이 빠릅니다. 산탄총은 6타일까지 1,200 피해를 5발 퍼뜨리고, 3발 이상 맞은 적을 밀어냅니다. 돌격소총은 11타일까지 1,100 피해를 4발 쏘며 적 1명을 관통합니다. 미니건은 누르고 있는 동안 10타일까지 1초에 12발을 쏘고, 발마다 600에 상대 최대 체력의 1%를 더한 피해를 주며, 상대의 피해 감소를 절반만 적용합니다.' },
  ultimate: {
    name: '총기 개조', chargeRequired: 2, overdriveDuration: 5,
    description: '다음 단계의 총으로 바꾸고 탄약을 가득 채웁니다. 이미 미니건이면 5초 동안 느려지지 않고 게이지도 줄지 않습니다. 쓰러지면 한 단계 내려갑니다. 적에게 일반 공격을 2회 맞히면 충전되며, 미니건은 12발 적중을 1회로 셉니다.',
  },
  gadget: {
    name: '시험 사격', kind: 'empowerAttack', effect: 'testFire', cooldown: 14, duration: 3, topDamageBonus: .4,
    summary: '3초 동안 한 단계 높은 총을 들고 쏩니다. 이미 미니건이면 3초 동안 피해가 40% 증가합니다. 그동안 탄약을 쓰지 않고 원래 총도 장전되며, 맞히면 궁극기도 충전됩니다.',
  },
};
