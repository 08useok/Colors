import * as THREE from 'three';
import { recolorArena, showArenaDecor } from './arena-recolor.js?v=1';

// 정식 시즌 1-4 「봄 장터」 colours, shared by the lobby (spring-lobby.js) and the match arenas.
export const SPRING_COLORS = { paving: 0xd9cbb4, stone: 0xcdb79c, rug: 0xd99aa2, rose: 0xe9788f, blossom: 0xffb9cf, petal: 0xffd9e4, red: 0xd9503f, cream: 0xfff3dd, leaf: 0x7fb95a, grass: 0x8cc069, wood: 0x9a6a42, bulb: 0xffd98a };

// Match arenas: pale paving and lawns, wooden cover, a white fence and blossom trees outside the field. Colours and
// decor only: collision, spawns, objectives and team colours are untouched, and decor is never added to the solids.
const RECOLOR = new Map([
  [0xd8b578, 0xbfb6a2], // Gem Grab / Hot Zone
  [0x937448, 0xa9a190], // Gold Rush
  [0x628749, 0x86ad63], // Chop Wood
  [0x514062, 0xab9c98], // Knockout
  [0x3a5291, 0xb9b09c], [0x263a6e, 0x9f9684], // Showdown checker
  [0x39a96b, 0x62b065], [0x43b574, 0x74bf70], // Soccer stripes
  [0x2f6f7d, 0xd98499], // Gem altar base
  // Bushes stay clearly darker than the floor so they still read as hiding places.
  [0x3b7138, 0x3f8040], [0x3b6e35, 0x3f8040], [0x246b3a, 0x357a3c], [0x2c733a, 0x3b8342], [0x347b3a, 0x448c48],
  [0x279fc0, 0x4bb6d6],
]);
const COVER_TINT = 0xffd9b0, OUTER_TINT = 0xfff0e6; // multiply the stone wall texture

export function themeSpringArena(group, { halfWidth, halfDepth }) {
  const cover = mesh => Math.abs(mesh.position.x) < halfWidth - .4 && Math.abs(mesh.position.z) < halfDepth - .4;
  recolorArena(group, (material, mesh) => {
    const hex = material.color.getHex();
    if (hex === 0x9b7952) return cover(mesh) ? SPRING_COLORS.wood : SPRING_COLORS.stone;
    if (material.map && hex === 0xffffff) return cover(mesh) ? COVER_TINT : OUTER_TINT;
    return RECOLOR.get(hex) ?? null;
  });
}

// Merges every static mesh under `group` into one mesh per material, so a whole street costs a few draw calls.
export function bakeStatic(group) {
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert(), byMaterial = new Map(), baked = [];
  group.traverse(part => {
    if (!part.isMesh || part.isInstancedMesh || part.userData.moving) return;
    for (let up = part.parent; up && up !== group; up = up.parent) if (up.userData.moving) return;
    const geometry = (part.geometry.index ? part.geometry.toNonIndexed() : part.geometry.clone()).applyMatrix4(inverse.clone().multiply(part.matrixWorld));
    if (!byMaterial.has(part.material)) byMaterial.set(part.material, []);
    byMaterial.get(part.material).push(geometry); baked.push(part);
  });
  for (const part of baked) part.removeFromParent();
  for (const [material, list] of byMaterial) {
    const merged = new THREE.BufferGeometry();
    for (const [name, size] of [['position', 3], ['normal', 3], ['uv', 2]]) {
      const out = new Float32Array(list.reduce((sum, g) => sum + g.attributes.position.count, 0) * size); let at = 0;
      for (const g of list) { if (g.attributes[name]) out.set(g.attributes[name].array, at); at += g.attributes.position.count * size; }
      merged.setAttribute(name, new THREE.BufferAttribute(out, size));
    }
    for (const g of list) g.dispose();
    group.add(new THREE.Mesh(merged, material));
  }
  return group;
}

// A blossom tree: trunk, two branches and a cloud of round blossoms. height is the top of the trunk.
export function blossomTree(parent, materials, x, y, z, size = 1, seed = 0) {
  const tree = new THREE.Group(); tree.position.set(x, y, z); tree.scale.setScalar(size); tree.rotation.y = seed * 1.7; parent.add(tree);
  const add = (geometry, material, px, py, pz) => { const m = new THREE.Mesh(geometry, material); m.position.set(px, py, pz); tree.add(m); return m; };
  add(new THREE.CylinderGeometry(.28, .5, 3.6, 8), materials.wood, 0, 1.8, 0);
  add(new THREE.CylinderGeometry(.14, .22, 2, 6), materials.wood, .7, 3.5, 0).rotation.z = -.8; add(new THREE.CylinderGeometry(.14, .22, 2, 6), materials.wood, -.6, 3.6, .2).rotation.z = .7;
  const puffs = [[0, 5.3, 0, 1.75], [1.55, 4.7, .2, 1.3], [-1.5, 4.8, .4, 1.35], [.3, 4.6, 1.4, 1.25], [-.2, 4.7, -1.4, 1.3], [.8, 6, -.6, 1.1], [-.9, 6, .5, 1.05]];
  puffs.forEach(([px, py, pz, r], i) => add(new THREE.IcosahedronGeometry(r, 1), (i + seed) % 3 ? materials.blossom : materials.petal, px, py, pz));
  return tree;
}

// Spring maps (drawn-event-maps.js, theme 'spring'): full-cell walls become market stands with a striped awning, and
// bushes bloom. Looks only. The awning is a child of its wall, so it goes when Maroon breaks the wall.
let stripes = null;
export function dressSpringMap(overlay, walls, bushes) {
  if (!stripes) {
    const data = new Uint8Array([217, 80, 63, 255, 255, 243, 221, 255]);
    stripes = new THREE.DataTexture(data, 2, 1); stripes.wrapS = THREE.RepeatWrapping; stripes.colorSpace = THREE.SRGBColorSpace; stripes.needsUpdate = true;
  }
  for (const { mesh, halfW, halfD } of walls) {
    if (halfW < 1 || halfD < 1) continue;
    const along = halfW >= halfD, length = 2 * Math.max(halfW, halfD) + .5, map = stripes.clone(); map.repeat.set(Math.round(length / 1.3), 1); map.needsUpdate = true;
    const cloth = new THREE.MeshStandardMaterial({ map, roughness: .85 });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(length, .22, 2 * Math.min(halfW, halfD) + .5), cloth), skirt = new THREE.Mesh(new THREE.BoxGeometry(length, .45, 2 * Math.min(halfW, halfD) + .54), cloth);
    const stand = new THREE.Group(); stand.add(roof, skirt); skirt.position.y = -.3; stand.position.y = 1.55; if (!along) stand.rotation.y = Math.PI / 2;
    stand.traverse(part => { part.userData.arenaDecor = true; }); mesh.add(stand);
  }
  const spots = bushes.flatMap(r => Array.from({ length: Math.round(r.width * r.depth * .9) }, (_, i) => [r.x + ((i * .618) % 1 - .5) * (r.width - .5), r.z + ((i * .377 + .2) % 1 - .5) * (r.depth - .5), i]));
  if (!spots.length) return;
  const blooms = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.17, 0), new THREE.MeshStandardMaterial({ roughness: .9 }), spots.length), at = new THREE.Matrix4(), colors = [0xff8fab, 0xffffff, 0xffd45c, 0xc79bea].map(c => new THREE.Color(c));
  spots.forEach(([x, z, i], n) => { at.makeTranslation(x, 2.55, z); blooms.setMatrixAt(n, at); blooms.setColorAt(n, colors[i % 4]); });
  blooms.userData.arenaDecor = true; overlay.add(blooms);
}

export function addSpringDecor(group, { halfWidth, halfDepth, floorY = 0, margin = 1.6 }) {
  return showArenaDecor(group, 'spring-arena-decor', () => {
    const decor = new THREE.Group(), street = new THREE.Group(); decor.add(street);
    const standard = (color, roughness = .8) => new THREE.MeshStandardMaterial({ color, roughness });
    const lawn = standard(SPRING_COLORS.grass, 1), white = standard(0xfffaf0), box = standard(SPRING_COLORS.wood), green = standard(SPRING_COLORS.leaf, 1), red = standard(SPRING_COLORS.red);
    const flowers = [0xff8fab, 0xffd45c, 0xffffff, 0xb78be0].map(c => standard(c, .9));
    const tree = { wood: box, blossom: standard(SPRING_COLORS.blossom, .95), petal: standard(SPRING_COLORS.petal, .95) };
    const add = (geometry, material, x, y, z) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, floorY + y, z); street.add(m); return m; };
    const x = halfWidth + margin, z = halfDepth + margin;
    // A strip of lawn, then a low white fence.
    for (const s of [-1, 1]) {
      add(new THREE.BoxGeometry(2 * x + 1.2, .14, 1.2), lawn, 0, .08, s * z); add(new THREE.BoxGeometry(1.2, .14, 2 * z - 1.2), lawn, s * x, .08, 0);
      for (const h of [.5, .95]) { add(new THREE.BoxGeometry(2 * x + 3, .12, .1), white, 0, h, s * (z + 1)); add(new THREE.BoxGeometry(.1, .12, 2 * z + 2), white, s * (x + 1), h, 0); }
      for (let i = -Math.floor(x / 1.5); i <= x / 1.5; i++) add(new THREE.BoxGeometry(.24, 1.2, .14), white, i * 1.5, .62, s * (z + 1));
      for (let i = -Math.floor(z / 1.5); i <= z / 1.5; i++) add(new THREE.BoxGeometry(.14, 1.2, .24), white, s * (x + 1), .62, i * 1.5);
      // Flower boxes on the lawn.
      const bed = (px, pz, along) => {
        add(new THREE.BoxGeometry(along ? 2.6 : .8, .45, along ? .8 : 2.6), box, px, .3, pz); add(new THREE.BoxGeometry(along ? 2.4 : .6, .3, along ? .6 : 2.4), green, px, .6, pz);
        for (let i = 0; i < 6; i++) add(new THREE.IcosahedronGeometry(.2, 0), flowers[i % 4], px + (along ? i * .42 - 1.05 : (i % 2) * .3 - .15), .85, pz + (along ? (i % 2) * .3 - .15 : i * .42 - 1.05));
      };
      for (const t of [-.6, 0, .6]) { bed(t * halfWidth, s * z, true); bed(s * x, t * halfDepth, false); }
    }
    // Blossom trees on the corners, small enough to stay out of the match camera.
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) blossomTree(street, tree, sx * (x + 2.2), floorY, sz * (z + 2.2), .62, sx + sz * 2 + 3);
    bakeStatic(street);
    return decor;
  });
}
