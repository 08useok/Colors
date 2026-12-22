import assert from 'node:assert/strict';
import { MAROON } from '../src/config/maroon.js';
import { attackGuide, ultimateGuide } from '../src/config/aim-guides.js';
import { applyBeta6Balance } from '../src/config/beta6-balance.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';

const definitions = { ...applyBeta6Balance(), maroon: MAROON };
const nearly = (actual, expected) => assert(Math.abs(actual - expected) < 1e-6, actual + ' != ' + expected);
function advance(world, seconds) {
  for (let left = seconds; left > 1e-9; left -= .1) world.update(Math.min(.1, left));
}
function setup(options = {}) {
  const world = createBeta6Combat(definitions, { aimError: 0, gadgets: true, ...options });
  const hero = world.add('maroon', { team: 'hero', automatic: false, next: 0 });
  const enemyAt = (x, z = 0) => world.add('red', { team: 'enemy', automatic: false, hp: 20000, x, z });
  return { world, hero, enemyAt };
}

{
  const { world, hero, enemyAt } = setup({
    sightBlocked: (x,z) => x > 1 && x < 2 && z > .39 && z < .91,
  });
  const front = enemyAt(3.5), behind = enemyAt(-.4), blocked = enemyAt(2.5,1.4), outside = enemyAt(3.51);
  assert(world.fire(hero, front, 0));
  advance(world, .1);
  assert.equal(front.hp, 20000);
  advance(world, .08);
  assert.equal(front.hp, 18400);
  advance(world, .25);
  assert.equal(front.hp, 16800);
  assert.equal(behind.hp, 16800);
  assert.equal(blocked.hp, 20000);
  assert.equal(outside.hp, 20000);
  assert.equal(hero.charge, 1, 'one charge per successful combo, independent of hits and targets');
  assert.equal(hero.x, 0);
}

{
  const { world, hero, enemyAt } = setup();
  const enemy = enemyAt(9);
  assert(world.gadget(hero));
  assert(!world.gadget(hero));
  nearly(world.hit(enemy, hero, 1000), 300);
  nearly(world.hit(enemy, hero, 1000), 300);
  assert(hero.counterGuardArmed);
  advance(world, 1.81);
  nearly(world.damageReductionFor(hero), 0);
  assert(world.fire(hero, enemy, 0));
  advance(world, .17);
  assert(hero.counterGuardArmed, 'missing the first punch keeps the counter');
  enemy.x = 2;
  advance(world, .2);
  assert.equal(enemy.hp, 17800);
  assert.equal(hero.counterGuardArmed, false);
  nearly(hero.gadgetReadyAt, 18);
}

{
  const punches = [];
  const { world, hero, enemyAt } = setup({ onEvent(event) { if (event.type === 'maroonPunch') punches.push(event); } });
  const close = enemyAt(2), far = enemyAt(8.5);
  hero.charge = 5;
  assert(world.gadget(hero));
  assert(world.cast(hero, null, { angle: 0 }));
  nearly(world.damageReductionFor(hero), .85);
  assert(!world.gadget(hero));
  assert(!world.fire(hero, close, 0));
  advance(world, .51);
  nearly(hero.x, 1.02);
  assert.equal(close.hp, 18900);
  hero.frozenUntil = 1.1;
  advance(world, .5);
  nearly(hero.x, 2.05);
  assert.equal(close.hp, 18900);
  advance(world, 1);
  nearly(hero.x, 7);
  assert.equal(hero.dash, null);
  assert.equal(far.hp, 18200);
  nearly(far.x, 13.5); // finisher pushes 5 tiles (12.17; was 3)
  assert.equal(hero.charge, 0);
  nearly(world.damageReductionFor(hero), 0);
  assert.equal(punches.length, 2);
  assert(punches[1].finisher);
}

{
  const walls = [
    { x: 1, breakable: true }, { x: 4, breakable: false },
  ];
  const overlaps = (wall, x, z, radius) => Math.abs(wall.x - x) < .16 + radius && Math.abs(z) < 1 + radius;
  const { world, hero } = setup({
    blocked: (x,z,radius) => walls.some(wall => overlaps(wall,x,z,radius)),
    breakWallsAt(x,z,radius) {
      const index = walls.findIndex(wall => wall.breakable && overlaps(wall,x,z,radius));
      if (index !== -1) walls.splice(index,1);
    },
  });
  hero.charge = 5;
  assert(world.cast(hero, null, { angle: 0 }));
  advance(world, 2.01);
  assert.deepEqual(walls, [{ x: 4, breakable: false }]);
  assert(hero.x > 3 && hero.x < 4, 'stops at the protected wall');
}

assert.deepEqual(attackGuide('maroon',MAROON),[{ type:'ring',z:1.5,radius:2 }]);
assert.equal(ultimateGuide('maroon',MAROON)[0].range,7);
console.log('PASS Maroon: combo hit timing, walls, charge, counter guard, frozen advance, finisher and aim guides.');
