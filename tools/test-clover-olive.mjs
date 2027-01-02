// Clover (luck, orbiting clovers, spin, luck boost) and Olive (returning pan, oil, ignite).
import assert from 'node:assert/strict';
import { CLOVER } from '../src/config/clover.js';
import { OLIVE } from '../src/config/olive.js';
import fs from 'node:fs';
import { createPanCatch } from '../src/visuals/pan-catch.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { season9CycleConfig } from './beta9-cycle-definitions.mjs';
const defs = season9CycleConfig(), P = OLIVE.panDamage;
const make = (options = {}) => {
  const events = [], world = createBeta6Combat(defs, { seed: 7, gadgets: true, ...options, onEvent: e => events.push(e) });
  const still = (id, data) => world.add(id, { automatic: false, next: 0, ...data });
  const run = seconds => { for (let i = 0; i < Math.round(seconds * 60); i++) world.update(1 / 60); };
  return { world, events, still, run, at: (x, z = 0) => ({ x, z, vx: 0, vz: 0, hp: 1 }) };
};
{ // 행운 지수: +1~5 per hit, all five values, one clover each, capped at 36, kept over time and through death.
  const { world, still, run, at } = make(), a = still('clover', { team: 'a' }), foe = still('crimson', { team: 'b', x: 7, hp: 1e9 }), steps = new Set();
  for (let i = 0; i < 60; i++) { const before = a.luck ?? 0; a.ammo = 3; a.charge = 0; assert(world.fire(a, at(7), 0)); run(.6); if (a.luck < 36) steps.add(a.luck - before); assert.equal(a.charge, 1); assert.equal(world.orbitClovers(a).length, a.luck); }
  assert.deepEqual([...steps].sort(), [1, 2, 3, 4, 5]); assert.equal(a.luck, 36); run(20); assert.equal(a.luck, 36);
  assert.deepEqual([0, 1, 2, 3].map(r => world.orbitClovers(a).filter(c => c.ring === r).length), [2, 8, 18, 8]); a.hp = 0; run(.5); assert.equal(a.luck, 36);
}
{ // Contact: 330 per clover, at most 990, every 0.5 s; no charge, no luck; not through walls, not beyond the grown rings.
  const { world, events, still, run } = make(), a = still('clover', { team: 'a', luck: 36 }), foe = still('crimson', { team: 'b', x: 3, hp: 1e9 }), far = still('crimson', { team: 'b', z: 5.2, hp: 1e9 });
  run(10); const hits = events.filter(e => e.type === 'damage' && e.target === foe); assert(hits.length >= 17 && hits.length <= 21, hits.length); assert(hits.every(e => [330, 660, 990].includes(e.amount)));
  assert.equal(far.hp, 1e9); assert.equal(a.charge, 0); assert.equal(a.luck, 36);
  const small = make(), b = small.still('clover', { team: 'a', luck: 2 }), near = small.still('crimson', { team: 'b', x: 3, hp: 1e9 }); small.run(3); assert.equal(near.hp, 1e9); assert(b);
  const wall = make({ blocked: (x, z, r = .1) => x > 1.5 - r && x < 1.8 + r }); wall.still('clover', { team: 'a', luck: 36 }); const safe = wall.still('crimson', { team: 'b', x: 3, hp: 1e9 }); wall.run(3); assert.equal(safe.hp, 1e9);
}
{ // 행운의 회전: 6 hits, 5 s, +50% speed and spin, luck kept.
  const { world, still, run, at } = make(), a = still('clover', { team: 'a', luck: 10, charge: 5 }); assert(!world.cast(a, at(3))); a.charge = 6; run(1 / 60); const before = a.orbitAngles[0]; run(1); const slow = a.orbitAngles[0] - before;
  assert(world.cast(a, at(3))); run(.1); assert.equal(world.gunSpeed(a), 1.5); const from = a.orbitAngles[0]; run(1); assert(Math.abs((a.orbitAngles[0] - from) / slow - 1.5) < .01); assert.equal(a.luck, 10); run(4); assert.equal(world.gunSpeed(a), 1);
}
{ // 행운 증폭: +10 at once, then three hits of +5, misses not counted; a third of the ultimate at full luck; not usable when that is full too.
  const { world, still, run, at } = make(), a = still('clover', { team: 'a' }); still('crimson', { team: 'b', x: 7, hp: 1e9 }); assert(world.gadget(a)); world.fire(a, at(0, 7), Math.PI / 2); run(.6); assert.equal(a.luckBoost.left, 3); assert.equal(a.luck, 10);
  for (let i = 1; i <= 3; i++) { a.ammo = 3; world.fire(a, at(7), 0); run(.6); assert.equal(a.luck, 10 + i * 5); } assert(!a.luckBoost);
  const full = make(), b = full.still('clover', { luck: 36, charge: 1 }); assert(full.world.gadget(b)); assert(Math.abs(b.charge - 3) < 1e-9); b.gadgetReadyAt = 0; b.charge = 6; assert(!full.world.gadget(b)); assert.equal(b.gadgetReadyAt, 0);
  const near = make(), n = near.still('clover', { luck: 30 }); assert(near.world.gadget(n)); assert.equal(n.luck, 36); assert(!n.luckBoost); assert.equal(n.charge, 0);
  const late = make(), c = late.still('clover', {}); late.world.gadget(c); late.run(10.1); assert(!c.luckBoost);
}
{ // 회전 프라이팬: 2,000 out and 2,000 back through everyone, one charge each way; a wall turns it round.
  const { world, still, run, at } = make(), a = still('olive', { team: 'a' }), foes = [3, 5].map(x => still('crimson', { team: 'b', x })), out = still('crimson', { team: 'b', x: 8.6 }), hp = out.hp;
  assert(world.fire(a, at(5), 0)); run(1.5); assert.deepEqual([...foes, out].map(b => hp - b.hp), [P * 2, P * 2, 0]); assert.equal(a.charge, 2); assert.equal(world.projectiles.length, 0);
  const wall = make({ blocked: (x, z, r = .1) => x > 4 - r && x < 4.5 + r }), b = wall.still('olive', { team: 'a' }), front = wall.still('crimson', { team: 'b', x: 2 }), back = wall.still('crimson', { team: 'b', x: 6 }); wall.world.fire(b, at(6), 0); wall.run(1.5); assert.equal(hp - front.hp, P * 2); assert.equal(back.hp, hp);
}
{ // Catching the pan refills half a shot, hit or miss; nothing at full ammo.
  const { world, still, run, at } = make(), a = still('olive', { team: 'a' }), R = a.d.reloadDuration; world.fire(a, at(5), 0); a.ammo = 1; a.reload = 0; a.d = { ...a.d, reloadDelay: 99 }; run(.2); assert(world.projectiles.length);
  while (world.projectiles.length) run(.02); assert(Math.abs(a.reload - R / 2) < 1e-9, a.reload); a.ammo = a.d.maxAmmo; run(.6); world.fire(a, at(5), 0); run(.2); assert(world.projectiles.length); a.ammo = a.d.maxAmmo; while (world.projectiles.length) run(.02); assert.equal(a.reload, 0);
}
{ // 식용유 투하: 0.5 s later, 8 s, one at a time, 25% slow, no damage of its own, +700 per pan hit that charges nothing; the hit also burns 500 a second for 3 s, renewed and never stacked.
  const { world, still, run, at } = make(), a = still('olive', { team: 'a', charge: 8 }), foe = still('crimson', { team: 'b', x: 5 }), hp = foe.hp, oil = () => world.zones.filter(z => z.kind === 'oil');
  assert(world.cast(a, foe, { point: at(5) })); run(.4); assert.equal(oil().length, 0); run(.3); assert.equal(oil().length, 1); assert.equal(foe.slow, .25); run(1); assert.equal(foe.hp, hp);
  world.fire(a, at(5), 0); run(1.5); const pans = (P + 700) * 2, burnt = hp - foe.hp - pans; assert(burnt === 500, burnt); foe.x = 20; run(4); assert.equal(hp - foe.hp - pans, 1500); assert(!foe.burn); assert.equal(a.charge, 2); foe.x = 5; a.charge = 8; world.cast(a, foe, { point: at(20) }); run(.7); assert.equal(oil().length, 1); assert(Math.abs(oil()[0].x - 7) < 1e-9); run(8); assert.equal(oil().length, 0);
}
{ // 화상 already running goes on through a leap's invulnerability, like poison, and ends with death.
  const { world, still, run } = make(), a = still('olive', { team: 'a' }), foe = still('purple', { team: 'b', x: 5 }), hp = foe.hp; foe.burn = { owner: a, until: world.time + 3, next: world.time + 1 };
  foe.invulnerableUntil = foe.airInvulnerableUntil = world.time + 1.5; run(1.2); assert.equal(hp - foe.hp, 500); foe.hp = 0; run(.1); assert(!foe.burn);
}
{ // 점화: 4 × 500 on the oil, which then vanishes, no charge; without oil the next pan only, +500 each way. Either fire also burns until 3 s after the last touch.
  const { world, still, run, at } = make(), a = still('olive', { team: 'a', charge: 8 }), foe = still('crimson', { team: 'b', x: 5 }), hp = foe.hp; world.cast(a, foe, { point: at(5) }); run(.7); assert(world.gadget(a)); run(4.2); assert(foe.burn); run(3); assert.equal(hp - foe.hp, 2000 + 3000); assert(!foe.burn); assert.equal(a.charge, 0); assert.equal(world.zones.length, 0); assert(!a.empoweredAttack);
  const w = make(), b = w.still('olive', { team: 'a' }), red = w.still('crimson', { team: 'b', x: 5 }); w.world.gadget(b); w.world.fire(b, at(5), 0); w.run(5); assert(!red.burn); const burnt = hp - red.hp - (P + 500) * 2; assert(burnt === 1500 || burnt === 2000, burnt); w.world.fire(b, at(5), 0); w.run(1.5); assert.equal(hp - red.hp, P * 4 + 1000 + burnt); assert(!red.burn);
  const end = make(), c = end.still('olive', { team: 'a', charge: 8 }), d = end.still('crimson', { team: 'b', x: 5 }); end.world.cast(c, d, { point: at(5) }); end.run(6.6); end.world.gadget(c); end.run(5); assert.equal(hp - d.hp, 1000 + 2000); // never longer than the oil had left
}
{ // Bots use everything.
  for (const [id, types] of [['clover', ['gadget', 'ultimate']], ['olive', ['gadget', 'ultimate', 'oilIgnite']]]) {
    const events = [], world = createBeta6Combat(defs, { seed: 3, gadgets: true, bounds: 20, onEvent: e => events.push(e) });
    world.add(id, { team: 'a', x: -3, hp: 1e6 }); world.add('crimson', { team: 'b', x: 3, hp: 1e6 }); for (let i = 0; i < 3600; i++) world.update(1 / 60); for (const type of types) assert(events.some(e => e.type === type && e.owner.id === id), id + ' ' + type);
  }
}
assert.equal(CLOVER.orbits.reduce((s, r) => s + r.count, 0), CLOVER.luckMax); assert(OLIVE.attackRange === 7);
{ // 전용 모델: 세 품질의 파일과 동작. 키는 장식을 뺀 몸(geometry_0)으로 잰다.
  for (const id of ['clover', 'olive']) for (const dir of ['3d', '3d-opt', '3d-lite']) {
    const b = fs.readFileSync(new URL(`../assets/${dir}/${id}/normal/model-motions.glb`, import.meta.url)), json = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), names = json.animations.map(a => a.name);
    for (const clip of ['Idle', 'Walk', 'WalkStart', 'WalkStop', 'Attack', 'Ultimate', 'Gadget', ...(id === 'olive' ? ['Catch'] : [])]) assert(names.includes(clip), `${dir} ${id} ${clip}`);
    assert(json.nodes.some(n => n.name === 'geometry_0' && n.mesh != null), `${dir} ${id}`);
  }
}
{ // 프라이팬 받기: 살아 있는 올리브에게 돌아왔을 때만 한 번 알린다. 벽에 막혀 사라지면 알리지 않는다.
  const caught = []; for (const dies of [false, true]) {
    const pans = createPanCatch(a => caught.push(a)), { world, still, at } = make(), a = still('olive', { team: 'a' });
    assert(world.fire(a, at(5), 0)); for (let i = 0; i < 120; i++) { if (dies && i === 50) a.hp = 0; world.update(1 / 60); pans.update(world); } assert.equal(caught.length, 1, `dies ${dies}`); assert.equal(caught[0].id, 'olive');
  }
}
{ // Ranked: the host's luck and ring angles reach every screen (turned for the other side); the cast sends where the oil lands.
  const { packLuck, applyLuck, viewSnapshot, viewAction } = await import('../src/official/ranked-net.js');
  const host = make(), a = host.still('clover', { team: 'a', luck: 9 }); host.run(.7); const snap = { t: 0, f: [], lk: [packLuck(2, a)] };
  for (const flipped of [false, true]) {
    const [view] = viewSnapshot(snap, flipped).lucks, far = make(), b = far.still('clover', { team: 'a', luck: 0 }); far.run(.02); applyLuck(b, view); assert.equal(view.seat, 2); assert.equal(b.luck, 9);
    const here = host.world.orbitClovers(a), there = far.world.orbitClovers(b), turn = flipped ? -1 : 1; assert.equal(there.length, 9);
    here.forEach((c, i) => assert(Math.hypot((c.x - a.x) * turn - (there[i].x - b.x), (c.z - a.z) * turn - (there[i].z - b.z)) < 1.3, `${flipped} ${i}`));
    const near = { ...view, angles: b.orbitAngles.map(v => v + .1) }, before = [...b.orbitAngles]; applyLuck(b, near); assert.deepEqual(b.orbitAngles, before); // a small lag is left alone
  }
  const o = make(), c = o.still('olive', { team: 'a', charge: 8 }), foe = o.still('crimson', { team: 'b', x: 12 }); assert(o.world.cast(c, foe, { point: o.at(20) }));
  const order = o.events.filter(e => ['oilThrow', 'ultimate'].includes(e.type)).map(e => e.type); assert.deepEqual(order, ['oilThrow', 'ultimate']); const spot = o.events.find(e => e.type === 'oilThrow');
  const two = make(), d = two.still('olive', { team: 'a', charge: 8 }), act = viewAction({ kind: 'cast', angle: c.angle, point: { x: spot.x, z: spot.z } }, true); assert(two.world.cast(d, { ...act.point, vx: 0, vz: 0, hp: 1 }, { angle: act.angle, point: act.point })); two.run(.7);
  const oil = two.world.zones.find(z => z.kind === 'oil'); assert(Math.hypot(oil.x + spot.x, oil.z + spot.z) < .01);
}
console.log('Clover and Olive passed');
