import assert from 'node:assert/strict';
import { BROWN } from '../src/config/brown.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
import { attackGuide, ultimateGuide } from '../src/config/aim-guides.js';
const defs = season9CycleConfig(), U = BROWN.ultimate;
const make = (options = {}) => { const events = []; const world = createBeta6Combat(defs, { seed: 7, gadgets: true, onEvent: e => events.push(e), ...options }); const still = (id, data) => world.add(id, { automatic: false, next: 0, ...data }); return { world, events, still, run(s) { for (let t = 0; t < s; t += 1 / 60) world.update(1 / 60); } }; };

{ // Ranked guest: the copy follows the host's station, seen from the other side, and keeps a just-placed one for a second.
  const { packStation, viewSnapshot } = await import('../src/official/ranked-net.js');
  const host = make(), guest = make(), h = host.still('brown', { team: 'a', charge: U.chargeRequired }), g = guest.still('brown', { team: 'a' });
  assert(host.world.cast(h, h, { point: { x: 4, z: 2 } })); host.run(.05);
  const hs = host.world.stationOf(h); host.world.hit(host.still('red', { team: 'b' }), hs, 1200, true);
  const send = () => { const s = host.world.stationOf(h); return viewSnapshot({ t: 0, f: [], st: s ? [packStation(0, s)] : [] }, true).stations.find(s => s.seat === 0) ?? null; };
  guest.world.syncStation(g, send()); const gs = guest.world.stationOf(g);
  assert.deepEqual([gs.x, gs.z].map(v => Math.round(v * 100)), [-hs.x, -hs.z].map(v => Math.round(v * 100))); assert.equal(gs.hp, U.deviceHealth - 1200); assert.equal(gs.d.maxHealth, U.deviceHealth);
  guest.world.syncStation(g, null); assert(guest.world.stationOf(g), 'kept right after it was placed');
  guest.run(1.1); host.world.hit(host.still('red', { team: 'b' }), hs, 99999, true); host.run(.05);
  guest.world.syncStation(g, send()); assert.equal(guest.world.stationOf(g), null); assert(guest.events.some(e => e.type === 'stationDestroyed'));
}
{ // The gear bounces to the nearest other enemy, three targets at most, each once, and charges once per throw.
  const { world, still, run } = make(), a = still('brown', { team: 'a' });
  const foes = [[6, 0], [6, 3], [6, 6], [6, 9]].map(([x, z]) => still('red', { team: 'b', x, z })), hp = foes.map(f => f.hp);
  assert(world.fire(a, foes[0], 0)); run(2);
  assert.deepEqual(foes.map((f, i) => hp[i] - f.hp), [BROWN.gearDamage, BROWN.gearDamage, BROWN.gearDamage, 0]); assert.equal(a.charge, 1);
}
assert.deepEqual([BROWN.maxHealth, BROWN.gearDamage, BROWN.gearBounceRange], [8000, 2200, 7]); assert.match(BROWN.basicAttack.description, /2,200 피해를 줍니다\. 톱니는 맞은 적에게서 7타일/);
{ // An enemy 6.5 tiles from the first one is still hit by the bounce.
  const { world, still, run } = make(), a = still('brown', { team: 'a' }), near = still('red', { team: 'b', x: 6 }), far = still('red', { team: 'b', x: 6, z: 6.5 }), hp = far.hp;
  world.fire(a, near, 0); run(2); assert.equal(far.hp, hp - BROWN.gearDamage);
}
{ // No second enemy in bounce range: one hit only. Walls stop the gear and the bounce.
  const { world, still, run } = make(), a = still('brown', { team: 'a' }), near = still('red', { team: 'b', x: 6 }), far = still('red', { team: 'b', x: 6, z: 8 }), hp = far.hp;
  world.fire(a, near, 0); run(2); assert.equal(near.hp, hp - BROWN.gearDamage); assert.equal(far.hp, hp);
  const walled = make({ blocked: (x, z, r = .1) => Math.abs(z - 1.5) < .3 + r }), b = walled.still('brown', { team: 'a' }), one = walled.still('red', { team: 'b', x: 6 }), two = walled.still('red', { team: 'b', x: 6, z: 3 });
  walled.world.fire(b, one, 0); walled.run(2); assert.equal(one.hp, hp - BROWN.gearDamage); assert.equal(two.hp, hp);
}
{ // Station: allies and Brown heal U.healPerSecond inside 4.5 tiles, enemies and distant allies do not.
  const { world, events, still, run } = make(), a = still('brown', { team: 'a', charge: U.chargeRequired, hp: 2000 }), ally = still('green', { team: 'a', x: 4, hp: 2000 }), away = still('green', { team: 'a', x: -9, hp: 2000 }), foe = still('red', { team: 'b', x: 3, z: 3, hp: 2000 });
  assert(world.cast(a, foe)); run(2.05);
  const station = world.actors.find(b => b.isHealStation); assert(station); assert.equal(station.hp, U.deviceHealth); assert.equal(a.charge, 0);
  assert.deepEqual([a.hp, ally.hp, away.hp, foe.hp], [2000 + U.healPerSecond * 2, 2000 + U.healPerSecond * 2, 2000, 2000]);
  // One at a time, destroyed by damage, and hitting it charges nobody.
  a.charge = U.chargeRequired; assert(world.cast(a, foe, { point: { x: 0, z: 20 } })); run(.05);
  const stations = world.actors.filter(b => b.isHealStation); assert.equal(stations.length, 1); assert(Math.abs(stations[0].z - U.range) < .01);
  const charge = foe.charge; world.hit(foe, stations[0], 9999, true); run(.05);
  assert.equal(foe.charge, charge); assert(!world.actors.some(b => b.isHealStation)); assert(events.some(e => e.type === 'stationDestroyed'));
}
{ // Gadget: 40% less damage for Brown alone without a station, for allies in range with one; ends after 3 s.
  const { world, still, run } = make(), a = still('brown', { team: 'a' }), ally = still('green', { team: 'a', x: 3 }), foe = still('red', { team: 'b', x: 12 });
  assert(world.gadget(a)); assert.equal(+world.damageReductionFor(a).toFixed(3), .4); assert.equal(world.damageReductionFor(ally), 0); assert(!world.gadget(a), 'on cooldown');
  run(3.1); assert.equal(world.damageReductionFor(a), 0);
  a.charge = U.chargeRequired; world.cast(a, foe); a.gadgetReadyAt = 0; assert(world.gadget(a)); assert.equal(+world.damageReductionFor(ally).toFixed(3), .4);
}
{ // The station stays put when knocked, stands when Brown falls, and leaves with him.
  const { world, still, run } = make(), a = still('brown', { team: 'a', charge: U.chargeRequired }), foe = still('red', { team: 'b', x: 8 });
  world.cast(a, foe); const s = world.actors.find(b => b.isHealStation); s.x += 3; a.hp = 0; run(.1); assert.equal(s.x, 0); assert(world.actors.includes(s));
  world.remove(a); assert(!world.actors.some(b => b.isHealStation));
}
assert.equal(attackGuide('brown', BROWN)[0].range, 11); assert.deepEqual(ultimateGuide('brown', BROWN, { distance: 20 }).map(g => g.type), ['beam', 'ring']);
console.log('PASS Brown: gear bounce, healing station, 긴급 보호, station lifetime and aim guides');
