import * as THREE from 'three';

// 정식 시즌 1-2 (Maroon's launch) lobby, 「챔피언의 링」. Uses the Christmas decor's placement spots (props on parapets
// or outside walkable rooms; collision, entrances and teleports are untouched): Maroon flags where the small trees
// stood, punching bags where the candy canes stood, and a boxing ring with sweeping spotlights behind the north room.
export const RING_COLORS = { maroon: 0x800000, darkMaroon: 0x4a0606, gold: 0xf2c14e, black: 0x120808, rope: 0xf7efe2, canvas: 0xe9dcc6 };

export function createChampionRingLobby(scene, map) {
  const root = new THREE.Group(); root.name = 'official-champion-ring'; map.add(root);
  const backdrop = new THREE.Group(); backdrop.name = 'official-champion-ring-backdrop'; scene.add(backdrop);
  const standard = (color, metalness = .05, roughness = .7) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const maroon = standard(RING_COLORS.maroon, .1, .55), dark = standard(RING_COLORS.darkMaroon), gold = standard(RING_COLORS.gold, .75, .3);
  const black = standard(RING_COLORS.black, .2, .6), rope = standard(RING_COLORS.rope, 0, .8), canvas = standard(RING_COLORS.canvas, 0, .95);
  const mesh = (parent, geometry, material, x, y, z) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); parent.add(m); return m; };

  // Maroon flags with a gold glove mark on the parapets.
  const pole = new THREE.CylinderGeometry(.06, .06, 2.6, 8), cloth = new THREE.PlaneGeometry(1.1, 1.5, 6, 1), glove = new THREE.SphereGeometry(.2, 10, 8);
  const flags = [];
  for (const [x, z, y] of [[-9,-10,4.1],[9,-10,4.1],[-10,9,4.1],[10,9,4.1],[-10,0,4.1],[10,0,4.1],[-47,-9,8.8],[-47,9,8.8],[47,-9,5.6],[47,9,5.6],[-9,-47,7.4],[9,-47,7.4],[-9,47,10.8],[9,47,10.8]]) {
    const group = new THREE.Group(); group.name = 'maroon-flag'; group.position.set(x, y, z); root.add(group);
    mesh(group, pole, gold, 0, 1.3, 0);
    const flag = mesh(group, cloth.clone(), new THREE.MeshStandardMaterial({ color: RING_COLORS.maroon, side: THREE.DoubleSide, roughness: .8 }), .58, 1.85, 0);
    mesh(flag, glove, gold, 0, 0, .02).scale.set(1, 1, .3);
    flags.push({ flag, base: flag.geometry.attributes.position.array.slice(), phase: x * .3 + z * .2 });
  }

  // Punching bags where the candy canes stood.
  const bag = new THREE.CylinderGeometry(.42, .38, 1.8, 14), chain = new THREE.CylinderGeometry(.03, .03, 1.2, 6), stand = new THREE.BoxGeometry(.16, 3.4, .16), arm = new THREE.BoxGeometry(1, .14, .14);
  const bags = [];
  [[-17,-16],[17,-16],[-23,14],[23,14],[-31,-18],[31,-18]].forEach(([x, z], i) => {
    const group = new THREE.Group(); group.name = 'punching-bag'; group.position.set(x, -2.5, z); root.add(group);
    mesh(group, stand, black, -.5, 1.7, 0); mesh(group, arm, black, 0, 3.35, 0);
    const swing = new THREE.Group(); swing.position.set(0, 3.3, 0); group.add(swing);
    mesh(swing, chain, gold, 0, -.6, 0); mesh(swing, bag, i % 2 ? dark : maroon, 0, -2.05, 0);
    bags.push({ swing, phase: i * 1.7 });
  });

  // A boxing ring behind the north room, where the grand tree stood: canvas, four corner posts, three ropes a side.
  const ring = new THREE.Group(); ring.name = 'champion-ring'; ring.position.set(0, -2, -80); backdrop.add(ring);
  const SIZE = 24, H = 2.4;
  mesh(ring, new THREE.BoxGeometry(SIZE + 2, H, SIZE + 2), black, 0, H / 2, 0);
  mesh(ring, new THREE.BoxGeometry(SIZE, .2, SIZE), canvas, 0, H + .1, 0);
  mesh(ring, new THREE.BoxGeometry(SIZE + 2.2, .5, SIZE + 2.2), maroon, 0, H - .3, 0);
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => [sx * SIZE / 2, sz * SIZE / 2]);
  corners.forEach(([x, z], i) => {
    mesh(ring, new THREE.CylinderGeometry(.35, .35, 6, 12), i % 2 ? gold : maroon, x, H + 3, z);
    mesh(ring, new THREE.SphereGeometry(.5, 12, 10), gold, x, H + 6.1, z);
  });
  for (let i = 0; i < 4; i++) {
    const [x1, z1] = corners[i], [x2, z2] = corners[(i + 1) % 4], length = Math.hypot(x2 - x1, z2 - z1);
    for (const h of [1.4, 2.8, 4.2]) {
      const r = mesh(ring, new THREE.CylinderGeometry(.12, .12, length, 8), rope, (x1 + x2) / 2, H + h, (z1 + z2) / 2);
      r.rotation.z = Math.PI / 2; r.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    }
  }
  // Big gold belt hanging above the ring.
  const belt = new THREE.Group(); belt.position.set(0, H + 16, 0); ring.add(belt);
  mesh(belt, new THREE.TorusGeometry(3.2, .55, 10, 40), dark, 0, 0, 0);
  mesh(belt, new THREE.CylinderGeometry(1.6, 1.6, .5, 24), gold, 0, 0, .3).rotation.x = Math.PI / 2;

  // Sweeping spotlight beams (transparent cones, no real light so matches look the same).
  const beams = [];
  const beamGeometry = new THREE.ConeGeometry(4, 34, 24, 1, true);
  beamGeometry.translate(0, -17, 0);
  for (const [x, z, color, phase] of [[-18, -10, RING_COLORS.gold, 0], [18, -10, 0xfff1d0, 1.6], [0, 14, RING_COLORS.gold, 3.1]]) {
    const beam = mesh(ring, beamGeometry, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide }), x, H + 34, z);
    beams.push({ beam, phase });
  }

  return {
    root, backdrop, ring, beams,
    update(time) {
      for (const { beam, phase } of beams) {
        beam.rotation.z = Math.sin(time * .6 + phase) * .45; beam.rotation.x = Math.cos(time * .45 + phase) * .25;
        beam.material.opacity = .12 + .08 * Math.abs(Math.sin(time * 1.3 + phase));
      }
      for (const { swing, phase } of bags) swing.rotation.z = Math.sin(time * 2.2 + phase) * .12;
      belt.rotation.y = time * .5;
      for (const { flag, base, phase } of flags) {
        const p = flag.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) p.array[i * 3 + 2] = base[i * 3 + 2] + Math.sin(time * 3 + base[i * 3] * 3 + phase) * .08 * (base[i * 3] + .55);
        p.needsUpdate = true;
      }
    },
  };
}
