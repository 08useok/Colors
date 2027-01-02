import { createSalmonCombat } from "./salmon-combat.js?v=9";
import { hexCells, insideHex } from '../config/hacienda.js?v=8';
// Browser-independent combat used by beta6 bots and the matchup runner.
import { beta6Ultimate } from '../config/beta6-balance.js';
import { TRANSFORMS, TRANSFORM_STATS } from '../config/transforms.js';
import { GADGETS } from '../config/gadgets.js?v=20261223';
// Straight basic shots Ivory's 스푼 튕기기 can block (no arcs, waves, boomerangs or ultimate thorns).
const PARRY_KINDS = new Set(['bullet', 'electric', 'needle', 'mint', 'crystal', 'vine', 'enhanced', 'cc', 'plague', 'gold', 'gear', 'tanBullet', 'pin', 'clover', 'gadgetCoin', 'gadgetReflect']);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const segmentDistance = (p, a, b) => {
  const dx = b.x - a.x, dz = b.z - a.z;
  const t = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1), 0, 1);
  return Math.hypot(p.x - a.x - dx * t, p.z - a.z - dz * t);
};
export function createBeta6Combat(definitions, options = {}) {
  let seed = options.seed ?? 20260919, time = 0, serial = 0;
  const random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x ^= x + Math.imul(x ^ x >>> 7, 61 | x); return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  const actors = [], projectiles = [], zones = [], scheduled = [];
  const emit = (type, data) => options.onEvent?.({ type, time, ...data });
  const enemies = (a, b) => a !== b && a.owner !== b && b.owner !== a && !(a.owner && a.owner === b.owner) && (a.team == null || b.team !== a.team);
  const alive = a => a.hp > 0;
  // Crimson 자아분열 (t.splitShare): a.split = { ally, enemy, max, base }. Enemies only damage the enemy half and
  // teammates only the ally half; a.hp stays the sum. Enemy half gone: immune to enemies. Ally half gone: down.
  // Modes without teams (split.solo): no immunity, so once the enemy half is gone enemies damage the ally half.
  const friendlyFire = (a, b) => !!b.split && a !== b && a.team != null && a.team === b.team && a.owner !== b && b.owner !== a;
  const canHit = (a, b) => enemies(a, b) || friendlyFire(a, b);
  const splitImmune = b => !!b.split && !b.split.solo && b.split.enemy <= 0;
  function breakSplit(a) { a.split.enemy = 0; a.d = { ...a.d, maxHealth: a.split.max }; emit('splitBreak', { target: a }); }
  function startSplit(a) {
    // Total and maximum health stay the same; each half gets its share of both.
    a.split = { ally: a.hp * a.t.splitShare, enemy: a.hp * (1 - a.t.splitShare), max: a.d.maxHealth * a.t.splitShare, base: a.d, solo: a.team == null };
  }
  function endSplit(a) { if (a.split) { a.d = a.split.base; a.split = null; } }
  // Health changed outside hit(): heals fill the ally half first (a broken enemy half stays broken);
  // map damage (poison) takes the enemy half first.
  function settleSplit(a) {
    const s = a.split; if (!s || !alive(a)) return;
    let gap = a.hp - s.ally - s.enemy; if (Math.abs(gap) < 1e-6) return;
    if (gap > 0) { const add = Math.min(gap, s.max - s.ally); s.ally += add; if (s.enemy > 0) s.enemy = Math.min(s.max, s.enemy + gap - add); }
    else { const had = s.enemy > 0, cut = Math.min(-gap, s.enemy); s.enemy -= cut; s.ally += gap + cut; if (had && s.enemy <= 1e-6) breakSplit(a); }
  }
  const hidden = (a,observer) => time >= a.revealedUntil && ((a.id === 'black' && !a.isWhiteBug && observer && distance(a,observer)>3) || (time < a.hiddenUntil && distance(a, a.bush || a) <= (a.u?.radius ?? 0)) || (observer && options.bushAt?.(a.x,a.z) && distance(a,observer)>3));
  const blocked = (x, z, radius = .55) => options.blocked?.(x, z, radius) ?? false;
  // Projectiles and lines of sight: water stops walking but not shots, so the page may pass a looser check.
  const sightBlocked = (x, z, radius = .55) => options.sightBlocked ? options.sightBlocked(x, z, radius) : blocked(x, z, radius);
  function move(a, x, z) {
    const bounds = options.bounds ?? 24;
    x = clamp(x, -bounds, bounds); z = clamp(z, -bounds, bounds);
    if (!blocked(x, a.z) && !salmon.moveBlocked(a, x, a.z)) a.x = x;
    if (!blocked(a.x, z) && !salmon.moveBlocked(a, a.x, z)) a.z = z;
  }
  // (x, z)에서 yaw 방향으로 벽·물·맵 끝에 막히지 않고 갈 수 있는 거리
  function openRun(x, z, yaw, far) {
    const edge = options.bounds ?? 24;
    for (let d = .75; d <= far; d += .75) { const px = x + Math.cos(yaw) * d, pz = z + Math.sin(yaw) * d; if (Math.abs(px) > edge || Math.abs(pz) > edge || blocked(px, pz)) return d - .75; }
    return far;
  }
  // 숨을 곳: 가까운 적 모두에게서 벽에 가려지거나, 풀숲 속이면서 4타일 넘게 떨어진 자리.
  function covered(x, z, foes) {
    const bush = options.bushAt?.(x, z);
    return foes.every(b => {
      const gap = Math.hypot(b.x - x, b.z - z); if (bush && gap > 4) return true; if (gap < 3) return false;
      for (let d = .4; d < gap; d += .4) if (sightBlocked(x + (b.x - x) * d / gap, z + (b.z - z) * d / gap, .1)) return true;
      return false;
    });
  }
  // 체력이 낮은 봇이 갈 숨을 자리. 없으면 null. 이미 숨어 있으면 그 자리를 지킨다.
  function hidingSpot(a, target) {
    if (time < (a.hideCheck ?? 0)) return a.hide;
    a.hideCheck = time + .4;
    const foes = actors.filter(b => alive(b) && enemies(a, b) && isFighter(b) && distance(a, b) < 20).sort((b, c) => distance(a, b) - distance(a, c)).slice(0, 3);
    if (!foes.length) return a.hide = null;
    if (covered(a.x, a.z, foes)) return a.hide = { x: a.x, z: a.z };
    if (a.hide && distance(a, a.hide) > .4 && covered(a.hide.x, a.hide.z, foes) && openRun(a.x, a.z, Math.atan2(a.hide.z - a.z, a.hide.x - a.x), distance(a, a.hide)) >= distance(a, a.hide) - .75) return a.hide;
    let best = null, low = Infinity;
    for (let i = 0; i < 16; i++) {
      const yaw = i * Math.PI / 8, open = openRun(a.x, a.z, yaw, 9);
      for (const d of [1.5, 3, 4.5, 6, 7.5, 9]) {
        if (d > open) break;
        const x = a.x + Math.cos(yaw) * d, z = a.z + Math.sin(yaw) * d;
        const near = Math.min(...foes.map(b => { const along = clamp((b.x - a.x) * Math.cos(yaw) + (b.z - a.z) * Math.sin(yaw), 0, d); return Math.hypot(a.x + Math.cos(yaw) * along - b.x, a.z + Math.sin(yaw) * along - b.z); }));
        const cost = d + Math.max(0, Math.min(6, distance(a, foes[0])) - near) * 3; // 적에게 다가가야 하는 자리는 피한다
        if (cost < low && covered(x, z, foes)) { low = cost; best = { x, z }; }
      }
    }
    return a.hide = low < 12 ? best : null;
  }
  // 물러날 길: 보통은 적의 정반대. 뒤가 막혔거나 구석이면 트인 방향 중 적에게서 멀어지고 구석이 아닌 쪽을 골라
  // 잠깐 유지한다(매 프레임 바꾸면 제자리에서 떤다). 적 옆을 스쳐 지나가는 길은 피한다.
  function retreatYaw(a, target) {
    const straight = Math.atan2(a.z - target.z, a.x - target.x), reach = 6;
    const free = openRun;
    if (time < (a.fleeUntil ?? 0) && free(a.x, a.z, a.fleeYaw, 1.5) >= 1.5) return a.fleeYaw;
    const open = free(a.x, a.z, straight, 3) >= 3;
    if (!open) a.turnUntil = time + 2; // 한번 피하기 시작했으면 2초 동안은 되돌아가지 않는다(벽 앞을 왕복하지 않게)
    const turning = time < (a.turnUntil ?? 0) && a.fleeYaw != null;
    if (open && !turning) { a.fleeYaw = null; return straight; }
    let best = straight, top = -Infinity;
    for (let i = 0; i < 16; i++) {
      const yaw = i * Math.PI / 8, d = Math.cos(yaw - straight) < -.2 ? 0 : free(a.x, a.z, yaw, reach); if (d < 1.5) continue; // 적 쪽으로는 달리지 않는다
      const x = a.x + Math.cos(yaw) * d, z = a.z + Math.sin(yaw) * d;
      const along = clamp((target.x - a.x) * Math.cos(yaw) + (target.z - a.z) * Math.sin(yaw), 0, d);
      const pass = Math.hypot(a.x + Math.cos(yaw) * along - target.x, a.z + Math.sin(yaw) * along - target.z);
      let exits = 0; for (let k = 0; k < 8; k++) if (free(x, z, k * Math.PI / 4, 3) >= 3) exits++;
      const score = Math.hypot(x - target.x, z - target.z) + d * .5 + exits * .8 - Math.max(0, 6 - pass) * 1.5 + (turning ? Math.cos(yaw - a.fleeYaw) * 3 : 0);
      if (score > top) { top = score; best = yaw; }
    }
    a.fleeUntil = time + .4;
    return a.fleeYaw = best;
  }
  // Dashes travel along their path: stop before the first wall or map edge instead of
  // teleporting through it. Returns true when the destination was reached.
  function dashPathClear(a, x, z) {
    const bounds = options.bounds ?? 24, gap = Math.hypot(x - a.x, z - a.z);
    for (let step = .2; step < gap + .2; step += .2) {
      const t = Math.min(1, step / gap), px = a.x + (x - a.x) * t, pz = a.z + (z - a.z) * t;
      if (Math.abs(px) > bounds || Math.abs(pz) > bounds || blocked(px, pz) || salmon.moveBlocked(a, px, pz)) return false;
    }
    return true;
  }
  function travel(a, x, z, breakWalls = false) {
    const bounds = options.bounds ?? 24, gap = Math.hypot(x - a.x, z - a.z), sx = a.x, sz = a.z;
    if (gap < 1e-9) return true;
    for (let step = .2; step < gap + .2; step += .2) {
      const t = Math.min(1, step / gap), px = sx + (x - sx) * t, pz = sz + (z - sz) * t;
      if (Math.abs(px) > bounds || Math.abs(pz) > bounds) return false;
      if (breakWalls && blocked(px, pz)) options.breakWallsAt?.(px, pz, .55);
      if (blocked(px, pz) || salmon.moveBlocked(a, px, pz)) return false;
      a.x = px; a.z = pz;
    }
    return true;
  }
  function add(id, data = {}) {
    const d = definitions[id];
    if (!d) throw new Error(`Unknown beta6 character: ${id}`);
    const a = { key: ++serial, id, d, u: beta6Ultimate(d, id), x: 0, z: 0, vx: 0, vz: 0, angle: 0,
      hp: d.maxHealth, ammo: d.maxAmmo ?? 3, reload: 0, next: random() * .2, charge: 0, index: 0,
      automatic: true, team: null, phase: random() * Math.PI * 2, slowUntil: 0, slow: 0,
      frozenUntil: 0, lockUntil: 0, malfunctionUntil: 0, guardUntil: 0, invulnerableUntil: 0, hiddenUntil: 0, revealedUntil: 0,
      focusUntil: 0, ice: 0, poisonUntil: 0, poisonNext: 0, zoneNext: 0, combatAt: 0, regenNext: 0,
      encoreUntil: 0, rootUntil: 0, dodgeUntil: 0, t: options.transforms ? TRANSFORMS[id] ?? null : null, g: options.gadgets ? (d.gadget ?? GADGETS[id] ?? null) : null, gadgetReadyAt: 0, transformCharge: 0, transformUntil: 0, angelMarkUntil: 0, dodgeYaw: 0, approachNext: 0, devices: [], leap: null, castCount: 0, attackCount: 0, ...data };
    // Official Season power (data.powerMultiplier, e.g. 1.2 at power 11): this fighter's own health copy;
    // its outgoing damage is scaled in hit(). Off unless the page passes it.
    if (a.powerMultiplier && a.powerMultiplier !== 1) { a.d = { ...d, maxHealth: d.maxHealth * a.powerMultiplier }; if (!('hp' in data)) a.hp = a.d.maxHealth; }
    if (d.guns) equipGun(a, data.gunStage ?? 0, 'ammo' in data ? data.ammo : null);
    a.rounds = Array.from({ length: a.ammo }, () => rollRound(false, a.d));
    actors.push(a); return a;
  }
  // Tan: the current gun's numbers sit on this fighter's own definition, so range, ammo and reload rules read them as usual.
  // 시험 사격 (3 s) puts the gun one step up in his hands: its shots, range and fire rate, with his own magazine untouched.
  const onTrial = a => a.empoweredAttack === 'testFire';
  const gunOf = a => a.d.guns?.[Math.min(a.d.guns.length - 1, a.gunStage + Number(onTrial(a)))] ?? null;
  function dressGun(a) {
    const own = a.d.guns[a.gunStage], { perk, name, ...gun } = gunOf(a), base = { ...a.d };
    for (const old of a.d.guns) for (const key of Object.keys(old)) delete base[key]; // nothing of the previous gun stays behind
    a.d = { ...base, ...gun, gunName: name };
    if (gunOf(a) !== own) { a.d.maxAmmo = own.maxAmmo; a.d.reloadDelay = own.reloadDelay; a.d.reloadDuration = gun.quickReload ? gun.reloadDuration : own.reloadDuration; }
  }
  function equipGun(a, stage, ammo = null) {
    a.gunStage = clamp(stage, 0, a.d.guns.length - 1); dressGun(a);
    a.ammo = ammo ?? a.d.maxAmmo; a.reload = 0;
  }
  // Ranked guest: put the host's gun in this copy's hands. A change made here less than a second ago is kept, because the
  // host may not have received that ultimate yet; a fallen one is left alone (its respawn takes the step down).
  function syncGun(a, stage) {
    if (!a.d.guns || !alive(a) || a.gunStage === stage || time - (a.gunChangedAt ?? -Infinity) < 1) return;
    equipGun(a, stage);
  }
  function endTrial(a) { a.empoweredAttack = null; a.empoweredUntil = 0; dressGun(a); }
  const firingStream = a => !!gunOf(a)?.stream && time < (a.streamUntil ?? 0);
  // Tan's own movement changes: faster after a pistol hit, slower while the minigun fires (not during its overdrive).
  function gunSpeed(a) {
    if (time < (a.spinUntil ?? 0)) return 1 + a.u.speedBonus; // Clover 행운의 회전
    const gun = gunOf(a); if (!gun) return 1;
    return (time < (a.hasteUntil ?? 0) ? 1 + a.hasteSpeed : 1) * (firingStream(a) && time >= (a.overdriveUntil ?? 0) ? 1 - gun.firingSlow : 1);
  }
  function fireGun(a, yaw, d) {
    const gun = gunOf(a), held = gun.stream, token = { hits: 0, charged: false, pushes: new Map() };
    // Trying it with the minigun already in hand: there is no gun above it, so its bullets hit harder instead.
    const damage = gun.damage * (onTrial(a) && a.gunStage === a.d.guns.length - 1 ? 1 + (a.g?.topDamageBonus ?? 0) : 1);
    const bullet = offset => shot(a, yaw + offset, gun.bulletSpeed, gun.attackRange, damage, { kind: 'tanBullet', gun, token, radius: d.bulletRadius, pierceLeft: gun.pierce ?? 0 });
    for (let i = 0; i < gun.count; i++) {
      const offset = gun.spread ? (i / (gun.count - 1) - .5) * gun.spread : 0;
      if (!gun.interval || !i) bullet(offset);
      else after(i * gun.interval, a, () => { if (time >= a.lockUntil && time >= a.frozenUntil && time >= (a.malfunctionUntil ?? 0) && !a.salmonAirborne) bullet(offset); });
    }
    // Held fire keeps its rate between frames: the next bullet is due from when this one was, not from when the frame came.
    if (held) a.next = (time - (a.streamDue ?? -1) < d.attackCooldown / 2 ? a.streamDue : time) + d.attackCooldown;
    if (held) a.streamDue = a.next;
    if (held) { a.streamUntil = time + d.attackCooldown + .06; if (time < (a.overdriveUntil ?? 0)) a.ammo = Math.min(d.maxAmmo, a.ammo + 1); }
  }
  // Plague odds are tunable per definition; the defaults reproduce the original 45/45/5/5 and 1/3 focus rolls.
  function rollRound(focus, d = {}) { const r = random(); if (focus) { const p = d.chartreuseFocusPlagueChance ?? 1 / 3; return r < (1 - p) / 2 ? 'enhanced' : r < 1 - p ? 'cc' : 'plague'; } return r < .45 ? 'enhanced' : r < .9 ? 'cc' : r < .9 + (d.chartreusePlagueChance ?? .05) ? 'plague' : 'blank'; }
  function charge(a, amount = 1) {
    if (a.u && alive(a)) a.charge = Math.min(a.u.chargeRequired, a.charge + amount);
    if (a.t && a.u && alive(a) && !transformed(a)) a.transformCharge = Math.min(1, a.transformCharge + amount / (a.u.chargeRequired * a.t.chargeMultiplier));
  }
  const transformed = a => time < (a.transformUntil ?? 0);
  // Transform (변신): spend a full transform gauge to change the kit for a few seconds.
  function transform(a) {
    const t = a.t;
    if (!t || !alive(a) || a.isSalmonDevice || a.transformCharge < 1 || transformed(a) || time < a.lockUntil || time < a.frozenUntil) return false;
    if (t.needsUltimate && (!a.u || a.charge < a.u.chargeRequired)) return false;
    a.transformCharge = 0; a.transformUntil = time + t.duration;
    if (t.splitShare) { if (!a.split) startSplit(a); }
    else { a.transformBonusHp = a.d.maxHealth * TRANSFORM_STATS.healthBonus; a.hp += a.transformBonusHp; }
    emit('transform', { owner: a, until: a.transformUntil, hp: a.hp });
    return true;
  }
  // Gadget (가젯): one per character, used on a cooldown with no per-match limit (options.gadgets).
  // 'dash' moves toward the aim and stops at walls; 'empowerAttack' marks the next basic attack.
  // Damage dealt by a gadget must pass award 0 to hit() so it never charges the ultimate or transform.
  function gadget(a, aim = {}) {
    const g = a.g;
    if (!g || !alive(a) || a.isSalmonDevice || time < (a.gadgetReadyAt ?? 0) || time < (a.malfunctionUntil ?? 0) || time < a.lockUntil || time < a.frozenUntil || a.salmonAirborne || a.leap || a.flight || a.pulling || (a.dash && g.kind !== 'brake')) return false; // 급제동 can be armed mid-dash
    if (g.kind === 'dash') {
      if (rooted(a)) return false;
      const yaw = aim.angle ?? a.angle, from = { x: a.x, z: a.z };
      travel(a, a.x + Math.cos(yaw) * g.distance, a.z + Math.sin(yaw) * g.distance);
      // Pressed straight into a wall: nothing happens and the cooldown is kept.
      if (Math.hypot(a.x - from.x, a.z - from.z) < .2) return false;
      a.angle = yaw;
      if (g.hopHeight) a.gadgetHop = { startedAt: time, duration: g.hopDuration, height: g.hopHeight };
    } else if (g.kind === 'stunShot') {
      // Red 기절 펀치: one straight shot along the aim, no ammo and no damage; the first enemy it reaches
      // within `range` tiles (not through walls) is stunned for `stunDuration` s.
      const yaw = aim.angle ?? a.angle, cos = Math.cos(yaw), sin = Math.sin(yaw);
      let reach = g.range;
      for (let step = .25; step <= g.range; step += .25) if (sightBlocked(a.x + cos * step, a.z + sin * step, .1)) { reach = step; break; }
      let target = null, along = Infinity;
      for (const b of actors) {
        if (!alive(b) || b.isSalmonDevice || !enemies(a, b) || time < (b.invulnerableUntil ?? 0)) continue;
        const dx = b.x - a.x, dz = b.z - a.z, t = dx * cos + dz * sin, side = Math.abs(dz * cos - dx * sin);
        if (t >= 0 && t <= reach && side <= g.width / 2 + .5 && t < along) { target = b; along = t; }
      }
      a.angle = yaw;
      const end = target ? { x: target.x, z: target.z } : { x: a.x + cos * reach, z: a.z + sin * reach };
      emit('gadgetStunShot', { owner: a, from: { x: a.x, z: a.z }, to: end, target });
      if (target) {
        const until = time + (g.stunDuration ?? 1);
        target.lockUntil = Math.max(target.lockUntil, until); target.slowUntil = Math.max(target.slowUntil, until); target.slow = 1; control(target, a);
        emit('gadgetStun', { owner: a, target, until });
      }
    } else if (g.kind === 'stab') {
      // Beige 찌르기: the nearest enemy in a short strip ahead, `delay` s after the press. Free, and never charges the ultimate.
      const yaw = aim.angle ?? a.angle; a.angle = yaw;
      after(g.delay, a, () => {
        if (time < a.lockUntil || time < a.frozenUntil || time < (a.malfunctionUntil ?? 0) || a.salmonAirborne) return;
        const front = b => (b.x - a.x) * Math.cos(yaw) + (b.z - a.z) * Math.sin(yaw), side = b => Math.abs(-(b.x - a.x) * Math.sin(yaw) + (b.z - a.z) * Math.cos(yaw));
        const target = actors.filter(b => alive(b) && enemies(a, b) && !splitImmune(b) && time >= b.invulnerableUntil && front(b) >= 0 && front(b) <= g.range + 1e-9 && side(b) <= g.width / 2 + .55 && pathClear(a, b))
          .sort((b, c) => distance(a, b) - distance(a, c))[0];
        if (target && hit(a, target, g.damage, false, 0) > 0) stun(target, g.stunDuration, a);
        emit('gadgetStab', { owner: a, target: target ?? null, yaw, range: g.range });
      });
    } else if (g.kind === 'luckBoost') {
      // Clover 행운 증폭: luck at once, then the next hits grow it by the full amount; at full luck it charges the ultimate instead.
      if ((a.luck ?? 0) < a.d.luckMax) {
        a.luck = Math.min(a.d.luckMax, (a.luck ?? 0) + g.luckNow);
        if (a.luck < a.d.luckMax) a.luckBoost = { left: g.hits, until: time + g.duration };
      }
      else if (a.charge >= a.u.chargeRequired) return false;
      else a.charge = Math.min(a.u.chargeRequired, a.charge + a.u.chargeRequired * g.fullLuckCharge);
    } else if (g.kind === 'ignite') {
      // Olive 점화: sets their own oil alight (it goes out with the fire); with no oil down, the next pan burns instead.
      const oil = zones.find(zone => zone.kind === 'oil' && zone.owner === a && time < zone.until);
      if (oil) { oil.burning = true; oil.until = Math.min(oil.until, time + g.duration); oil.next = time; emit('oilIgnite', { owner: a, x: oil.x, z: oil.z, radius: oil.radius }); }
      else a.empoweredAttack = 'ignite';
    } else if (g.kind === 'empowerAttack') {
      a.empoweredAttack = g.effect;
      if (g.effect === 'testFire') { a.empoweredUntil = time + g.duration; dressGun(a); }
    }
    else if (g.kind === 'empowerUltimate') {
      a.empoweredUltimate = g.effect;
    }
    else if (g.kind === 'absorbShield') { a.gadgetShield = g.health * (a.powerMultiplier ?? 1); a.gadgetShieldUntil = time + g.duration; }
    else if (g.kind === 'parry') a.gadgetParryUntil = time + g.duration;
    else if (g.kind === 'radialPush') { a.pushField = { until: time + (g.duration ?? 0), pushedAt: new Map() }; radialPush(a); }
    else if (g.kind === 'coinFan') {
      const yaw = aim.angle ?? a.angle, gadgetHits = new Set(); a.angle = yaw;
      const marks = g.homingTurnRate ? coinMarks(a, a, g.range, gadgetHits) : []; // homing coins share the visible enemies out, nearest first
      for (let i = 0; i < g.count; i++) shot(a, yaw + (i / (g.count - 1) - .5) * g.spread, g.speed, g.range, g.damage, { kind: 'gadgetCoin', gadgetDamage: true, gadgetHits, spawn: 0,
        ...(g.homingTurnRate ? { homingTurnRate: g.homingTurnRate, seeks: true, homingTarget: marks[i % marks.length] ?? null } : {}) });
    }
    else if (g.kind === 'brake') a.brakeUntil = time + g.duration;
    else if (g.kind === 'autoFire') a.autoFire = { until: time + g.duration, shots: 0 };
    else if (g.kind === 'stationGuard') {
      // Brown 긴급 보호: Brown plus every ally inside its station right now; kept apart from a fighter's own guard gadget.
      const guarded = [a, ...stationAllies(a)];
      for (const b of guarded) { b.allyGuardUntil = time + g.duration; b.allyGuardReduction = g.damageReduction; }
      emit('stationGuard', { owner: a, targets: guarded, until: time + g.duration });
    } else if (g.kind === 'allyGuard') {
      // Pink 비상 하트, Azure 비상 부표: the caster plus every ally within `radius` right now. Each caster's guard runs on its
      // own clock and only the strongest one counts, so Azure's 20% goes on after Pink's 35% ends.
      const guarded = actors.filter(b => isFighter(b) && alive(b) && (b === a || !enemies(a, b)) && distance(a, b) <= g.radius);
      for (const b of guarded) {
        (b.gadgetGuards ??= new Map()).set(a.key, { until: time + g.duration, reduction: g.damageReduction });
        if (g.poisonImmune) { b.poisonUntil = 0; b.poisonBoost = null; b.poisonImmuneUntil = time + g.duration; }
      }
      emit('allyGuard', { owner: a, targets: guarded, until: time + g.duration });
    } else if (g.kind === 'guard') { a.gadgetGuardUntil = time + g.duration; a.gadgetGuardReduction = g.damageReduction; }
    // Cream: using 깨진 유리병 again clears the shards still on the ground.
    if (g.effect === 'brokenGlass') for (let i = zones.length - 1; i >= 0; i--) if (zones[i].kind === 'glassShard' && zones[i].owner === a) zones.splice(i, 1);
    // 쓰면 바로 충전(정식 시즌 1-2 살몬, 1-3 아홉 명, 하시엔다): the gauge only, never the transform.
    if (g.instantCharge && a.u) a.charge = Math.min(a.u.chargeRequired, a.charge + a.u.chargeRequired * g.instantCharge);
    a.gadgetReadyAt = time + g.cooldown;
    emit('gadget', { owner: a, kind: g.kind, from: aim.from });
    return true;
  }
  // Chartreuse's angel mark: a marked enemy dies the moment it is crowd-controlled.
  function control(b, by) {
    if (!by || !alive(b) || time >= (b.angelMarkUntil ?? 0) || !enemies(by, b)) return;
    const marker = b.angelMarkOwner;
    b.angelMarkUntil = 0; b.angelMarkOwner = null;
    if (hit(by, b, b.hp, false, 0, false, true) > 0) emit('angelExecute', { owner: by, marker, target: b });
  }
  // Stops movement, attacks, ultimates and gadgets. Stuns never add up: the later end time counts.
  function stun(b, duration, by) {
    if (!alive(b) || b.isHealStation || b.isSalmonDevice || time < b.invulnerableUntil) return;
    const until = time + duration;
    b.lockUntil = Math.max(b.lockUntil, until); b.stunUntil = Math.max(b.stunUntil ?? 0, until);
    if (b.dash) b.dash = null;
    emit('stun', { owner: by, target: b, until: b.stunUntil });
    control(b, by);
  }
  // Beige 실타래 포획: a.pulling and b.pull point at each other until the target arrives, is blocked, or either one falls.
  const pullable = b => alive(b) && isFighter(b) && !b.d.boss && !b.salmonAirborne && !b.leap && !b.flight && !b.pull && !b.analysisOwner && !b.analysisTarget && time >= b.invulnerableUntil;
  function startPull(a, b) {
    if (a.pulling || !alive(a) || !pullable(b)) return;
    if (b.pulling) endPull(b.pulling); // the caught Beige lets go of their own catch
    b.dash = null; if (b.wave) { salmon.cancelRide(b); b.wave = false; }
    b.pull = { by: a, until: time + a.u.pullLimit }; a.pulling = b;
    if (time + .05 > b.lockUntil) b.lockUntil = b.pullLock = time + .05;
    b.stunUntil = Math.max(b.stunUntil ?? 0, time + .05);
    emit('pull', { owner: a, target: b });
    control(b, a);
  }
  function endPull(b, arrived = false) {
    const a = b.pull?.by; if (!a) return;
    b.pull = null; if (a.pulling === b) a.pulling = null;
    if (b.pullLock && b.lockUntil <= b.pullLock + 1e-9) b.lockUntil = time;
    b.pullLock = 0; if (b.stunUntil <= time + .05 + 1e-9) b.stunUntil = time;
    if (arrived) stun(b, a.u.stunDuration, a);
    emit('pullEnd', { owner: a, target: b, arrived });
  }
  function updatePull(b, dt) {
    const { by: a, until } = b.pull;
    if (!alive(a) || !alive(b) || !actors.includes(a) || b.salmonAirborne || b.flight || time < b.invulnerableUntil) return endPull(b);
    const gap = distance(a, b), left = gap - a.u.pullDistance;
    if (left <= 1e-6 || time >= until) return endPull(b, true);
    // Its own hold, renewed every tick, so a longer stun or malfunction the target already had is left alone.
    if (time + .05 > b.lockUntil) b.lockUntil = b.pullLock = time + .05;
    b.stunUntil = Math.max(b.stunUntil ?? 0, time + .05);
    const step = Math.min(left, a.u.pullSpeed * dt), yaw = Math.atan2(a.z - b.z, a.x - b.x);
    if (!travel(b, b.x + Math.cos(yaw) * step, b.z + Math.sin(yaw) * step) || step >= left) endPull(b, true);
  }
  // Cream 도망치기: moves over walls at a fixed speed, turning freely, and lands on the nearest open floor.
  const openFloor = (x, z) => !blocked(x, z) && (options.walkable?.(x, z, .55) ?? true);
  function startFlight(a, yaw) {
    const until = time + a.u.duration;
    a.flight = { startedAt: time, until, yaw, moved: 0 }; a.airborne = true;
    a.invulnerableUntil = Math.max(a.invulnerableUntil, until); a.airInvulnerableUntil = until;
    emit('flight', { owner: a, until });
  }
  function fleeYaw(a) {
    const edge = options.bounds ?? 24, foes = actors.filter(b => alive(b) && enemies(a, b) && isFighter(b) && !hidden(b, a));
    const left = Math.max(.1, a.flight ? a.flight.until - time : a.u.duration) * a.u.speed, s = options.suddenDeath;
    const safe = s && time >= s.start - 2 ? s.startRadius + (s.endRadius - s.startRadius) * clamp((time - s.start) / Math.max(.001, s.end - s.start), 0, 1) - 1 : Infinity;
    let best = a.angle + Math.PI, bestScore = -Infinity;
    for (let i = 0; i < 16; i++) {
      const yaw = i * Math.PI / 8, x = clamp(a.x + Math.cos(yaw) * left, -edge, edge), z = clamp(a.z + Math.sin(yaw) * left, -edge, edge);
      const score = Math.min(20, ...foes.map(b => Math.hypot(x - b.x, z - b.z))) - Math.max(0, Math.hypot(x, z) - safe) * 3 - (openFloor(x, z) ? 0 : 2)
        + (a.flight ? Math.cos(yaw - a.flight.yaw) * .5 : 0);
      if (score > bestScore) { bestScore = score; best = yaw; }
    }
    return best;
  }
  function updateFlight(a, dt) {
    const f = a.flight, edge = options.bounds ?? 24, px = a.x, pz = a.z;
    if (a.automatic) f.yaw = fleeYaw(a);
    const step = Math.min(a.u.speed * dt, Math.max(0, a.u.range - f.moved)); f.moved += step;
    a.x = clamp(a.x + Math.cos(f.yaw) * step, -edge, edge); a.z = clamp(a.z + Math.sin(f.yaw) * step, -edge, edge); a.angle = f.yaw;
    a.flightHeight = Math.sin(clamp((time - f.startedAt) / a.u.duration, 0, 1) * Math.PI) * a.u.height;
    if (time + 1e-9 >= f.until) {
      a.flight = null; a.airborne = false; a.flightHeight = 0;
      if (a.invulnerableUntil <= f.until + 1e-9) a.invulnerableUntil = time;
      const from = { x: a.x, z: a.z };
      search: for (let r = 0; !openFloor(a.x, a.z) && r <= edge * 2; r += .25) for (let i = 0; i < 32; i++) {
        const x = from.x + Math.cos(i * Math.PI / 16) * r, z = from.z + Math.sin(i * Math.PI / 16) * r;
        if (Math.abs(x) <= edge && Math.abs(z) <= edge && openFloor(x, z)) { a.x = x; a.z = z; break search; }
      }
      emit('flightEnd', { owner: a });
    }
    a.vx = (a.x - px) / dt; a.vz = (a.z - pz) / dt;
  }
  const poisonImmune = b => time < (b.poisonImmuneUntil ?? 0);
  // Chartreuse CC round: one of every crowd control in the game, equal odds.
  // Order only decides which random roll maps to which effect; every effect keeps the same chance.
  const CC_ROUND_EFFECTS = ['slow', 'malfunction', 'freeze', 'poison', 'stun', 'root', 'airborne', 'reveal', 'knockback'];
  const CC_ROUND_PULL = [...CC_ROUND_EFFECTS, 'pull']; // from Beige's release (chartreuse.ccPull)
  function ccRound(a, b, yaw) {
    const effects = a.d.ccPull ? CC_ROUND_PULL : CC_ROUND_EFFECTS, effect = effects[Math.floor(random() * effects.length)];
    if (effect === 'slow') { b.slowUntil = time + 2; b.slow = .35; }
    if (effect === 'malfunction') b.lockUntil = Math.max(b.lockUntil, time + 2);
    if (effect === 'freeze') { b.frozenUntil = Math.max(b.frozenUntil, time + 2); emit('freeze', { target: b }); }
    if (effect === 'poison' && !poisonImmune(b)) { b.poisonOwner = a; b.poisonUntil = time + 4; b.poisonNext = time + 1; }
    if (effect === 'knockback') knock(b, yaw, 3.5, a);
    // The reverse of the knockback: as far, but never closer than 1.5 tiles.
    if (effect === 'pull') knock(b, Math.atan2(a.z - b.z, a.x - b.x), clamp(distance(a, b) - 1.5, 0, 3.5), a);
    if (effect === 'stun') { b.slowUntil = time + 2; b.slow = 1; b.lockUntil = Math.max(b.lockUntil, time + 2); }
    if (effect === 'root') root(b, 2, a);
    // Lifted into the air in place for 1 s, like Salmon's catch (no landing damage).
    if (effect === 'airborne' && !b.isSalmonDevice && !inAir(b)) {
      b.salmonAirborne = { from: { x: b.x, z: b.z }, to: { x: b.x, z: b.z }, start: time, until: time + 1, duration: 1, slow: false, owner: a, landingDamage: 0 };
      b.lockUntil = Math.max(b.lockUntil, time + 1); b.dash = null; b.wave = false;
    }
    if (effect === 'reveal') b.revealedUntil = Math.max(b.revealedUntil, time + 3);
    emit('ccRound', { owner: a, target: b, effect });
    // Every CC round effect, poison and reveal included, finishes an angel-marked target.
    control(b, a);
    // A lifted target is invulnerable until it lands (after the angel finish above).
    if (b.salmonAirborne && effect === 'airborne') { b.invulnerableUntil = Math.max(b.invulnerableUntil ?? 0, b.salmonAirborne.until); b.airInvulnerableUntil = b.salmonAirborne.until; }
  }
  function damageReductionFor(a) {
    const guard=time<a.guardUntil?(a.u?.damageReduction??a.d.ultimate?.damageReduction??0):0;
    const rolling=(a.dash&&time<a.dash.until)||(a.ultimatePreparing&&a.u?.guardDuringPreparation);
    const dash=alive(a)&&!a.salmonAirborne&&time>=a.lockUntil&&time>=a.frozenUntil&&rolling?(a.u?.damageReduction??0):0;
    // Transform shield stacks multiplicatively with guards and dashes.
    const shield=a.t&&transformed(a)?TRANSFORM_STATS.damageReduction:0;
    // Gadget guards (own guard, Pink/Azure/Brown team guards) never add up: the strongest one counts.
    let gadgetGuard=Math.max(time<(a.gadgetGuardUntil??0)?(a.gadgetGuardReduction??0):0,time<(a.allyGuardUntil??0)?(a.allyGuardReduction??0):0);
    for(const g of a.gadgetGuards?.values()??[])if(time<g.until)gadgetGuard=Math.max(gadgetGuard,g.reduction);
    return clamp(1-(1-Math.max(guard,dash))*(1-shield)*(1-gadgetGuard),0,1);
  }
  // bypassGuard: true ignores guards; a number (Tan's minigun, .5) ignores that share of them.
  function mitigateDamage(actor, damage, bypassGuard = false) {
    const reduced = damage * (bypassGuard === true ? 1 : 1 - damageReductionFor(actor) * (1 - (bypassGuard || 0)));
    if (reduced > 0 && actor.g?.counterDamage && time < (actor.gadgetGuardUntil ?? 0)) actor.counterGuardArmed = true;
    return reduced;
  }
  // Olive 화상: a pan hit on the oil, a burning pan, or the burning oil. Another one only renews the time; the running tick keeps its rhythm.
  function setBurning(a, b) {
    if (alive(b) && isFighter(b)) b.burn = { owner: a, until: time + a.u.burnDuration, next: b.burn?.owner === a ? b.burn.next : time + 1 };
  }
  // throughAirborne: effects that were already running before an airborne invulnerability (poison ticks) keep applying.
  function hit(a, b, damage, basic = false, award = 1, ultimate = false, bypassGuard = false, throughAirborne = false) {
    const airOnly = throughAirborne && b.invulnerableUntil <= (b.airInvulnerableUntil ?? -Infinity) + 1e-9;
    // A leap ends one update after its invulnerability runs out; Purple is still in the air for that frame.
    if (!alive(b) || damage <= 0 || (time < b.invulnerableUntil && !airOnly) || (b.leap && !throughAirborne) || !canHit(a, b)) return 0;
    const friend = friendlyFire(a, b), split = b.split;
    if (split) { settleSplit(b); if (!friend && splitImmune(b)) return 0; }
    const allyHalf = split && (friend || split.enemy <= 0);
    if (a.t && transformed(a)) damage *= 1 + TRANSFORM_STATS.damageBonus;
    if (a.powerMultiplier) damage *= a.powerMultiplier;
    let incoming = mitigateDamage(b, damage, bypassGuard);
    // Crystal 결정 방벽 soaks up damage after guards; explicit executions ignore it.
    if (bypassGuard !== true && b.gadgetShield > 0 && time < (b.gadgetShieldUntil ?? 0)) {
      const absorbed = Math.min(b.gadgetShield, incoming); b.gadgetShield -= absorbed; incoming -= absorbed;
      emit('gadgetShieldHit', { owner: b, target: b, amount: absorbed });
    }
    let dealt = Math.min(split ? (allyHalf ? split.ally : split.enemy) : b.hp, incoming);
    if (allyHalf) { split.ally -= dealt; if (split.ally <= 1e-6) dealt = b.hp; }
    else if (split) split.enemy -= dealt;
    b.hp -= dealt; a.combatAt = b.combatAt = time;
    b.revealedUntil = a.revealedUntil = time + 3;
    emit('damage', { owner: a, target: b, amount: dealt });
    if (split && !allyHalf && split.enemy <= 1e-6) breakSplit(b);
    if (basic && dealt > 0 && !friend && !b.isSalmonDevice && !b.isWhiteBug && !b.isHealStation) charge(a, award * (ultimate ? 1 : (a.d.basicUltimateChargeMultiplier ?? 1)));
    // Charge for being hit. ultimateChargeOnHitGap: rapid hits (bullet streams, bugs) inside the gap count once; teammates' hits never do.
    if (dealt > 0 && b.d.ultimateChargeOnHit && !friend && time >= (b.hitChargeReadyAt ?? 0)) { b.hitChargeReadyAt = time + (b.d.ultimateChargeOnHitGap ?? 0) - 1e-6; charge(b, b.d.ultimateChargeOnHit); }
    if (!alive(b)) { b.pushField = null; b.gadgetShield = 0; b.gadgetParryUntil = 0; }
    // Encore: an ally who falls during the effect returns where it fell after a short delay.
    // A revive already scheduled survives the end of the 12 s effect.
    if (!alive(b) && time < b.encoreUntil) { b.encoreReviveAt = time + (b.encoreOwner.u.reviveDelay ?? 3); b.encoreReviveOwner = b.encoreOwner; b.encoreUntil = 0; }
    return dealt;
  }
  function revive(a, owner) {
    if (options.allowRevives === false) return;
    endSplit(a);
    a.hp = a.d.maxHealth * owner.u.reviveHealthRatio; a.encoreUntil = 0; a.encoreReviveAt = 0; a.encoreReviveOwner = null;
    a.invulnerableUntil = time + owner.u.invulnerabilityDuration;
    // Salmon's floats vanish when it falls and it never reloads on its own; a revive refills ammo like a respawn.
    if (a.id === 'salmon' && !a.isSalmonDevice) a.ammo = a.d.maxAmmo;
    if (a.d.guns) { a.empoweredAttack = null; a.empoweredUntil = 0; equipGun(a, a.gunStage - 1); }
    emit('revive', { owner, target: a });
  }
  function ice(a, amount, by) {
    // Optional rule: no ice builds up while frozen, so a freeze cannot be chained; it can be applied again once it ends.
    if (definitions.mint.iceBlockedWhileFrozen && time < a.frozenUntil) return;
    a.ice += amount;
    if (a.ice >= definitions.mint.freezeThreshold) { a.ice = 0; a.frozenUntil = time + definitions.mint.freezeDuration; emit('freeze', { target: a }); control(a, by); }
  }
  // Raspberry bind: stops movement, dashes, jumps and teleports; attacks and in-place ultimates stay usable.
  // Re-binding keeps the later end time. Knockback still moves a bound actor.
  function root(b, duration, by) {
    if (!alive(b) || time < (b.invulnerableUntil ?? 0) || (by && friendlyFire(by, b))) return;
    b.rootUntil = Math.max(b.rootUntil ?? 0, time + duration);
    if (b.dash) b.dash = null;
    emit('root', { target: b, until: b.rootUntil });
    control(b, by);
  }
  const rooted = a => time < (a.rootUntil ?? 0);
  // Brown's 회복 장치: a summoned actor (isHealStation) that never moves, attacks or charges anyone's ultimate.
  const stationOf = a => actors.find(b => b.isHealStation && b.owner === a && alive(b)) ?? null;
  const isFighter = b => !b.isSalmonDevice && !b.isWhiteBug && !b.isHealStation;
  function stationAllies(a, station = stationOf(a)) {
    return station ? actors.filter(b => b !== a && isFighter(b) && alive(b) && !enemies(a, b) && distance(station, b) <= a.u.radius) : [];
  }
  function placeStation(a, point) {
    // Walk from Brown toward the aimed spot and stop before the first wall or the map edge.
    const u = a.u, yaw = Math.atan2(point.z - a.z, point.x - a.x), reach = Math.min(u.range, distance(a, point)), edge = options.bounds ?? 24;
    let x = a.x, z = a.z;
    for (let step = .25; step < reach + .25; step += .25) {
      const t = Math.min(step, reach), px = a.x + Math.cos(yaw) * t, pz = a.z + Math.sin(yaw) * t;
      if (Math.abs(px) > edge || Math.abs(pz) > edge || sightBlocked(px, pz, .5)) break;
      if (!blocked(px, pz, .5)) { x = px; z = pz; }
    }
    for (let i = actors.length - 1; i >= 0; i--) if (actors[i].isHealStation && actors[i].owner === a) actors.splice(i, 1);
    const hp = u.deviceHealth * (a.powerMultiplier || 1);
    const station = add(a.id, { owner: a, team: a.team, isHealStation: true, automatic: false, x, z, home: { x, z }, hp, ammo: 0, u: null, t: null, g: null,
      d: { maxHealth: hp, maxAmmo: 0, noAutomaticReload: true, moveSpeedMultiplier: 0 }, healNext: time + u.healInterval, placedAt: time, next: Infinity });
    emit('stationPlaced', { owner: a, x, z, radius: u.radius });
    return station;
  }
  // Ranked guest: make this copy's station match the host's ({ x, z, hp, maxHp }, or null when the host has none).
  // One placed here less than a second ago is kept, because the host may not have received that ultimate yet.
  function syncStation(a, state) {
    let s = stationOf(a);
    if (s && time - s.placedAt < 1 && (!state || Math.hypot(state.x - s.x, state.z - s.z) > .6)) return;
    if (!state) { if (s) { actors.splice(actors.indexOf(s), 1); emit('stationDestroyed', { owner: a, x: s.x, z: s.z }); } return; }
    s ??= placeStation(a, state);
    s.x = s.home.x = state.x; s.z = s.home.z = state.z; s.hp = state.hp; s.d.maxHealth = state.maxHp;
  }
  function updateStation(s) {
    if (!actors.includes(s.owner)) s.hp = 0;
    if (!alive(s)) return;
    // Knockbacks, lifts and binds do not affect the machine.
    s.x = s.home.x; s.z = s.home.z; s.vx = s.vz = 0; s.salmonAirborne = null; s.rootUntil = s.lockUntil = s.frozenUntil = 0; s.ice = 0;
    if (time + 1e-9 < s.healNext) return;
    const owner = s.owner, u = owner.u; s.healNext += u.healInterval;
    const near = alive(owner) && distance(s, owner) <= u.radius ? [owner] : [];
    for (const b of [...near, ...stationAllies(owner, s)]) {
      const before = b.hp; b.hp = Math.min(b.d.maxHealth, b.hp + u.healPerSecond * u.healInterval);
      if (b.hp > before) emit('heal', { owner, target: b, amount: b.hp - before, station: true });
    }
  }
  const inAir = b => !!(b.salmonAirborne || b.leap || b.airborne === true);
  // Yellow bots power a circuit (walk to a device and shoot it) only when it would hit someone: an enemy within reach
  // of a connection between devices (d.botCircuitOnlyOnEnemies). Otherwise they keep shooting enemies.
  function circuitUseful(a) {
    return !a.d.botCircuitOnlyOnEnemies || actors.some(b => enemies(a, b) && alive(b) && !b.isSalmonDevice
      && a.devices.some((dv, i) => i > 0 && segmentDistance(b, a.devices[i - 1], dv) <= (a.u?.connectionRadius ?? .7) + 1));
  }
  // Enemy fighters a homing coin at `from` may chase: visible, not hit yet, in reach and not behind a wall.
  function coinMarks(a, from, reach, hits) {
    return actors.filter(b => alive(b) && enemies(a, b) && isFighter(b) && !splitImmune(b) && !hits.has(b.key) && !hidden(b, a) && distance(from, b) <= reach && pathClear(from, b))
      .sort((b, c) => distance(from, b) - distance(from, c));
  }
  function pathClear(from, to) {
    const length = distance(from, to), yaw = Math.atan2(to.z - from.z, to.x - from.x);
    for (let step = .25; step < length; step += .25) if (sightBlocked(from.x + Math.cos(yaw) * step, from.z + Math.sin(yaw) * step, .1)) return false;
    return true;
  }
  // Cyan 압력 배출, Lavender 향수 역풍: pushes every enemy inside the circle out (each at most once per 0.5 s), stopping at walls.
  function radialPush(a) {
    const g = a.g, field = a.pushField; if (!g || !field) return;
    for (const b of actors) if (alive(b) && !b.isSalmonDevice && !b.isHealStation && enemies(a, b) && time >= b.invulnerableUntil && distance(a, b) <= g.radius && time >= (field.pushedAt.get(b.key) ?? -Infinity) + .5) {
      field.pushedAt.set(b.key, time);
      const yaw = Math.atan2(b.z - a.z, b.x - a.x), amount = g.knockback * (1 - clamp(b.d.knockbackResistance ?? 0, 0, 1));
      travel(b, b.x + Math.cos(yaw) * amount, b.z + Math.sin(yaw) * amount); control(b, a);
    }
  }
  function knock(a, yaw, amount, by, stopAtWalls = false) {
    if (a.flight || (by && friendlyFire(by, a))) return;
    control(a, by);
    const applied = amount * (1 - clamp(a.d.knockbackResistance ?? 0, 0, 1));
    const displace = stopAtWalls ? travel : move;
    displace(a, a.x + Math.cos(yaw) * applied, a.z + Math.sin(yaw) * applied);
  }
  function range(a) { const d = a.d; return d.attackRange ?? d.boomerangRange ?? d.bulletRange ?? d.bombRange ?? d.electricRange ?? d.spreadLineRange ?? d.needleRange ?? d.healCircleRange ?? d.stage1Range ?? d.iceCreamRange ?? d.chartreuseRange ?? d.iceBulletRange ?? d.crystalRange ?? d.surfLength; }
  function perceivedRange(a) { return a.d.attackPerceptionRange ?? range(a); }
  function shot(a, yaw, speed, reach, damage, extra = {}) {
    const spawn = extra.spawn ?? .6;
    const projectile = { key: ++serial, owner: a, x: a.x + Math.cos(yaw) * spawn, z: a.z + Math.sin(yaw) * spawn,
      origin: { x: a.x, z: a.z }, yaw, speed, reach, traveled: 0, damage, radius: .2, hits: new Set(), start: time,
      ultimate: false, kind: 'bullet', ...extra };
    // Preserve the authored radius of peels, fragments and boomerangs.
    // Character size overrides apply only to ordinary bullets.
    if (a.d.projectileSize != null && ['bullet', 'enhanced', 'cc', 'plague', 'heaven'].includes(projectile.kind)) {
      projectile.radius = a.d.projectileSize / 2;
    }
    if(a.id==='blue'&&!projectile.ultimate&&projectile.kind==='bullet')projectile.radius*=a.d.bulletHitboxMultiplier??1;
    projectiles.push(projectile);
    for (const b of actors) if (!['wave', 'gale'].includes(projectile.kind) && b.automatic && b.d.projectileDodgeDuration
      && (!b.d.projectileDodgeKinds || b.d.projectileDodgeKinds.includes(projectile.kind)) && enemies(a, b)
      && distance(a, b) <= (b.d.projectileDodgeDetectionRange ?? 20)) {
      if (time < (b.dodgeNext ?? 0)) continue;
      if (b.d.projectileDodgeThreatOnly) {
        const end = { x: projectile.x + Math.cos(yaw) * reach, z: projectile.z + Math.sin(yaw) * reach };
        if (segmentDistance(b, projectile, end) > projectile.radius + .55) continue;
      }
      // Consume this reaction opportunity even on failure: a multi-shot volley
      // must not roll repeatedly until the nominal 50% chance becomes certain.
      b.dodgeNext = time + (b.d.projectileDodgeCooldown ?? 0);
      if (b.d.projectileDodgeChance != null && random() >= b.d.projectileDodgeChance) continue;
      b.dodgeUntil = time + b.d.projectileDodgeDuration;
      b.dodgeYaw = yaw + (random() < .5 ? -Math.PI / 2 : Math.PI / 2);
    }
  }
  function purpleLeapBurst(a, position, phase) {
    const u = a.u;
    if (u.projectileCount) {
      const burstChargeHits = new Set();
      for (const b of actors) if (canHit(a, b) && distance(position, b) <= u.radius) {
        hit(a, b, u.damage, true, u.rechargePerHit ?? 1, true);
      }
      for (let i = 0; i < u.projectileCount; i++) {
        // projectileSpread: a forward fan along the facing direction instead of a full ring.
        const yaw = u.projectileSpread ? a.angle + (u.projectileCount > 1 ? (i / (u.projectileCount - 1) - .5) * u.projectileSpread : 0) : a.angle + i * Math.PI * 2 / u.projectileCount;
        shot(a, yaw, u.projectileSpeed, u.projectileRange ?? u.radius, u.projectileDamage,
          { kind: 'purpleThorn', ultimate: true, radius: u.projectileRadius, spawn: 0,
            x: position.x, z: position.z, origin: { ...position }, burstChargeHits });
      }
    } else area(a, position, u.radius, u.damage, true, u.rechargePerHit ?? 1, true);
    emit('purpleLeap', { owner: a, phase, position });
  }
  function after(delay, owner, run, ultimateField = false) { scheduled.push({ at: time + delay, owner, run, ultimateField }); }
  function ultimateFieldActive(a) {
    return scheduled.some(event => event.owner === a && event.ultimateField)
      || zones.some(zone => zone.owner === a && time + 1e-9 < zone.until
        && ['fragrance', 'lock'].includes(zone.kind));
  }
  // `once` (a Set) limits a multi-impact cast to one hit per target.
  function area(a, center, radius, damage, basic = false, award = 1, ultimate = false, once = null) { for (const b of actors) if ((a.id === 'pink' ? enemies : canHit)(a, b) && distance(center, b) <= radius && !once?.has(b.key)) { once?.add(b.key); hit(a, b, damage, basic, award, ultimate); } }
  function strike(a, b, yaw, reach, halfAngle, damage) {
    const dx = b.x - a.x, dz = b.z - a.z;
    const delta = Math.atan2(Math.sin(Math.atan2(dz, dx) - yaw), Math.cos(Math.atan2(dz, dx) - yaw));
    return distance(a, b) <= reach && Math.abs(delta) <= halfAngle ? hit(a, b, damage, true) : 0;
  }
  // Tactical walking around visible burst/control trajectories; this does not reroll
  // the separate common projectile-dodge chance or grant movement speed.
  function burstEvasion(a,speed) {
    if((!a.d.botAvoidBurstProjectiles&&!a.d.botAvoidControlProjectiles&&!a.d.botAvoidVolleyProjectiles) || time<a.lockUntil || time<a.frozenUntil)return null;
    const lookAhead=a.d.botPathLookAhead??.9,safety=a.d.botPathSafetyMargin??.3,directions=a.d.botPathDirections??16;
    const visible=p=>{
      if(!options.blocked)return true;
      const gap=distance(a,p);for(let step=.25;step<gap;step+=.25){const t=step/gap;if(sightBlocked(a.x+(p.x-a.x)*t,a.z+(p.z-a.z)*t,.05))return false;}return true;
    };
    const threats=projectiles.filter(p=>((a.d.botAvoidBurstProjectiles&&['bomb','juice'].includes(p.kind))||(a.d.botAvoidControlProjectiles&&p.control&&(a.d.botAvoidControlProjectiles===true||a.d.botAvoidControlProjectiles.includes?.(p.control)))||(a.d.botAvoidVolleyProjectiles&&p.formation==='parallel'))&&enemies(a,p.owner)&&time>=p.start
      && distance(a,p)<(p.speed+speed)*lookAhead+p.radius+.55&&visible(p));
    for(const p of [...threats])if(p.kind==='bomb'){
      const remaining=Math.max(0,p.reach-p.traveled),delay=remaining/p.speed;
      if(delay>lookAhead)continue;
      for(let i=0;i<p.owner.d.bombSplashCount;i++)threats.push({x:p.x+Math.cos(p.yaw)*remaining,z:p.z+Math.sin(p.yaw)*remaining,
        yaw:i*Math.PI*2/p.owner.d.bombSplashCount,speed:p.owner.d.bombSplashSpeed,reach:p.owner.d.bombSplashRange,traveled:0,radius:p.owner.d.bombSplashHitRadius,predictDelay:delay});
    }
    const clearance=(p,vx,vz)=>{const delay=p.predictDelay??0,dx=p.x-a.x-Math.cos(p.yaw)*p.speed*delay,dz=p.z-a.z-Math.sin(p.yaw)*p.speed*delay,rx=Math.cos(p.yaw)*p.speed-vx,rz=Math.sin(p.yaw)*p.speed-vz;
      const horizon=Math.min(lookAhead,delay+Math.max(0,p.reach-p.traveled)/p.speed);
      const t=clamp(-(dx*rx+dz*rz)/(rx*rx+rz*rz||1),delay,horizon);
      return Math.hypot(dx+rx*t,dz+rz*t)-p.radius-.55;};
    if(!threats.some(p=>clearance(p,a.vx,a.vz)<safety))return null;
    let best=null,bestScore=-Infinity;
    for(let i=0;i<directions;i++){const yaw=i*Math.PI*2/directions,x=Math.cos(yaw),z=Math.sin(yaw);let clear=true;
      for(let t=.05;t<=lookAhead;t+=.05){const nx=a.x+x*speed*t,nz=a.z+z*speed*t;
        if(Math.abs(nx)>(options.bounds??24)||Math.abs(nz)>(options.bounds??24)||blocked(nx,nz)){clear=false;break;}}
      if(!clear)continue;
      const score=Math.min(...threats.map(p=>clearance(p,x*speed,z*speed)));
      if(score>bestScore){bestScore=score;best={x,z};}
    }return best;
  }
  function landingEvasion(a, speed) {
    if (!a.d.botAvoidLandingZones || time < a.lockUntil || time < a.frozenUntil) return null;
    const threats=[];
    for(const p of projectiles) if((p.kind==='ivory'||p.kind==='creamBottle') && alive(p.owner) && enemies(a,p.owner)) {
      const remaining=Math.max(0,p.reach-p.traveled);
      const eta=Math.max(0,p.start-time)+remaining/p.speed;
      const center={x:p.x+Math.cos(p.yaw)*remaining,z:p.z+Math.sin(p.yaw)*remaining};
      const radius=p.kind==='creamBottle' ? p.owner.d.creamRadius : p.ultimate ? (p.owner.u?.zoneRadius ?? p.owner.d.iceCreamZoneRadius) : p.owner.d.iceCreamZoneRadius;
      if(eta<=1.2 && distance(a,center)<radius+speed*eta+.5)
        threats.push({...center,radius,eta:Math.max(1/60,eta),key:p.key,ultimate:p.ultimate});
    }
    // Include every field reachable during the escape horizon. A fixed narrow
    // margin toggled a neighboring field in/out every frame and reversed dodges.
    for(const zone of zones) if(zone.kind==='ivory' && enemies(a,zone.owner) && zone.until>time
      && distance(a,zone)<zone.radius+speed*.3+1.2)
      threats.push({x:zone.x,z:zone.z,radius:zone.radius,eta:.3,key:zone.key,ultimate:zone.ultimate});
    for(const zone of zones) if(zone.kind==='hex' && enemies(a,zone.owner) && (!zone.burst||zone.fence)) for(const cell of zone.cells) {
      const eta=zone.burst?.3:Math.max(1/60,zone.burstAt-time);
      if(distance(a,cell)<zone.cellRadius+speed*eta+.5)threats.push({...cell,radius:zone.cellRadius,eta,key:zone.key,ultimate:zone.cells.length>1});
    }
    if(!threats.length)return null;
    const bounds=options.bounds??24;
    let best=null,bestScore=-Infinity;
    for(let i=0;i<16;i++) {
      const yaw=i*Math.PI/8,dx=Math.cos(yaw),dz=Math.sin(yaw);
      // Check the whole path so a dodge never crosses a solid wall.
      const horizon=Math.max(...threats.map(t=>t.eta));
      let clear=true;
      for(let t=.05;t<=horizon+.05;t+=.05) {
        const x=clamp(a.x+dx*speed*t,-bounds,bounds),z=clamp(a.z+dz*speed*t,-bounds,bounds);
        if(blocked(x,z)){clear=false;break;}
      }
      if(!clear)continue;
      const score=Math.min(...threats.map(t=>Math.hypot(
        clamp(a.x+dx*speed*t.eta,-bounds,bounds)-t.x,
        clamp(a.z+dz*speed*t.eta,-bounds,bounds)-t.z)-t.radius));
      if(score>bestScore){bestScore=score;best={x:dx,z:dz,yaw};}
    }
    if(best) {
      const key=threats.map(t=>t.key).join(':');
      if(a.lastLandingThreat!==key)emit('landingDodge',{owner:a,ultimate:threats.some(t=>t.ultimate),clearance:bestScore});
      a.lastLandingThreat=key;
    }
    return best;
  }
  function ultimateEvasion(a) {
    if(time<a.lockUntil||time<a.frozenUntil)return null;
    const caster=actors.find(b=>alive(b)&&enemies(a,b)&&b.ultimatePreparing&&b.ultimateTelegraph&&!hidden(b,a)
      &&time>=b.ultimateTelegraph.startedAt+(b.u.telegraphReaction??.15)&&time<b.ultimateTelegraph.endsAt
      &&(b.ultimateTelegraph.targetKey===a.key||a.telegraphAvoid?.key===b.key||(()=>{const t=b.ultimateTelegraph,dx=a.x-t.x,dz=a.z-t.z;return dx*Math.cos(t.yaw)+dz*Math.sin(t.yaw)>=-1&&dx*Math.cos(t.yaw)+dz*Math.sin(t.yaw)<=t.range+1&&Math.abs(-dx*Math.sin(t.yaw)+dz*Math.cos(t.yaw))<=t.width/2+.85;})()));
    if(!caster){
      if(a.telegraphAvoid&&time<a.telegraphAvoid.until){const owner=actors.find(b=>b.key===a.telegraphAvoid.key);if(owner&&alive(owner)){const dx=a.x-owner.x,dz=a.z-owner.z,length=Math.hypot(dx,dz)||1;return{x:dx/length,z:dz/length};}}
      a.telegraphAvoid=null;return null;
    }
    const t=caster.ultimateTelegraph,dx=a.x-t.x,dz=a.z-t.z,cross=-dx*Math.sin(t.yaw)+dz*Math.cos(t.yaw);
    if(a.telegraphAvoid?.key!==caster.key||a.telegraphAvoid.startedAt!==t.startedAt){a.telegraphAvoid={key:caster.key,startedAt:t.startedAt,until:t.endsAt+(caster.u.telegraphEscapeDuration??3),side:Math.abs(cross)>.1?Math.sign(cross):(Math.cos(a.phase)>=0?1:-1)};emit('ultimateEvade',{owner:a,target:caster});}
    const away=t.yaw+a.telegraphAvoid.side*(caster.u.telegraphEscapeAngle??Math.PI/2),speed=8*a.d.moveSpeedMultiplier,horizon=Math.min(.4,t.endsAt-time);
    for(const angle of [away,away+Math.PI/4,away-Math.PI/4,away+Math.PI/2,away-Math.PI/2]){const x=Math.cos(angle),z=Math.sin(angle);let clear=true;for(let step=.05;step<horizon+.05;step+=.05){const nx=a.x+x*speed*step,nz=a.z+z*speed*step;if(Math.abs(nx)>(options.bounds??24)||Math.abs(nz)>(options.bounds??24)||blocked(nx,nz)){clear=false;break;}}if(clear)return{x,z};}

    for(const side of [a.telegraphAvoid.side,-a.telegraphAvoid.side]){
      const x=-Math.sin(t.yaw)*side,z=Math.cos(t.yaw)*side,horizon=Math.min(.4,t.endsAt-time),speed=8*a.d.moveSpeedMultiplier;
      let clear=true;for(let step=.05;step<horizon+.05;step+=.05){const nx=a.x+x*speed*step,nz=a.z+z*speed*step;if(Math.abs(nx)>(options.bounds??24)||Math.abs(nz)>(options.bounds??24)||blocked(nx,nz)){clear=false;break;}}
      if(clear){a.telegraphAvoid.side=side;return{x,z};}
    }
    return {x:-Math.cos(t.yaw),z:-Math.sin(t.yaw)};
  }
  // 자아분열: bots keep away from an enemy Crimson for the seconds he is transformed (t.avoidDistance).
  const splitThreat = (a, b) => !!b.split && !!b.t?.avoidDistance && transformed(b) && alive(b) && enemies(a, b);
  function splitEvasion(a, speed, destination) {
    // options.standsGround: modes where running would give up the objective (Soccer Kick) only change the target.
    if (a.split || time < a.lockUntil || time < a.frozenUntil || options.standsGround?.(a)) return null;
    // Leave a little later than they came in, so nobody shakes on the edge of the circle.
    const threats = actors.filter(b => splitThreat(a, b) && !hidden(b, a) && distance(a, b) < b.t.avoidDistance + (a.avoidingSplit ? 1 : 0));
    a.avoidingSplit = threats.length > 0; if (!threats.length) return null;
    const goal = Math.atan2(destination.z - a.z, destination.x - a.x), edge = options.bounds ?? 24; let best = null, bestScore = -Infinity;
    for (let i = 0; i < 16; i++) {
      const yaw = i * Math.PI / 8, x = Math.cos(yaw), z = Math.sin(yaw); let clear = true;
      for (let t = .1; clear && t <= .4; t += .1) { const nx = a.x + x * speed * t, nz = a.z + z * speed * t; clear = Math.abs(nx) <= edge && Math.abs(nz) <= edge && !blocked(nx, nz); }
      if (!clear) continue;
      // Mostly away from him, bending toward the objective (and out of a closing zone) when both are possible.
      const next = { x: a.x + x * speed * .4, z: a.z + z * speed * .4 }, score = Math.min(...threats.map(b => distance(next, b))) + Math.cos(yaw - goal) * 1.2;
      if (score > bestScore) { bestScore = score; best = { x, z }; }
    }
    return best;
  }
  function interceptTime(a,target,speed){
    const x=target.x-a.x,z=target.z-a.z,vx=target.vx??0,vz=target.vz??0,A=vx*vx+vz*vz-speed*speed,B=2*(x*vx+z*vz),C=x*x+z*z;
    const discriminant=B*B-4*A*C;if(discriminant<0)return Math.sqrt(C)/speed;
    if(Math.abs(A)<1e-8)return B<0?-C/B:Math.sqrt(C)/speed;
    const roots=[(-B-Math.sqrt(discriminant))/(2*A),(-B+Math.sqrt(discriminant))/(2*A)].filter(t=>t>=0);
    return roots.length?Math.min(...roots):Math.sqrt(C)/speed;
  }
  function maroonPunch(a, yaw, damage, { ultimate = false, finisher = false, knockback = 0 } = {}) {
    if (time < a.lockUntil || time < a.frozenUntil || a.salmonAirborne) return false;
    const { attackOffset, attackRadius } = a.d;
    const center = { x: a.x + Math.cos(yaw) * attackOffset, z: a.z + Math.sin(yaw) * attackOffset };
    const counter = !ultimate && a.counterGuardArmed ? a.g?.counterDamage ?? 0 : 0;
    emit('maroonPunch', { owner: a, ...center, radius: attackRadius, ultimate, finisher });
    let damaged = false, chargeable = false;
    for (const b of actors) {
      if (!canHit(a, b) || !alive(b) || distance(b, center) > attackRadius + 1e-9 || !pathClear(a, b)) continue;
      if (hit(a, b, damage + counter, false, 0, ultimate) <= 0) continue;
      damaged = true;
      if (enemies(a, b) && !b.isSalmonDevice && !b.isWhiteBug && !b.isHealStation) chargeable = true;
      // 챔피언의 라운드: every hit pushes by its own stage distance (12.17: 1·1·5 tiles; before, only the finisher 3).
      if (knockback > 0 && alive(b)) knock(b, yaw, knockback, a, true);
    }
    if (counter && damaged) a.counterGuardArmed = false;
    return chargeable;
  }

  function advanceMaroonRound(a, dt) {
    const round = a.dash, { stages } = a.u;
    let remaining = Math.min(dt, time - round.startedAt);
    while (remaining > 1e-9 && round.stage < stages.length) {
      const stage = stages[round.stage];
      const step = Math.min(remaining, stage.seconds - round.elapsed);
      const advance = step * stage.distance / stage.seconds;
      if (!round.blocked) {
        round.blocked = !travel(a, a.x + Math.cos(round.yaw) * advance, a.z + Math.sin(round.yaw) * advance, true);
      }
      remaining -= step;
      round.elapsed += step;
      if (round.elapsed + 1e-9 >= stage.seconds) {
        maroonPunch(a, round.yaw, stage.damage, { ultimate: true, finisher: stage.finisher, knockback: stage.knockback ?? (stage.finisher ? a.u.knockback : 0) });
        round.stage++;
        round.elapsed = 0;
      }
    }
    if (round.stage === stages.length) a.dash = null;
  }

  // Hacienda: every attack lays its hexagons at the aimed point; they burst once, d.hexDelay later, even if the owner has fallen.
  const expanded = a => a.id === 'hacienda' && time < (a.expandUntil ?? 0);
  function placeHexes(a, x, z, yaw, fence) {
    const d = a.d, cells = hexCells({ x, z }, yaw, d.hexRadius, expanded(a) ? a.u.cells : fence ? a.g.cells : 1), burstAt = time + d.hexDelay;
    zones.push({ key: ++serial, owner: a, kind: 'hex', x, z, yaw, cells, cellRadius: d.hexRadius, damage: d.hexDamage, placedAt: time, burstAt, burst: false, fence: !!fence, until: burstAt + (fence ? a.g.duration : .05) });
  }
  // Clover 회전 클로버: one per luck point, inner ring first. Ring clovers keep fixed slots, so positions follow from luck and a.orbitAngles.
  function orbitClovers(a) {
    const list = []; let left = a.luck ?? 0;
    a.d.orbits.forEach((ring, r) => {
      const count = Math.min(left, ring.count); left -= count;
      for (let i = 0; i < count; i++) { const yaw = (a.orbitAngles?.[r] ?? 0) + i * Math.PI * 2 / ring.count; list.push({ ring: r, x: a.x + Math.cos(yaw) * ring.radius, z: a.z + Math.sin(yaw) * ring.radius }); }
    });
    return list;
  }
  function updateOrbits(a, dt) {
    // Luck outlives death (the page hands it to the next life); the spin and the boost do not.
    if (!alive(a)) { a.spinUntil = 0; a.luckBoost = null; return; }
    if (a.luckBoost && time >= a.luckBoost.until) a.luckBoost = null;
    const faster = time < (a.spinUntil ?? 0) ? 1 + a.u.speedBonus : 1;
    a.orbitAngles ??= a.d.orbits.map(() => 0);
    a.d.orbits.forEach((ring, r) => { a.orbitAngles[r] += ring.spin * faster * Math.PI / 180 * dt; });
    if (!a.luck) return;
    const clovers = orbitClovers(a), touched = a.orbitNext ??= new Map();
    for (const b of actors) {
      if (b === a || !alive(b) || !canHit(a, b) || inAir(b) || time + 1e-9 < (touched.get(b.key) ?? 0)) continue;
      const count = Math.min(a.d.orbitHitLimit, clovers.filter(c => distance(c, b) <= a.d.orbitSize + .55).length);
      if (!count || !pathClear(a, b)) continue;
      // Contact neither grows luck nor charges the ultimate.
      if (hit(a, b, a.d.orbitDamage * count, false, 0) > 0) touched.set(b.key, time + a.d.orbitInterval);
    }
  }
  function updateHexes(zone) {
    const a = zone.owner, inside = b => alive(b) && canHit(a, b) && zone.cells.some(cell => insideHex(cell, zone.yaw, zone.cellRadius, b));
    if (!zone.burst) {
      if (time + 1e-9 < zone.burstAt) return;
      zone.burst = true;
      // One hit per enemy however many cells touch it, one charge per attack however many enemies it hits.
      let award = 1;
      for (const b of actors) if (inside(b) && hit(a, b, zone.damage, true, award) > 0 && isFighter(b) && !friendlyFire(a, b)) award = 0;
      emit('hexBurst', { owner: a, x: zone.x, z: zone.z, cells: zone.cells, radius: zone.cellRadius, yaw: zone.yaw });
    }
    // 농장 울타리: the cells stay and slow. Overlapping fences never add up.
    if (zone.fence) for (const b of actors) if (inside(b) && !friendlyFire(a, b)) {
      const previousSlow = time < b.slowUntil ? b.slow : 0;
      b.slowUntil = Math.max(b.slowUntil, time + .05); b.slow = Math.max(previousSlow, a.g.slowPercent);
      control(b, a);
    }
  }
  function fire(a, target, manualAngle) {
    if (a.id === 'salmon' && !a.isSalmonDevice) return salmon.fire(a, target);
    const homingTarget = a.autoFireAim ?? null; // Blue 오토 트래커: the auto shot homes on this enemy
    // Blue 오토 트래커 (12.17): auto shots spend no ammo (and charge no ultimate, see below).
    const freeShot = (!!homingTarget && !!a.g?.freeAmmo) || onTrial(a) || a.empoweredAttack === 'fence'; // 시험 사격 and 농장 울타리 spend no ammo
    if (a.ultimatePreparing || !alive(a) || (!freeShot && a.ammo <= 0) || time < a.next || time < (a.malfunctionUntil ?? 0) || time < a.lockUntil || time < a.frozenUntil || a.wave || a.dash || a.leap || a.flight || a.pulling) return false;
    const d = a.d, id = a.id;
    const speed = id === 'purple' && a.index % 2 ? d.vialSpeed : (d.bulletSpeed ?? d.boomerangSpeed ?? d.bombSpeed ?? d.electricSpeed ?? d.gearSpeed ?? d.needleSpeed ?? d.throwSpeed ?? d.iceBulletSpeed ?? d.chartreuseSpeed ?? (id === 'azure' ? 10 : 20));
    const windupLead = a.automatic ? (d.attackWindup ?? 0) * (d.botAimWindupLeadFactor ?? 0) : 0;
    // Hexagons do not fly: only their burst delay is led.
    const lead = id === 'hacienda' ? d.hexDelay * (d.botAimLeadFactor ?? 1) : distance(a, target) / speed * (a.automatic ? d.botAimLeadFactor ?? .65 : .65) + windupLead;
    const initialAimYaw=Math.atan2(target.z + target.vz * lead - a.z - a.vz * windupLead, target.x + target.vx * lead - a.x - a.vx * windupLead);
    let yaw = manualAngle ?? initialAimYaw + (random() * 2 - 1) * (options.aimError ?? .08);
    const yawError=yaw-initialAimYaw;
    if (id === 'yellow' && a.automatic && manualAngle == null && a.devices.length >= 2 && circuitUseful(a)) {
      const device = a.devices.filter(p => distance(a, p) <= range(a)).sort((b,c)=>distance(a,b)-distance(a,c))[0];
      if (device) yaw = Math.atan2(device.z - a.z, device.x - a.x);
    }
    a.angle = yaw; if (!freeShot) a.ammo--; a.next = time + d.attackCooldown; a.combatAt = time; a.revealedUntil = time + 3; a.attackCount++;
    const greenTrick = id === 'green' && a.empoweredAttack === 'returnMark'
      ? { marks: new Map(), triggered: new Set(), ...a.g } : null;
    if(greenTrick)a.empoweredAttack=null;
    // Green 비열한 부메랑 (1-2): the whole next throw, going out and coming back, hits harder and charges more.
    const powerThrow = id === 'green' && a.empoweredAttack === 'powerThrow' ? { damage: 1 + a.g.damageBonus, charge: 1 + a.g.chargeBonus } : null;
    if (powerThrow) a.empoweredAttack = null;
    // Mint 급속 냉각: the whole next volley adds its bonus ice once per enemy.
    const rapidFreeze = id === 'mint' && a.empoweredAttack === 'rapidFreeze' ? { hits: new Set(), bonus: a.g?.iceBonus ?? 0, kept: a.g?.iceKept ?? 0 } : null;
    if (rapidFreeze) a.empoweredAttack = null;
    // Hexagons land at a chosen distance, so the attack event carries that point (ranked draws it on the other screens).
    const hexReach = id === 'hacienda' ? Math.min(d.attackRange, Math.hypot(target.x + target.vx * lead - a.x, target.z + target.vz * lead - a.z)) : 0;
    const hexPoint = id === 'hacienda' ? { x: a.x + Math.cos(yaw) * hexReach, z: a.z + Math.sin(yaw) * hexReach } : undefined;
    // Cream's bottle lands at a chosen distance too.
    const throwReach = id === 'cream' ? Math.min(d.attackRange, Math.hypot(target.x + target.vx * lead - a.x, target.z + target.vz * lead - a.z)) : 0;
    const throwPoint = id === 'cream' ? { x: a.x + Math.cos(yaw) * throwReach, z: a.z + Math.sin(yaw) * throwReach } : undefined;
    emit('attack', { owner: a, target, kind: id, point: hexPoint ?? throwPoint });
    const resolveAttack = () => {
    if (!alive(a) || time < (a.malfunctionUntil ?? 0) || time < a.lockUntil || time < a.frozenUntil || a.salmonAirborne) return;
    if(a.automatic&&d.botTrackTargetDuringWindup&&manualAngle==null&&alive(target)&&!hidden(target,a)){
      const releaseLead=(d.botAimIntercept?interceptTime(a,target,speed):distance(a,target)/speed)*(d.botAimLeadFactor??.65);
      yaw=Math.atan2(target.z+target.vz*releaseLead-a.z,target.x+target.vx*releaseLead-a.x)+yawError;
      a.angle=yaw;
    }
    const launch = (v, reach, amount, extra = {}, angle = yaw) => shot(a, angle, v, reach, amount, extra);
    if (id === 'tan') fireGun(a, yaw, d);
    else if (id === 'clover') launch(d.bulletSpeed, d.attackRange, d.cloverDamage, { kind: 'clover', radius: d.cloverRadius });
    else if (id === 'olive') {
      const fire = a.empoweredAttack === 'ignite'; if (fire) a.empoweredAttack = null;
      launch(d.bulletSpeed, d.attackRange, d.panDamage, { kind: 'pan', radius: d.panRadius, spawn: 0, fire });
    }
    else if (id === 'beige') launch(d.bulletSpeed, d.attackRange, d.needleDamage, { kind: 'pin', radius: d.needleRadius });
    else if (id === 'cream') {
      const glass = a.empoweredAttack === 'brokenGlass'; if (glass) a.empoweredAttack = null;
      launch(d.throwSpeed, throwReach, d.creamDamage, { kind: 'creamBottle', spawn: 0, glass });
    }
    else if (id === 'hacienda') {
      const fence = a.empoweredAttack === 'fence';
      a.empoweredAttack = null;
      placeHexes(a, hexPoint.x, hexPoint.z, yaw, fence);
    }
    else if (id === 'maroon') {
      let charged = false;
      for (const delay of d.attackImpactTimes) after(delay, a, () => {
        if (a.dash || !maroonPunch(a, yaw, d.attackDamage) || charged) return;
        charge(a);
        charged = true;
      });
    } else if (id === 'black') {
      for (const b of actors) {
        if (!canHit(a,b)) continue;
        const dx=b.x-a.x,dz=b.z-a.z,front=dx*Math.cos(yaw)+dz*Math.sin(yaw),side=-dx*Math.sin(yaw)+dz*Math.cos(yaw);
        if (front>=-1e-6 && front<=d.attackRange+1e-6 && Math.abs(side)<=d.attackWidth/2+1e-6 && pathClear(a,b)) hit(a,b,d.attackDamage,true);
      }
    } else if (id === 'white') {
      const count = a.empoweredAttack === 'bugs' ? (a.g?.bugs ?? 5) : 1;
      a.empoweredAttack = null;
      launch(d.bottleSpeed, Math.min(d.attackRange,distance(a,target)),d.bottleDamage,{kind:'whiteBottle',spawn:0,bugCount:count});
    } else if (id === 'brown') {
      launch(d.gearSpeed, d.attackRange, d.gearDamage, { kind: 'gear', radius: d.gearRadius, bounce: 1, token: { charged: false } });
    } else if (id === 'lavender') {
      zones.push({ key: ++serial, owner: a, kind: 'perfumeSpray', x: a.x, z: a.z, yaw, radius: d.attackRange,
        halfAngle: d.sprayAngle / 2, startedAt: time, spraySpeed: d.spraySpeed,
        until: time + d.attackRange / d.spraySpeed + d.sprayDuration, hits: new Map(),
        next: time, tickInterval: d.sprayTickInterval, damage: d.sprayDamage });
    } else if (id === 'red' || id === 'crimson') {
      // Red 기절 펀치: the first punch of the next attack that lands also stuns.
      const stunPunch = a.empoweredAttack === 'stun' ? { done: false } : null;
      if (stunPunch) a.empoweredAttack = null;
      for (let i = 0; i < d.attackCount; i++) after(i * d.attackIntervalMs / 1000, a, () => {
        if (time < (a.malfunctionUntil ?? 0) || time < a.lockUntil || time < a.frozenUntil) return;
        for (const b of actors.filter(b => canHit(a, b))) {
          // Red's and Crimson's punches stop at walls, checked per punch at impact (Crimson's ultimate is unaffected).
          if (!pathClear(a, b)) continue;
          const dealt = strike(a, b, yaw + (d.attackAngles?.[i] ?? 0), d.attackRange, d.attackHalfAngle, d.attackDamages?.[i] ?? d.attackDamage);
          if (dealt > 0 && stunPunch && !stunPunch.done && enemies(a, b)) {
            stunPunch.done = true; const until = time + (a.g?.stunDuration ?? 1);
            b.lockUntil = Math.max(b.lockUntil, until); b.slowUntil = Math.max(b.slowUntil, until); b.slow = 1; control(b, a);
            emit('gadgetStun', { owner: a, target: b, until });
          }
        }
      });
    }
    else if (id === 'pink') {
      area(a, a, d.healCircleRange, d.healCircleDamage, true);
      for (const b of actors) if (b !== a && !enemies(a, b) && alive(b) && distance(a, b) <= d.healCircleRange) { const before = b.hp; b.hp = Math.min(b.d.maxHealth, b.hp + d.healCircleHeal); emit('heal', { owner: a, target: b, amount: b.hp - before }); }
    } else if (id === 'blue') launch(d.bulletSpeed, d.bulletRange, d.bulletDamage * (homingTarget ? 1 + (a.g?.damageBonus ?? 0) : 1), homingTarget ? { homingTarget, homingTurnRate: a.g?.homingTurnRate ?? 4, ...(a.g?.noUltimateCharge ? { noCharge: true } : {}) } : {});
    else if (id === 'green') for (const offset of d.boomerangAngles) launch(d.boomerangSpeed, d.boomerangRange, d.boomerangDamage * (powerThrow?.damage ?? 1), { kind: 'boomerang', radius: .34, spawn: 0, greenTrick, chargeScale: powerThrow?.charge }, yaw + offset);
    else if (id === 'orange') launch(d.bombSpeed, d.bombRange, d.bombDamage, { kind: 'bomb' });
    else if (id === 'yellow') {
      // Yellow 전선 연결: the next ball, on a hit, also arcs to the nearest other enemy.
      const chain = a.empoweredAttack === 'chain'; if (chain) a.empoweredAttack = null;
      // electricDamageRound: damage after the power bonus is rounded to this step (hit() multiplies by the power again).
      const power = a.powerMultiplier || 1, ballDamage = d.electricDamageRound ? Math.round(d.electricDamage * power / d.electricDamageRound) * d.electricDamageRound / power : d.electricDamage;
      launch(d.electricSpeed, d.electricRange, ballDamage, { kind: 'electric', control:'shock', radius: d.electricRadius ?? .2, start: time + (d.attackWindup ? 0 : d.attackDelay), ...(chain ? { chain: true } : {}) });
    }
    else if (id === 'cyan') for (let i = 0; i < d.spreadLineCount; i++) {
      const offset = (i - (d.spreadLineCount - 1) / 2) * (d.spreadLineSpacing ?? .75);
      launch(d.spreadLineSpeed, d.spreadLineRange, d.spreadLineDamage, { x: a.x + Math.cos(yaw) * .6 - Math.sin(yaw) * offset, z: a.z + Math.sin(yaw) * .6 + Math.cos(yaw) * offset, formation:'parallel' });
    }
    else if (id === 'purple') {
      if (a.index++ % 2) launch(d.vialSpeed, d.vialRange, d.vialDamage, { kind: 'vial' });
      else {
        // Purple 독 농축: the next needle volley poisons longer (same damage per second, never stacking).
        const poisonBonus = a.empoweredAttack === 'poisonBoost' ? (a.g?.poisonBonus ?? 1) : 0; if (poisonBonus) a.empoweredAttack = null;
        const poisonMultiplier = poisonBonus ? (a.g?.poisonDpsMultiplier ?? 1) : 1;
        for (let i = 0; i < d.needleCount; i++) launch(d.needleSpeed, d.needleRange, d.needleDamage, { kind: 'needle', ...(poisonBonus ? { poisonBonus, poisonMultiplier } : {}) }, yaw + (i / (d.needleCount - 1) - .5) * d.needleSpreadAngle);
      }
    } else if (id === 'gold') launch(d.stage1Speed, d.stage1Range, d.stage1Damage, { kind: 'gold', stage: 1, radius: d.stage1Size / 2, token: { hits: new Set(), charge: 0 }, spawn: 0 });
    else if (id === 'ivory') launch(d.iceCreamSpeed, Math.min(d.iceCreamRange, distance(a, target)), d.iceCreamDamage, { kind: 'ivory', start: time + (d.attackWindup ? 0 : .2), spawn: 0 });
    else if (id === 'chartreuse' && transformed(a) && a.t.heaven) launch(d.chartreuseSpeed, d.chartreuseRange, d.chartreuseDamage * (time < a.focusUntil ? a.u.damageMultiplier ?? 1 : 1), { kind: 'heaven' });
    else if (id === 'chartreuse') {
      const kind = a.rounds.shift() ?? rollRound(time < a.focusUntil, d);
      a.rounds.push(rollRound(time < a.focusUntil, d));
      if (kind !== 'blank') launch(d.chartreuseSpeed, d.chartreuseRange, (kind === 'enhanced' ? d.chartreuseEnhancedDamage : d.chartreuseDamage) * (time < a.focusUntil ? a.u.damageMultiplier ?? 1 : 1), { kind, control:kind==='cc'?'crowdControl':kind==='plague'?'execute':undefined });
    } else if (id === 'mint') for (let i = 0; i < d.burstCount; i++) after(i * d.burstIntervalMs / 1000, a, () => {
      if (time >= a.frozenUntil && time >= a.lockUntil) launch(d.iceBulletSpeed, d.iceBulletRange, d.iceBulletDamage, { kind: 'mint', control: 'ice', rapidFreeze }, yaw + (i - (d.burstCount - 1) / 2) * (d.burstSpreadAngle ?? 0));
    });
    else if (id === 'azure') wave(a, yaw, false);
    else if (id === 'crystal') launch(d.crystalSpeed, d.crystalRange, d.crystalDamage, { kind: 'crystal', stage: 1, token: { hits: new Set() }, homingTarget: target });
    else if (id === 'raspberry') launch(d.vineSpeed, d.vineRange, d.vineDamage, { kind: 'vine', radius: d.vineRadius, control: 'root' });
    };
    if (d.attackWindup > 0) after(d.attackWindup, a, resolveAttack); else resolveAttack();
    return true;
  }
  function wave(a, yaw, ultimate) {
    const d = a.d, u = a.u;
    shot(a, yaw, ultimate ? (u.speed ?? 8) : (d.surfSpeed ?? 10), ultimate ? u.range : d.surfLength, ultimate ? u.damage : d.surfDamage,
      { kind: 'wave', ultimate, width: ultimate ? u.width : d.surfWidth, ride: ultimate || rooted(a) ? 0 : d.surfDashDistance, spawn: 0 });
    // freeMove: Azure is not held in place while its ultimate wave travels (it can move and attack right away).
    if (!(ultimate && u.freeMove)) a.wave = true;
  }
  function beginUltimate(a, target, resolve) {
    a.charge = 0; a.castCount++;
    const delay = a.u.motionWindup ?? 0;
    if (delay > 0) {
      a.ultimatePreparing = true;
      if (a.id === 'crystal' && a.u.telegraphWidth) {
        a.ultimateTelegraph = {x:a.x,z:a.z,yaw:a.angle,range:Math.min(a.u.range,distance(a,target)),width:a.u.telegraphWidth,startedAt:time,endsAt:time+delay,targetKey:target.key};
        a.revealedUntil=Math.max(a.revealedUntil,time+delay+.3);
      }
      emit('ultimatePrepare', { owner: a, target });
      after(delay, a, () => {
        const telegraph=a.ultimateTelegraph;
        a.ultimatePreparing = false; a.ultimateTelegraph=null;
        if (!alive(a) || time < (a.malfunctionUntil ?? 0) || time < a.lockUntil || time < a.frozenUntil || time < (a.airborneUntil ?? 0)) return;
        if (a.id === 'crystal' && (!alive(target) || target.analysisOwner || target.flight)) return;
        if (telegraph) {
          const dx=target.x-telegraph.x,dz=target.z-telegraph.z;
          const front=dx*Math.cos(telegraph.yaw)+dz*Math.sin(telegraph.yaw),cross=-dx*Math.sin(telegraph.yaw)+dz*Math.cos(telegraph.yaw);
          if(front<-.55||front>telegraph.range+.55||Math.abs(cross)>telegraph.width/2+.55){
            travel(a,telegraph.x+Math.cos(telegraph.yaw)*telegraph.range,telegraph.z+Math.sin(telegraph.yaw)*telegraph.range);
            emit('ultimateMiss',{owner:a,target});emit('ultimate',{owner:a,target,miss:true});return;
          }
        }
        resolve(); emit('ultimate', { owner: a, target });
      });
    } else { resolve(); emit('ultimate', { owner: a, target }); }
    return true;
  }
  function cast(a, target, aim = {}) {
    const u = a.u;
    if (a.id === 'salmon' && !a.isSalmonDevice) return salmon.cast(a, aim.point ?? target);
    if (a.ultimatePreparing || !u || !alive(a) || a.charge < u.chargeRequired || ultimateFieldActive(a) || time < (a.malfunctionUntil ?? 0) || time < a.lockUntil || time < a.frozenUntil || a.wave || a.dash || a.leap || a.flight || a.pulling) return false;
    if (rooted(a) && ['blue', 'crystal', 'purple', 'azure', 'black', 'maroon', 'cream'].includes(a.id)) return false;
    if (a.id === 'maroon') {
      if (a.automatic && (!target || distance(a, target) > u.range + a.d.attackRange)) return false;
      const point = aim.point ?? target;
      a.angle = aim.angle ?? (point ? Math.atan2(point.z - a.z, point.x - a.x) : a.angle);
      return beginUltimate(a, target, () => {
        a.guardUntil = time + u.duration;
        a.dash = { yaw: a.angle, until: a.guardUntil, startedAt: time, stage: 0, elapsed: 0, blocked: false };
      });
    }
    if (a.id === 'beige') {
      const lead = a.automatic && target ? distance(a, target) / u.speed * .65 : 0;
      const spot = a.automatic && target ? { x: target.x + target.vx * lead, z: target.z + target.vz * lead } : aim.point ?? target;
      if (a.automatic && (!target || !isFighter(target) || hidden(target, a) || splitImmune(target) || distance(a, spot) > u.range - .5 || !pathClear(a, target))) return false;
      a.angle = aim.angle ?? (spot ? Math.atan2(spot.z - a.z, spot.x - a.x) : a.angle);
      return beginUltimate(a, target ?? a, () => shot(a, a.angle, u.speed, u.range, u.damage, { kind: 'yarn', ultimate: true, radius: u.radius, control: 'pull' }));
    }
    if (a.id === 'clover') {
      if (a.automatic && (!target || distance(a, target) > range(a) + 2)) return false;
      return beginUltimate(a, target ?? a, () => { a.spinUntil = time + u.duration; });
    }
    if (a.id === 'olive') {
      const spot = a.automatic && target ? { x: target.x + target.vx * u.delay, z: target.z + target.vz * u.delay } : aim.point ?? target; // bots lead by the throw's delay
      if (!spot || (a.automatic && distance(a, spot) > u.range)) return false;
      const yaw = Math.atan2(spot.z - a.z, spot.x - a.x), reach = Math.min(u.range, distance(a, spot));
      const x = a.x + Math.cos(yaw) * reach, z = a.z + Math.sin(yaw) * reach; a.angle = yaw;
      return beginUltimate(a, target ?? a, () => { a.oilLandsAt = time + u.delay; emit('oilThrow', { owner: a, from: { x: a.x, z: a.z }, x, z, delay: u.delay }); after(u.delay, a, () => {
        for (let i = zones.length - 1; i >= 0; i--) if (zones[i].kind === 'oil' && zones[i].owner === a) zones.splice(i, 1);
        zones.push({ key: ++serial, owner: a, kind: 'oil', x, z, radius: u.radius, until: time + u.duration, next: Infinity });
      }); });
    }
    if (a.id === 'cream') {
      if (a.automatic && (!target || distance(a, target) > range(target) + 2 || !(a.hp <= a.d.maxHealth * a.d.botFleeHealth || distance(a, target) <= a.d.botFleeRange))) return false;
      const yaw = a.automatic ? null : aim.angle ?? a.angle;
      return beginUltimate(a, target ?? a, () => { if (!rooted(a)) startFlight(a, yaw ?? fleeYaw(a)); });
    }
    if (a.id === 'tan') {
      const top = a.gunStage >= a.d.guns.length - 1;
      // Bots change guns at once, but keep the minigun's overdrive for a target in reach.
      if (a.automatic && top && (!target || distance(a, target) > range(a))) return false;
      return beginUltimate(a, target ?? a, () => {
        if (top) { a.overdriveUntil = time + u.overdriveDuration; a.ammo = a.d.maxAmmo; } else { equipGun(a, a.gunStage + 1); a.gunChangedAt = time; }
        emit('gunChange', { owner: a, stage: a.gunStage, overdrive: top });
      });
    }
    if (a.id === 'hacienda') {
      if (expanded(a) || (a.automatic && (!target || distance(a, target) > range(a) + 1))) return false;
      return beginUltimate(a, target ?? a, () => { a.expandUntil = time + u.duration; emit('hexExpand', { owner: a, until: a.expandUntil }); });
    }
    if (a.id === 'brown') {
      // Bots set it where they stand, only in a fight, and keep a healthy one they are still using.
      if (a.automatic) {
        const station = stationOf(a);
        if (!target || distance(a, target) > range(a) + 3 || (station && station.hp > station.d.maxHealth * .4 && distance(a, station) <= u.radius + 2)) return false;
      }
      const point = aim.point ?? a;
      return beginUltimate(a, target ?? a, () => placeStation(a, { x: point.x, z: point.z }));
    }
    if (a.automatic && u.knockback > 0 && Number.isFinite(a.d.botKnockbackUltimateTankRange)) {
      target = actors.filter(b=>alive(b)&&enemies(a,b)&&!b.isSalmonDevice&&b.d.botTankTarget&&!hidden(b,a)
        &&distance(a,b)<=Math.min(a.d.botKnockbackUltimateTankRange,u.range??Infinity))
        .sort((b,c)=>distance(a,b)-distance(a,c)||b.key-c.key)[0];
      if (!target) return false;
      aim = {};
    }
    if (a.id === 'pink') {
      // Knockout bans revives; with encoreWithoutRevives the cast still gives living allies Encore.
      const revives = options.allowRevives !== false;
      if (!revives && !options.encoreWithoutRevives) return false;
      const allies = actors.filter(b => b !== a && !b.isWhiteBug && !b.isHealStation && !enemies(a, b) && distance(a, b) <= u.radius && (revives || alive(b)));
      if (!allies.length) return false;
      return beginUltimate(a, target, () => {
      for (const b of allies) { if (!alive(b)) revive(b, a); else { b.encoreUntil = time + 12; b.encoreOwner = a; } }
      });
    } else {
      if (!target || !alive(target) || hidden(target,a)) return false;
      const point = aim.point ?? target;
      const dist = distance(a, point);
      let yaw = aim.angle ?? Math.atan2(point.z - a.z, point.x - a.x);
      let blackLanding;
      if(a.id === 'black') {
        if(!actors.includes(target)||!enemies(a,target))return false;
        if(distance(a,target)>u.range) return false;
        const targetYaw = target.angle ?? 0;
        blackLanding = {x:target.x-Math.cos(targetYaw)*1.1,z:target.z-Math.sin(targetYaw)*1.1};
        if(!dashPathClear(a,blackLanding.x,blackLanding.z)) return false;
      }
      if (a.id === 'purple' && aim.point) yaw = Math.atan2(point.z - a.z, point.x - a.x);
      if(a.automatic&&a.id==='purple'&&a.d.botSmartUltimate){
        const lowHealth=a.hp/a.d.maxHealth<=.35;
        const poisonTicks=target.poisonOwner===a&&target.poisonUntil>time?Math.max(0,Math.ceil(target.poisonUntil-Math.max(time,target.poisonNext)-1e-9)):0;
        if(lowHealth&&poisonTicks*(a.d.poisonDPS??0)>=target.hp)return false;
        if(target.hp<=a.d.needleDamage&&dist<=a.d.needleRange)return false;
        const eta=(u.motionWindup??0)+u.duration;
        const predicted=Math.hypot(target.x+target.vx*eta-a.x,target.z+target.vz*eta-a.z);
        if(predicted>u.range+u.radius&&dist>u.radius)return false;
      }
      if (a.automatic && a.id === 'blue') {
        const healthRatio = a.hp / a.d.maxHealth;
        if (healthRatio < a.d.ultimateUseHealthMin || healthRatio > a.d.ultimateUseHealthMax) return false;
      }
      if (a.automatic && (a.id === 'gold' && dist > u.radius || ['azure', 'cyan', 'crimson'].includes(a.id) && dist > u.range)) return false;
      // 사거리 밖이거나 이미 분석당하는 적이면 충전을 쓰기 전에 물러난다
      if (a.id === 'crystal') {
        if (Number.isFinite(u.width)) {
          // Main's aimed analysis binds the first enemy inside its visible beam.
          const front = b => (b.x-a.x)*Math.cos(yaw)+(b.z-a.z)*Math.sin(yaw);
          target = actors.filter(b => alive(b) && enemies(a,b) && !hidden(b,a) && !b.analysisOwner && !b.flight
            && front(b)>=0 && front(b)<=u.range
            && Math.abs(-(b.x-a.x)*Math.sin(yaw)+(b.z-a.z)*Math.cos(yaw))<=u.width/2)
            .sort((b,c)=>front(b)-front(c))[0];
          if (!target) return false;
        } else if (dist > u.range || target.analysisOwner || target.flight) return false;
        if (a.automatic && !dashPathClear(a, target.x - Math.cos(yaw) * 1.1, target.z - Math.sin(yaw) * 1.1)) return false;
      }
      if (a.automatic && a.id === 'green' && a.ammo > 0 && a.hp > a.d.maxHealth * .4) return false;
      // Spend the stored charge before resolving the skill so successful
      // ultimate hits can immediately begin charging the next ultimate.
      if (a.id === 'blue' && a.automatic && a.d.dashAwayFromTarget) yaw += Math.PI;
      a.angle = yaw;
      // Ground-targeted ultimates (and Purple's leap landing) land where they were aimed even if the caster moves during the cast motion.
      const castX = a.x, castZ = a.z;
      return beginUltimate(a, target, () => {
      if(a.id === 'black') {
        a.x=blackLanding.x; a.z=blackLanding.z;
        a.angle=Math.atan2(target.z-a.z,target.x-a.x);
        emit('shadowTeleport',{owner:a});
        for(let i=0;i<u.count;i++) after(i*u.interval,a,()=>{
          if(alive(a)&&alive(target)&&time>=a.lockUntil&&time>=a.frozenUntil&&distance(a,target)<=3&&pathClear(a,target)) hit(a,target,u.damage,false,0,true);
        });
      } else if(a.id === 'white') {
        shot(a,yaw,a.d.bottleSpeed,Math.min(u.range,dist),u.damage,{kind:'whiteBottle',spawn:0,ultimate:true,bugCount:1});
      } else if (a.id === 'lavender') zones.push({ key: ++serial, owner: a, kind: 'fragrance', x: a.x, z: a.z,
        radius: u.radius, until: time + u.duration, next: time, tickInterval: u.tickInterval });
      else if (a.id === 'raspberry') {
        const reach = Math.min(dist, u.castRange), x = castX + Math.cos(yaw) * reach, z = castZ + Math.sin(yaw) * reach;
        // One prison per Raspberry: a new cast replaces the old warning or field.
        for (let i = zones.length - 1; i >= 0; i--) if (zones[i].owner === a && ['vinePrison', 'vinePrisonWarning'].includes(zones[i].kind)) zones.splice(i, 1);
        zones.push({ key: ++serial, owner: a, kind: 'vinePrisonWarning', x, z, radius: u.radius, until: time + u.telegraph });
        after(u.telegraph, a, () => {
          const zone = { key: ++serial, owner: a, kind: 'vinePrison', x, z, radius: u.radius, until: time + u.duration, next: time };
          zones.push(zone);
          for (const b of actors) {
            if (!alive(b) || !canHit(a, b) || distance(zone, b) > u.radius + 1e-9 || inAir(b) || !pathClear(zone, b)) continue;
            if (time < (b.invulnerableUntil ?? 0)) continue;
            hit(a, b, u.damage, false, 0, true);
            root(b, u.bindDuration, a);
          }
          emit('vinePrison', { owner: a, x, z, radius: u.radius });
        });
      }
      else if (a.id === 'red') a.guardUntil = time + u.duration;
      else if (a.id === 'green') { a.hiddenUntil = time + u.duration; a.revealedUntil = 0; a.bush = { x: a.x, z: a.z }; }
      else if (a.id === 'blue') {
        a.dash = { yaw, until: time + u.duration, hits: new Set() };
        if(u.invulnerableDuringDash!==false)a.invulnerableUntil = Math.max(a.invulnerableUntil, time + u.duration);
      }
      else if (a.id === 'crimson') {
        for (const b of actors.filter(b => canHit(a, b))) {
          const dx = b.x - a.x, dz = b.z - a.z, front = dx * Math.cos(yaw) + dz * Math.sin(yaw);
          if (front >= 0 && front <= u.range && Math.abs(-dx * Math.sin(yaw) + dz * Math.cos(yaw)) <= u.width / 2) { hit(a, b, u.damage, true, 1, true); knock(b, yaw, u.knockback, a); }
        }
      } else if (a.id === 'cyan') shot(a, yaw, a.d.spreadLineSpeed * u.speedMultiplier, u.range, u.damage, { kind: 'gale', ultimate: true, radius: u.projectileRadius });
      else if (a.id === 'gold') after(u.delay, a, () => zones.push({ key: ++serial, owner: a, kind: 'lock', until: time + u.duration, radius: u.radius, next: time, tickInterval: u.tickInterval ?? 1 }), true);
      else if (a.id === 'ivory') {
        const x = castX + Math.cos(yaw) * Math.min(dist, u.castRange), z = castZ + Math.sin(yaw) * Math.min(dist, u.castRange), offset = u.patternRadius / Math.sqrt(2);
        // Season 9: the five overlapping impacts deal their impact damage once per target per cast.
        const impactHits = new Set();
        for (const [ox, oz] of [[0, 0], [-offset, -offset], [-offset, offset], [offset, -offset], [offset, offset]]) {
          const dx = x + ox - a.x, dz = z + oz - a.z;
          shot(a, Math.atan2(dz, dx), a.d.iceCreamSpeed, Math.hypot(dx, dz), a.d.iceCreamDamage * (u.damageMultiplier ?? 1), { kind: 'ivory', ultimate: true, spawn: 0, impactHits });
        }
      } else if (a.id === 'chartreuse') a.focusUntil = time + u.duration;
      else if (a.id === 'orange' && transformed(a) && a.t.peelRows) {
        const rows = a.t.peelRows, total = rows.reduce((sum, n) => sum + n, 0);
        rows.forEach((n, row) => {
          const ahead = u.range * (row + 1) / rows.length;
          for (let i = 0; i < n; i++) {
            const side = (i - (n - 1) / 2) * a.t.peelSpacing;
            // Same total ultimate recharge as the normal cast.
            shot(a, yaw + Math.atan2(side, ahead), u.speed, Math.hypot(ahead, side), a.t.peelDamage,
              { kind: 'orangePeel', ultimate: true, radius: u.hitRadius, transformed: true, rechargeScale: u.count / total });
          }
        });
      }
      else if (a.id === 'orange') {
        for (let i = 0; i < u.count; i++) {
          const offset = u.count > 1 ? -u.spreadAngle / 2 + i * u.spreadAngle / (u.count - 1) : 0;
          shot(a, yaw + offset, u.speed, u.range, u.damage, { kind: 'orangePeel', ultimate: true, radius: u.hitRadius });
        }
      }
      else if (a.id === 'purple') {
        const reach = Math.min(u.range, dist);
        const bounds = options.bounds ?? 24;
        const from = { x: a.x, z: a.z };
        const to = {
          x: clamp(castX + Math.cos(yaw) * reach, -bounds, bounds),
          z: clamp(castZ + Math.sin(yaw) * reach, -bounds, bounds),
        };
        a.leap = { from, to, startedAt: time, duration: u.duration, jumpHeight: u.jumpHeight };
        a.lockUntil = time + u.duration;
        // Remember the leap's own lock so landing releases only it, not a stun received mid-air.
        a.leap.lockUntil = a.lockUntil;
        // Invulnerable while in the air: no damage or crowd control until landing.
        a.invulnerableUntil = Math.max(a.invulnerableUntil, time + u.duration); a.airInvulnerableUntil = time + u.duration;
        purpleLeapBurst(a, from, 'takeoff');
      }
      else if (a.id === 'mint') {
        const reach = Math.min(dist, u.castRange), center = { x: castX + Math.cos(yaw) * reach, z: castZ + Math.sin(yaw) * reach };
        after(reach / 14 + .08, a, () => zones.push({ key: ++serial, ...center, owner: a, kind: 'mint', started: time, until: time + u.duration, next: time, radius: u.radius }));
      } else if (a.id === 'azure') wave(a, yaw, true);
      else if (a.id === 'crystal') {
        if (!travel(a, target.x - Math.cos(yaw) * 1.1, target.z - Math.sin(yaw) * 1.1)) { emit('ultimateMiss', { owner: a, target }); return; }
        const until = time + u.analysisDuration;
        // 붙잡힌 쪽이 걸어 둔 분석은 풀린다 — 먼저 잡는 쪽이 이긴다
        if (target.analysisTarget) releaseAnalysis(target);
        a.lockUntil = target.lockUntil = until;
        if (u.bindStopsMovement) {
          for (const bound of [a,target]) { bound.leap=null; bound.dash=null; bound.wave=null; bound.vx=0; bound.vz=0; }
        }
        a.analysisTarget = target; target.analysisOwner = a; target.analysisExpires = until;
        control(target, a);
        emit('analysis', { owner: a, target, expiresAt: until });
      }
      else if (a.id === 'yellow') {
        const offset = a.automatic ? (a.devices.length % 2 ? 2.5 : -2.5) : 0;
        const device = { x: point.x - Math.sin(yaw) * offset, z: point.z + Math.cos(yaw) * offset };
        const installTime = u.deviceThrowSpeed ? dist / u.deviceThrowSpeed + (u.deviceInstallDelay ?? 0) : 0;
        after(installTime, a, () => {
          a.devices.push(device);
          if (a.devices.length > u.maxDevices) a.devices.shift();
          emit('devicePlaced', { owner: a, device });
        });
      }
      });
    }
  }
  function finish(p) {
    const a = p.owner, d = a.d;
    if(p.kind === 'whiteBottle') {
      area(a,p,p.ultimate?a.u.radius:d.bottleRadius,p.damage,!p.ultimate);
      const big=p.ultimate;
      const existing=actors.filter(b=>b.isWhiteBug&&b.owner===a&&alive(b)).sort((b,c)=>b.key-c.key);
      const count=p.bugCount??1;
      for(let i=0;i<Math.max(0,existing.length+count-d.bugLimit);i++) existing[i].hp=0;
      for(let i=0;i<count;i++) {
        const hp=big?a.u.bugHealth:d.bugHealth;
        add('white',{owner:a,team:a.team,isWhiteBug:true,big,automatic:false,x:p.x,z:p.z,hp,
          expires:time+(big?a.u.bugDuration:d.bugDuration),biteAt:time,
          biteDamage:big?a.u.bugDamage:d.bugDamage,biteInterval:big?a.u.bugInterval:d.bugInterval,
          bugSpeed:big?a.u.bugSpeed:d.bugSpeed,ammo:0,u:null,t:null,g:null,d:{...d,maxHealth:hp,maxAmmo:0,noAutomaticReload:true},powerMultiplier:a.powerMultiplier});
      }
      emit('bottleImpact',{owner:a,x:p.x,z:p.z,radius:big?a.u.radius:d.bottleRadius});
    }
    if (p.kind === 'creamBottle') {
      // One charge per bottle however many enemies it splashes.
      let award = 1;
      for (const b of actors) if (canHit(a, b) && distance(p, b) <= d.creamRadius + 1e-9 && hit(a, b, p.damage, true, award) > 0 && isFighter(b) && !friendlyFire(a, b)) award = 0;
      if (p.glass && a.g) { const token = new Map(); for (let i = 0; i < a.g.shards; i++) shot(a, p.yaw + i * Math.PI * 2 / a.g.shards, a.g.shardSpeed, a.g.shardRange, a.g.shardDamage, { x: p.x, z: p.z, origin: { x: p.x, z: p.z }, kind: 'glass', gadgetDamage: true, token }); }
      emit('bottleImpact', { owner: a, x: p.x, z: p.z, radius: d.creamRadius });
    }
    if (p.kind === 'vial') area(a, p, d.vialSplashRadius, p.damage, true);
    // The ultimate's zones may keep their own radius (u.zoneRadius) when the basic attack's zone changes.
    if (p.kind === 'ivory') { const zoneRadius = p.ultimate ? (a.u?.zoneRadius ?? d.iceCreamZoneRadius) : d.iceCreamZoneRadius; area(a, p, zoneRadius, p.damage, true, p.ultimate ? (a.u.rechargePerHit ?? 1) : 1, p.ultimate, p.impactHits ?? null); zones.push({ key: ++serial, x: p.x, z: p.z, owner: a, kind: 'ivory', ultimate: p.ultimate, radius: zoneRadius, until: time + d.iceCreamZoneDuration, next: time + d.iceCreamZoneTickInterval }); }
    if (p.kind === 'bomb') for (let i = 0; i < d.bombSplashCount - (p.hits.size ? d.bombDirectHitJuiceCount : 0); i++) shot(a, i * Math.PI * 2 / d.bombSplashCount, d.bombSplashSpeed, d.bombSplashRange, d.bombSplashDamage, { x: p.x, z: p.z, radius: d.bombSplashHitRadius, kind: 'juice', hits: new Set(p.hits) });
    if (p.kind === 'gold' && p.stage < 3) {
      const stage = p.stage + 1;
      for (const offset of stage === 2 ? [-Math.PI / 2, Math.PI / 2] : Array.from({ length: 6 }, (_, i) => i * Math.PI / 3)) shot(a, p.yaw + offset, d[`stage${stage}Speed`], d[`stage${stage}Range`], d[`stage${stage}Damage`], { x: p.x, z: p.z, kind: 'gold', stage, token: p.token });
    }
    if (p.kind === 'crystal' && p.stage < 3) {
      const stage = p.stage + 1;
      const count = stage === 2 ? d.fragmentCount : d.shardCount;
      const damage = stage === 2 ? d.fragmentDamage : d.shardDamage;
      const speed = stage === 2 ? d.fragmentSpeed : d.shardSpeed;
      const reach = stage === 2 ? d.fragmentRange : d.shardRange;
      for (let i = 0; i < count; i++) shot(a, p.yaw + i * Math.PI * 2 / count, speed, reach, damage, { x: p.x, z: p.z, kind: 'crystal', stage, token: p.token, radius: stage === 2 ? .28 : .18 });
    }
    if (p.kind === 'wave' && !(p.ultimate && a.u?.freeMove)) a.wave = false;
  }
  // 분석 속박 해제 — 한쪽이 쓰러지거나 사라지면 양쪽 모두 풀어 준다.
  function releaseAnalysis(a) {
    const target = a.analysisTarget;
    if (!target) return;
    target.analysisOwner = null; target.analysisExpires = 0; target.lockUntil = time;
    a.analysisTarget = null; a.lockUntil = time;
    emit('analysisReleased', { owner: a, target });
  }
  function tick(dt) {
    time += dt;
    for (const a of actors) if (a.split) settleSplit(a);
    for (const a of actors) if (a.encoreReviveAt && time >= a.encoreReviveAt) { const owner = a.encoreReviveOwner; a.encoreReviveAt = 0; a.encoreReviveOwner = null; if (!alive(a)) revive(a, owner); }
    salmon.tick();
    for (const b of actors) if (b.pull) updatePull(b, dt);
    for (const a of actors) {
      if (a.isHealStation) { updateStation(a); continue; }
      // 시전자가 쓰러져도 대상이 영원히 묶이지 않도록 죽음 검사보다 먼저 푼다
      if(a.isWhiteBug) {
        if(time>=a.expires||!alive(a.owner))a.hp=0;
        if(!alive(a))continue;
        const target=actors.filter(b=>alive(b)&&enemies(a,b)&&!splitImmune(b)&&!hidden(b,a)&&distance(a,b)<=a.owner.d.bugRange).sort((b,c)=>distance(a,b)-distance(a,c))[0];
        if(!target||time<a.frozenUntil||time<a.lockUntil)continue;
        const gap=distance(a,target),yaw=Math.atan2(target.z-a.z,target.x-a.x);
        a.angle=yaw;
        if(gap>.8&&!rooted(a)){const step=Math.min(gap-.8,a.bugSpeed*dt);move(a,a.x+Math.cos(yaw)*step,a.z+Math.sin(yaw)*step);}
        if(distance(a,target)<=1&&time>=a.biteAt&&pathClear(a,target)){hit(a.owner,target,a.biteDamage,false,0);a.biteAt=time+a.biteInterval;}
        continue;
      }
      if (a.analysisTarget && (!alive(a) || !alive(a.analysisTarget))) releaseAnalysis(a);
      for(const [token,until]of a.greenGadgetMarks??[])if(time>=until||token.triggered.has(a.key))a.greenGadgetMarks.delete(token);
      // The +20% transform health goes away when the transform ends.
      if (a.transformBonusHp && time >= a.transformUntil) { a.transformBonusHp = 0; a.hp = Math.min(a.hp, a.d.maxHealth); }
      if (a.salmonAirborne && time < (a.angelMarkUntil ?? 0)) control(a, a.salmonAirborne.owner);
      if (!alive(a)) a.burn = null;
      if (!alive(a) || a.isSalmonDevice) continue;
      if (a.pushField) { if (time >= a.pushField.until) a.pushField = null; else radialPush(a); }
      if (a.empoweredUntil && time >= a.empoweredUntil) endTrial(a);
      if (a.gadgetShield && time >= a.gadgetShieldUntil) a.gadgetShield = 0;
      for (const [key, guard] of a.gadgetGuards ?? []) if (time >= guard.until) a.gadgetGuards.delete(key);
      if (a.gadgetHop) { const t = clamp((time - a.gadgetHop.startedAt) / a.gadgetHop.duration, 0, 1); a.gadgetHopHeight = Math.sin(t * Math.PI) * a.gadgetHop.height; if (t >= 1) { a.gadgetHop = null; a.gadgetHopHeight = 0; } }
      if (a.burn && time + 1e-9 >= a.burn.next) {
        const burn = a.burn; hit(burn.owner, a, burn.owner.u.burnDamage, false, 0, false, false, true);
        burn.next += 1; if (!alive(a) || burn.next > burn.until + .1) a.burn = null;
        if (!alive(a)) continue;
      }
      // Poison keeps ticking while lifted or leaping (airborne invulnerability lets running poison through).
      if (time < a.poisonUntil && time >= a.poisonNext) { const boost = time < (a.poisonBoost?.until ?? 0) ? a.poisonBoost.multiplier : 1; hit(a.poisonOwner, a, (a.poisonOwner.d.poisonDPS ?? definitions.purple.poisonDPS) * boost, false, 1, false, false, true); a.poisonNext = time + 1; }
      if (!alive(a) || a.salmonAirborne) continue;
      if (a.analysisTarget) {
        const target = a.analysisTarget;
        if (time >= target.analysisExpires) { hit(a, target, a.u.executionFixedAmount ?? target.hp, false, 0, true, a.u.executeBypassesGuard === true); target.analysisOwner = null; a.analysisTarget = null; a.lockUntil = time; emit('analysisExecute', { owner: a, target }); }
      }
      if (options.suddenDeath && time >= options.suddenDeath.start) {
        const progress = clamp((time - options.suddenDeath.start) / Math.max(.001, options.suddenDeath.end - options.suddenDeath.start), 0, 1);
        const radius = options.suddenDeath.startRadius + (options.suddenDeath.endRadius - options.suddenDeath.startRadius) * progress;
        if (Math.hypot(a.x, a.z) > radius) {
          a.hp = Math.max(0, a.hp - a.d.maxHealth * options.suddenDeath.damagePerSecond * dt);
          emit('zoneDamage', { target: a, radius });
          if (!alive(a)) continue;
        }
      }
      if (a.flight) { updateFlight(a, dt); continue; }
      if (a.leap) {
        const leap = a.leap;
        const previousX = a.x, previousZ = a.z;
        const progress = clamp((time - leap.startedAt) / leap.duration, 0, 1);
        a.x = leap.from.x + (leap.to.x - leap.from.x) * progress;
        a.z = leap.from.z + (leap.to.z - leap.from.z) * progress;
        if (progress >= 1) {
          a.leap = null;
          if (a.lockUntil <= (leap.lockUntil ?? a.lockUntil) + 1e-9) a.lockUntil = time;
          purpleLeapBurst(a, leap.to, 'landing');


        }
        a.vx = (a.x - previousX) / dt;
        a.vz = (a.z - previousZ) / dt;
        continue;
      }
      const opponents=actors.filter(b=>alive(b)&&enemies(a,b)).sort((b,c)=>distance(a,b)-distance(a,c));
      // Bots see a stealthed Black only while it is revealed (it attacked, or was hit, in the last 3 s), at any distance.
      // Otherwise they go for another visible enemy, or wait when there is none.
      const aiSees=b=>b.id!=='black'||b.isWhiteBug||time<b.revealedUntil;
      const seen=a.automatic?opponents.filter(aiSees):opponents;
      const target=(a.automatic ? seen.find(b=>!hidden(b,a)&&!splitImmune(b)&&!splitThreat(a,b)) : null) ?? seen.find(b=>!hidden(b,a)&&!splitImmune(b)) ?? seen.find(b=>!hidden(b,a)) ?? seen[0];
      a.target = target;
      if (a.autoFire) {
        const g = a.g;
        if (!g || time >= a.autoFire.until || a.autoFire.shots >= (g.maxShots ?? 2)) a.autoFire = null;
        else {
          const aim = opponents.find(b => !b.isSalmonDevice && !hidden(b, a) && distance(a, b) <= (g.detectRange ?? 10) && pathClear(a, b));
          if (aim) { a.autoFireAim = aim; if (fire(a, aim)) a.autoFire.shots++; a.autoFireAim = null; }
        }
      }
      // Bots use a ready gadget: dash in when the target is just out of reach (or away when low),
      // and empower an attack when the target is in reach.
      if (a.automatic && a.g && target && time >= (a.gadgetReadyAt ?? 0)) {
        const gap = distance(a, target), reach = perceivedRange(a);
        if (a.g.kind === 'dash') {
          const low = a.hp <= a.d.maxHealth * .35;
          if (low && gap < reach + 1) gadget(a, { angle: Math.atan2(a.z - target.z, a.x - target.x) });
          else if (!low && gap > reach + 1 && gap < reach + a.g.distance + 1) gadget(a, { angle: Math.atan2(target.z - a.z, target.x - a.x) });
        } else if (a.g.kind === 'stunShot' && gap <= a.g.range && pathClear(a, target)) gadget(a, { angle: Math.atan2(target.z - a.z, target.x - a.x) });
        else if (a.g.kind === 'stab' && gap <= a.g.range && !target.pull && pathClear(a, target)) gadget(a, { angle: Math.atan2(target.z - a.z, target.x - a.x) });
        else if (a.g.kind === 'luckBoost' && gap <= reach && !a.luckBoost && ((a.luck ?? 0) < a.d.luckMax || a.charge <= a.u.chargeRequired * (1 - a.g.fullLuckCharge) + 1e-9)) gadget(a);
        else if (a.g.kind === 'ignite' && !a.empoweredAttack && time > (a.oilLandsAt ?? -1) + .05) {
          // With oil down, wait for someone to stand in it; without, burn the next pan only right after an ultimate, so the fire is usually kept for the oil.
          const oil = zones.find(zone => zone.kind === 'oil' && zone.owner === a);
          if (oil ? distance(oil, target) <= oil.radius && !inAir(target) : gap <= reach && a.charge <= 1) gadget(a);
        }
        else if (a.g.kind === 'empowerAttack' && gap <= Math.min(reach, a.d.guns?.[a.gunStage + 1]?.attackRange ?? reach) && !a.empoweredAttack
          && (!a.g.iceKept || time < target.frozenUntil || target.ice >= definitions.mint.freezeThreshold - definitions.mint.icePerHit)
          && (!a.g.instantCharge || a.charge <= a.u.chargeRequired * (1 - a.g.instantCharge) + 1e-9)) gadget(a);
        else if (a.g.kind === 'empowerUltimate' && a.u && ((a.charge >= a.u.chargeRequired && !a.empoweredUltimate)
          || (a.g.instantCharge && a.charge <= a.u.chargeRequired * (1 - a.g.instantCharge) + 1e-9))) gadget(a); // an instant charge is used as soon as none of it is wasted
        else if (a.g.kind === 'absorbShield' && gap <= reach + 2 && (a.hp < a.d.maxHealth * .7 || (a.u && a.charge >= a.u.chargeRequired))) gadget(a);
        else if (a.g.kind === 'radialPush' && gap <= a.g.radius) gadget(a);
        else if (a.g.kind === 'coinFan' && gap <= a.g.range && pathClear(a, target)) gadget(a, { angle: Math.atan2(target.z - a.z, target.x - a.x) });
        else if (a.g.kind === 'parry' && projectiles.some(p => enemies(a, p.owner) && distance(a, p) < 4 && PARRY_KINDS.has(p.kind))) gadget(a);
        else if (a.g.kind === 'brake' && a.dash) gadget(a);
        else if (a.g.kind === 'autoFire' && (a.g.freeAmmo || a.ammo >= 2) && !hidden(target, a) && gap <= (a.g.detectRange ?? 10) && pathClear(a, target)) gadget(a);
        else if (a.g.kind === 'stationGuard' && gap <= reach + 2 && [a, ...stationAllies(a)].some(b => b.hp <= b.d.maxHealth * .6)) gadget(a);
        else if (a.g.kind === 'allyGuard' && gap <= reach + 4 && actors.some(b => isFighter(b) && alive(b) && (b === a || !enemies(a, b)) && distance(a, b) <= a.g.radius
          && (b.hp <= b.d.maxHealth * .6 || (a.g.poisonImmune && b.poisonUntil > time + 1)))) gadget(a);
        else if (a.g.kind === 'guard' && a.hp <= a.d.maxHealth * .6 && gap <= reach + 2) gadget(a);
      }
      if (a.automatic && a.t && target && distance(a, target) <= perceivedRange(a) + 1) transform(a);
      if (a.automatic && target) {
        // learnedUltimate(a, target): true/false when a learned brain decides this bot's ultimate, undefined for the ordinary rules.
        const learned = a.charge >= (a.u?.chargeRequired ?? Infinity) ? options.learnedUltimate?.(a, target) : undefined;
        if (learned === undefined) cast(a, target);
        else if (learned && !hidden(target, a)) { a.automatic = false; try { cast(a, target); } finally { a.automatic = true; } } // aimed like the brain was trained: no bot-only conditions
      }
      if (a.leap || a.flight) continue;
      if (!a.d.noAutomaticReload && a.ammo < (a.d.maxAmmo ?? 3) && (onTrial(a) || time >= a.next + (a.d.reloadDelay ?? 0))) { const need = a.d.reloadDuration; a.reload += dt; if (a.reload >= need) { a.ammo++; a.reload -= need; } }
      else if (a.ammo >= (a.d.maxAmmo ?? 3)) a.reload = 0;
      if (!a.automatic) continue;
      if (!target) {
        // No visible enemy (e.g. only a stealthed Black is left): stand still, or walk to the page's idle spot.
        a.vx = 0; a.vz = 0;
        const destination = options.idleDestination?.(a);
        if (destination && time >= a.lockUntil && time >= a.frozenUntil
          && !rooted(a) && !a.wave && !a.dash && !a.leap
          && !(a.ultimatePreparing && a.ultimateTelegraph)
          && !(a.analysisOwner?.u.bindStopsMovement || (a.analysisTarget && a.u?.bindStopsMovement))) {
          const dx = destination.x - a.x, dz = destination.z - a.z;
          const dist = Math.hypot(dx, dz);
          const step = Math.min(dist, 8 * a.d.moveSpeedMultiplier * (time < a.slowUntil ? 1 - a.slow : 1) * dt);
          if (dist > .15) {
            const previousX = a.x, previousZ = a.z;
            move(a, a.x + dx / dist * step, a.z + dz / dist * step);
            a.vx = (a.x - previousX) / dt; a.vz = (a.z - previousZ) / dt;
            a.angle = Math.atan2(dz, dx);
          }
        }
        continue;
      }
      const circuitDevice = a.id === 'yellow' && a.d.botTargetCircuitDevices && a.devices.length >= 2 && circuitUseful(a)
        ? [...a.devices].sort((b,c)=>distance(a,b)-distance(a,c))[0] : null;
      const approachingDevice = circuitDevice && distance(a,circuitDevice)>range(a);
      const recoverTarget = a.id === 'salmon' && a.ammo < a.d.maxAmmo ? salmon.floats.filter(f=>f.owner===a).sort((b,c)=>distance(a,b)-distance(a,c))[0] : null;
      if (recoverTarget && distance(a,recoverTarget)<=4) salmon.fire(a,target);
      const moveTarget = recoverTarget ?? (approachingDevice ? circuitDevice : target);
      const destination = options.destination?.(a, moveTarget) ?? moveTarget;
      const previousX = a.x, previousZ = a.z;
      let dist = distance(a, destination), yaw = Math.atan2(destination.z - a.z, destination.x - a.x);
      // Azure's normal surf only reaches four tiles. Ranged bots retreat at the
      // same base speed, so an Azure bot otherwise never gets close enough to
      // use it. This bot-only approach surf closes distance without consuming
      // ammo, dealing damage, or charging the ultimate.
      if (a.id === 'azure' && destination === target && a.d.approachSurfRange
        && dist > (a.d.botApproachMin ?? range(a) + .5) && dist <= a.d.approachSurfRange && time >= a.approachNext
        && time >= a.lockUntil && time >= a.frozenUntil && !a.wave && !a.dash && !rooted(a)) {
        const travel = Math.min(a.d.approachSurfDistance, dist - range(a) * .75);
        move(a, a.x + Math.cos(yaw) * travel, a.z + Math.sin(yaw) * travel);
        a.approachNext = time + a.d.approachSurfCooldown;
        emit('approachSurf', { owner: a, target, distance: travel });
        dist = distance(a, destination);
        yaw = Math.atan2(destination.z - a.z, destination.x - a.x);
      }
      // Everyone is an enemy in free-for-all, so there she keeps her distance even at high luck.
      const closesIn = a.d.botCloseLuck != null && (a.luck ?? 0) >= a.d.botCloseLuck && !!a.team;
      const ideal = recoverTarget ? 0 : destination !== moveTarget ? 0 : (({ red: a.d.botIdealDistance ?? 3.5, green: 2, crimson: 2, pink: 3, azure: a.d.botIdealDistance ?? 2.5 })[a.id] ?? (closesIn ? a.d.botCloseDistance : perceivedRange(a) * .7));
      const groundStandoff=destination===target&&a.d.botGroundAttackSpacing&&Number.isFinite(target.d.groundAttackRange)
        ? Math.min(perceivedRange(a)-1,target.d.groundAttackRange+a.d.botGroundAttackSpacing):null;
      const retreatsAtLowHealth = !approachingDevice && (options.retreatsAtLowHealth?.(a, destination, target) ?? (a.hp <= a.d.maxHealth * .5 && !(a.d.pursuesWhileLowHealth === 'notFreeForAll' ? !options.freeForAll : a.d.pursuesWhileLowHealth) && groundStandoff==null));
      const bandMin = groundStandoff ?? a.d.attackPerceptionMinRange;
      const usesRangeBand = destination === target && Number.isFinite(bandMin) && !closesIn;
      // Retreat away from the enemy itself. Backing away from a navigation waypoint flips direction
      // whenever the waypoint changes, which left low-health bots shaking in place.
      let moveYaw = retreatsAtLowHealth && target && destination !== target ? Math.atan2(target.z - a.z, target.x - a.x) : yaw;
      // 탄약이 없거나 싸움에서 벗어났으면 숨을 곳으로 가서 가만히 있고, 숨을 곳이 없으면 트인 쪽으로 도망친다.
      // 쏠 수 있는데도 숨기만 하면 젬 그랩에서 옛 봇에게 진다(60승 84패).
      const flees = retreatsAtLowHealth && target && options.fleesAroundWalls?.(a), hide = flees && options.hidesAtLowHealth?.(a) && (a.ammo < 1 || distance(a, target) > perceivedRange(a) + 1) ? hidingSpot(a, target) : null;
      const settled = hide && distance(a, hide) <= .4;
      if (flees) moveYaw = (hide ? Math.atan2(hide.z - a.z, hide.x - a.x) : retreatYaw(a, target)) + Math.PI;
      // A fleeing bot that is well out of reach and backed into a wall or the map edge holds still
      // instead of pressing into it (target switches there made it shake in place).
      const fleeX = a.x - Math.cos(moveYaw), fleeZ = a.z - Math.sin(moveYaw), edge = options.bounds ?? 24;
      const cornered = Math.abs(fleeX) > edge - .3 || Math.abs(fleeZ) > edge - .3 || blocked(fleeX, fleeZ);
      const radial = settled ? 0 : hide ? -.95 : retreatsAtLowHealth ? (cornered && target && distance(a, target) > perceivedRange(a) + 3 ? 0 : -.85) : usesRangeBand
        ? (dist > perceivedRange(a) ? .85 : dist < bandMin ? -.85 : 0)
        : destination.waypoint || dist > ideal + .5 ? .85 : dist < ideal - .5 ? -.85 : 0;
      // No side-step once a bot has reached an objective point (a gem, a waiting spot):
      // strafing around it made idle Gem Grab bots circle on the spot.
      const strafe = hide || (destination !== target && dist < 1) ? 0 : Math.sin(time * 2.4 + a.phase) * .4;
      const dodging = time < a.dodgeUntil;
      let speed = 8 * a.d.moveSpeedMultiplier * (dodging ? a.d.projectileDodgeSpeedMultiplier ?? 1 : 1) * (time < a.slowUntil ? 1 - a.slow : 1) * (time < a.frozenUntil || time < (a.stunUntil ?? 0) ? 0 : 1) * gunSpeed(a);
      const landingSpeed=speed*(a.d.botLandingDodgeSpeedMultiplier??1);
      const landing=landingEvasion(a,landingSpeed);
      const evasion=landing??burstEvasion(a,speed)??(dodging?null:ultimateEvasion(a)??splitEvasion(a,speed,destination));
      if(landing)speed=landingSpeed;
      const dodgeForward = a.d.projectileDodgeForwardFactor ?? 0;
      const dodgeScale = 1 / Math.hypot(1, dodgeForward);
      const analysisBound = (a.analysisOwner?.u.bindStopsMovement || (a.analysisTarget && a.u?.bindStopsMovement));
      if (!(a.ultimatePreparing && a.ultimateTelegraph) && !analysisBound && !rooted(a) && !a.wave && !a.dash && !a.leap && !hidden(a)) move(a,
        a.x + (evasion ? evasion.x : dodging ? (Math.cos(a.dodgeYaw) + Math.cos(yaw) * dodgeForward) * dodgeScale : Math.cos(moveYaw) * radial - Math.sin(moveYaw) * strafe) * speed * dt,
        a.z + (evasion ? evasion.z : dodging ? (Math.sin(a.dodgeYaw) + Math.sin(yaw) * dodgeForward) * dodgeScale : Math.sin(moveYaw) * radial + Math.cos(moveYaw) * strafe) * speed * dt);
      a.vx = (a.x - previousX) / dt; a.vz = (a.z - previousZ) / dt; a.angle = yaw;
      const attackDistance = destination === target ? dist : distance(a, target);
      if (circuitDevice && distance(a,circuitDevice)<=range(a)) fire(a,{...circuitDevice,vx:0,vz:0});
      // botHoldFireOnDashingTarget: wait until a surfing/dashing target lands instead of throwing at where it was.
      else if (!(a.d.botHoldFireOnDashingTarget && (target.wave || target.dash)) && !(hidden(a) && a.ammo < (a.d.maxAmmo ?? 3)) && !hidden(target,a) && attackDistance <= perceivedRange(a) * (a.id === 'azure' ? (a.d.botFireRangeFactor ?? 1) : 1)) fire(a, target);
    }
    for (const a of actors) if (a.dash) {
      const dash = a.dash;
      if (a.id === 'maroon') {
        if (alive(a)) advanceMaroonRound(a, dt);
        else a.dash = null;
        continue;
      }
      if (!alive(a) || time >= dash.until || time < a.frozenUntil || time < a.lockUntil) { a.dash = null; continue; }
      const x = a.x + Math.cos(dash.yaw) * a.u.speed * dt, z = a.z + Math.sin(dash.yaw) * a.u.speed * dt;
      const wall = blocked(x, z) || Math.abs(x) > (options.bounds ?? 24) || Math.abs(z) > (options.bounds ?? 24);
      // Blue 급제동 장치: while armed, hitting a wall stops the dash instead of bouncing, then guards briefly.
      if (wall && time < (a.brakeUntil ?? 0)) {
        a.dash = null; a.brakeUntil = 0; a.gadgetGuardUntil = time + (a.g?.guardDuration ?? 1.5); a.gadgetGuardReduction = a.g?.damageReduction ?? .25;
        emit('gadgetBrake', { owner: a }); continue;
      }
      if (wall) dash.yaw += Math.PI;
      else move(a, x, z);
      for (const b of actors) if (canHit(a, b) && !dash.hits.has(b.key) && distance(a, b) <= a.u.hitRadius) { dash.hits.add(b.key); hit(a, b, a.u.damage, true, a.u.rechargePerHit, true); knock(b, dash.yaw, .65, a); }
    }
    for (let i = scheduled.length - 1; i >= 0; i--) if (scheduled[i].at <= time) { const event = scheduled.splice(i, 1)[0]; if (alive(event.owner)) event.run(); else { event.owner.ultimatePreparing = false; event.owner.ultimateTelegraph=null; } }
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i], a = p.owner, d = a.d;
      if (p.cancelled) { projectiles.splice(i, 1); continue; }
      if (time < p.start) continue;
      if (p.kind === 'orangePeel' && p.pausedUntil) {
        if (time < p.pausedUntil) continue;
        p.pausedUntil = 0; p.returning = true; p.hits.clear(); p.traveled = 0;
      }
      if (p.kind === 'wave' && !alive(a)) { finish(p); projectiles.splice(i, 1); continue; }
      // A homing coin looks for the next enemy when its own is gone, already hit, or out of sight in a bush.
      if (p.seeks && !(p.homingTarget && alive(p.homingTarget) && !p.gadgetHits.has(p.homingTarget.key) && !hidden(p.homingTarget, a))) p.homingTarget = coinMarks(a, p, p.reach - p.traveled, p.gadgetHits)[0] ?? null;
      const homingTurn = p.homingTurnRate ?? (p.kind === 'crystal' && p.stage === 1 ? d.crystalHomingTurnRate : 0);
      if (homingTurn && p.homingTarget && alive(p.homingTarget)) {
        const wanted = Math.atan2(p.homingTarget.z-p.z, p.homingTarget.x-p.x);
        const diff = Math.atan2(Math.sin(wanted-p.yaw), Math.cos(wanted-p.yaw));
        p.yaw += clamp(diff, -homingTurn*dt, homingTurn*dt);
      }
      if (p.returning) p.yaw = Math.atan2(a.z - p.z, a.x - p.x);
      const before = { x: p.x, z: p.z }, advance = Math.min(p.speed * dt, p.returning ? Infinity : Math.max(0, p.reach - p.traveled));
      p.x += Math.cos(p.yaw) * advance; p.z += Math.sin(p.yaw) * advance; p.traveled += advance;
      const air = ['ivory', 'vial', 'whiteBottle', 'creamBottle'].includes(p.kind);
      let ended = !p.returning && p.traveled >= p.reach;
      // Azure's Big Wave has an arena-wide reach; it ends once it leaves the arena.
      if (p.kind === 'wave' && p.ultimate && Math.max(Math.abs(p.x), Math.abs(p.z)) > (options.bounds ?? 24) + 1) ended = true;
      // Purple's wall-to-wall thorns also end once they leave the arena.
      if (p.kind === 'purpleThorn' && Math.max(Math.abs(p.x), Math.abs(p.z)) > (options.bounds ?? 24) + 1) ended = true;
      const hitWall = !air && !(p.kind === 'wave' && p.ultimate) && !(p.kind === 'orangePeel' && p.returning) && sightBlocked(p.x, p.z, p.kind === 'pan' ? d.panWallRadius : p.radius);
      if (hitWall) { ended = true; p.x = before.x; p.z = before.z; }
      if (p.kind === 'wave' && !(p.ultimate && a.u?.freeMove)) move(a, p.origin.x + Math.cos(p.yaw) * Math.min(p.traveled, p.ride), p.origin.z + Math.sin(p.yaw) * Math.min(p.traveled, p.ride));
      if (p.kind === 'electric' && a.devices.some(v => segmentDistance(v, before, p) <= .8 + p.radius)) {
        for (let j = 0; j < a.devices.length - 1; j++) { const from = { ...a.devices[j] }, to = { ...a.devices[j + 1] }; after(j * .18, a, () => {
          for (const b of actors) if (canHit(a, b) && segmentDistance(b, from, to) <= a.u.connectionRadius + .85) { hit(a, b, a.u.connectionDamage, true, 1, true); if (friendlyFire(a, b)) continue; b.slowUntil = time + d.shockDuration; b.slow = d.shockSlowPercent; control(b, a); }
          emit('circuit', { owner: a, from, to });
        }); }
        projectiles.splice(i, 1); continue;
      }
      if (!air && !hitWall) for (const b of actors) {
        if (b.leap) continue; // shots pass under a leaping Purple
        // A teammate's shot passes through a split Crimson: damage only, no effects, charge or blocking.
        if (friendlyFire(a, b)) {
          if (!alive(b) || !(p.damage > 0) || p.friendHits?.has(b.key)) continue;
          const reached = p.kind === 'wave' ? Math.abs((b.x - p.x) * Math.cos(p.yaw) + (b.z - p.z) * Math.sin(p.yaw)) <= advance + .15 && Math.abs(-(b.x - p.x) * Math.sin(p.yaw) + (b.z - p.z) * Math.cos(p.yaw)) <= p.width / 2 : segmentDistance(b, before, p) <= .55 + p.radius;
          if (reached) { (p.friendHits ??= new Set()).add(b.key); hit(a, b, p.damage, false, 0, !!p.ultimate); }
          continue;
        }
        if (!alive(b) || !enemies(a, b) || p.hits.has(b.key) || p.gadgetHits?.has(b.key)) continue;
        // goldSplitsSkipHitTargets: split ore passes through targets an earlier stage of the same attack already hit.
        if (p.kind === 'gold' && p.stage > 1 && d.goldSplitsSkipHitTargets && [1, 2].some(s => s < p.stage && p.token.hits.has(`${b.key}:${s}`))) continue;
        const touches = p.kind === 'wave' ? segmentDistance(b, before, p) <= .2 && Math.abs(-(b.x - p.x) * Math.sin(p.yaw) + (b.z - p.z) * Math.cos(p.yaw)) <= p.width / 2 : segmentDistance(b, before, p) <= .55 + p.radius;
        // A wave is a moving line segment, not a circular bullet.
        const waveTouches = p.kind === 'wave' && Math.abs((b.x - p.x) * Math.cos(p.yaw) + (b.z - p.z) * Math.sin(p.yaw)) <= advance + .15 && Math.abs(-(b.x - p.x) * Math.sin(p.yaw) + (b.z - p.z) * Math.cos(p.yaw)) <= p.width / 2;
        if (!touches && !waveTouches) continue;
        // Ivory 스푼 튕기기: the first straight shot is blocked (it does not split or burst) and answered with a plain one.
        if (time < (b.gadgetParryUntil ?? 0) && PARRY_KINDS.has(p.kind)) {
          b.gadgetParryUntil = 0;
          shot(b, Math.atan2(a.z - b.z, a.x - b.x), b.g.speed, b.g.range, b.g.damage, { kind: 'gadgetReflect', gadgetDamage: true, spawn: 0 });
          emit('gadgetParry', { owner: b, target: a }); p.parried = true; ended = true; break;
        }
        if (p.kind === 'glass') { const count = p.token.get(b.key) ?? 0; if (count >= a.g.shardHitLimit) continue; p.token.set(b.key, count + 1); }
        p.hits.add(b.key);
        // Plague executes; with chartreusePlagueExecuteRatio < 1 it only executes at or below that health share.
        const executes = p.kind === 'plague' && ((d.chartreusePlagueExecuteRatio ?? 1) >= 1 || b.hp <= b.d.maxHealth * d.chartreusePlagueExecuteRatio);
        let amount = p.kind === 'plague' ? (executes ? b.hp : d.chartreuseEnhancedDamage) : p.damage, award = 1;
        if (p.kind === 'boomerang') amount *= (p.traveled > d.boomerangFarThreshold ? d.boomerangFarMultiplier : 1) * (p.returning ? d.boomerangReturnDamageMultiplier : 1);
        if (p.kind === 'gold') { const key = `${b.key}:${p.stage}`; if (p.token.hits.has(key)) amount = 0; p.token.hits.add(key); award = Math.min([0, 3, 2, 1][p.stage], d.maxChargePerAttack - p.token.charge); p.token.charge += award; }
        if (p.kind === 'crystal') {
          if (p.stage === 3) award = d.shardUltimateCharge ?? 1;
          const key = `${b.key}:${p.stage}`, limit = p.stage === 2 ? (d.fragmentHitLimit ?? 1) : p.stage === 3 ? (d.shardHitLimit ?? 1) : 1;
          const counts = p.token.hitCounts ??= new Map(), count = counts.get(key) ?? 0;
          if (count >= limit) amount = 0;
          else { counts.set(key, count + 1); p.token.hits.add(key); }
        }
        // Flat projectile reduction (Gold) does not apply to the same character's projectiles, so mirror matches can deal damage.
        if (a.id !== b.id) amount = Math.max(0, amount - (b.d.projectileDamageReduction ?? 0));
        if (p.burstChargeHits?.has(b.key) || p.noCharge) award = 0;
        if (p.kind === 'pan') {
          // One charge each way, however many enemies it passes; extra damage on an enemy standing in Olive's own oil.
          if (p.charged) award = 0; else if (isFighter(b)) p.charged = true;
          p.onOil = !inAir(b) && zones.some(zone => zone.kind === 'oil' && zone.owner === a && distance(zone, b) <= zone.radius);
          if (p.onOil) amount += a.u.panBonusDamage;
          if (p.fire) amount += a.g?.panDamage ?? 0;
        }
        // Brown's gear: one charge per throw, however many enemies it bounces to.
        if (p.kind === 'gear') { if (p.token.charged) award = 0; else if (isFighter(b)) p.token.charged = true; }
        if (p.kind === 'tanBullet' && isFighter(b)) {
          // One charge per trigger pull (12 minigun bullets count as one). Minigun bullets also take a share of the target's max health.
          if (p.gun.stream) award = 1 / p.gun.hitsPerCharge; else if (p.token.charged) award = 0; else p.token.charged = true;
          if (p.gun.maxHealthShare) amount += b.d.maxHealth * p.gun.maxHealthShare / (a.powerMultiplier || 1);
        }
        if (p.chargeScale) award *= p.chargeScale;
        // Fixed ultimate share per basic hit (Season 9 Orange: orange 10%, each juice 5%); hits add up.
        const share = p.ultimate ? null : d.ultimateChargeShare?.[p.kind];
        const dealt = hit(a, b, amount, !p.gadgetDamage, p.gadgetDamage ? 0 : share != null ? share * a.u.chargeRequired : p.ultimate ? award * (a.u.rechargePerHit ?? 1) * (p.rechargeScale ?? 1) : award, p.ultimate || share != null, p.gun?.guardPierce ?? false);
        if (dealt > 0) p.gadgetHits?.add(b.key);
        if (p.kind === 'pan' && (p.onOil || p.fire) && dealt > 0) setBurning(a, b);
        const trick=p.greenTrick;
        if(trick && alive(b) && time>=b.invulnerableUntil && !trick.triggered.has(b.key)) {
          if(!p.returning && dealt>0) {
            const until=time+trick.markDuration;
            trick.marks.set(b.key,until);
            (b.greenGadgetMarks??=new Map()).set(trick,until);
            emit('gadgetMark',{owner:a,target:b,until});
          } else if(p.returning && time<(trick.marks.get(b.key)??0)) {
            trick.triggered.add(b.key);b.greenGadgetMarks?.delete(trick);
            const bonus=hit(a,b,trick.bonusDamage,false,0);
            if(alive(b)){
              b.slow=Math.max(time<b.slowUntil?b.slow:0,trick.slowPercent);
              b.slowUntil=Math.max(b.slowUntil,time+trick.slowDuration);
              control(b,a);
            }
            emit('gadgetBoomerang',{owner:a,target:b,damage:bonus,until:time+trick.slowDuration});
          }
        }
        if (dealt > 0) {
          p.burstChargeHits?.add(b.key);
          b.lastDamageKind = p.kind;
          if (p.kind === 'yarn') startPull(a, b);
          if (p.kind === 'clover' && isFighter(b) && alive(a)) {
            const boost = a.luckBoost && time < a.luckBoost.until && a.luckBoost.left > 0;
            a.luck = Math.min(d.luckMax, (a.luck ?? 0) + (boost ? a.g.luckPerHit : 1 + Math.floor(random() * d.luckPerHit)));
            if (boost && --a.luckBoost.left <= 0) a.luckBoost = null;
          }
          if ((p.kind === 'needle' || (p.kind === 'purpleThorn' && a.u?.thornPoison)) && !poisonImmune(b)) { b.poisonOwner = a; b.poisonUntil = Math.max(b.poisonUntil ?? 0, time + d.poisonDuration + (p.poisonBonus ?? 0)); b.poisonNext = time + 1;
            // Purple 독 농축 (12.17): the boosted poison ticks ×poisonMultiplier until it would have run out; a plain needle
            // refreshing it does not cancel the boost.
            if ((p.poisonMultiplier ?? 1) > 1) b.poisonBoost = { until: b.poisonUntil, multiplier: p.poisonMultiplier }; }
          if (p.kind === 'tanBullet') {
            if (p.gun.hasteDuration) { a.hasteUntil = time + p.gun.hasteDuration; a.hasteSpeed = p.gun.hasteSpeed; }
            if (p.gun.pushHits) { const hits = (p.token.pushes.get(b.key) ?? 0) + 1; p.token.pushes.set(b.key, hits); if (hits === p.gun.pushHits) after(.08, a, () => { if (b.hp > 0) knock(b, Math.atan2(b.z - a.z, b.x - a.x), p.gun.pushDistance, a, true); }); } // once the whole fan has landed
          }
          if (p.kind === 'gear' && p.bounce < d.gearMaxHits) {
            const next = actors.filter(c => alive(c) && enemies(a, c) && !p.hits.has(c.key) && !hidden(c, a) && distance(b, c) <= d.gearBounceRange && pathClear(b, c))
              .sort((c, e) => distance(b, c) - distance(b, e))[0];
            if (next) shot(a, Math.atan2(next.z - b.z, next.x - b.x), d.gearSpeed, d.gearBounceRange + 2, p.damage,
              { x: b.x, z: b.z, kind: 'gear', radius: d.gearRadius, hits: new Set(p.hits), bounce: p.bounce + 1, token: p.token, homingTarget: next, homingTurnRate: 12 });
          }
          if (p.kind === 'mint') {
            ice(b, d.icePerHit, a);
            if (p.rapidFreeze && !p.rapidFreeze.hits.has(b.key)) { p.rapidFreeze.hits.add(b.key); ice(b, p.rapidFreeze.bonus, a); }
            // An enemy already frozen, or frozen by this volley, thaws with ice still on it.
            if (p.rapidFreeze && time < b.frozenUntil) b.ice = Math.max(b.ice, p.rapidFreeze.kept);
          }
          if (p.kind === 'vine') root(b, d.vineBindDuration + (d.vineTraitBindBonus ?? 0), a);
          if (a.id === 'blue' && !p.ultimate && d.bulletKnockback) knock(b, p.yaw, d.bulletKnockback, a);
          if (p.kind === 'electric') { b.slowUntil = time + d.shockDuration; b.slow = d.shockSlowPercent; control(b, a); }
          if (p.kind === 'electric' && p.chain) {
            const next = actors.filter(c => c !== b && alive(c) && enemies(a, c) && distance(b, c) <= (a.g?.chainRange ?? 6)).sort((c, e) => distance(b, c) - distance(b, e))[0];
            if (next) { hit(a, next, p.damage * (a.g?.chainDamage ?? .4), true, 0); emit('gadgetChain', { owner: a, from: { x: b.x, z: b.z }, to: next }); }
          }
          if (p.kind === 'gale' || p.kind === 'wave' && p.ultimate) knock(b, p.yaw, a.u.knockback * (a.d.fullUltimateKnockback ? 1 : 1/9), a);
          // The angel mark is crowd control too: a second Heaven round on a marked enemy finishes it.
          if (p.kind === 'heaven' && time < (b.angelMarkUntil ?? 0)) control(b, a);
          else if (p.kind === 'heaven') { b.angelMarkUntil = time + a.t.markDuration; b.angelMarkOwner = a; emit('angelMark', { owner: a, target: b, until: b.angelMarkUntil }); }
          if (p.kind === 'cc') ccRound(a, b, p.yaw);
          // A direct hit also eats the juices: each one charges like a juice hit.
          if (p.kind === 'bomb') { const juice = d.ultimateChargeShare?.juice; hit(a, b, d.bombSplashDamage * d.bombDirectHitJuiceCount, juice != null, (juice ?? 0) * d.bombDirectHitJuiceCount * (a.u?.chargeRequired ?? 0), true); }
        }
        if (p.pierceLeft > 0) { p.pierceLeft--; continue; }
        if (!['wave', 'gale', 'boomerang', 'orangePeel', 'pan'].includes(p.kind)) { ended = true; break; }
      }
      if (p.kind === 'boomerang') {
        if (!p.returning && (ended || p.hits.size)) { p.returning = true; p.hits.clear(); p.traveled = 0; p.speed *= d.boomerangReturnSpeedMultiplier; ended = false; }
        else if (p.returning) ended = !alive(a) || distance(p, a) < .7;
      }
      if (p.kind === 'pan') {
        // Out to its full reach (or the first wall), then back to Olive's hand; a wall on the way back stops it.
        if (!p.returning && ended) { p.returning = true; p.hits.clear(); p.traveled = 0; p.charged = false; p.speed = d.panReturnSpeed; ended = false; }
        else if (p.returning) {
          const caught = alive(a) && distance(p, a) < .7; ended = hitWall || !alive(a) || caught;
          // Catching the pan refills part of a shot; ammo stays whole, so the part goes into the reload bar.
          if (caught && a.ammo < d.maxAmmo) a.reload += d.reloadDuration * d.panCatchAmmo;
        }
      }
      if (p.kind === 'orangePeel') {
        if (!p.returning && ended) { p.pausedUntil = time + a.u.pauseDuration; p.speed = 0; ended = false; }
        else if (p.returning) { p.speed = a.u.speed; ended = !alive(a) || distance(p, a) < .7; }
      }
      // A shard that flew its full reach without stopping on an enemy or a wall stays on the ground.
      if (p.kind === 'glass' && ended && !hitWall && !p.hits.size && !p.parried && alive(a) && a.g?.groundRadius)
        zones.push({ key: ++serial, owner: a, kind: 'glassShard', x: p.x, z: p.z, yaw: p.yaw, radius: a.g.groundRadius, from: time + a.g.groundDelay, until: Infinity });
      if (ended) { if (!p.parried) finish(p); projectiles.splice(i, 1); }
    }
    for (const a of actors) if (a.d.orbits) updateOrbits(a, dt);
    const ivoryHits = new Map();
    for (let i = zones.length - 1; i >= 0; i--) {
      const zone = zones[i], a = zone.owner;
      if (time + 1e-9 >= zone.until) { zones.splice(i, 1); continue; }
      // Lavender's fragrance field follows her, so it ends as soon as she goes down.
      if (['fragrance', 'glassShard'].includes(zone.kind) && !alive(a)) { zones.splice(i, 1); continue; }
      if (zone.kind === 'glassShard' && time + 1e-9 < zone.from) continue;
      if (zone.kind === 'hex') { updateHexes(zone); continue; }
      if (zone.kind === 'fragrance') { zone.x = a.x; zone.z = a.z; }
      const center = zone.kind === 'lock' ? a : zone;
      for (const b of actors) if (alive(b) && !b.flight && canHit(a, b) && distance(center, b) <= zone.radius) {
        // Teammates' fields only deal their damage ticks to a split Crimson.
        if (friendlyFire(a, b) && !['perfumeSpray', 'ivory'].includes(zone.kind)) {
          const tick = zone.kind === 'lock' ? a.u.tickDamage : zone.kind === 'oil' ? (zone.burning ? a.g?.burnDamage ?? 0 : 0) : ['fragrance', 'mint'].includes(zone.kind) ? a.u.damagePerSecond : 0;
          if (tick > 0 && time + 1e-9 >= zone.next) hit(a, b, tick, false, 0, true);
          continue;
        }
        if (zone.kind === 'glassShard') {
          // One hit per second however many shards the enemy stands on.
          const steps = a.glassSteps ??= new Map();
          if (!inAir(b) && time + 1e-9 >= (steps.get(b.key) ?? 0) && hit(a, b, a.g.shardDamage, false, 0) > 0) steps.set(b.key, time + a.g.groundInterval);
          continue;
        }
        if (zone.kind === 'perfumeSpray') {
          const yaw = Math.atan2(b.z - zone.z, b.x - zone.x);
          if (Math.abs(Math.atan2(Math.sin(yaw - zone.yaw), Math.cos(yaw - zone.yaw))) > zone.halfAngle) continue;
          const length = distance(zone, b);
          let occluded = false;
          for (let step = .25; step < length; step += .25) {
            if (sightBlocked(zone.x + Math.cos(yaw) * step, zone.z + Math.sin(yaw) * step, .1)) { occluded = true; break; }
          }
          if (occluded) continue;
          const arrivalAt = zone.startedAt + length / zone.spraySpeed;
          if (time + 1e-9 < arrivalAt) continue;
          const closeInterval = a.d.sprayCloseTickInterval ?? zone.tickInterval;
          const interval = closeInterval + (zone.tickInterval - closeInterval) * clamp(length / zone.radius, 0, 1);
          const duration = a.d.sprayDuration * interval / zone.tickInterval;
          const record = zone.hits.get(b.key) ?? { count: 0, nextAt: arrivalAt, interval, until: arrivalAt + duration };
          if (a.d.sprayCloseTickInterval != null && time + 1e-9 >= record.until) continue;
          const maxHits = Math.round(a.d.sprayDuration / zone.tickInterval);
          if (record.count < maxHits && time + 1e-9 >= record.nextAt) {
            const band = a.d.sprayDamageBands?.find(entry => length <= entry.maxRange);
            const multiplier = band?.multiplier ?? (1 + (a.d.sprayDistanceDamageBonus ?? 0) * clamp(length / zone.radius, 0, 1));
            const damage = zone.damage * multiplier;
            if (hit(a, b, damage, true) > 0) {
              record.count++;
              record.nextAt = time + record.interval;
              zone.hits.set(b.key, record);
            }
          }
        }
        if (zone.kind === 'vinePrison' && !rooted(b) && !inAir(b) && pathClear(zone, b)) {
          const previousSlow = time < b.slowUntil ? b.slow : 0;
          b.slowUntil = Math.max(b.slowUntil, time + .05);
          b.slow = Math.max(previousSlow, a.u.slowPercent);
          control(b, a);
        }
        if (zone.kind === 'oil') {
          if (inAir(b)) continue;
          const previousSlow = time < b.slowUntil ? b.slow : 0;
          b.slowUntil = Math.max(b.slowUntil, time + .05); b.slow = Math.max(previousSlow, a.u.slowPercent);
          control(b, a);
          if (zone.burning && a.g && time + 1e-9 >= zone.next && hit(a, b, a.g.burnDamage, false, 0) > 0) setBurning(a, b);
        }
        if (zone.kind === 'fragrance') {
          const previousSlow = time < b.slowUntil ? b.slow : 0;
          b.slowUntil = Math.max(b.slowUntil, time + .05);
          b.slow = Math.max(previousSlow, a.u.slowPercent);
          control(b, a);
          if (time + 1e-9 >= zone.next) hit(a, b, a.u.damagePerSecond, true, a.u.rechargePerHit ?? 1, true);
        }
        if (zone.kind === 'lock' && alive(a)) {
          // Official 12.15 고장 (u.malfunction): no basic attack, ultimate or gadget, movement fixed at 50%; otherwise the old full lock.
          if (a.u.malfunction) b.malfunctionUntil = time + .05; else b.lockUntil = time + .05;
          b.slowUntil = time + .05; b.slow = .5;
          control(b, a);
          if (time + 1e-9 >= zone.next) hit(a, b, a.u.tickDamage ?? 0);
        }
        if (zone.kind === 'mint') { if (time + 1e-9 >= zone.next) { hit(a, b, a.u.damagePerSecond, true, a.u.rechargePerHit ?? 1, true); ice(b, a.u.icePerSecond, a); } if (time >= b.frozenUntil) knock(b, Math.atan2(b.z - zone.z, b.x - zone.x), (a.u.slideStrength + a.u.slideAcceleration * (time - zone.started)) * dt, a); }
        if (zone.kind === 'ivory') {
          if (time + 1e-9 >= zone.next && time + 1e-9 >= b.zoneNext) {
            if (a.d.basicUltimateChargeMultiplier == null) {
              hit(a, b, a.d.iceCreamZoneDamage ?? a.d.iceCreamDamage, true, zone.ultimate ? (a.u.rechargePerHit ?? 1) : 1, zone.ultimate);
              b.zoneNext = time + a.d.iceCreamZoneTickInterval;
              continue;
            }
            const damage = (a.d.iceCreamZoneDamage ?? a.d.iceCreamDamage) * (zone.ultimate ? a.u.damageMultiplier ?? 1 : 1);
            const award = zone.ultimate ? a.u.rechargePerHit ?? 1 : a.d.basicUltimateChargeMultiplier ?? 1;
            const previous = ivoryHits.get(b);
            if (!previous || previous.owner === a) ivoryHits.set(b, { owner: a, damage: Math.max(previous?.damage ?? 0, damage), award: Math.max(previous?.award ?? 0, award) });
          }
        }
      }
      if (time + 1e-9 >= zone.next) zone.next += zone.tickInterval ?? (zone.kind === 'ivory' ? a.d.iceCreamZoneTickInterval : 1);
    }
    for (const [target, { owner, damage, award }] of ivoryHits) {
      hit(owner, target, damage, true, award, true);
      target.zoneNext = time + owner.d.iceCreamZoneTickInterval;
    }
    for(let i=actors.length-1;i>=0;i--)if((actors[i].isWhiteBug||actors[i].isHealStation)&&!alive(actors[i])){if(actors[i].isHealStation)emit('stationDestroyed',{owner:actors[i].owner,x:actors[i].x,z:actors[i].z});actors.splice(i,1);}
  }
  const salmon = createSalmonCombat({actors, time:()=>time, key:()=>++serial, bounds:options.bounds??24, blocked, walkable:options.walkable, hit, friendlyFire, emit,
    // A hit inside the projectile loop can end a ride, so only mark the wave; the loop removes it.
    cancelRide(a){for(const p of projectiles)if(p.owner===a&&p.kind==='wave')p.cancelled=true;},
    addDevice(owner,p){return add('salmon',{...p,owner,isSalmonDevice:true,automatic:false,team:owner.team,hp:owner.u.deviceHealth,ammo:0,charge:0,u:null,d:{maxHealth:owner.u.deviceHealth,maxAmmo:0,noAutomaticReload:true,moveSpeedMultiplier:0},next:Infinity});}});
  return { actors, projectiles, zones, salmon, add, fire, cast, transform, gadget, hit, hidden, range, damageReductionFor, mitigateDamage, ultimateFieldActive, stationOf, syncStation, equipGun, syncGun, gunSpeed, orbitClovers, get time() { return time; },
    update(dt) { let remaining = Math.min(.25, Math.max(0, dt)); while (remaining > 1e-9) { const step = Math.min(1 / 60, remaining); tick(step); remaining -= step; } },
    remove(actor) {
      for(let i=actors.length-1;i>=0;i--)if((actors[i].isWhiteBug||actors[i].isHealStation)&&actors[i].owner===actor)actors.splice(i,1);
      actor.ultimatePreparing=false;actor.ultimateTelegraph=null;
      salmon.remove(actor);
      // 사라지는 액터가 걸어 둔 속박도 함께 푼다
      if (actor.analysisTarget) releaseAnalysis(actor);
      if (actor.analysisOwner) releaseAnalysis(actor.analysisOwner);
      if (actor.pull) endPull(actor);
      if (actor.pulling) endPull(actor.pulling);
      const index = actors.indexOf(actor); if (index >= 0) actors.splice(index, 1);
      for (const list of [projectiles, zones, scheduled]) for (let i = list.length - 1; i >= 0; i--) if (list[i].owner === actor) list.splice(i, 1);
    },
    clear() { salmon.clear(); actors.length = projectiles.length = zones.length = scheduled.length = 0; },
  };
}
