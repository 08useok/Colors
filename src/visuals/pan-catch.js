// Olive's returning pan counts as caught when it vanishes next to its living owner (walls and deaths end it elsewhere).
export function createPanCatch(onCaught) {
  const pans = new Map();
  return {
    update(world) {
      for (const p of world.projectiles) if (p.kind === 'pan' && p.returning) pans.set(p, p.owner);
      for (const [p, a] of pans) if (!world.projectiles.includes(p)) { pans.delete(p); if (a.hp > 0 && Math.hypot(a.x - p.x, a.z - p.z) < 1) onCaught?.(a); }
    },
    clear() { pans.clear(); },
  };
}
