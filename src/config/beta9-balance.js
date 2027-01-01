import { GADGETS } from './gadgets.js?v=20261223';
// Beta Season 9 emergency balance, applied on top of applyBeta8Balance on the beta page only.
// Main Season 8 keeps the Beta 8 values. Basis: 3v3 Knockout/Gem Grab simulation
// (tools/simulate-beta9-team-modes.mjs). Applied without counter-cycle re-verification by request;
// see specs/beta-season-9.md.
//  - Patch 1 (2026-11-02): first pass from the 3v3 results.
//  - Patch 2 (2026-11-03): second pass after re-running the 3v3 simulation on patch 1.
//  - Patch 3 (2026-11-03): third pass (Salmon switched from health to throw speed/attack interval).
//  - Cycle fix (2026-11-03): Salmon 8200 HP, Gold 7000 HP, Crystal 6600 HP restore all 18 links.
//  - Tank fix (2026-11-03): Red keeps its 9000 HP (tank identity); nerfed via punch 2000, reach 4 and a
//    stronger but shorter guard (75% for 4 s instead of 60% for 8 s). Speed 1.15 → 1.25 and a bot spacing of
//    3 tiles (was a fixed 3.5 tuned for the old 5.5 reach) keep Red → Chartreuse at 240-0.
//  - Salmon (2026-11-03): enemies stay airborne twice as long (1.2 → 2.4 s), basic and ultimate. To keep
//    Ivory → Salmon → Gold at 240-0: Salmon 7200 HP, bot keeps 7.8 tiles and chases at low health,
//    Ivory's zone stays 4 s, Gold's ultimate field radius 6 → 4.5.
//  - Raspberry (2026-11-07): basic bind 1.6 → 2.0 s (raspberry.js). Chartreuse → Raspberry fell to 238-2, so
//    Chartreuse shots fly faster (22 → 26) and reload faster (1.2 → 1.1 s): 240-0 again, Red → Chartreuse stays 240-0.
//  - Chartreuse (2026-11-26): damage 1380 → 1500, enhanced 2760 → 3000, projectile size 0.3 → 0.33 (+10%).
//  - 2026-11-27: Red punch 2000 → 1700, attack cooldown 0.55 → 0.7 s; Azure health 10500 → 9000, wave length 4 → 6,
//    wave speed 17 → 20, ride 2 → 3 tiles, ultimate 6000 → 2000 with no knockback and Azure free to move and attack
//    while it travels (freeMove); Green bot holds fire while its target surfs or dashes (botHoldFireOnDashingTarget); Salmon health 7200 → 7000; Crystal health 6600 → 7500, ultimate windup
//    1.5 → 1 s, dash speed 28 → 25.2; Blue marble 1080 → 1100; Raspberry base bind 0.6 → 2.1 s (raspberry.js).
//  - Cyan (2026-11-26): attack windup 0.08 → 0.04 s, attack cooldown 0.35 → 0.3 s (main too).
//  - Salmon (2026-11-26): lift 2.4 → 1.2 s (targets are invulnerable while lifted), direct hit 2700 → 2300 (Ivory → Salmon 240-0).
//  - Crimson (2026-11-26): attack cooldown 0.6 → 0.5 s (Crimson → Blue 240-0, Lavender → Crimson stays 240-0).
//  - Chartreuse (2026-11-07): range 9.5 → 11, damage 1320 → 1380, enhanced 2640 → 2760 (more than this lets
//    Chartreuse beat Red). Keeps Red → Chartreuse and Chartreuse → Raspberry at 240-0.
//    Ultimate damage bonus +25% → +50% (both links still 240-0).
//  - 2026-11-08: the 11.07 simulation-based package was rolled back (live Champions results disagreed).
//    Nerfs for characters strong in both live results and simulation: Ivory impact 1800 → 1600 and reload
//    0.9 → 1.05 s; Azure 11500 → 10500 HP (ultimate untouched). Yellow → Ivory → Salmon and Green → Azure →
//    Lavender stay 240-0.
//    Azure's wave ultimate was too hard to land: range 6 → 10, width 4 → 5 (still 240-0).
export const BETA9_BALANCE = Object.freeze({
  // Nerfs: ahead in 3v3.
  // 11.12 (before Champions round 4): smaller zone 4 → 3.5, range 9 → 9.5 keeps Ivory → Salmon 240-0.
  ivory: { iceCreamZoneRadius: 3.5, iceCreamRange: 9.5, iceCreamZoneDamage: 1300, iceCreamDamage: 1600, reloadDuration: 1.05, ultimate: { zoneRadius: 4 } },
  // 11.22: Purple's leap hits 5000 at takeoff and landing; the 16 thorns fly forward in a 60-degree fan until a wall.
  purple: { ultimate: { damage: 5000, projectileRange: 60, projectileSpread: Math.PI / 3 } },
  // 11.22: reload 0.9 → 1.1 s per ammo (beta and official).
  red: { attackDamage: 1700, attackCooldown: .7, reloadDuration: 1.1, attackRange: 4, moveSpeedMultiplier: 1.25, botIdealDistance: 3, ultimate: { damageReduction: .75, duration: 4 } },
  // Orange's ultimate charges by fixed shares: 10% per orange hit, 5% per juice hit (they add up).
  orange: { maxHealth: 3400, ultimateChargeShare: { bomb: .1, juice: .05 } },
  // Buffs: behind in 3v3.
  // 2026-11-04: faster throw (windup 0.36 → 0.22 s, speed 20 → 26, impact radius 1.75 → 2.3) so Salmon can
  // land hits on Orange (1v1 55-185 → 152-88); the beta page plays the throw clip faster to match.
  salmon: { maxHealth: 7000, directDamage: 2300, throwSpeed: 26, throwWindup: .22, impactRadius: 2.3, attackCooldown: 1.5, salmonAirborneDuration: 1.2, pursuesWhileLowHealth: true, attackPerceptionMinRange: 7.8 },
  // 2026-12-29: Green bots no longer run below half health; an assassin finishes the throwers it reaches (user: Green must beat Cream).
  // In Gold Rush and Showdown, where everyone is an enemy, they still back off.
  green: { maxHealth: 9600, botHoldFireOnDashingTarget: true, pursuesWhileLowHealth: 'notFreeForAll' },
  // Mint's three-shot burst fans out: side shots 10% of a right angle (9°) off the aim line.
  // 2026-11-03: faster burst (120 → 80 ms), no windup, 0.55 s between attacks and a 4-unit ultimate
  // (was 7; the field was cast 0.01–0.18 times per 3v3 match).
  mint: { maxHealth: 8600, freezeThreshold: 75, iceBulletDamage: 1200, moveSpeedMultiplier: 1.15, burstSpreadAngle: Math.PI / 20,
    burstIntervalMs: 80, attackWindup: 0, attackCooldown: .55,
    // Standing 3 s on the field freezes (25 ice/s vs 75); no ice builds while frozen, so freezes re-apply after thawing.
    iceBlockedWhileFrozen: true, special: { chargeRequired: 4, icePerSecond: 25 } },
  // Yellow's orb was hard to land (18% in 3v3): no release delay, 0.5 hitbox (was 0.2), speed 30.
  // 11.17 (Champions round-3 out): orb 2500 → 2700; the bot powers a circuit only when an enemy is near a connection.
  yellow: { electricSpeed: 30, maxHealth: 6800, electricDamage: 2700, electricRange: 14, shockSlowPercent: .4, attackDelay: 0, attackWindup: 0, electricRadius: .5, botCircuitOnlyOnEnemies: true },
  // 11.17 (Champions round-3 out): circle 4.5 → 5 tiles, damage 2200 → 2400, heal 1400 → 1500, Encore 12 → 10.
  // (Backing off at low health was tried and dropped: it lost Pink → Purple in 1v1.)
  pink: { healCircleRange: 5, healCircleDamage: 2400, healCircleHeal: 1500, ultimate: { chargeRequired: 10 } },
  // 11.22: basic range 8.33 → 9.5 tiles, Gale Strike range 10 → 10.5 tiles.
  cyan: { attackCooldown: .3, attackWindup: .04, spreadLineDamage: 1000, maxHealth: 8200, spreadLineRange: 9.5, ultimate: { range: 10.5 } },
  chartreuse: { chartreuseSpeed: 26, reloadDuration: 1.1, chartreuseRange: 11, chartreuseDamage: 1500, chartreuseEnhancedDamage: 3000, projectileSize: .33, ultimate: { damageMultiplier: 1.5 } },
  // 11.24: bot projectile dodge rolls 50% like everyone else (it always dodged before).
  crimson: { maxHealth: 13000, attackCooldown: .5, projectileDodgeChance: .5 },
  // Tanks (Red, Crimson, Azure, Pink) keep fighting at low health; Azure was the only one retreating.
  // Big Wave (11.12): reaches the edge of any arena (80 tiles, the wave ends at the arena boundary), through walls, hitting everyone.
  azure: { maxHealth: 9000, surfLength: 6, surfSpeed: 20, surfDashDistance: 3, pursuesWhileLowHealth: true, ultimate: { range: 80, width: 5, damage: 2000, knockback: 0, freeMove: true } },
  crystal: { maxHealth: 7500, ultimate: { motionWindup: 1, dashSpeed: 25.2 } },
  // 11.10 Gold rework: back to a damage dealer. Big ore, faster and wider; split ore skips targets the same attack already hit; projectile defense 1650 -> 900.
  // 11.12: Blue reload 0.5 → 0.3 s per ammo (bottom of the 1v1 gadget runs; Crimson → Blue and Blue → Orange stay 240-0).
  blue: { reloadDuration: 0.3, bulletDamage: 1100 },
  gold: { maxHealth: 7000, stage1Damage: 3400, stage2Damage: 1700, stage3Damage: 850, stage1Speed: 26, stage1Size: 2.6, stage1SplashRadius: 2,
    // Bots lead by the full throw windup, which keeps Gold → Green at 240-0 now that Green keeps chasing.
    goldSplitsSkipHitTargets: true, projectileDamageReduction: 900, botAimWindupLeadFactor: 1, ultimate: { radius: 4.5 } },
});

const replaceText = (object, key, pairs) => {
  if (typeof object?.[key] !== 'string') return;
  for (const [from, to] of pairs) object[key] = object[key].replaceAll(from, to);
};

export function applyBeta9Balance(characters) {
  const merge = (target, patch) => { for (const [key, value] of Object.entries(patch)) { if (value && typeof value === 'object' && !Array.isArray(value)) merge(target[key] ??= {}, value); else target[key] = value; } };
  for (const [id, patch] of Object.entries(BETA9_BALANCE)) if (characters[id]) merge(characters[id], patch);
  const { ivory, mint, cyan, salmon, red, gold, yellow, orange } = characters;
  if (characters.chartreuse) {
    replaceText(characters.chartreuse.ultimate, 'description', [['피해가 25% 증가', '피해가 50% 증가']]);
    replaceText(characters.chartreuse.ultimate, 'descriptionEn', [['increased by 25%', 'increased by 50%']]);
  }
  if (orange) replaceText(orange.basicAttack, 'description', [[' 일반 공격 적중으로 얻는 궁극기 충전량이 기존의 50%입니다.', ' 오렌지 적중은 궁극기를 10%, 과즙은 하나당 5% 충전하며 함께 맞으면 더해집니다.']]);
  if (yellow) {
    replaceText(yellow.basicAttack, 'description', [['이동속도를 25% 감소', '이동속도를 40% 감소']]);
    replaceText(yellow.basicAttack, 'descriptionEn', [['by 25%', 'by 40%']]);
  }
  if (gold) {
    replaceText(gold.ultimate, 'description', [['반경 6타일 장판', '반경 4.5타일 장판']]);
    replaceText(gold.ultimate, 'descriptionEn', [['6-tile', '4.5-tile']]);
    replaceText(gold.basicAttack, 'description', [['2×2타일', '2.6×2.6타일'], ['1300 / 600 / 300입니다.', '3400 / 1700 / 850입니다. 분열탄과 금괴는 같은 공격에 이미 맞은 적을 통과합니다.'], ['1650 감소', '900 감소']]);
    replaceText(gold.basicAttack, 'descriptionEn', [['2x2', '2.6x2.6'], ['1300 / 600 / 300.', '3400 / 1700 / 850. Fragments and bars pass through enemies the same attack already hit.'], ['by 1650', 'by 900']]);
  }
  if (red) {
    replaceText(red.ultimate, 'description', [['8초 동안 피해를 60% 감소', '4초 동안 피해를 75% 감소']]);
    replaceText(red.ultimate, 'descriptionEn', [['by 60% for 8 seconds', 'by 75% for 4 seconds']]);
  }
  if (characters.purple) {
    replaceText(characters.purple.ultimate, 'description', [['즉시 1000 피해', '즉시 5000 피해'], ['가시 16발을 사방으로 발사합니다. 가시는 사거리 10타일,', '가시 16발을 바라보는 방향 60도 부채꼴로 발사합니다. 가시는 벽에 닿을 때까지 날아가고,']]);
    replaceText(characters.purple.ultimate, 'descriptionEn', [['deals 1000 damage', 'deals 5000 damage'], ['fires 16 thorns from the center. Each thorn deals 550 damage with 10-tile range;', 'fires 16 thorns forward in a 60-degree fan. Each thorn flies until it hits a wall and deals 550 damage;']]);
  }
  if (ivory) {
    replaceText(ivory.basicAttack, 'description', [['착탄 시 2400 피해를 주고, 반경 5타일에 4초 동안 1초마다 2600 피해', '착탄 시 1600 피해를 주고, 반경 3.5타일에 4초 동안 1초마다 1300 피해'], ['0~9타일', '0~9.5타일']]);
    replaceText(ivory.basicAttack, 'descriptionEn', [['It deals 2400 impact damage and leaves a 5-tile-radius zone for 4 seconds that deals 2600 damage', 'It deals 1600 impact damage and leaves a 3.5-tile-radius zone for 4 seconds that deals 1300 damage'], ['within 9 tiles', 'within 9.5 tiles']]);
    replaceText(ivory.ultimate, 'description', [['착탄 피해는 2400, 장판 피해는 1초마다 2600', '착탄 피해는 1600, 장판 피해는 1초마다 1300']]);
    replaceText(ivory.ultimate, 'descriptionEn', [['Each deals 2400 impact damage', 'Each deals 1600 impact damage'], ['dealing 2600 damage every 1 seconds', 'dealing 1300 damage every 1 seconds']]);
  }
  if (mint) {
    replaceText(mint.special, 'description', [['매초 563 피해와 얼음 수치 5를 받습니다.', '매초 563 피해와 얼음 수치 25를 받아, 장판 위에 3초 있으면 빙결됩니다. 빙결 중에는 얼음이 쌓이지 않고 풀린 뒤 다시 쌓입니다.']]);
    replaceText(mint.special, 'descriptionEn', [['plus 5 ice each second.', 'plus 25 ice each second, so 3 seconds on it freezes them. No ice builds while frozen; it builds again after thawing.']]);
    replaceText(mint.basicAttack, 'description', [['100이 되면', '75가 되면'], ['3발 연속 발사합니다.', '3발 연속 발사합니다. 3발은 좌우 9도로 부채꼴처럼 퍼져 나갑니다.']]);
    replaceText(mint.basicAttack, 'descriptionEn', [['at 100,', 'at 75,'], ['in succession.', 'in succession, fanning out 9° to each side.']]);
  }
  if (characters.azure) {
    replaceText(characters.azure.ultimate, 'description', [['큰 파도를 전방으로 보내', '큰 파도를 맵 끝까지 폭 5타일로, 벽을 뚫고 보내']]);
    replaceText(characters.azure.ultimate, 'descriptionEn', [['Launches a huge wave', 'Launches a huge 5-wide wave through walls to the edge of the arena']]);
    replaceText(characters.azure.ultimate, 'description', [['6000 피해와 강한 넉백을 줍니다', '2000 피해를 줍니다']]);
    replaceText(characters.azure.ultimate, 'descriptionEn', [['dealing 6000 damage and knockback', 'dealing 2000 damage']]);
    replaceText(characters.azure.ultimate, 'description', [['애저 본인은 이동하지 않습니다.', '파도가 나가는 동안에도 애저는 자유롭게 움직이고 공격할 수 있습니다.']]);
    replaceText(characters.azure.ultimate, 'descriptionEn', [[' while Azure remains in place.', '; Azure can move and attack freely while it travels.']]);
    replaceText(characters.azure.basicAttack, 'description', [['4×3타일', '6×3타일'], ['전방 2타일 이동', '전방 3타일 이동']]);
    replaceText(characters.azure.basicAttack, 'descriptionEn', [['4-by-3-tile', '6-by-3-tile'], ['two tiles forward', 'three tiles forward']]);
  }
  if (characters.crystal) {
    replaceText(characters.crystal.ultimate, 'description', [['1.5초 준비한 뒤', '1초 준비한 뒤']]);
    replaceText(characters.crystal.ultimate, 'descriptionEn', [['waits 1.5 seconds', 'waits 1 second']]);
  }
  if (characters.blue) {
    replaceText(characters.blue.basicAttack, 'description', [['1080 피해', '1100 피해']]);
    replaceText(characters.blue.basicAttack, 'descriptionEn', [['1080 damage', '1100 damage']]);
  }
  if (cyan) {
    replaceText(cyan.basicAttack, 'description', [['알약당 700 피해', '알약당 1000 피해'], ['사거리 8.33타일', '사거리 9.5타일']]);
    replaceText(cyan.basicAttack, 'descriptionEn', [['Each deals 700 damage', 'Each deals 1000 damage'], ['with a 8.33-tile range', 'with a 9.5-tile range']]);
  }
  if (salmon) {
    replaceText(salmon.basicAttack, 'description', [['가장 가까운 적 1명에게 3000 피해', '가장 가까운 적 1명에게 2900 피해']]);
  }
  return characters;
}

// Official Season 1 only (official.html), applied after applyBeta9Balance; the beta page keeps the Season 9 values.
//  - 2026-11-22: Red's guard 4 → 2 s (Red led the official 1v1 bot league at 82.5% with gadgets on).
//  - 2026-12-15: Purple nerf (official tier forecast: 3v3 73.9%, Knockout 84%). Health 6000 → 5000 (6000 at power 11),
//    poison 1250 → 500 per second, ultimate charge 2 → 3 basic hits, thorns 16 → 12 at 550 → 600 that also poison
//    (thornPoison: same poison as a needle hit, refreshed rather than stacked).
//  - 2026-12-15: Gold 고장 지대 4.5 → 6 tiles and 고장 (malfunction): enemies inside cannot basic attack, cast or use a
//    gadget and move at a fixed 50%; the old lock also rooted players (official tier forecast: Gold alone in tier D).
export const OFFICIAL_BALANCE = Object.freeze({
  red: { ultimate: { duration: 2 } },
  gold: { ultimate: { radius: 6, malfunction: true } },
  purple: { maxHealth: 5000, poisonDPS: 500, ultimate: { chargeRequired: 3, projectileCount: 12, projectileDamage: 600, thornPoison: true } },
});

// 정식 시즌 1-2 (12.29~): every character except Purple and Gold (both reworked on 12.15) gains 20% less ultimate
// charge from basic-attack hits, and in return ultimates that deal damage hit 20% harder (rounded to 100; Ivory's
// ultimate multiplier 1.25 → 1.5). Red/Green/Pink/Chartreuse ultimates deal no damage of their own, and Crystal's
// 28000 fixed execution already finishes anyone, so they keep their numbers. Applied after Maroon joins; the public
// page turns it on at SEASON_1_2.start.
export const OFFICIAL_1_2_BALANCE = Object.freeze({ basicChargeScale: 0.8, ultimateDamageScale: 1.2, exclude: Object.freeze(['purple', 'gold']) });
const OFFICIAL_1_2_ULTIMATE_DAMAGE = Object.freeze({
  lavender: ['special.damagePerSecond'], blue: ['special.damage'], orange: ['ultimate.damage'], yellow: ['ultimate.connectionDamage'],
  cyan: ['ultimate.damage'], crimson: ['ultimate.damage', 'ultimateDamage'], mint: ['special.damagePerSecond'], azure: ['ultimate.damage'],
  salmon: ['ultimate.damage', 'ultimate.landingDamage'], raspberry: ['ultimate.damage'], black: ['ultimate.damage'],
  white: ['ultimate.damage', 'ultimate.bugDamage'], maroon: ['ultimate.stages.0.damage', 'ultimate.stages.1.damage', 'ultimate.stages.2.damage'],
});
const round100 = value => Math.round(value / 100) * 100;
// 1-2 character changes (2026-12-22, values picked by the user):
//  - Purple: health back to 6000 (the 12.15 cut undone, 2026-12-24); needles 13 → 11 tiles; the ultimate's 12 thorns go out in a full 360° ring instead of the 60° fan.
//  - Yellow: electric ball −10%, rounded to 100 at every power (2700 → 2400, power 11: 3240 → 2900; electricDamageRound).
//  - White: bugs chase the nearest visible enemy at any distance (bugRange 7 → Infinity, big bug too); HP stays 6200 and the small bug bite
//    stays 300 (both raises dropped on 2026-12-24); bottle splash 1400 → 2700 (2026-12-23).
//  - Green: only the gadget 비열한 부메랑 changes: no mark, bonus hit or slow any more; the next basic attack (out and
//    back) deals +130% damage and charges the ultimate 50% more. It sits on the definition (d.gadget), which the engine
//    prefers over GADGETS.
//  - Crimson: move speed 1.4 → 1.2 (2026-12-27). Speed alone made him win Hot Zone (bots 84% → 59%); Knockout and Soccer Kick barely move.
//    In return enemy hits charge his ultimate: .5 of 3 per hit (six hits), at most once every .3 s so bullet streams and bugs count once.
//  - Salmon: a bobber capture charges 5 instead of 4 of the 20 ultimate points, so four captures fill it instead of five (2026-12-27).
//  - Maroon's 1600 per hit is in maroon.js, since Maroon only exists from 1-2.
// White's ultimate uses exact values instead of the shared +20% (bottle 2800 → 6400, big bug 700 → 1300).
const OFFICIAL_1_2_ULTIMATE_VALUES = Object.freeze({ white: { damage: 6400, bugDamage: 1300 } });
// White skips the shared −20% charge cut: the ultimate stays at exactly six bottle hits.
const OFFICIAL_1_2_CHARGE_SCALE = Object.freeze({ white: 1 });
const OFFICIAL_1_2_CHARACTERS = Object.freeze({
  purple: { maxHealth: 6000, needleRange: 11, ultimate: { projectileSpread: 0 } },
  yellow: { electricDamage: 2400, electricDamageRound: 100 },
  white: { bugRange: Infinity, bottleDamage: 2700 },
  crimson: { moveSpeedMultiplier: 1.2, ultimateChargeOnHit: .5, ultimateChargeOnHitGap: .3 },
  salmon: { captureCharge: 5 },
  green: { gadget: Object.freeze({ name: '비열한 부메랑', cooldown: 11, kind: 'empowerAttack', effect: 'powerThrow', damageBonus: 1.3, chargeBonus: .5,
    summary: '다음 일반 공격의 피해가 130%, 적중으로 얻는 궁극기 충전량이 50% 늘어납니다. 강화된 공격을 쓸 때까지 머리 위에 표시가 뜹니다.' }) },
});
// 1-2 gadget buff (2026-12-27, asked for by the user): every gadget recharges 1 s sooner, and its damage, effect time, range and
// area go up. Damage reductions, Crystal's shield health and Cyan's push distance stay. Merged over GADGETS onto the definition
// (d.gadget), which the engine prefers. Maroon, Brown and Tan carry theirs in their own files; Pink's 1-3 version is below.
const OFFICIAL_1_2_GADGETS = Object.freeze({
  red: { cooldown: 15, range: 5, stunDuration: 1.5,
    summary: '조준한 방향으로 5타일 직선 충격파를 날려 처음 맞은 적을 1.5초 동안 기절시킵니다. 탄약을 쓰지 않고 피해는 없으며 벽을 통과하지 않습니다.' },
  blue: { cooldown: 10, duration: 3.5, detectRange: 11, damageBonus: .7,
    summary: '3.5초 동안 11타일 안의 가장 가까운 적에게 일반 공격을 자동으로 최대 2발 쏩니다. 구슬은 움직이는 적을 향해 궤도를 조금씩 고치고 피해가 70% 늘어납니다. 탄약을 쓰지 않는 대신 궁극기를 충전하지 않고, 벽 너머의 적은 조준하지 않으며 구슬도 벽을 통과하지 않습니다.' },
  orange: { cooldown: 14, duration: 3.5, summary: '3.5초 동안 받는 피해가 70% 줄어듭니다.' },
  yellow: { cooldown: 10, chainRange: 7, chainDamage: .5,
    summary: '다음 전기구슬이 적중하면 7타일 안의 가장 가까운 다른 적에게 전류가 이어져 원래 피해의 50%를 줍니다. 둔화는 처음 맞은 적에게만 걸립니다.' },
  purple: { cooldown: 10, poisonBonus: 2, poisonDpsMultiplier: 3,
    summary: '다음 독침 공격의 독이 2초 더 오래가고, 그 독의 초당 피해가 3배가 됩니다. 독은 중첩되지 않습니다.' },
  pink: { cooldown: 17, radius: 6, duration: 3,
    summary: '자신과 6타일 안 아군이 3초 동안 받는 피해를 35% 줄입니다. 같은 종류의 가젯 보호는 중첩되지 않습니다.' },
  crimson: { cooldown: 13, distance: 5,
    summary: '조준한 방향으로 5타일 빠르게 이동합니다. 벽을 통과하지 않으며 피해·무적 효과는 없습니다.' },
  gold: { cooldown: 18, range: 7, damage: 800,
    summary: '전방 90도로 동전 5개를 던집니다. 사거리 7타일, 피해 800이며 대상당 1회만 맞습니다. 실제 코인과 계정 기록은 소모하지 않습니다.' },
  ivory: { cooldown: 18, duration: 1.5, damage: 800, range: 8,
    summary: '1.5초 안에 처음 닿는 직선 투사체 1개를 막고 발사자 쪽으로 피해 800의 반격탄을 8타일까지 보냅니다. 근접·장판·포물선 공격은 막지 않습니다.' },
  chartreuse: { cooldown: 15, duration: 3.5,
    summary: '3.5초 동안 받는 피해를 25% 줄입니다. 추가 피해나 군중 제어 효과는 없습니다.' },
  cyan: { cooldown: 12, radius: 5, duration: 7,
    summary: '7초 동안 주변에 압력 장을 펼쳐 5타일 안에 들어온 적을 30타일 밀어냅니다. 벽을 넘어 밀지 않으며 피해는 없습니다.' },
  // iceKept: ice left on an enemy that was frozen when hit, or frozen by the volley. Bots wait for a frozen or nearly frozen enemy.
  mint: { cooldown: 12, iceBonus: 3, iceKept: 50,
    summary: '다음 일반 공격이 처음 적중한 대상에게 얼음 수치 3을 추가합니다. 맞은 적이 이미 얼어 있거나 이 공격으로 얼면, 풀린 뒤에도 얼음 수치 50이 남습니다. 피해는 늘지 않습니다.' },
  azure: { cooldown: 17, radius: 7, duration: 5,
    summary: '자신과 7타일 안 아군이 5초 동안 받는 피해를 20% 줄입니다. 같은 종류의 가젯 보호는 중첩되지 않습니다.' },
  crystal: { cooldown: 18, duration: 3.5,
    summary: '3.5초 동안 피해 1800을 흡수하는 개인 보호막을 만듭니다. 지형 벽은 생성하지 않으며, 재사용 시 남은 보호막과 중첩되지 않습니다.' },
  lavender: { cooldown: 14, radius: 4, knockback: 3,
    summary: '4타일 안의 적을 3타일 밀어냅니다. 사거리·피해·둔화는 추가하지 않으며 벽을 넘겨 밀지 않습니다.' },
  salmon: { cooldown: 12, rangeMultiplier: 1.35, instantCharge: .3,
    summary: '궁극기를 즉시 30% 충전하고, 다음 궁극기의 투척 사거리와 투척 속도가 35% 증가합니다. 포획 범위·피해·포획 시간은 그대로입니다.' },
  raspberry: { cooldown: 10, distance: 5,
    summary: '조준한 방향으로 5타일 도약해 자리를 옮깁니다. 벽을 넘지 못하고 속박 중에는 사용할 수 없습니다. 피해·무적 효과는 없습니다.' },
  black: { cooldown: 13, distance: 6, summary: '조준한 방향으로 6타일 빠르게 이동합니다.' },
  white: { cooldown: 20, bugs: 6, summary: '다음 일반 공격이 흰 벌레를 6마리 소환합니다.' },
});
function applyOfficial12Characters(characters) {
  for (const [id, gadget] of Object.entries(OFFICIAL_1_2_GADGETS)) if (characters[id]) characters[id].gadget = { ...GADGETS[id], ...gadget };
  for (const [id, { ultimate, ...stats }] of Object.entries(OFFICIAL_1_2_CHARACTERS)) {
    if (!characters[id]) continue;
    Object.assign(characters[id], stats); if (ultimate) Object.assign(characters[id].ultimate, ultimate);
  }
  const { purple, white, crimson, salmon } = characters;
  if (salmon) replaceText(salmon.basicAttack, 'description', [['궁 4포인트 회복', '궁 5포인트 회복']]);
  if (crimson) {
    crimson.ultimate.description += ' 적에게 맞을 때마다 궁극기가 충전되어 6번 맞으면 가득 찹니다(0.3초에 한 번까지).';
    crimson.ultimate.descriptionEn += ' Every enemy hit he takes charges it, and six hits fill it (at most once every 0.3 seconds).';
  }
  if (purple) {
    replaceText(purple.ultimate, 'description', [['바라보는 방향 60도 부채꼴로 발사합니다.', '사방 360도로 고르게 발사합니다.']]);
    replaceText(purple.ultimate, 'descriptionEn', [['thorns forward in a 60-degree fan.', 'thorns evenly in all directions.']]);
  }
  if (white) replaceText(white.basicAttack, 'description', [['1,400 피해', '2,700 피해'], ['흰 벌레를 소환합니다.', '흰 벌레를 소환합니다. 벌레는 거리와 상관없이 가장 가까운 적을 쫓아갑니다.']]);
}
// Swaps a number in a part's ko/en texts, keeping the text's own style ("1,100" or "5200").
function swapNumber(part, before, after) {
  const re = new RegExp(`(?<![\\d,.])(?:${before.toLocaleString('en-US')}|${before})(?![\\d,]*\\d)`, 'g');
  for (const key of ['description', 'descriptionEn']) if (part?.[key]) part[key] = part[key].replace(re, m => m.includes(',') ? after.toLocaleString('en-US') : String(after));
}
function boostUltimateDamage(id, c, scale) {
  for (const path of OFFICIAL_1_2_ULTIMATE_DAMAGE[id] ?? []) {
    const keys = path.split('.'), last = keys.pop(), holder = keys.reduce((o, k) => o?.[k], c);
    if (typeof holder?.[last] !== 'number') continue;
    const before = holder[last], after = round100(before * scale);
    holder[last] = after;
    swapNumber(keys.length ? c[keys[0]] : null, before, after);
  }
  if (id === 'ivory' && c.ultimate?.damageMultiplier) {
    const before = c.ultimate.damageMultiplier, after = Math.round(before * scale * 100) / 100;
    c.ultimate.damageMultiplier = after;
    const pct = v => `${Math.round((v - 1) * 100)}%`;
    for (const key of ['description', 'descriptionEn']) if (c.ultimate[key]) c.ultimate[key] = c.ultimate[key].split(pct(before)).join(pct(after));
  }
}
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const scaled = (value, scale) => Math.round(value * scale * 1000) / 1000;
export function applyOfficial12Balance(characters) {
  if (!characters.purple?.official12Applied) { applyOfficial12Characters(characters); if (characters.purple) characters.purple.official12Applied = true; }
  const { basicChargeScale, exclude } = OFFICIAL_1_2_BALANCE;
  for (const [id, c] of Object.entries(characters)) {
    if (exclude.includes(id) || c.official12ChargeApplied) continue;
    c.official12ChargeApplied = true;
    const scale = OFFICIAL_1_2_CHARGE_SCALE[id] ?? basicChargeScale;
    const before = c.basicUltimateChargeMultiplier ?? 1;
    c.basicUltimateChargeMultiplier = scaled(before, scale);
    if (c.ultimateChargeShare) c.ultimateChargeShare = Object.fromEntries(Object.entries(c.ultimateChargeShare).map(([k, v]) => [k, scaled(v, scale)]));
    if (OFFICIAL_1_2_ULTIMATE_VALUES[id]) for (const [key, value] of Object.entries(OFFICIAL_1_2_ULTIMATE_VALUES[id])) { swapNumber(c.ultimate, c.ultimate[key], value); c.ultimate[key] = value; }
    else boostUltimateDamage(id, c, OFFICIAL_1_2_BALANCE.ultimateDamageScale);
    // "일반 공격 N회 적중으로" / "N basic hits charge" counts in the texts follow the new rate.
    const hits = n => String(Math.ceil(Number(n) / scale - 1e-9));
    for (const part of [c.basicAttack, c.ultimate, c.special]) {
      if (!part) continue;
      if (part.description) part.description = part.description.replace(/일반 공격 (\d+)회 적중으로/g, (_, n) => `일반 공격 ${hits(n)}회 적중으로`);
      if (part.descriptionEn) part.descriptionEn = part.descriptionEn.replace(/\b(\w+) basic hits(?= charge|\))/g, (all, w) => { const n = WORDS.indexOf(w.toLowerCase()); return n > 0 ? `${WORDS[Number(hits(n))] ?? hits(n)} basic hits` : all; });
      // The share and per-hit amounts written in the texts follow the new rate too.
      const pct = v => `${Math.round(v * 100)}%`, now = c.basicUltimateChargeMultiplier;
      const orangeShare = id === 'orange' ? c.ultimateChargeShare : null;
      replaceText(part, 'description', [[`궁극기 충전량이 기존의 ${pct(before)}입니다`, `궁극기 충전량이 기존의 ${pct(now)}입니다`], [`궁극기를 ${before}칸 충전`, `궁극기를 ${now}칸 충전`],
        ...(orangeShare ? [['궁극기를 10%, 과즙은 하나당 5% 충전', `궁극기를 ${pct(orangeShare.bomb)}, 과즙은 하나당 ${pct(orangeShare.juice)} 충전`]] : [])]);
      replaceText(part, 'descriptionEn', [
        ...(orangeShare ? [['Basic hits grant 50% of the previous ultimate charge.', `The orange charges ${pct(orangeShare.bomb)} of the ultimate and each splash ${pct(orangeShare.juice)}; both count when they hit together.`]] : []),
        [`grant ${pct(before)} of the previous ultimate charge`, `grant ${pct(now)} of the previous ultimate charge`], [`${before} ultimate charge`, `${now} ultimate charge`]]);
    }
  }
  return characters;
}

// 정식 시즌 1-3 (2027.01.31~, values picked by the user on 2026-12-23), applied after applyOfficial12Balance:
//  - Pink: notes 2400 → 2700, and the gadget 비상 하트 (gadgets.js, engine kind 'allyGuard') also clears poison and blocks new
//    poison while it lasts. The 1-3 version sits on the definition (d.gadget), which the engine prefers over GADGETS.
//  - Azure (2026-12-30): surf dash 3000 → 2800.
//  - Blue (2026-12-30): marble range 20 → 17 tiles, then 15 (2026-12-31).
//  - Gold, Salmon (2026-12-31): 7,000 → 7,300 HP. Azure: gadget 비상 부표 cuts 30% instead of 20%.
//  - Gold (2027-01-01): gadget 돈 뿌리기 coins chase visible enemies and fly 9 tiles instead of 7.
//  - Crystal (2026-12-31): bots stop running once her dash is over; they used to empty Hot Zones for 2 more seconds.
export const OFFICIAL_1_3_BALANCE = Object.freeze({
  azure: Object.freeze({ surfDamage: 2800 }), // 가젯은 아래 AZURE_GUARD_1_3
  gold: Object.freeze({ maxHealth: 7300 }), salmon: Object.freeze({ maxHealth: 7300 }),
  maroon: Object.freeze({ maxHealth: 11600 }), crimson: Object.freeze({ maxHealth: 12400 }), // 체력만(2027-01-01, 사용자)
  blue: Object.freeze({ bulletRange: 15 }), // 멀리서 일방적으로 쏘는 힘만 줄인다
  pink: Object.freeze({ healCircleDamage: 2700,
    gadget: Object.freeze({ name: '비상 하트', cooldown: 17, kind: 'allyGuard', radius: 6, duration: 3, damageReduction: .35, poisonImmune: true,
      summary: '자신과 6타일 안 아군이 3초 동안 받는 피해를 35% 줄이고 독에 걸리지 않게 합니다. 이미 걸린 독은 바로 사라집니다.' }) }),
});
// 이동속도는 네 등급만 쓴다: 느림 .9 · 보통 1 · 빠름 1.1 · 매우 빠름 1.2 (그린·크림슨·블랙은 이미 1.2, 나머지는 1).
export const MOVE_SPEED_TIERS = Object.freeze({ slow: .9, normal: 1, fast: 1.1, veryFast: 1.2 });
const { slow, normal, fast, veryFast } = MOVE_SPEED_TIERS;
export const OFFICIAL_1_3_SPEED = Object.freeze({ pink: veryFast, maroon: veryFast, red: veryFast, mint: fast, azure: fast, crystal: normal, yellow: slow });
// 직접 움직이거나 적에게 거는 가젯은 쓰면 궁극기를 바로 채운다(2027-01-01). 피해 감소·보호막·「다음 공격 강화」처럼 효과만 붙는 가젯은 뺀다.
export const GADGET_CHARGE_1_3 = Object.freeze({ share: .3, ids: Object.freeze(['red', 'cyan', 'lavender', 'gold', 'ivory', 'crimson', 'raspberry', 'black']) /* 베이지는 beige.js에 있다 */ });
const AZURE_GUARD_1_3 = .3;
// 시안 「질풍 강타」(2027-01-01, 사용자 확정): 피해 6,200 → 4,000, 대신 사거리는 밀어내는 거리(8타일)의 1.5배.
// 충전은 알약 1대에 1칸, 14칸이면 가득(전에는 4대). 한 번 쏘면 적 한 명에게 2대가 맞는다.
export const CYAN_GALE_1_3 = Object.freeze({ damage: 4000, rangePerKnockback: 1.5, pillHits: 14 });
// 너무 늦게 차던 궁극기(2027-01-01, 사용자 확정). 필요한 칸: 핑크 10 → 4(적중 25 → 10번), 샤르트뢰즈 4 → 2.4(10 → 6번), 블랙 5 → 4(7 → 5번), 그린 7 → 4(가까이 3 → 2번).
export const ULTIMATE_CHARGE_1_3 = Object.freeze({ pink: 4, chartreuse: 2.4, black: 4, green: 4 });
export const GOLD_COIN_1_3 = Object.freeze({ range: 9, homingTurnRate: 8 }); // 동전 5개가 보이는 적을 쫓아간다
export function applyOfficial13Balance(characters) {
  for (const [id, stats] of Object.entries(OFFICIAL_1_3_BALANCE)) if (characters[id]) Object.assign(characters[id], structuredClone(stats));
  for (const [id, speed] of Object.entries(OFFICIAL_1_3_SPEED)) if (characters[id]) characters[id].moveSpeedMultiplier = speed;
  if (characters.crystal) characters.crystal.ultimate.telegraphEscapeDuration = 0;
  for (const [id, chargeRequired] of Object.entries(ULTIMATE_CHARGE_1_3)) if (characters[id]) characters[id].ultimate = { ...characters[id].ultimate, chargeRequired };
  if (characters.azure?.gadget) characters.azure.gadget = { ...characters.azure.gadget, damageReduction: AZURE_GUARD_1_3,
    summary: characters.azure.gadget.summary.replace('피해를 20% 줄입니다', `피해를 ${AZURE_GUARD_1_3 * 100}% 줄입니다`) };
  if (characters.gold?.gadget) characters.gold.gadget = { ...characters.gold.gadget, ...GOLD_COIN_1_3,
    summary: characters.gold.gadget.summary.replace('던집니다. 사거리 7타일', `던집니다. 동전은 보이는 적을 쫓아갑니다. 사거리 ${GOLD_COIN_1_3.range}타일`) };
  const charged = ` 쓰면 궁극기를 바로 ${GADGET_CHARGE_1_3.share * 100}% 충전합니다.`;
  for (const id of GADGET_CHARGE_1_3.ids) { const g = characters[id]?.gadget; if (g && !g.instantCharge) characters[id].gadget = { ...g, instantCharge: GADGET_CHARGE_1_3.share, summary: g.summary + charged }; }
  if (characters.azure) for (const key of ['description', 'descriptionEn']) replaceText(characters.azure.basicAttack, key, [['3000', String(OFFICIAL_1_3_BALANCE.azure.surfDamage)]]);
  if (characters.cyan) {
    const u = characters.cyan.ultimate = { ...characters.cyan.ultimate }, before = u.damage;
    Object.assign(u, { damage: CYAN_GALE_1_3.damage, range: u.knockback * CYAN_GALE_1_3.rangePerKnockback, chargeRequired: CYAN_GALE_1_3.pillHits });
    characters.cyan.basicUltimateChargeMultiplier = 1;
    replaceText(characters.cyan.basicAttack, 'description', [[/일반 공격 적중당 궁극기를 [\d.]+칸 충전합니다\./g, '알약이 1대 맞을 때마다 궁극기를 1칸 충전합니다.']]);
    replaceText(characters.cyan.basicAttack, 'descriptionEn', [[/grants [\d.]+ ultimate charge per hit/g, 'grants 1 ultimate charge per pill that hits']]);
    replaceText(u, 'description', [[`전방으로 강풍을 발사해 ${before} 피해`, `전방 ${u.range}타일까지 강풍을 발사해 ${u.damage} 피해`], [/필요한 궁극기 충전은 1\.5칸이며 일반 공격 \d+회 적중으로 충전합니다\./g, `알약을 ${u.chargeRequired}대 맞히면 충전됩니다.`]]);
    replaceText(u, 'descriptionEn', [[`Launches a gust forward, dealing ${before} damage`, `Launches a gust up to ${u.range} tiles forward, dealing ${u.damage} damage`], [/Requires 1\.5 ultimate charge units \(\w+ basic hits\)\./g, `Charged by ${u.chargeRequired} pill hits.`]]);
  }
  if (characters.blue) {
    replaceText(characters.blue.basicAttack, 'description', [['사거리 20타일', `사거리 ${OFFICIAL_1_3_BALANCE.blue.bulletRange}타일`]]);
    replaceText(characters.blue.basicAttack, 'descriptionEn', [['up to 20 tiles', `up to ${OFFICIAL_1_3_BALANCE.blue.bulletRange} tiles`]]);
  }
  return characters;
}

export function applyOfficialBalance(characters) {
  // Wording that no longer fits the official season (the beta configs keep theirs).
  if (characters.yellow) replaceText(characters.yellow, 'description', [['옐로우', '옐로']]);
  for (const id of ['mint', 'azure']) if (characters[id]) replaceText(characters[id], 'description', [[/베타 시즌 \d 신규 /g, '']]);
  for (const id of ['gold', 'ivory']) for (const part of [characters[id]?.basicAttack, characters[id]?.ultimate]) if (part) replaceText(part, 'descriptionEn', [[/every 1 seconds/g, 'every second']]);
  const red = characters.red;
  if (red) {
    const before = red.ultimate.duration;
    red.ultimate.duration = OFFICIAL_BALANCE.red.ultimate.duration;
    replaceText(red.ultimate, 'description', [[`${before}초 동안`, `${red.ultimate.duration}초 동안`]]);
    replaceText(red.ultimate, 'descriptionEn', [[`for ${before} seconds`, `for ${red.ultimate.duration} seconds`]]);
  }
  const gold = characters.gold;
  if (gold) {
    const before = gold.ultimate.radius;
    Object.assign(gold.ultimate, OFFICIAL_BALANCE.gold.ultimate);
    replaceText(gold.ultimate, 'description', [[`반경 ${before}타일`, `반경 ${gold.ultimate.radius}타일`], ['적의 공격을 막고 이동속도를 50% 감소시킵니다.', '안의 적을 고장 내 일반 공격·궁극기·가젯을 쓰지 못하게 하고 이동속도를 50%로 고정합니다.']]);
    replaceText(gold.ultimate, 'descriptionEn', [[`${before}-tile`, `${gold.ultimate.radius}-tile`], ['Enemies inside cannot attack and move 50% slower.', 'Enemies inside malfunction: no basic attacks, ultimates or gadgets, and their speed is fixed at 50%.']]);
  }
  const purple = characters.purple;
  if (purple) {
    const nerf = OFFICIAL_BALANCE.purple, before = { poison: purple.poisonDPS, charge: purple.ultimate.chargeRequired, count: purple.ultimate.projectileCount, thorn: purple.ultimate.projectileDamage };
    Object.assign(purple, { maxHealth: nerf.maxHealth, poisonDPS: nerf.poisonDPS });
    Object.assign(purple.ultimate, nerf.ultimate);
    const enCount = ['', '', 'two', 'three', 'four'];
    replaceText(purple.basicAttack, 'description', [[`${before.charge}회 적중으로 준비됩니다.`, `${nerf.ultimate.chargeRequired}회 적중으로 준비됩니다.`], [`초당 ${before.poison}이며`, `초당 ${nerf.poisonDPS}이며`]]);
    replaceText(purple.basicAttack, 'descriptionEn', [[`${enCount[before.charge]} hits charge it.`, `${enCount[nerf.ultimate.chargeRequired]} hits charge it.`], [`Poison deals ${before.poison} damage`, `Poison deals ${nerf.poisonDPS} damage`]]);
    replaceText(purple.ultimate, 'description', [[`가시 ${before.count}발`, `가시 ${nerf.ultimate.projectileCount}발`], [`한 발당 ${before.thorn} 피해이며`, `한 발당 ${nerf.ultimate.projectileDamage} 피해와 독침과 같은 독을 주며`]]);
    replaceText(purple.ultimate, 'descriptionEn', [[`fires ${before.count} thorns`, `fires ${nerf.ultimate.projectileCount} thorns`], [`deals ${before.thorn} damage;`, `deals ${nerf.ultimate.projectileDamage} damage and poisons like a needle;`]]);
  }
  return characters;
}
