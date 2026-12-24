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
