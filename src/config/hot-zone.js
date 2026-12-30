// Hot Zone (핫 존), Official Season 1 — 3v3. Every zone has its own gauge per team, which rises while that team
// alone stands in the zone (both teams inside: it stops). The first team with 100% in every zone wins; after
// 2 minutes the higher average over the zones wins. state.score is that average.
// Respawn after 5 s. Zones sit in the middle of the 40x60 team arena (see beta9-team-arena.js).
export const HOT_ZONE_RULES = Object.freeze({ matchSeconds: 120, ratePerSecond: 1.25, multiZoneRatePerSecond: 2.5, target: 100, respawnDelay: 5 });

// One zone, or two mirrored zones, depending on the map.
export const HOT_ZONE_LAYOUTS = Object.freeze([
  [{ x: 0, z: 0, radius: 4 }],
  [{ x: -8, z: 0, radius: 3 }, { x: 8, z: 0, radius: 3 }],
  [{ x: 0, z: -7, radius: 3 }, { x: 0, z: 7, radius: 3 }],
]);

// Drawn maps bring their own zones (drawn-event-maps.js); otherwise the list number picks a shared layout.
export function createHotZone(mapIndex = 0, mapZones = null) {
  const layout = mapZones ?? HOT_ZONE_LAYOUTS[Math.max(0, Math.min(HOT_ZONE_LAYOUTS.length - 1, mapIndex | 0))];
  return { zones: layout.map(z => ({ ...z, owner: null, gauge: { a: 0, b: 0 } })), score: { a: 0, b: 0 }, winner: null };
}

// fighters: [{ team, x, z, alive }]. Returns the winning team once someone reaches the target.
export function tickHotZone(state, fighters, dt) {
  if (state.winner) return state.winner;
  // Several zones to fill: each gauge rises twice as fast.
  const rate = state.zones.length > 1 ? HOT_ZONE_RULES.multiZoneRatePerSecond : HOT_ZONE_RULES.ratePerSecond;
  for (const zone of state.zones) {
    const inside = new Set(fighters.filter(f => f.alive && f.team && Math.hypot(f.x - zone.x, f.z - zone.z) <= zone.radius).map(f => f.team));
    zone.owner = inside.size === 1 ? [...inside][0] : inside.size > 1 ? 'contested' : null;
    if (inside.size === 1) zone.gauge[zone.owner] = Math.min(HOT_ZONE_RULES.target, zone.gauge[zone.owner] + rate * dt);
  }
  for (const team of ['a', 'b']) {
    state.score[team] = state.zones.reduce((sum, zone) => sum + zone.gauge[team], 0) / state.zones.length;
    if (state.zones.every(zone => zone.gauge[team] >= HOT_ZONE_RULES.target)) state.winner = team;
  }
  return state.winner;
}

// The zone a bot should go to: the nearest one its team has not filled yet.
export function hotZoneGoal(zones, { team, x, z }) {
  const open = zones.filter(zone => zone.gauge[team] < HOT_ZONE_RULES.target);
  return [...(open.length ? open : zones)].sort((p, q) => Math.hypot(p.x - x, p.z - z) - Math.hypot(q.x - x, q.z - z))[0];
}

// Zone names on the HUD, as the player sees the arena (-x is left, -z is the far side). One zone needs no name.
export function hotZoneNames(zones) {
  if (zones.length < 2) return zones.map(() => '');
  const axis = zones.some(zone => zone.x !== zones[0].x) ? 'x' : 'z', names = axis === 'x' ? ['왼쪽', '가운데', '오른쪽'] : ['위쪽', '가운데', '아래쪽'];
  return zones.map(zone => names[Math.sign(zone[axis]) + 1]);
}

// Result when the match clock runs out: higher average wins, equal is a draw (null).
export function hotZoneTimeResult(state) {
  if (Math.abs(state.score.a - state.score.b) < 1e-6) return null;
  return state.score.a > state.score.b ? 'a' : state.score.b > state.score.a ? 'b' : null;
}
