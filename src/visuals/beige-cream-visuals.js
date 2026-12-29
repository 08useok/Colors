import * as THREE from 'three';
const STEEL = 0xe9eef2, THREAD = 0xe0705c, CREAM = 0xfff3c4, GLASS = 0xbfe9f5;
const paint = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: .45, ...extra });
const part = (root, geometry, material, x = 0, y = 0, z = 0) => { const mesh = new THREE.Mesh(geometry, material); mesh.position.set(x, y, z); root.add(mesh); return mesh; };

// Shapes point along +z, the way the page turns oriented shots.
export function createBeigeNeedle(scale = 1) {
  const root = new THREE.Group(), steel = paint(STEEL, { metalness: .6, roughness: .25, emissive: 0x59636b, emissiveIntensity: .4 }), body = new THREE.Group();
  part(body, new THREE.CylinderGeometry(.055, .055, .8, 8), steel); part(body, new THREE.ConeGeometry(.055, .28, 8), steel, 0, .54);
  part(body, new THREE.TorusGeometry(.085, .028, 6, 14), steel, 0, -.46); part(body, new THREE.TorusGeometry(.07, .025, 6, 12), paint(THREAD), 0, -.3).rotation.x = Math.PI / 2;
  body.rotation.x = Math.PI / 2; root.add(body); root.scale.setScalar(scale); return root;
}
export function createYarnBall() {
  const root = new THREE.Group(), wool = paint(THREAD, { roughness: .9 }), light = paint(0xf0937f, { roughness: .9 });
  part(root, new THREE.SphereGeometry(.34, 16, 12), wool);
  for (let i = 0; i < 6; i++) part(root, new THREE.TorusGeometry(.345, .03, 5, 24), i % 2 ? light : wool).rotation.set(i * .9, i * 1.3, 0);
  return root;
}
export function createCreamBottle(glass = false) {
  const root = new THREE.Group();
  part(root, new THREE.CylinderGeometry(.2, .22, .42, 12), paint(CREAM)); part(root, new THREE.CylinderGeometry(.11, .19, .14, 12), paint(glass ? GLASS : 0xffffff), 0, .28); part(root, new THREE.CylinderGeometry(.12, .12, .08, 12), paint(glass ? 0x58b9d6 : 0xd98f5a), 0, .39);
  return root;
}
export function createGlassShard() {
  const root = new THREE.Group(); part(root, new THREE.OctahedronGeometry(.16), paint(GLASS, { transparent: true, opacity: .85, emissive: 0x4aa6c2, emissiveIntensity: .5 })).scale.set(.55, .35, 1.5); return root;
}
// Shards left on the ground: broken pieces and a thin disc showing where they hurt (red for an enemy's).
function createGroundGlass(radius, hostile) {
  const root = new THREE.Group(), glass = paint(GLASS, { transparent: true, opacity: .9, emissive: 0x4aa6c2, emissiveIntensity: .5 });
  for (let i = 0; i < 7; i++) { const piece = part(root, new THREE.TetrahedronGeometry(.13 + (i % 3) * .04), glass, Math.cos(i * 2.4) * radius * (.12 + i * .11), .06, Math.sin(i * 2.4) * radius * (.12 + i * .11)); piece.scale.set(1, .6, 1.7); piece.rotation.set(i * 1.1, i * 1.9, .3); }
  const disc = part(root, new THREE.CircleGeometry(radius, 32), new THREE.MeshBasicMaterial({ color: hostile ? 0xff6b6b : 0x8fe3f7, transparent: true, opacity: .22, depthWrite: false }), 0, .03);
  disc.rotation.x = -Math.PI / 2; return root;
}
export const beigeCreamProjectile = p => p.kind === 'pin' ? createBeigeNeedle() : p.kind === 'yarn' ? createYarnBall() : p.kind === 'creamBottle' ? createCreamBottle(p.glass) : p.kind === 'glass' ? createGlassShard() : null;

export function createBeigeCreamVisuals(scene, groundHeightAt) {
  const meshes = new Map(), effects = [];
  const at = (x, z, y) => new THREE.Vector3(x, groundHeightAt(x, z) + y, z);
  function dispose(mesh) {
    scene.remove(mesh); const used = new Set();
    mesh.traverse(item => { if (item.geometry) used.add(item.geometry); if (item.material) used.add(item.material); });
    for (const item of used) item.dispose();
  }
  return {
    // drawShots: the practice arena has no shared projectile drawing.
    update(world, drawShots = false, observer = null) {
      const visible = new Set();
      const get = (key, make) => { visible.add(key); let mesh = meshes.get(key); if (!mesh) { mesh = make(); meshes.set(key, mesh); scene.add(mesh); } return mesh; };
      const thread = (key, a, to) => {
        const line = get(key, () => new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 1, 6), paint(THREAD, { roughness: .9 }))), from = at(a.x, a.z, 1.05);
        line.position.copy(from).add(to).multiplyScalar(.5); line.scale.y = Math.max(.01, from.distanceTo(to)); line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
      };
      for (const p of world.projectiles) {
        if (world.time < p.start) continue;
        if (p.kind === 'yarn') thread(`thread:${p.key}`, p.owner, at(p.x, p.z, 1.1));
        if (!drawShots) continue;
        const mesh = ['pin', 'yarn', 'creamBottle', 'glass'].includes(p.kind) ? get(`shot:${p.key}`, () => beigeCreamProjectile(p)) : null; if (!mesh) continue;
        const t = Math.min(1, p.traveled / Math.max(.01, p.reach));
        mesh.position.copy(at(p.x, p.z, p.kind === 'creamBottle' ? 1.1 * (1 - t) + Math.sin(t * Math.PI) * 3 + .3 : 1.1));
        if (p.kind === 'creamBottle') mesh.rotation.x = world.time * 8; else mesh.rotation.y = Math.PI / 2 - p.yaw;
      }
      for (const zone of world.zones) if (zone.kind === 'glassShard') {
        const mesh = get(`glass:${zone.key}`, () => createGroundGlass(zone.radius, Boolean(observer && zone.owner !== observer && !(observer.team && zone.owner.team === observer.team))));
        mesh.position.copy(at(zone.x, zone.z, 0)); mesh.rotation.y = zone.yaw; mesh.visible = true;
      }
      for (const b of world.actors) {
        if (b.pull && b.hp > 0) {
          thread(`pull:${b.key}`, b.pull.by, at(b.x, b.z, 1.05));
          const wrap = get(`wrap:${b.key}`, () => { const root = new THREE.Group(), wool = paint(THREAD, { roughness: .9 }); for (let i = 0; i < 4; i++) { const ring = part(root, new THREE.TorusGeometry(.62, .05, 6, 28), wool, 0, .6 + i * .28); ring.rotation.set(Math.PI / 2 + (i % 2 ? .18 : -.18), 0, 0); } return root; });
          wrap.position.copy(at(b.x, b.z, 0));
        }
        if (b.flight && b.hp > 0 && (!observer || !world.hidden(b, observer))) {
          // Whipped-cream puffs under the flyer, and a shadow where it is.
          const puff = get(`flight:${b.key}`, () => { const root = new THREE.Group(), foam = paint(CREAM, { roughness: .95 }); for (let i = 0; i < 5; i++) part(root, new THREE.SphereGeometry(.24 - i * .025, 10, 8), foam, Math.cos(i * 2.4) * .28, 0, Math.sin(i * 2.4) * .28); const shade = part(root, new THREE.CircleGeometry(.6, 24), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .28, depthWrite: false })); shade.rotation.x = -Math.PI / 2; root.userData.shade = shade; return root; });
          puff.position.copy(at(b.x, b.z, (b.flightHeight ?? 0) + .02)); puff.rotation.y = world.time * 7; puff.userData.shade.position.y = .06 - (b.flightHeight ?? 0);
        }
      }
      for (let i = effects.length - 1; i >= 0; i--) {
        const e = effects[i], t = (world.time - e.at) / .28;
        if (t >= 1 || t < 0) { dispose(e.mesh); effects.splice(i, 1); continue; }
        // The needle's eye stays in front of the chest, in her hands.
        const reach = 1.35 + Math.sin(Math.min(1, t * 1.6) * Math.PI) * (e.range - 2.1);
        e.mesh.position.copy(at(e.owner.x + Math.cos(e.yaw) * reach, e.owner.z + Math.sin(e.yaw) * reach, 1.15));
      }
      for (const [key, mesh] of meshes) if (!visible.has(key)) { dispose(mesh); meshes.delete(key); }
    },
    stab(event) { const mesh = createBeigeNeedle(1.7); mesh.rotation.y = Math.PI / 2 - event.yaw; mesh.position.copy(at(event.owner.x, event.owner.z, 1)); scene.add(mesh); effects.push({ mesh, at: event.time, owner: event.owner, yaw: event.yaw, range: event.range }); },
    clear() { for (const mesh of meshes.values()) dispose(mesh); meshes.clear(); for (const e of effects.splice(0)) dispose(e.mesh); },
  };
}
