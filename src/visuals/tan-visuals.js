import * as THREE from 'three';

// Tan's bullet: a short brass round pointing along +z. Later guns fire longer, brighter rounds.
export function createTanBullet(gun) {
  const heavy = !!(gun?.pierce || gun?.stream), pellet = !!gun?.spread;
  const root = new THREE.Group(), length = heavy ? .62 : pellet ? .26 : .42, width = heavy ? .1 : .12;
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(width, width, length, 8), new THREE.MeshStandardMaterial({ color: 0xc9964a, metalness: .55, roughness: .35, emissive: 0x7a4a12, emissiveIntensity: .7 }));
  const tip = new THREE.Mesh(new THREE.ConeGeometry(width, .2, 8), new THREE.MeshStandardMaterial({ color: gun?.stream ? 0xff6a2a : 0xfff0c0, emissive: gun?.stream ? 0xff4a10 : 0xffc860, emissiveIntensity: .9 }));
  shell.rotation.x = tip.rotation.x = Math.PI / 2; tip.position.z = length / 2 + .1;
  root.add(shell, tip);
  return root;
}

// The practice arena has no shared projectile drawing, so Tan's bullets are drawn here (matches use createTanBullet directly).
export function createTanPracticeVisuals(scene, groundHeightAt, createBullet = p => createTanBullet(p.gun)) {
  const meshes = new Map();
  function dispose(mesh) {
    scene.remove(mesh);
    mesh.traverse(part => { part.geometry?.dispose(); part.material?.dispose(); });
  }
  return {
    update(world) {
      const visible = new Set();
      for (const p of world.projectiles) if (p.kind === 'tanBullet') {
        visible.add(p.key);
        let mesh = meshes.get(p.key);
        if (!mesh) {
          mesh = createBullet(p); mesh.rotation.y = Math.PI / 2 - p.yaw;
          mesh.userData.launchY = groundHeightAt(p.origin.x, p.origin.z) + 1.3; // the same height as in a match
          meshes.set(p.key, mesh); scene.add(mesh);
        }
        mesh.position.set(p.x, mesh.userData.launchY, p.z);
      }
      for (const [key, mesh] of meshes) if (!visible.has(key)) { dispose(mesh); meshes.delete(key); }
    },
    clear() { for (const mesh of meshes.values()) dispose(mesh); meshes.clear(); },
  };
}
