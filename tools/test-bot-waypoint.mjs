// Bots walking around cover never stop at a corner: a way point right next to the bot is passed through, and a bot
// standing closer to a wall than the path radius still gets a way around it (not straight into the wall).
import assert from 'node:assert/strict';
import { season9Definitions } from './simulate-beta9-team-modes.mjs';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { mapBlocked, navigateEventMap } from '../src/config/event-maps.js';
import { DRAWN_EVENT_MAPS, drawnEventMap } from '../src/config/drawn-event-maps.js';

const defs = season9Definitions(); let runs = 0;
for (const entry of DRAWN_EVENT_MAPS.filter(e => ['gemGrab', 'hotZone', 'chopWood', 'knockout'].includes(e.modes[0]))) {
  const layout = drawnEventMap(entry.modes[0], entry.index), edge = layout.halfDepth - 1, goal = { x: 0, z: -edge };
  // Start beside every wall end, touching it as closely as a body can.
  const starts = layout.walls.flatMap(w => [-1, 1].flatMap(s => [{ x: w.x + s * (w.width / 2 + .56), z: w.z }, { x: w.x, z: w.z + s * (w.depth / 2 + .56) }]))
    .filter(p => Math.abs(p.x) < layout.halfWidth - 1 && p.z > 0 && p.z < edge && !mapBlocked(layout, p.x, p.z, .55) && !layout.lakes.some(r => Math.abs(p.x - r.x) < r.width / 2 + 1 && Math.abs(p.z - r.z) < r.depth / 2 + 1));
  for (const start of starts) {
    const w = createBeta6Combat(defs, { seed: 5, bounds: layout.halfDepth - .5, blocked: (x, z, r = .55) => mapBlocked(layout, x, z, r), destination: a => navigateEventMap(layout, a, goal) });
    const bot = w.add('red', { team: 'a', ...start }); w.add('pink', { team: 'b', x: 0, z: -edge, automatic: false, hp: 1e9 }); bot.ammo = 0;
    for (let i = 0; i < 60 * 3; i++) w.update(1 / 60);
    assert(Math.hypot(bot.x - start.x, bot.z - start.z) > 6, `${layout.id}: bot from ${start.x.toFixed(1)},${start.z.toFixed(1)} is still at ${bot.x.toFixed(1)},${bot.z.toFixed(1)}`); runs++;
  }
}
console.log(`PASS bot way points: ${runs} starts beside wall ends all get moving.`);
