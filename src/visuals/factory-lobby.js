import * as THREE from 'three';
import { FACTORY_COLORS, hazardTexture } from './factory-arenas.js?v=2';
import { recolorArena } from './arena-recolor.js?v=1';

// The lobby's stone walls, stairs and pillars load as models after the page starts; tint each one once it is there.
const STONE_MODELS = new Set(['beta-wall-model', 'scarab-temple-stairs', 'beta-obelisk-model']);
const STEEL_TINT = 0x86a6d6; // multiplies the sand-coloured stone texture → grey steel
function tintStone(map) {
  map.traverse(node => {
    if (!STONE_MODELS.has(node.name) || node.userData.factoryTint) return;
    node.userData.factoryTint = true;
    recolorArena(node, material => material.map ? STEEL_TINT : null);
  });
}

// 정식 시즌 1-3 「공장」 lobby. Same placement spots as the ring lobby (props on parapets or outside walkable rooms;
// collision, entrances and teleports are untouched): warning beacons where the flags stood, gear machines where the
// punching bags stood, and a working factory behind the north room. No real lights, so matches look the same.
export function createFactoryLobby(scene, map) {
  const root = new THREE.Group(); root.name = 'official-factory'; map.add(root);
  const backdrop = new THREE.Group(); backdrop.name = 'official-factory-backdrop'; scene.add(backdrop);
  const standard = (color, metalness = .45, roughness = .55) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const glow = (color, strength) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: strength });
  const steel = standard(0x6d7f90), dark = standard(FACTORY_COLORS.dark), orange = standard(FACTORY_COLORS.orange, .2, .6);
  const yellow = standard(FACTORY_COLORS.yellow, .2, .6), pipe = standard(0x93a4b3, .7, .35), wall = standard(0x46525e, .25, .75);
  const hazard = new THREE.MeshStandardMaterial({ map: hazardTexture(), roughness: .8 }), fire = glow(0xff6a1a, 1.7), lit = glow(0xffcf6b, .9), lampMat = glow(FACTORY_COLORS.beacon, 1.6);
  const mesh = (parent, geometry, material, x, y, z) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); parent.add(m); return m; };

  // A gear facing +z: disc, teeth and hub, in one spinning group.
  const gear = (parent, radius, teeth, depth, material, x, y, z) => {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    mesh(g, new THREE.CylinderGeometry(radius, radius, depth, 28), material, 0, 0, 0).rotation.x = Math.PI / 2;
    const cog = new THREE.InstancedMesh(new THREE.BoxGeometry(radius * .3, radius * .3, depth), material, teeth), at = new THREE.Object3D();
    for (let i = 0; i < teeth; i++) {
      const a = i / teeth * Math.PI * 2;
      at.position.set(Math.cos(a) * radius * 1.08, Math.sin(a) * radius * 1.08, 0); at.rotation.z = a; at.updateMatrix(); cog.setMatrixAt(i, at.matrix);
    }
    g.add(cog); mesh(g, new THREE.CylinderGeometry(radius * .32, radius * .32, depth * 1.5, 16), dark, 0, 0, 0).rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) mesh(g, new THREE.CylinderGeometry(radius * .13, radius * .13, depth * 1.25, 10), dark, Math.cos(i * Math.PI / 2 + .78) * radius * .65, Math.sin(i * Math.PI / 2 + .78) * radius * .65, 0).rotation.x = Math.PI / 2;
    return g;
  };

  // Warning beacons on the parapets.
  const post = new THREE.CylinderGeometry(.09, .12, 1.7, 10), base = new THREE.CylinderGeometry(.34, .4, .35, 12), lamp = new THREE.SphereGeometry(.24, 14, 10), cage = new THREE.BoxGeometry(.62, .09, .09);
  const beacons = [];
  for (const [x, z, y] of [[-9,-10,4.1],[9,-10,4.1],[-10,9,4.1],[10,9,4.1],[-10,0,4.1],[10,0,4.1],[-47,-9,8.8],[-47,9,8.8],[47,-9,5.6],[47,9,5.6],[-9,-47,7.4],[9,-47,7.4],[-9,47,10.8],[9,47,10.8]]) {
    const group = new THREE.Group(); group.name = 'factory-beacon'; group.position.set(x, y, z); root.add(group);
    mesh(group, base, hazard, 0, .18, 0); mesh(group, post, dark, 0, 1.05, 0); mesh(group, lamp, lampMat, 0, 2, 0);
    const spin = new THREE.Group(); spin.position.y = 2; group.add(spin);
    mesh(spin, cage, dark, 0, .27, 0); mesh(spin, cage, dark, 0, -.27, 0); mesh(spin, new THREE.BoxGeometry(.06, .6, .34), dark, .3, 0, 0);
    beacons.push({ spin, phase: x * .3 + z * .2 });
  }

  // Gear machines where the punching bags stood.
  const gears = [];
  [[-17,-16],[17,-16],[-23,14],[23,14],[-31,-18],[31,-18]].forEach(([x, z], i) => {
    const group = new THREE.Group(); group.name = 'gear-machine'; group.position.set(x, -2.5, z); root.add(group);
    mesh(group, new THREE.BoxGeometry(1.9, 1.5, 1.3), i % 2 ? steel : orange, 0, .75, 0); mesh(group, new THREE.BoxGeometry(2, .22, 1.4), hazard, 0, 1.55, 0);
    mesh(group, new THREE.CylinderGeometry(.18, .18, 2.2, 10), pipe, -.65, 2.5, -.3); mesh(group, new THREE.BoxGeometry(.2, 1.3, .2), dark, .35, 2.2, 0);
    gears.push({ g: gear(group, .72, 10, .26, i % 2 ? yellow : steel, .35, 2.75, .2), speed: i % 2 ? -.9 : .9 });
  });

  // The factory behind the north room: sawtooth hall, furnace, big gears, chimneys with smoke and a conveyor.
  const hall = new THREE.Group(); hall.name = 'factory-hall'; hall.position.set(0, -2, -84); backdrop.add(hall);
  mesh(hall, new THREE.BoxGeometry(48, 13, 16), wall, 0, 6.5, 0); mesh(hall, new THREE.BoxGeometry(48.6, .8, 16.6), hazard, 0, 1, 0).scale.y = 1.2;
  mesh(hall, new THREE.BoxGeometry(49, .7, 17), steel, 0, 13.2, 0);
  const tooth = new THREE.Shape(); tooth.moveTo(-4, 0); tooth.lineTo(4, 0); tooth.lineTo(4, 4.4); tooth.closePath();
  const roof = new THREE.ExtrudeGeometry(tooth, { depth: 15, bevelEnabled: false }); roof.translate(0, 0, -7.5);
  for (const x of [-20, -12, -4, 4, 12, 20]) mesh(hall, roof, steel, x, 13.5, 0);
  for (const x of [-20, -15, 15, 20]) for (const y of [5, 9.4]) mesh(hall, new THREE.BoxGeometry(3.2, 2.4, .3), lit, x, y, 8.05);
  // Furnace mouth in the middle.
  mesh(hall, new THREE.BoxGeometry(9.6, 8.6, 1.6), dark, 0, 4.4, 8.4); const mouth = mesh(hall, new THREE.BoxGeometry(6.8, 5.4, .4), fire, 0, 3.8, 9.2);
  mesh(hall, new THREE.BoxGeometry(9.8, .8, 1.8), hazard, 0, 8.9, 8.4);
  for (const x of [-2.2, 0, 2.2]) mesh(hall, new THREE.BoxGeometry(.3, 5.4, .3), dark, x, 3.8, 9.6);
  const big = [[gear(hall, 3, 14, .9, yellow, -9.4, 9.6, 9.1), .35], [gear(hall, 2, 10, .9, orange, -13.6, 6, 9.1), -.49], [gear(hall, 3, 14, .9, orange, 9.4, 9.6, 9.1), -.35], [gear(hall, 2, 10, .9, yellow, 13.6, 6, 9.1), .49]];
  const stack = new THREE.CylinderGeometry(1.7, 2.3, 22, 20), collar = new THREE.CylinderGeometry(1.95, 1.95, 1, 20), smokeGeometry = new THREE.IcosahedronGeometry(1.6, 1), puffs = [];
  for (const [x, z, h] of [[-27.5, -2, 11], [27.5, -2, 11], [-16, -5, 16], [16, -5, 16]]) {
    mesh(hall, stack, dark, x, h, z); mesh(hall, collar, yellow, x, h + 7.5, z); mesh(hall, collar, orange, x, h + 10.6, z);
    for (let i = 0; i < 4; i++) {
      const puff = mesh(hall, smokeGeometry, new THREE.MeshBasicMaterial({ color: 0xc5ced6, transparent: true, opacity: 0, depthWrite: false }), x, h + 11, z);
      puffs.push({ puff, x, y: h + 11.5, phase: i / 4 + Math.abs(x) * .013 });
    }
  }
  // Conveyor in front of the hall carrying crates past the furnace.
  mesh(hall, new THREE.BoxGeometry(46, .5, 3.4), dark, 0, 1.6, 14); mesh(hall, new THREE.BoxGeometry(46, .45, .3), hazard, 0, 1.75, 15.8);
  for (let x = -21; x <= 21; x += 7) mesh(hall, new THREE.BoxGeometry(.7, 1.6, 3), steel, x, .7, 14);
  const crateGeometry = new THREE.BoxGeometry(2.1, 1.9, 2.1), bandGeometry = new THREE.BoxGeometry(2.18, .35, 2.18), crates = [];
  for (let i = 0; i < 7; i++) { const crate = mesh(hall, crateGeometry, i % 2 ? orange : steel, 0, 2.8, 14); mesh(crate, bandGeometry, i % 2 ? dark : yellow, 0, 0, 0); crates.push(crate); }

  let nextTint = 0;
  return {
    root, backdrop, hall,
    update(time) {
      if (time >= nextTint && map.visible) { nextTint = time + .5; tintStone(map); }
      for (const { spin, phase } of beacons) spin.rotation.y = time * 3 + phase;
      for (const { g, speed } of gears) g.rotation.z = time * speed;
      for (const [g, speed] of big) g.rotation.z = time * speed;
      crates.forEach((crate, i) => { crate.position.x = (time * 1.6 + i * 6.4) % 44.8 - 22.4; });
      for (const { puff, x, y, phase } of puffs) {
        const t = (time * .11 + phase) % 1;
        puff.position.set(x + t * 5, y + t * 13, puff.position.z); puff.scale.setScalar(.7 + t * 2); puff.material.opacity = .5 * Math.min(1, t * 6) * (1 - t);
      }
      mouth.material.emissiveIntensity = 1.6 + Math.sin(time * 5) * .2 + Math.sin(time * 8.3) * .12;
      lampMat.emissiveIntensity = 1.3 + Math.sin(time * 4) * .6;
    },
  };
}
