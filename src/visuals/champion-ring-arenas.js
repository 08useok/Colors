import * as THREE from 'three';
import { RING_COLORS } from './champion-ring-lobby.js';

// 정식 시즌 1-2 「챔피언의 링」 match arenas: same maps, new look. Only colours change (floors, walls, bushes,
// water) plus decor outside the playing field (ring posts, ropes, a warm spotlight). Map data, collision
// (state solids), spawns, objectives and team colours are untouched; decor is never added to the solids.
// Materials are cloned before recolouring, so the lobby and other modes keep theirs.
const RECOLOR = new Map([
  // floors → ring canvas / maroon mats
  [0xd8b578, 0xcfc3ba], // Gem Grab / Hot Zone sand
  [0x937448, 0x8a4038], // Gold Rush floor
  [0x628749, 0x7a4632], // Chop Wood floor
  [0x514062, 0x5a1414], // Knockout floor
  [0x3a5291, 0x6e1a1a], [0x263a6e, 0x4a0e0e], // Showdown checker
  [0x39a96b, 0x2f8a57], [0x43b574, 0x379663], // Soccer stripes (still a pitch)
  [0x2f6f7d, RING_COLORS.gold], // Gem altar base
  // walls (event-map wall boxes) → maroon
  [0x9b7952, RING_COLORS.maroon],
  // bushes → deeper green, water → deeper blue
  [0x3b7138, 0x2e5a2b], [0x3b6e35, 0x2e5a2b], [0x246b3a, 0x1f5a30], [0x2c733a, 0x24633a], [0x347b3a, 0x2a6b3a],
  [0x279fc0, 0x2a6fa0],
]);
const WALL_TINT = 0xd08a7c; // multiplies the stone wall texture → maroon brick
const GOLD_WALL_TINT = 0xffd67a; // belt gold, for arenas whose floor is already red (keeps cover readable)

// One themed copy per source material, shared the same way the source is.
const themedCopies = { [WALL_TINT]: new WeakMap(), [GOLD_WALL_TINT]: new WeakMap() };

function themedMaterial(material, wallTint = WALL_TINT) {
  if (!material?.color || material.userData.ringThemed || material.isMeshBasicMaterial) return null;
  const hex = material.color.getHex();
  const target = material.map && hex === 0xffffff ? wallTint : RECOLOR.get(hex);
  if (target == null) return null;
  const copies = themedCopies[wallTint];
  if (copies.has(material)) return copies.get(material);
  const copy = material.clone();
  copy.color.setHex(target); copy.userData = { ...material.userData, ringThemed: true };
  copies.set(material, copy);
  return copy;
}

// Recolour every mesh in an arena group (safe to call again: themed materials are skipped).
export function themeChampionRingArena(group, { goldWalls = false } = {}) {
  const recolor = material => themedMaterial(material, goldWalls ? GOLD_WALL_TINT : WALL_TINT);
  group.traverse(mesh => {
    if (!(mesh.isMesh || mesh.isInstancedMesh) || mesh.userData.ringDecor) return;
    // Wall models load later and replace this box: beta-wall.js asks for the themed material then.
    if (mesh.userData.betaWall) mesh.userData.themeWallMaterial = recolor;
    if (Array.isArray(mesh.material)) {
      const next = mesh.material.map(m => recolor(m) ?? m);
      if (next.some((m, i) => m !== mesh.material[i])) mesh.material = next;
    } else {
      const next = recolor(mesh.material);
      if (next) mesh.material = next;
    }
  });
}

// Ring decor just outside the field: gold-capped maroon corner posts, three ropes a side and one warm spotlight.
// halfWidth / halfDepth: the playing field; floorY: the floor top. Nothing here is a solid.
export function addChampionRingDecor(group, { halfWidth, halfDepth, floorY = 0, margin = 1.6 }) {
  if (group.userData.ringDecor) return group.userData.ringDecor;
  const decor = new THREE.Group(); decor.name = 'champion-ring-arena-decor'; decor.userData.ringDecor = true;
  const standard = (color, metalness = .1, roughness = .6) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const post = standard(RING_COLORS.maroon), cap = standard(RING_COLORS.gold, .75, .3), rope = standard(RING_COLORS.rope, 0, .8), pad = standard(RING_COLORS.darkMaroon);
  const x = halfWidth + margin, z = halfDepth + margin, H = 2.6;
  const add = (geometry, material, px, py, pz) => { const m = new THREE.Mesh(geometry, material); m.position.set(px, py, pz); m.userData.ringDecor = true; m.castShadow = false; decor.add(m); return m; };
  const postGeo = new THREE.CylinderGeometry(.28, .32, H, 12), capGeo = new THREE.SphereGeometry(.34, 12, 8), padGeo = new THREE.BoxGeometry(.7, .9, .7);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    add(postGeo, post, sx * x, floorY + H / 2, sz * z);
    add(capGeo, cap, sx * x, floorY + H + .1, sz * z);
    add(padGeo, pad, sx * x, floorY + H - .8, sz * z);
  }
  for (const level of [.9, 1.55, 2.2]) {
    const y = floorY + level;
    for (const sz of [-1, 1]) add(new THREE.CylinderGeometry(.05, .05, 2 * x, 6), rope, 0, y, sz * z).rotation.z = Math.PI / 2;
    for (const sx of [-1, 1]) add(new THREE.CylinderGeometry(.05, .05, 2 * z, 6), rope, sx * x, y, 0).rotation.x = Math.PI / 2;
  }
  const spot = new THREE.SpotLight(0xffd9a0, 40, 0, Math.PI / 4, .6, 1.2);
  spot.position.set(0, floorY + 26, 0); spot.target.position.set(0, floorY, 0); spot.castShadow = false;
  spot.userData.ringDecor = true; decor.add(spot, spot.target);
  group.add(decor); group.userData.ringDecor = decor;
  return decor;
}
