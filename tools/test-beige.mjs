import fs from 'node:fs';
import assert from 'node:assert/strict';
import { BEIGE, BEIGE_MODEL } from '../src/config/beige.js';
import { CREAM } from '../src/config/cream.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
const defs = { ...season9CycleConfig(), beige: structuredClone(BEIGE), cream: structuredClone(CREAM) }, U = BEIGE.ultimate, G = BEIGE.gadget;
const make = (options = {}) => {
  const events = [], world = createBeta6Combat(defs, { seed: 7, gadgets: true, ...options, onEvent: e => events.push(e) });
  const still = (id, data) => world.add(id, { automatic: false, next: 0, ...data });
  const run = (seconds, each) => { for (let i = 0; i < Math.round(seconds * 60); i++) { world.update(1 / 60); each?.(); } };
  return { world, events, still, run, at: (x, z = 0) => ({ x, z, vx: 0, vz: 0, hp: 1 }) };
};
const wall = (from, to) => ({ blocked: (x, z, r = .1) => x > from - r && x < to + r });
{ // 바늘: the first enemy only, 10 tiles, one charge, no walls.
  const { world, still, run, at } = make(), a = still('beige', { team: 'a' }), near = still('crimson', { team: 'b', x: 6 }), far = still('crimson', { team: 'b', x: 8 }), hp = near.hp;
  assert(world.fire(a, at(6), 0)); run(1); assert.deepEqual([hp - near.hp, hp - far.hp], [BEIGE.needleDamage, 0]); assert.equal(a.charge, 1); assert.equal(a.ammo, 2);
  near.x = 12; far.x = 12; a.next = 0; world.fire(a, at(6), 0); run(1); assert.equal(hp - near.hp, BEIGE.needleDamage, 'out of range');
  const w = make(wall(3, 4)), b = w.still('beige', { team: 'a' }), foe = w.still('crimson', { team: 'b', x: 6 }); w.world.fire(b, at(6), 0); w.run(1); assert.equal(foe.hp, hp);
}
{ // 실타래: damage, pulled at 14 tiles/s to 1.5 tiles in front, 0.3 s stun; neither side attacks meanwhile, Beige may walk.
  const { world, events, still, run, at } = make(), a = still('beige', { team: 'a', charge: U.chargeRequired - 1 }), foe = still('crimson', { team: 'b', x: 10 }), back = still('crimson', { team: 'b', x: 11.5 }), hp = foe.hp;
  assert(!world.cast(a, foe)); a.charge = U.chargeRequired; assert.equal(U.chargeRequired, 3); assert(world.cast(a, foe, { angle: 0, point: at(10) })); assert.equal(a.charge, 0);
  while (!foe.pull) run(1 / 60); const t = world.time;
  assert.equal(hp - foe.hp, U.damage); assert.equal(back.hp, hp); assert.equal(a.charge, 0, 'no self charge');
  run(.2); assert(!world.fire(a, at(5), 0)); assert(!world.gadget(a)); assert(!world.fire(foe, a)); a.z = 1;
  while (foe.pull) run(1 / 60);
  assert(Math.abs(world.time - t - 8.6 / 14) < .08); assert(Math.abs(Math.hypot(foe.x - a.x, foe.z - a.z) - U.pullDistance) < .02);
  assert(world.fire(a, foe)); run(.2); assert(!world.fire(foe, a)); run(.15); assert(world.fire(foe, a), 'free after the stun');
  assert.deepEqual(events.filter(e => e.type.startsWith('pull')).map(e => [e.type, e.arrived]), [['pull', undefined], ['pullEnd', true]]);
}
{ // It stops in front of a wall, and lets go at once when Beige falls.
  const solid = { on: false }, { world, still, run } = make({ blocked: (x, z, r = .1) => solid.on && x > 4 - r && x < 5 + r });
  const a = still('beige', { team: 'a', charge: 5 }), foe = still('crimson', { team: 'b', x: 10 }); world.cast(a, foe); while (!foe.pull) run(1 / 60); solid.on = true; while (foe.pull) run(1 / 60);
  assert(foe.x > 5.5 && foe.x < 6); assert(foe.lockUntil > world.time);
  const w = make(), b = w.still('beige', { team: 'a', charge: 5 }), c = w.still('crimson', { team: 'b', x: 10 }); w.world.cast(b, c); while (!c.pull) w.run(1 / 60); w.run(.1); b.hp = 0; w.run(1 / 60);
  assert(!c.pull && c.lockUntil <= w.world.time && c.stunUntil <= w.world.time);
}
{ // Invulnerable enemies, bosses and machines are not pulled; a longer stun they already have stays.
  const { world, still, run } = make(), a = still('beige', { team: 'a', charge: 5 }), foe = still('crimson', { team: 'b', x: 6, invulnerableUntil: 9 }); world.cast(a, foe); run(1); assert(!foe.pull && !a.pulling); assert.equal(foe.x, 6);
  const w = make(), b = w.still('beige', { team: 'a', charge: 5 }), boss = w.still('crimson', { team: 'b', x: 6 }); boss.d = { ...boss.d, boss: true }; const hp = boss.hp; w.world.cast(b, boss); w.run(1); assert.equal(hp - boss.hp, U.damage); assert.equal(boss.x, 6);
  const v = make(), c = v.still('beige', { team: 'a', charge: 5 }), held = v.still('crimson', { team: 'b', x: 6, lockUntil: 3 }); v.world.cast(c, held); v.run(1.5); assert.equal(held.lockUntil, 3);
}
{ // 찌르기: 0.1 s later, one enemy, 3,000 and 0.4 s stun, free; 30% of the ultimate on use.
  const { world, still, run } = make(), a = still('beige', { team: 'a', ammo: 0 }), foe = still('crimson', { team: 'b', x: 2 }), second = still('crimson', { team: 'b', x: 2.4 }), hp = foe.hp;
  assert(world.gadget(a, { angle: 0 })); run(.05); assert.equal(foe.hp, hp); run(.1); assert.deepEqual([hp - foe.hp, hp - second.hp], [G.damage, 0]); assert(Math.abs(a.charge - U.chargeRequired * .3) < 1e-9, '30% on use');
  assert(!world.fire(foe, a)); run(.4); assert(world.fire(foe, a)); assert(!world.gadget(a, { angle: 0 })); run(G.cooldown); assert(world.gadget(a, { angle: 0 }));
}
{ // Bots use all three.
  const events = [], world = createBeta6Combat(defs, { seed: 3, gadgets: true, onEvent: e => events.push(e) });
  world.add('beige', { team: 'a', x: -4, hp: 90000 }); world.add('crimson', { team: 'b', x: 4, hp: 90000 }); for (let i = 0; i < 2400; i++) world.update(1 / 60);
  for (const type of ['pull', 'gadgetStab', 'attack']) assert(events.some(e => e.type === type && e.owner.id === 'beige'), type);
  assert(events.some(e => e.type === 'pullEnd' && e.arrived));
}
console.log('Beige passed');
{ // Catching a surfing Azure drops every wave of the ride at once without skipping or losing the other shots in flight.
  const { world, still, run } = make(), a = still('beige', { team: 'a', charge: U.chargeRequired }), foe = still('azure', { team: 'b', x: 5 }), list = world.projectiles;
  assert(world.fire(foe, { x: -9, z: 0, vx: 0, vz: 0, hp: 1 }, Math.PI)); run(1 / 60); let wave = list.find(p => p.kind === 'wave'); for (let i = 0; !wave && i < 60; i++) { run(1 / 60); wave = list.find(p => p.kind === 'wave'); } assert(wave);
  world.cast(a, foe, { angle: 0 }); while (!list.some(p => p.kind === 'yarn')) run(1 / 60);
  foe.wave = true; list.unshift({ ...wave, key: 'w2', hits: new Set() }, { ...wave, key: 'w3', hits: new Set() });
  for (let i = 0; i < 60 && !a.pulling; i++) { foe.wave = true; run(1 / 60); }
  assert(a.pulling); run(.1); assert(!list.some(p => p.kind === 'wave'));
}
console.log('Beige against waves passed');
{ // 전용 모델: 세 품질의 파일이 모두 있고 전용 동작이 들어 있다. 키는 장식을 뺀 몸(geometry_0)으로 잰다.
  for (const dir of ['3d', '3d-opt', '3d-lite']) {
    const b = fs.readFileSync(new URL(`../assets/${dir}/${BEIGE_MODEL}`, import.meta.url)), json = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), names = json.animations.map(a => a.name);
    for (const clip of ['Idle', 'Walk', 'WalkStart', 'WalkStop', 'Attack', 'Ultimate', 'Gadget']) assert(names.includes(clip), `${dir} ${clip}`);
    assert(json.nodes.some(n => n.name === 'geometry_0' && n.mesh != null), dir);
  }
}
console.log('Beige model passed');
