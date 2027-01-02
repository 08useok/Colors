import * as THREE from 'three';
import { createPanCatch } from './pan-catch.js?v=1';
const CLOVER = 0x45b85a, CLOVER_DARK = 0x2c8a41, IRON = 0x3c4046, WOOD = 0x8a5a33, OIL = 0xd9b53a;
const paint = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: .5, ...extra });
const part = (root, geometry, material, x = 0, y = 0, z = 0) => { const mesh = new THREE.Mesh(geometry, material); mesh.position.set(x, y, z); root.add(mesh); return mesh; };

// A flat four-leaf clover lying on the ground plane.
function cloverGeometry(size) {
  const shape = new THREE.Shape();
  for (let i = 0; i <= 64; i++) { const t = i / 64 * Math.PI * 2, r = size * (.3 + .7 * Math.sqrt(Math.abs(Math.sin(t * 2)))); shape[i ? 'lineTo' : 'moveTo'](Math.cos(t) * r, Math.sin(t) * r); }
  return new THREE.ExtrudeGeometry(shape, { depth: size * .22, bevelEnabled: false }).rotateX(-Math.PI / 2);
}
export function createCloverShot() {
  const root = new THREE.Group(), leaf = paint(CLOVER, { emissive: CLOVER_DARK, emissiveIntensity: .5 });
  part(root, cloverGeometry(.4), leaf); part(root, new THREE.CylinderGeometry(.03, .03, .3, 6), paint(CLOVER_DARK), 0, 0, -.2).rotation.x = Math.PI / 2; return root;
}
export function createFryingPan(fire = false) {
  const root = new THREE.Group(), iron = paint(IRON, { metalness: .5, roughness: .4 });
  part(root, new THREE.CylinderGeometry(.62, .52, .16, 24), iron); part(root, new THREE.CylinderGeometry(.54, .54, .02, 24), paint(fire ? 0xff7a2a : 0x5a6068, fire ? { emissive: 0xff5a10, emissiveIntensity: 1 } : {}), 0, .085);
  const handle = part(root, new THREE.CylinderGeometry(.06, .075, .62, 8), paint(WOOD), 0, .04, -.9); handle.rotation.x = Math.PI / 2;
  if (fire) for (let i = 0; i < 6; i++) part(root, new THREE.ConeGeometry(.13, .42, 6), paint(0xffa02e, { emissive: 0xff6a10, emissiveIntensity: 1 }), Math.cos(i * 1.05) * .34, .28, Math.sin(i * 1.05) * .34);
  return root;
}
const createOilJug = () => { const root = new THREE.Group(); part(root, new THREE.CylinderGeometry(.18, .22, .46, 12), paint(OIL, { transparent: true, opacity: .9 })); part(root, new THREE.CylinderGeometry(.07, .12, .16, 10), paint(0x808010), 0, .3); return root; };
function createBurn() {
  const root = new THREE.Group(), flame = paint(0xff9a2e, { emissive: 0xff5a10, emissiveIntensity: 1, transparent: true, opacity: .9 }), cone = new THREE.ConeGeometry(.24, .95, 7);
  for (let i = 0; i < 7; i++) part(root, cone, flame, Math.cos(i * .9) * .95, .6 + (i % 3) * .45, Math.sin(i * .9) * .95);
  return root;
}
function createOil(radius, hostile) {
  const root = new THREE.Group();
  part(root, new THREE.CircleGeometry(radius, 48), paint(OIL, { transparent: true, opacity: .5, roughness: .08, metalness: .25, depthWrite: false }), 0, .03).rotation.x = -Math.PI / 2;
  part(root, new THREE.RingGeometry(radius - .1, radius, 48), new THREE.MeshBasicMaterial({ color: hostile ? 0xff6b6b : 0xfff0a0, transparent: true, opacity: .8, depthWrite: false }), 0, .04).rotation.x = -Math.PI / 2;
  const fire = new THREE.Group(), flame = paint(0xff9a2e, { emissive: 0xff5a10, emissiveIntensity: 1, transparent: true, opacity: .9 }), cone = new THREE.ConeGeometry(.26, .9, 7);
  for (let i = 0; i < 20; i++) { const r = radius * Math.sqrt((i + .5) / 20) * .93; part(fire, cone, flame, Math.cos(i * 2.4) * r, .42, Math.sin(i * 2.4) * r); }
  fire.visible = false; root.add(fire); root.userData.fire = fire; return root;
}
export const cloverOliveProjectile = p => p.kind === 'clover' ? createCloverShot() : p.kind === 'pan' ? createFryingPan(p.fire) : null;

export function createCloverOliveVisuals(scene, groundHeightAt, { onPanCaught } = {}) {
  const meshes = new Map(), jugs = [], panCatch = createPanCatch(onPanCaught), spot = new THREE.Matrix4();
  const at = (x, z, y) => new THREE.Vector3(x, groundHeightAt(x, z) + y, z);
  function dispose(mesh) {
    scene.remove(mesh); const used = new Set();
    mesh.traverse(item => { if (item.geometry) used.add(item.geometry); if (item.material) used.add(item.material); if (item.isInstancedMesh) item.dispose(); });
    for (const item of used) item.dispose();
  }
  return {
    // drawShots: the practice arena has no shared projectile drawing.
    update(world, drawShots = false, observer = null) {
      const visible = new Set(), hostile = a => Boolean(observer && a !== observer && !(observer.team && a.team === observer.team));
      const get = (key, make) => { visible.add(key); let mesh = meshes.get(key); if (!mesh) { mesh = make(); meshes.set(key, mesh); scene.add(mesh); } return mesh; };
      panCatch.update(world);
      if (drawShots) for (const p of world.projectiles) {
        if (world.time < p.start || !['clover', 'pan'].includes(p.kind)) continue;
        const mesh = get(`shot:${p.key}`, () => cloverOliveProjectile(p)); mesh.position.copy(at(p.x, p.z, 1.1)); mesh.rotation.y = world.time * 14;
      }
      for (const a of world.actors) {
        if (!a.d.orbits || !(a.luck > 0) || a.hp <= 0 || (observer && a !== observer && world.hidden(a, observer))) continue;
        // Two looks by side, so the page's own clovers and an enemy's are told apart; the ring marks how far they reach.
        const foe = hostile(a), clovers = world.orbitClovers(a);
        const leaves = get(`orbit:${a.key}`, () => { const mesh = new THREE.InstancedMesh(cloverGeometry(.36), paint(foe ? 0xa9c94a : CLOVER, { emissive: foe ? 0x7a3a1a : CLOVER_DARK, emissiveIntensity: .55 }), a.d.luckMax); mesh.frustumCulled = false; return mesh; });
        leaves.count = clovers.length; const y = groundHeightAt(a.x, a.z) + .75;
        clovers.forEach((c, i) => { spot.makeRotationY(world.time * 3 + i); spot.setPosition(c.x, y, c.z); leaves.setMatrixAt(i, spot); }); leaves.instanceMatrix.needsUpdate = true;
        const reach = a.d.orbits[clovers.at(-1).ring].radius + a.d.orbitSize, ring = get(`reach:${a.key}`, () => { const mesh = new THREE.Mesh(new THREE.RingGeometry(.975, 1, 64), new THREE.MeshBasicMaterial({ color: foe ? 0xff6b6b : 0x8ff0a0, transparent: true, opacity: .5, depthWrite: false })); mesh.rotation.x = -Math.PI / 2; return mesh; });
        ring.position.copy(at(a.x, a.z, .05)); ring.scale.set(reach, reach, 1);
      }
      for (const a of world.actors) {
        if (!a.burn || a.hp <= 0 || (observer && a !== observer && world.hidden(a, observer))) continue;
        const burn = get(`burn:${a.key}`, createBurn); burn.position.copy(at(a.x, a.z, 0)); burn.rotation.y = world.time * 1.5;
        burn.children.forEach((flame, i) => { flame.scale.y = .8 + Math.sin(world.time * 13 + i * 1.7) * .3; });
      }
      for (const zone of world.zones) if (zone.kind === 'oil') {
        const mesh = get(`oil:${zone.key}`, () => createOil(zone.radius, hostile(zone.owner))); mesh.position.copy(at(zone.x, zone.z, 0));
        const fire = mesh.userData.fire; fire.visible = !!zone.burning;
        if (fire.visible) fire.children.forEach((flame, i) => { flame.scale.y = .8 + Math.sin(world.time * 13 + i * 1.7) * .3; });
      }
      for (let i = jugs.length - 1; i >= 0; i--) {
        const j = jugs[i], t = (world.time - j.at) / j.delay;
        if (t >= 1 || t < 0) { dispose(j.mesh); jugs.splice(i, 1); continue; }
        j.mesh.position.copy(at(j.from.x + (j.x - j.from.x) * t, j.from.z + (j.z - j.from.z) * t, 1.2 * (1 - t) + Math.sin(t * Math.PI) * 2.6)); j.mesh.rotation.x = t * 9;
      }
      for (const [key, mesh] of meshes) if (!visible.has(key)) { dispose(mesh); meshes.delete(key); }
    },
    throwOil(event) { const mesh = createOilJug(); mesh.position.copy(at(event.from.x, event.from.z, 1.2)); scene.add(mesh); jugs.push({ mesh, at: event.time, delay: event.delay, from: event.from, x: event.x, z: event.z }); },
    clear() { panCatch.clear(); for (const mesh of meshes.values()) dispose(mesh); meshes.clear(); for (const j of jugs.splice(0)) dispose(j.mesh); },
  };
}
