import fs from 'node:fs';
import assert from 'node:assert/strict';
import { TAN, TAN_GUNS } from '../src/config/tan.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
import { attackGuide } from '../src/config/aim-guides.js';
const defs = season9CycleConfig(), [PISTOL, SMG, SHOTGUN, RIFLE, MINIGUN] = TAN_GUNS;
const make = (options = {}) => {
  const events = [], world = createBeta6Combat(defs, { seed: 7, gadgets: true, onEvent: e => events.push(e), ...options });
  const still = (id, data) => world.add(id, { automatic: false, next: 0, ...data });
  const run = seconds => { for (let i = 0; i < Math.round(seconds * 60); i++) world.update(1 / 60); };
  return { world, events, still, run };
};
{ // Pistol: one bullet, one charge, 20% faster for 1.5 s after a hit. Two hits fill the ultimate, which moves one gun up.
  const { world, events, still, run } = make(), a = still('tan', { team: 'a' }), foe = still('crimson', { team: 'b', x: 5 }), hp = foe.hp;
  assert.equal(a.ammo, 3); assert(world.fire(a, foe, 0)); run(.3);
  assert.equal(hp - foe.hp, PISTOL.damage); assert.equal(a.charge, 1); assert.equal(+world.gunSpeed(a).toFixed(2), 1.2); run(1.6); assert.equal(world.gunSpeed(a), 1);
  for (const [i, gun] of TAN_GUNS.slice(1).entries()) {
    a.charge = TAN.ultimate.chargeRequired; a.lockUntil = 0; assert(world.cast(a, foe)); run(.2);
    assert.equal(a.gunStage, i + 1); assert.equal(a.d.gunName, gun.name); assert.equal(a.ammo, gun.maxAmmo); assert.equal(a.charge, 0); assert.equal(a.d.maxHealth, TAN.maxHealth);
  }
  assert.equal(events.filter(e => e.type === 'gunChange').length, 4);
  // Back down one step: nothing of the minigun stays on the rifle.
  world.equipGun(a, a.gunStage - 1); assert.equal(a.d.gunName, RIFLE.name); assert.equal(a.d.stream, undefined); assert.equal(a.d.reloadDelay, undefined);
}
{ // SMG, shotgun and rifle: every bullet hurts, one trigger pull charges once, the shotgun pushes 1.5 tiles.
  for (const [stage, gun] of [[1, SMG], [2, SHOTGUN], [3, RIFLE]]) {
    const { world, still, run } = make(), a = still('tan', { team: 'a', gunStage: stage }), foe = still('crimson', { team: 'b', x: 2 }), hp = foe.hp;
    world.fire(a, foe, 0); run(.8);
    assert.equal(hp - foe.hp, gun.damage * gun.count, gun.name); assert.equal(a.charge, 1, gun.name);
    assert(Math.abs(foe.x - (stage === 2 ? 2 + gun.pushDistance : 2)) < .05, gun.name + ' push');
  }
}
{ // The rifle passes one enemy and stops in the second.
  const { world, still, run } = make(), a = still('tan', { team: 'a', gunStage: 3 }), foes = [4, 6, 8].map(x => still('crimson', { team: 'b', x })), hp = foes[0].hp;
  world.fire(a, foes[0], 0); run(1);
  assert.deepEqual(foes.map(f => hp - f.hp), [RIFLE.damage * 4, RIFLE.damage * 4, 0]); assert.equal(a.charge, 1);
}
{ // Minigun: 600 + 1% of max health a bullet, 12 hits = one charge, half of a guard ignored, 48 bullets, refill after a pause.
  const { world, still, run } = make(), a = still('tan', { team: 'a', gunStage: 4 }), foe = still('crimson', { team: 'b', x: 4 }), hp = foe.hp;
  assert.equal(a.ammo, 48); world.fire(a, foe, 0); assert.equal(+world.gunSpeed(a).toFixed(2), .8); run(.3);
  assert.equal(Math.round(hp - foe.hp), 600 + foe.d.maxHealth * .01); assert.equal(+a.charge.toFixed(4), +(1 / 12).toFixed(4)); assert.equal(world.gunSpeed(a), 1);
  assert.equal(Math.round(world.mitigateDamage({ ...foe, id: 'maroon' }, 100, .5)), 100);
  a.ammo = 0; a.reload = 0; a.next = world.time; run(.45); assert.equal(a.ammo, 0); run(3.1); assert.equal(a.ammo, 48);
  let shots = 0; for (let i = 0; i < 60 * 6; i++) { if (world.fire(a, { x: 0, z: 9, vx: 0, vz: 0, hp: 1 }, Math.PI / 2)) shots++; world.update(1 / 60); if (a.ammo < 1) break; }
  assert.equal(shots, 48);
  // Overdrive: no slow and the gauge holds for 5 s.
  a.ammo = 10; a.charge = 3; a.lockUntil = 0; assert(world.cast(a, foe)); run(.1); assert.equal(a.gunStage, 4);
  for (let i = 0; i < 60; i++) { world.fire(a, foe, 0); world.update(1 / 60); } assert.equal(a.ammo, 48); assert.equal(world.gunSpeed(a), 1);
}
{ // 시험 사격: for 3 s he holds the gun one step up. Free shots that charge the ultimate, and the gun's own perk.
  const { world, still, run } = make(), a = still('tan', { team: 'a', gunStage: 1 }), foe = still('crimson', { team: 'b', x: 2 }), hp = foe.hp = 60000;
  assert(world.gadget(a)); assert.equal(a.d.gunName, '산탄총'); assert.equal(a.d.maxAmmo, SMG.maxAmmo); assert(world.fire(a, foe, 0)); run(.6);
  assert.equal(hp - foe.hp, SHOTGUN.damage * 5); assert.equal(a.gunStage, 1); assert.equal(a.charge, 1); assert.equal(a.ammo, SMG.maxAmmo); assert(Math.abs(foe.x - 3.5) < .05);
  run(.15); assert(world.fire(a, foe, 0)); run(2.2); assert.equal(a.d.gunName, '산탄총'); run(.1); assert.equal(a.d.gunName, '기관단총'); assert.equal(a.empoweredAttack, null);
  assert.equal(a.d.pushHits, undefined); assert.equal(a.d.spread, undefined); assert.equal(a.gadgetReadyAt, 14); assert.equal(a.charge, 2);
}
{ // It works with an empty magazine; holding the SMG reloads the pistol at the SMG's speed.
  const { world, still, run } = make(), a = still('tan', { team: 'a', ammo: 0 }), foe = still('crimson', { team: 'b', x: 5 });
  assert(!world.fire(a, foe, 0)); assert(world.gadget(a)); assert(world.fire(a, foe, 0)); assert.equal(a.ammo, 0);
  run(SMG.attackCooldown + SMG.reloadDuration + .05); assert.equal(a.ammo, 1); run(2.5); assert.equal(a.d.reloadDuration, PISTOL.reloadDuration);
}
{ // His own magazine keeps reloading while he fires the borrowed gun.
  const { world, still, run } = make(), a = still('tan', { team: 'a', ammo: 0 }), foe = still('crimson', { team: 'b', x: 5 }); foe.hp = 90000;
  world.gadget(a); for (let i = 0; i < 170; i++) { world.fire(a, foe, 0); world.update(1 / 60); } assert.equal(a.ammo, PISTOL.maxAmmo);
}
{ // Rifle in hand: the minigun fires while held, with its max-health share; his rifle magazine stays.
  const { world, still, run } = make(), a = still('tan', { team: 'a', gunStage: 3 }), foe = still('crimson', { team: 'b', x: 4 }), hp = foe.hp = 90000;
  world.gadget(a); assert(a.d.stream); let shots = 0; for (let i = 0; i < 179; i++) { if (world.fire(a, foe, 0)) shots++; world.update(1 / 60); }
  assert(shots >= 35 && shots <= 37, String(shots)); run(.5); assert.equal(Math.round(hp - foe.hp), Math.round(shots * (600 + foe.d.maxHealth * .01))); assert.equal(a.charge, 2); assert.equal(a.ammo, RIFLE.maxAmmo); assert.equal(a.d.stream, undefined);
}
{ // Minigun in hand: +40% damage for 3 s, free; afterwards it is an ordinary minigun again.
  const { world, still, run } = make(), a = still('tan', { team: 'a', gunStage: 4 }), foe = still('crimson', { team: 'b', x: 4 }), hp = foe.hp = 90000;
  world.gadget(a); world.fire(a, foe, 0); run(.4); assert.equal(Math.round(hp - foe.hp), Math.round(600 * 1.4 + foe.d.maxHealth * .01)); assert.equal(a.ammo, 48); assert(a.charge > 0);
  run(2.7); const left = foe.hp; assert(world.fire(a, foe, 0)); assert.equal(a.ammo, 47); run(.4); assert.equal(Math.round(left - foe.hp), 600 + foe.d.maxHealth * .01);
}
{ // Changing guns during it keeps the trial, now one step above the new gun.
  const { world, still, run } = make(), a = still('tan', { team: 'a' }), foe = still('crimson', { team: 'b', x: 5 });
  world.gadget(a); a.charge = 2; assert(world.cast(a, foe)); run(1); assert.equal(a.gunStage, 1); assert.equal(a.d.gunName, '산탄총'); assert.equal(a.ammo, SMG.maxAmmo); run(2.1); assert.equal(a.d.gunName, '기관단총');
}
{ // Ranked guest: the copy takes the host's gun, keeps one just changed here for a second, and is left alone once fallen.
  const { viewSnapshot } = await import('../src/official/ranked-net.js');
  assert.deepEqual(viewSnapshot({ t: 0, f: [], gn: [[3, 2]] }, true).guns, [{ seat: 3, stage: 2 }]);
  const { world, still, run } = make(), a = still('tan', { team: 'a' }), foe = still('crimson', { team: 'b', x: 5 });
  world.syncGun(a, 3); assert.equal(a.d.gunName, RIFLE.name); assert.equal(a.ammo, RIFLE.maxAmmo); a.ammo = 1; world.syncGun(a, 3); assert.equal(a.ammo, 1, 'same gun: ammo untouched');
  a.charge = 2; assert(world.cast(a, foe)); run(.1); assert.equal(a.gunStage, 4); world.syncGun(a, 3); assert.equal(a.gunStage, 4, 'kept right after the ultimate');
  run(1.1); world.syncGun(a, 3); assert.equal(a.gunStage, 3); a.hp = 0; world.syncGun(a, 0); assert.equal(a.gunStage, 3);
}
assert.equal(attackGuide('tan', { ...TAN, ...SHOTGUN })[0].type, 'fan'); assert.equal(attackGuide('tan', TAN)[0].range, PISTOL.attackRange);
{ // Each gun has a model with a grip and a muzzle, light enough to need no copy in assets/3d-lite; the minigun has a rotor.
  const source = fs.readFileSync(new URL('../src/visuals/tan-guns.js', import.meta.url), 'utf8');
  const names = source.match(/TAN_GUN_MODELS = \[(.*?)\]/)[1].match(/[a-z-]+/g); assert.equal(names.length, TAN.guns.length);
  for (const name of names) {
    const file = fs.readFileSync(new URL(`../assets/3d/tan/weapons/${name}.glb`, import.meta.url)), nodes = JSON.parse(file.subarray(20, 20 + file.readUInt32LE(12))).nodes.map(node => node.name);
    for (const part of ['Grip', 'Muzzle', ...(name === 'minigun' ? ['Rotor'] : [])]) assert(nodes.includes(part), name + ' ' + part);
    assert(file.length < 200_000, name);
  }
}
{ // The practice arena draws his bullets itself: they must be updated there and cleared with it.
  const page = fs.readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8');
  const body = name => page.slice(page.indexOf('function ' + name + '('), page.indexOf('\n}', page.indexOf('function ' + name + '(')));
  assert(body('updateEnginePractice').includes('tanPracticeVisuals.update(world)')); assert(body('clearEnginePractice').includes('tanPracticeVisuals.clear()'));
}
console.log('PASS Tan: five guns, gun change, minigun gauge and overdrive, 시험 사격, aim guide');
