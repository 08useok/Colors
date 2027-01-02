import fs from 'node:fs';
import assert from 'node:assert/strict';
import { BEIGE } from '../src/config/beige.js';
import { CREAM, CREAM_MODEL } from '../src/config/cream.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
const defs = { ...season9CycleConfig(), beige: structuredClone(BEIGE), cream: structuredClone(CREAM) }, U = CREAM.ultimate, G = CREAM.gadget;
const make = (options = {}) => {
  const events = [], world = createBeta6Combat(defs, { seed: 7, gadgets: true, ...options, onEvent: e => events.push(e) });
  const still = (id, data) => world.add(id, { automatic: false, next: 0, ...data });
  const run = (seconds, each) => { for (let i = 0; i < Math.round(seconds * 60); i++) { world.update(1 / 60); each?.(); } };
  return { world, events, still, run, at: (x, z = 0) => ({ x, z, vx: 0, vz: 0, hp: 1 }) };
};
{ // 크림 병: over a wall, everyone within 2.25 tiles once, one charge per bottle, at most 9 tiles.
  const { world, events, still, run, at } = make({ blocked: (x, z, r = .1) => x > 2 - r && x < 3 + r }), a = still('cream', { team: 'a' });
  const one = still('crimson', { team: 'b', x: 5 }), two = still('crimson', { team: 'b', x: 6, z: 1 }), out = still('crimson', { team: 'b', x: 5, z: 2.4 }), hp = one.hp;
  assert(world.fire(a, at(5), 0)); run(.2); assert.equal(one.hp, hp); run(.3);
  assert.deepEqual([one, two, out].map(b => hp - b.hp), [CREAM.creamDamage, CREAM.creamDamage, 0]); assert.equal(a.charge, 1); assert.equal(a.ammo, 2);
  run(1); world.fire(a, at(20), 0); run(1); assert(Math.abs(events.filter(e => e.type === 'bottleImpact').at(-1).x - 9) < 1e-6);
}
{ // 깨진 유리병: up to 2 of 8 shards per enemy, 3,800 in all, no extra charge, one bottle only.
  const { world, still, run, at } = make(), a = still('cream', { team: 'a' }), foe = still('crimson', { team: 'b', x: 5 }), side = still('crimson', { team: 'b', x: 7.3 }), far = still('crimson', { team: 'b', x: 5, z: 4 }), hp = foe.hp;
  assert(world.gadget(a)); world.fire(a, at(5), 0); run(1);
  assert.equal(hp - foe.hp, CREAM.creamDamage + G.shardDamage * 2); assert(hp - side.hp >= G.shardDamage && hp - side.hp <= G.shardDamage * 2); assert.equal(far.hp, hp); assert.equal(a.charge, 1);
  world.fire(a, at(5), 0); run(1); assert.equal(hp - foe.hp, CREAM.creamDamage * 2 + G.shardDamage * 2);
}
{ // 바닥에 남는 조각: only shards that reached their full 2.5 tiles stay, hurt once a second, and go on the next gadget or with Cream.
  const { world, still, run, at } = make({ blocked: (x, z, r = .1) => x > 6 - r && x < 6.5 + r }), a = still('cream', { team: 'a' }), glass = () => world.zones.filter(z => z.kind === 'glassShard');
  assert(world.gadget(a)); world.fire(a, at(5), 0); run(1); const n = glass().length; assert(n >= 4 && n < 8, `${n} shards, the wall stops the rest`); assert(glass().every(z => Math.abs(Math.hypot(z.x - 5, z.z) - G.shardRange) < 1e-6));
  assert(world.cast && !world.ultimateFieldActive(a)); const spot = glass().find(z => z.z > 2.4), foe = still('crimson', { team: 'b', x: spot.x, z: spot.z }), hp = foe.hp, charge = a.charge;
  run(3.4); assert.equal(hp - foe.hp, G.shardDamage * 4); assert.equal(a.charge, charge); assert.equal(glass().length, n);
  run(12); assert.equal(glass().length, n); foe.hp = hp; assert(world.gadget(a)); assert.equal(glass().length, 0); run(2); assert.equal(foe.hp, hp);
  a.ammo = 3; world.fire(a, at(5), 0); run(1); assert(glass().length); a.hp = 0; run(.1); assert.equal(glass().length, 0);
}
{ // 도망치기: 0.1 s, then 8 tiles in 1 s over walls, turning on the way, untouched by new hits, no attack or gadget, ready on landing.
  const { world, still, run, at } = make({ blocked: (x, z, r = .1) => x > 2 - r && x < 3 + r }), a = still('cream', { team: 'a', charge: 4 }), foe = still('red', { team: 'b', x: -1 });
  assert(!world.cast(a, foe, { angle: 0 })); a.charge = 5; assert(world.cast(a, foe, { angle: 0 })); assert.equal(a.charge, 0); run(.05); assert(!a.flight); run(.1); assert(a.flight);
  const hp = a.hp; assert.equal(world.hit(foe, a, 3000), 0); assert(!world.fire(a, at(9))); assert(!world.gadget(a)); assert(!world.cast(a, foe));
  run(.45); assert(a.x > 3); a.flight.yaw = Math.PI / 2; while (a.flight) run(1 / 60);
  assert(Math.abs(a.x - 4) < .5 && Math.abs(a.z - 4) < .5); assert.equal(a.hp, hp); assert(!a.airborne); assert(world.fire(a, at(9))); assert(world.hit(foe, a, 500) > 0);
}
{ // Landing inside a wall moves to the nearest open floor; the map edge holds; bound or stunned fighters stay down.
  const blocked = (x, z, r = .1) => x > 6 - r && x < 9 + r && Math.abs(z) < 5 + r;
  const { world, still, run } = make({ blocked }), a = still('cream', { charge: 5 }), foe = still('red', { x: -5 }); world.cast(a, foe, { angle: 0 }); run(1.2); assert(!blocked(a.x, a.z, .55) && Math.abs(a.x - 8) < 2.5);
  const edge = make({ bounds: 10 }), b = edge.still('cream', { charge: 5, x: 8 }), f = edge.still('red', { x: -5 }); edge.world.cast(b, f, { angle: 0 }); edge.run(1.2); assert.equal(b.x, 10);
  for (const state of ['rootUntil', 'lockUntil', 'frozenUntil']) { const w = make(), c = w.still('cream', { charge: 5, [state]: 5 }); assert(!w.world.cast(c, w.still('red', { x: 3 }), { angle: 0 }), state); assert.equal(c.charge, 5); }
}
{ // Poison already running keeps ticking in the air. Beige cannot catch a flying Cream.
  const { world, still, run } = make(), a = still('cream', { charge: 5 }), foe = still('purple', { x: -5 }), hp = a.hp; Object.assign(a, { poisonOwner: foe, poisonUntil: 3, poisonNext: .5 }); world.cast(a, foe, { angle: 0 }); run(1); assert(a.flight); assert(a.hp < hp);
  const w = make(), c = w.still('cream', { charge: 5, x: 6 }), beige = w.still('beige', { charge: 5 }); w.world.cast(c, beige, { angle: 0 }); w.run(.15); w.world.cast(beige, c, { angle: 0 }); w.run(.8); assert(!c.pull && !beige.pulling);
}
{ // Bots use all three and always land on the field.
  const events = [], world = createBeta6Combat(defs, { seed: 3, gadgets: true, bounds: 20, onEvent: e => events.push(e) });
  const a = world.add('cream', { team: 'a', x: -3, hp: 90000 }); world.add('crimson', { team: 'b', x: 3, hp: 90000 }); for (let i = 0; i < 3600; i++) { world.update(1 / 60); assert(Math.abs(a.x) <= 20 && Math.abs(a.z) <= 20); }
  for (const type of ['flight', 'flightEnd', 'gadget', 'bottleImpact']) assert(events.some(e => e.type === type && e.owner.id === 'cream'), type);
}
{ // Ranked: the attack event names the landing point (a moving target is led), and replaying that point and angle lands the same bottle.
  const { viewAction } = await import('../src/official/ranked-net.js');
  const one = make(), a = one.still('cream', { team: 'a', x: 2, z: 1 }); assert(one.world.fire(a, { x: 6, z: 3, vx: 2, vz: -1, hp: 1 }));
  const event = one.events.find(e => e.type === 'attack'); assert(event.point && Math.hypot(event.point.x - 2, event.point.z - 1) < 9);
  const two = make(), b = two.still('cream', { team: 'a', x: -2, z: -1 }), action = viewAction({ kind: 'fire', angle: a.angle, point: event.point }, true);
  assert(two.world.fire(b, { ...action.point, vx: 0, vz: 0, hp: 1 }, action.angle)); one.run(1); two.run(1);
  const p = one.events.find(e => e.type === 'bottleImpact'), q = two.events.find(e => e.type === 'bottleImpact'); assert(Math.hypot(p.x + q.x, p.z + q.z) < .01 && Math.hypot(p.x - event.point.x, p.z - event.point.z) < .5);
}
console.log('Cream passed');
{ // Green bots keep chasing a thrower below half health, except where everyone is an enemy.
  const gap = freeForAll => { const { world, run } = make({ freeForAll, aimError: 0 }), g = world.add('green', { x: -5 }), c = world.add('cream', { x: 5, automatic: false, next: 0 }); g.hp = g.d.maxHealth * .4; run(1); return Math.hypot(g.x - c.x, g.z - c.z); };
  assert(gap(false) < 9); assert(gap(true) > 10);
}
console.log('Green chase passed');
{ // 전용 모델: 세 품질의 파일이 모두 있고 전용 동작이 들어 있다. 키는 장식을 뺀 몸(geometry_0)으로 잰다.
  for (const dir of ['3d', '3d-opt', '3d-lite']) {
    const b = fs.readFileSync(new URL(`../assets/${dir}/${CREAM_MODEL}`, import.meta.url)), json = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), names = json.animations.map(a => a.name);
    for (const clip of ['Idle', 'Walk', 'WalkStart', 'WalkStop', 'Attack', 'Ultimate']) assert(names.includes(clip), `${dir} ${clip}`);
    assert(json.nodes.some(n => n.name === 'geometry_0' && n.mesh != null), dir);
  }
}
console.log('Cream model passed');
