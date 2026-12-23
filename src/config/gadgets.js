// Gadgets (가젯), Official Season 1: one per character, used on a cooldown with no per-match limit
// (Brawl Stars' 2025 rules). Damage dealt by a gadget never charges the ultimate or transform gauge.
// Season 1 ships gadgets for Black, White and the BETA FINAL EVENT champion (effect decided later).
//
// kind 'dash'          moves `distance` tiles toward the aim, stopping at walls.
// kind 'empowerAttack' the next basic attack gets `effect` (White: `bugs` bugs instead of one;
//                      Red 'stun', Yellow 'chain', Purple 'poisonBoost').
// Green 'returnMark': one shared mark/proc ledger for all boomerangs of the next attack.
// kind 'brake'         for `duration` s a dash that hits a wall stops instead of bouncing, then guards (unused now).
// kind 'autoFire'      Blue 오토 트래커: for `duration` s, up to `maxShots` basic shots fire by themselves at the nearest
//                      visible enemy within `detectRange` (not through walls); those shots home in (`homingTurnRate` rad/s).
// kind 'guard'         takes `damageReduction` less damage for `duration` s.
// kind 'allyGuard'      Pink, Azure: the caster and allies within `radius` take less damage (strongest gadget guard only).
// kind 'coinFan'        Gold: `count` coins in a fan, one hit per enemy. kind 'parry' Ivory: blocks one straight shot and answers it.
// kind 'radialPush'     Cyan (a field lasting `duration` s), Lavender (once): pushes enemies within `radius` away, stops at walls.
// kind 'absorbShield'   Crystal: absorbs `health` damage for `duration` s. kind 'empowerUltimate' Salmon: next ultimate flies farther.
// #007-#018 (Pink ... Raspberry) were designed on 11.12 but joined the shared engine on 12.23.
// Starting values (11.12); the 꼬리잡기 cycle is judged without gadgets.
// 11.22 cooldowns: +3 s for gadgets worth the most 1v1 win rate (Crystal, White, Ivory, Gold), -3 s for those worth
// about nothing (Lavender, Blue, Raspberry, Purple, Cyan, Salmon, Yellow, Mint). Red's stun punch is kept on purpose.
// 12.17 buffs (paired 3v3 test, gadget on vs off, 150 matches per mode: Blue -1.0, Orange -0.6, Purple -0.3, Green +1.0 %p):
// Blue auto shots use no ammo and deal +50% but charge no ultimate, Orange guard 30 → 70%, Purple boosted poison ×2.5
// per second, Green bonus 700 → 1500 with a 40% slow for 2 s.
export const GADGETS = {
  red: { name: '기절 펀치', cooldown: 16, kind: 'stunShot', range: 4, width: 1, stunDuration: 1,
    summary: '조준한 방향으로 4타일 직선 충격파를 날려 처음 맞은 적을 1초 동안 기절시킵니다. 탄약을 쓰지 않고 피해는 없으며 벽을 통과하지 않습니다.' },
  green: { name: '비열한 부메랑', cooldown: 12, kind: 'empowerAttack', effect: 'returnMark', markDuration: 3, bonusDamage: 1500, slowPercent: .4, slowDuration: 2,
    summary: '다음 일반 공격의 나가는 부메랑이 적중하면 3초 표식을 남깁니다. 돌아오는 부메랑으로 다시 맞히면 추가 피해 1500과 2초간 이동속도 40% 감소를 줍니다. 공격당 적 한 명에게 추가 효과 1회.' },
  blue: { name: '오토 트래커', cooldown: 11, kind: 'autoFire', duration: 3, maxShots: 2, detectRange: 10, homingTurnRate: 4, damageBonus: .5, freeAmmo: true, noUltimateCharge: true,
    summary: '3초 동안 10타일 안의 가장 가까운 적에게 일반 공격을 자동으로 최대 2발 쏩니다. 구슬은 움직이는 적을 향해 궤도를 조금씩 고치고 피해가 50% 늘어납니다. 탄약을 쓰지 않는 대신 궁극기를 충전하지 않고, 벽 너머의 적은 조준하지 않으며 구슬도 벽을 통과하지 않습니다.' },
  orange: { name: '껍질 보호', cooldown: 15, kind: 'guard', duration: 3, damageReduction: .7,
    summary: '3초 동안 받는 피해가 70% 줄어듭니다.' },
  yellow: { name: '전선 연결', cooldown: 11, kind: 'empowerAttack', effect: 'chain', chainRange: 6, chainDamage: .4,
    summary: '다음 전기구슬이 적중하면 6타일 안의 가장 가까운 다른 적에게 전류가 이어져 원래 피해의 40%를 줍니다. 둔화는 처음 맞은 적에게만 걸립니다.' },
  purple: { name: '독 농축', cooldown: 11, kind: 'empowerAttack', effect: 'poisonBoost', poisonBonus: 1, poisonDpsMultiplier: 2.5,
    summary: '다음 독침 공격의 독이 1초 더 오래가고, 그 독의 초당 피해가 2.5배가 됩니다. 독은 중첩되지 않습니다.' },
  pink: { name:'비상 하트',cooldown:18,kind:'allyGuard',radius:5,duration:2.5,damageReduction:.35,
    summary:'자신과 5타일 안 아군이 2.5초 동안 받는 피해를 35% 줄입니다. 같은 종류의 가젯 보호는 중첩되지 않습니다.' },
  crimson: { name:'인파이터',cooldown:14,kind:'dash',distance:4,
    summary:'조준한 방향으로 4타일 빠르게 이동합니다. 벽을 통과하지 않으며 피해·무적 효과는 없습니다.' },
  gold: { name:'돈 뿌리기',cooldown:19,kind:'coinFan',count:5,spread:Math.PI/2,range:6,speed:22,damage:600,
    summary:'전방 90도로 동전 5개를 던집니다. 사거리 6타일, 피해 600이며 대상당 1회만 맞습니다. 실제 코인과 계정 기록은 소모하지 않습니다.' },
  ivory: { name:'스푼 튕기기',cooldown:19,kind:'parry',duration:1.2,damage:600,range:7,speed:24,
    summary:'1.2초 안에 처음 닿는 직선 투사체 1개를 막고 발사자 쪽으로 피해 600의 반격탄을 보냅니다. 근접·장판·포물선 공격은 막지 않습니다.' },
  chartreuse: { name:'행운의 안전모',cooldown:16,kind:'guard',duration:3,damageReduction:.25,
    summary:'3초 동안 받는 피해를 25% 줄입니다. 추가 피해나 군중 제어 효과는 없습니다.' },
  cyan: { name:'압력 배출',cooldown:13,kind:'radialPush',radius:4,knockback:30,duration:6,
    summary:'6초 동안 주변에 압력 장을 펼쳐 4타일 안에 들어온 적을 30타일 밀어냅니다. 벽을 넘어 밀지 않으며 피해는 없습니다.' },
  mint: { name:'급속 냉각',cooldown:13,kind:'empowerAttack',effect:'rapidFreeze',iceBonus:2,
    summary:'다음 일반 공격이 처음 적중한 대상에게 얼음 수치 2를 추가합니다. 공격 하나당 대상별 1회이며 피해는 늘지 않습니다.' },
  azure: { name:'비상 부표',cooldown:18,kind:'allyGuard',radius:6,duration:4,damageReduction:.2,
    summary:'자신과 6타일 안 아군이 4초 동안 받는 피해를 20% 줄입니다. 같은 종류의 가젯 보호는 중첩되지 않습니다.' },
  crystal: { name:'결정 방벽',cooldown:19,kind:'absorbShield',duration:3,health:1800,
    summary:'3초 동안 피해 1800을 흡수하는 개인 보호막을 만듭니다. 지형 벽은 생성하지 않으며, 재사용 시 남은 보호막과 중첩되지 않습니다.' },
  lavender: { name:'향수 역풍',cooldown:15,kind:'radialPush',radius:3,knockback:2,
    summary:'3타일 안의 적을 2타일 밀어냅니다. 사거리·피해·둔화는 추가하지 않으며 벽을 넘겨 밀지 않습니다.' },
  salmon: { name:'장거리 캐스팅',cooldown:13,kind:'empowerUltimate',effect:'longCast',rangeMultiplier:1.25,speedMultiplier:1.35,
    summary:'다음 궁극기의 투척 사거리가 25%, 투척 속도가 35% 증가합니다. 포획 범위·피해·포획 시간은 그대로입니다.' },
  raspberry: { name:'뿌리 도약',cooldown:11,kind:'dash',distance:4,hopHeight:1.2,hopDuration:.28,
    summary:'조준한 방향으로 4타일 도약해 자리를 옮깁니다. 벽을 넘지 못하고 속박 중에는 사용할 수 없습니다. 피해·무적 효과는 없습니다.' },
  black: { name: '그림자 걸음', cooldown: 14, kind: 'dash', distance: 5,
    summary: '조준한 방향으로 5타일 빠르게 이동합니다.' },
  white: { name: '벌레 떼', cooldown: 21, kind: 'empowerAttack', effect: 'bugs', bugs: 5,
    summary: '다음 일반 공격이 흰 벌레를 5마리 소환합니다.' },
};
