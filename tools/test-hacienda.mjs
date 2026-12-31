import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SEASON_SKIN_MODELS } from '../src/config/season-skin-models.js';
import { HACIENDA, HACIENDA_MODEL, hexCells, insideHex } from '../src/config/hacienda.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
const defs = season9CycleConfig(), { hexDamage: DAMAGE, hexRadius: R } = HACIENDA;
const make = () => {
  const events = [], world = createBeta6Combat(defs, { seed: 7, gadgets: true, onEvent: e => events.push(e) });
  const still = (id, data) => world.add(id, { automatic: false, next: 0, ...data });
  const run = seconds => { for (let i = 0; i < Math.round(seconds * 60); i++) world.update(1 / 60); };
  const at = (x, z = 0) => ({ x, z, vx: 0, vz: 0, hp: 1 });
  return { world, events, still, run, at };
};
{ // Shape: corners at 2.25 tiles, flat sides at 1.95; five cells touch without overlapping and cover the aimed point.
  const flat = R * Math.sqrt(3) / 2, cell = { x: 0, z: 0 };
  assert(insideHex(cell, 0, R, { x: R - .01, z: 0 })); assert(!insideHex(cell, 0, R, { x: R + .01, z: 0 }));
  assert(insideHex(cell, 0, R, { x: 0, z: flat - .01 })); assert(!insideHex(cell, 0, R, { x: 0, z: flat + .01 }));
  const cells = hexCells({ x: 0, z: 0 }, .3, R, 5); let covered = 0, twice = 0;
  const touch = (a, b) => Math.abs(Math.hypot(a.x - b.x, a.z - b.z) - 2 * flat) < 1e-9; let pairs = 0; for (const a of cells) for (const b of cells) if (a !== b && touch(a, b)) pairs++;
  assert.equal(cells.length, 5); assert.equal(pairs, 14); assert(cells.some(c => insideHex(c, .3, R, { x: 0, z: 0 }))); assert(cells.reduce((s, c) => s + Math.hypot(c.x, c.z), 0) > 0 && Math.abs(cells.reduce((s, c) => s + c.x, 0)) < 1e-9);
  for (let x = -8; x <= 8; x += .05) for (let z = -8; z <= 8; z += .05) { const n = cells.filter(c => insideHex(c, .3, R, { x, z })).length; if (n) covered++; if (n > 1) twice++; }
  assert(Math.abs(covered * .0025 - 5 * 1.5 * Math.sqrt(3) * R * R) < .5); assert(twice < 60);
}
{ // One hexagon: nothing for 0.2 s, then 2,100 once to everyone inside, one charge; walking out in time avoids it.
  const { world, events, still, run, at } = make(), a = still('hacienda', { team: 'a' });
  const near = still('crimson', { team: 'b', x: 5 }), second = still('crimson', { team: 'b', x: 5.5, z: .5 }), outside = still('crimson', { team: 'b', x: 7.6 }), leaver = still('crimson', { team: 'b', x: 4.5 });
  const friend = still('red', { team: 'a', x: 5 }), hp = near.hp, friendHp = friend.hp;
  assert(world.fire(a, at(5), 0)); assert.equal(a.ammo, 2); run(.15); assert.equal(near.hp, hp); leaver.z = 4; run(.2);
  assert.deepEqual([near, second, outside, leaver].map(b => hp - b.hp), [DAMAGE, DAMAGE, 0, 0]); assert.equal(friend.hp, friendHp); assert.equal(a.charge, 1);
  assert.equal(events.filter(e => e.type === 'hexBurst').length, 1); run(1); assert.equal(hp - near.hp, DAMAGE); assert.equal(world.zones.length, 0);
}
{ // Range 8.5: a farther aim lands at 8.5 tiles. The hexagon bursts even when its owner falls first.
  const { world, still, run, at } = make(), a = still('hacienda', { team: 'a' }), foe = still('crimson', { team: 'b', x: 9 }), hp = foe.hp;
  world.fire(a, at(12), 0); assert(Math.abs(world.zones[0].x - 8.5) < 1e-9); a.hp = 0; run(.6); assert.equal(hp - foe.hp, DAMAGE);
}
{ // 영역 확장: five hits, five cells for 6 s, one hit per enemy; it cannot be cast again while it lasts.
  const { world, still, run, at } = make(), a = still('hacienda', { team: 'a', charge: 4 }), foe = still('crimson', { team: 'b', x: 5 }), side = still('crimson', { team: 'b', x: 7 }), hp = foe.hp;
  assert(!world.cast(a, foe)); a.charge = 5; assert(world.cast(a, foe)); assert.equal(a.charge, 0);
  world.fire(a, at(5), 0); assert.equal(world.zones[0].cells.length, 5); run(.6);
  assert.deepEqual([hp - foe.hp, hp - side.hp], [DAMAGE, DAMAGE]); assert.equal(a.charge, 1);
  a.charge = 5; assert(!world.cast(a, foe)); run(5.5); world.fire(a, at(5), 0); assert.equal(world.zones[0].cells.length, 1); assert(world.cast(a, foe));
}
{ // 농장 울타리: free, charges as usual, stays 3 s after the burst, slows 40% once however many fences overlap, nobody on the own team.
  const { world, still, run, at } = make(), a = still('hacienda', { team: 'a', ammo: 0 }), b = still('hacienda', { team: 'a', z: 1 }), foe = still('crimson', { team: 'b', x: 5 }), friend = still('red', { team: 'a', x: 5 }), hp = foe.hp;
  assert(!world.fire(a, at(5), 0)); assert(world.gadget(a)); assert(world.gadget(b)); assert(world.fire(a, at(5), 0)); assert(world.fire(b, at(5), 0)); assert.equal(a.ammo, 0);
  run(.15); assert(world.time >= foe.slowUntil); run(.35);
  assert.equal(foe.slow, .4); assert(world.time < foe.slowUntil); assert(world.time >= friend.slowUntil); assert.equal(hp - foe.hp, DAMAGE * 2); assert.equal(a.charge, 3);
  run(2.6); assert(world.time < foe.slowUntil); assert.equal(hp - foe.hp, DAMAGE * 2); run(.4); assert(world.time >= foe.slowUntil); assert.equal(world.zones.length, 0);
}
{ // 농장 울타리 fills 40% of the gauge at once, never past full, and lays two touching cells around the aimed point; the next attack is one cell again.
  const { world, still, run, at } = make(), a = still('hacienda', { team: 'a', charge: 4 }), low = still('hacienda', { team: 'a', z: 20 });
  world.gadget(a); world.gadget(low); assert.deepEqual([a.charge, low.charge], [5, 2]); world.fire(a, at(5), 0); const [p, q] = world.zones[0].cells;
  assert.equal(world.zones[0].cells.length, 2); assert(Math.abs(Math.hypot(p.x - q.x, p.z - q.z) - R * Math.sqrt(3)) < 1e-9); assert(Math.abs(p.x - 5) < 1e-9 && Math.abs(p.z + q.z) < 1e-9);
  assert(insideHex(p, 0, R, { x: 5, z: 0 }) && insideHex(q, 0, R, { x: 5, z: 0 })); run(1); world.fire(a, at(5), 0); assert.equal(world.zones.at(-1).cells.length, 1);
}
{ // Fence and ultimate together: all five cells stay.
  const { world, still, run, at } = make(), a = still('hacienda', { team: 'a', charge: 5 }), foe = still('crimson', { team: 'b', x: 7 });
  world.cast(a, foe); world.gadget(a); world.fire(a, at(5), 0); run(2.5); assert.equal(world.zones[0].cells.length, 5); assert(world.time < foe.slowUntil);
}
{ // Ranked: the attack event names the landing point, and replaying that point and angle in a turned field lays the turned hexagon.
  const { viewAction } = await import('../src/official/ranked-net.js');
  const { world, events, still } = make(), a = still('hacienda', { team: 'a', x: 2, z: 1 }), foe = { x: 6, z: 3, vx: 2, vz: -1, hp: 1 };
  assert(world.fire(a, foe)); const event = events.find(e => e.type === 'attack'), zone = world.zones[0];
  assert.deepEqual(event.point, { x: zone.x, z: zone.z }); assert(Math.hypot(zone.x - a.x, zone.z - a.z) < 6, 'nearer than full range');
  const copy = make(), b = copy.still('hacienda', { team: 'a', x: -2, z: -1 }), action = viewAction({ kind: 'fire', angle: a.angle, point: event.point }, true);
  assert(copy.world.fire(b, { ...action.point, vx: 0, vz: 0, hp: 1 }, action.angle));
  assert(Math.hypot(copy.world.zones[0].x + zone.x, copy.world.zones[0].z + zone.z) < 1e-6);
}
{ // Bots use all three.
  const events = [], world = createBeta6Combat(defs, { seed: 3, gadgets: true, onEvent: e => events.push(e) });
  world.add('hacienda', { team: 'a', x: -4, hp: 80000 }); world.add('gold', { team: 'b', x: 4, hp: 80000 }); for (let i = 0; i < 1800; i++) world.update(1 / 60);
  for (const type of ['hexBurst', 'hexExpand', 'gadget']) assert(events.some(e => e.type === type), type);
}
{ // 전용 모델과 목장 주인 스킨: 세 품질의 파일이 모두 있고, 전용 동작이 들어 있으며, 스킨은 하시엔다의 것이다.
  const skin = SEASON_SKIN_MODELS.official1_hacienda_ranch_owner; assert.equal(skin.character, 'hacienda');
  for (const file of [HACIENDA_MODEL, `${skin.folder}/${skin.file}`]) for (const dir of ['3d', '3d-opt', '3d-lite']) {
    const b = fs.readFileSync(new URL(`../assets/${dir}/${file}`, import.meta.url)), names = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))).animations.map(a => a.name);
    for (const clip of ['Idle', 'Walk', 'WalkStart', 'WalkStop', 'Attack', 'Ultimate']) assert(names.includes(clip), `${dir}/${file} ${clip}`);
  }
}
console.log('PASS Hacienda: hexagon shape, delay, one hit and one charge, 영역 확장, 농장 울타리, bots');
