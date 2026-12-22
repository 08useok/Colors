import * as THREE from 'three';

const BRASS = 0xc58b3a, BROWN = 0x653700, GREEN = 0x7dffa0;

// Brown's gear: a flat brass cog that lies in the ground plane and spins while it flies.
export function createBrownGear(radius = .3) {
  const root = new THREE.Group(), spinner = new THREE.Group(), size = radius * 1.35;
  const metal = new THREE.MeshStandardMaterial({ color: BRASS, metalness: .45, roughness: .4, emissive: 0x4a2a08, emissiveIntensity: .5 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(size * .72, size * .22, 8, 20), metal);
  ring.rotation.x = Math.PI / 2;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(size * .28, size * .28, size * .4, 10), new THREE.MeshStandardMaterial({ color: BROWN, roughness: .6 }));
  spinner.add(ring, hub);
  for (let i = 0; i < 8; i++) {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(size * .34, size * .34, size * .28), metal), angle = i * Math.PI / 4;
    tooth.position.set(Math.cos(angle) * size, 0, Math.sin(angle) * size); tooth.rotation.y = -angle;
    spinner.add(tooth);
  }
  root.add(spinner); root.userData.spinner = spinner;
  return root;
}

function createStation(radius) {
  const root = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: BROWN, roughness: .7 }), brass = new THREE.MeshStandardMaterial({ color: BRASS, metalness: .4, roughness: .45 });
  const glow = new THREE.MeshStandardMaterial({ color: GREEN, emissive: GREEN, emissiveIntensity: .9 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.6, .75, .35, 12), wood); base.position.y = .18;
  const column = new THREE.Mesh(new THREE.CylinderGeometry(.32, .42, .8, 12), brass); column.position.y = .75;
  const cross = new THREE.Group(); cross.position.y = 1.55;
  cross.add(new THREE.Mesh(new THREE.BoxGeometry(.62, .2, .2), glow), new THREE.Mesh(new THREE.BoxGeometry(.2, .62, .2), glow));
  const gear = createBrownGear(.42); gear.position.y = 1.16;
  const area = new THREE.Mesh(new THREE.CircleGeometry(radius, 40), new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: .1, depthWrite: false }));
  const edge = new THREE.Mesh(new THREE.RingGeometry(radius - .09, radius, 48), new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: .6, depthWrite: false, side: THREE.DoubleSide }));
  area.rotation.x = edge.rotation.x = -Math.PI / 2; area.position.y = .03; edge.position.y = .04;
  // Health bar: the fill shrinks toward its left edge.
  const bar = new THREE.Group(); bar.position.y = 2.25;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .2), new THREE.MeshBasicMaterial({ color: 0x1b1b1b, depthTest: false }));
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(1.42, .13), new THREE.MeshBasicMaterial({ color: GREEN, depthTest: false }));
  fill.position.z = .01; back.renderOrder = 20; fill.renderOrder = 21; bar.add(back, fill);
  root.add(base, column, cross, gear, area, edge, bar);
  root.userData = { cross, gear, bar, fill, area, edge };
  return root;
}

export function createBrownVisuals(scene, groundHeightAt) {
  const meshes = new Map();
  function dispose(mesh) {
    scene.remove(mesh);
    const used = new Set();
    mesh.traverse(part => { if (part.geometry) used.add(part.geometry); if (part.material) used.add(part.material); });
    for (const item of used) item.dispose();
  }
  return {
    // drawGears: the practice arena has no shared projectile drawing, so gears are drawn here too.
    update(world, camera, drawGears = false, observer = null) {
      const visible = new Set();
      for (const actor of world.actors) if (actor.isHealStation && actor.hp > 0) {
        const key = `station:${actor.key}`; visible.add(key);
        let mesh = meshes.get(key);
        if (!mesh) { mesh = createStation(actor.owner.u.radius); meshes.set(key, mesh); scene.add(mesh); }
        const { cross, gear, bar, fill, area, edge } = mesh.userData, enemy = observer && observer !== actor.owner && actor.team !== observer.team;
        mesh.position.set(actor.x, groundHeightAt(actor.x, actor.z), actor.z);
        cross.rotation.y = world.time * 1.6; gear.rotation.y = world.time * 2.4;
        const ratio = Math.max(0, Math.min(1, actor.hp / actor.d.maxHealth));
        fill.scale.x = Math.max(.001, ratio); fill.position.x = -.71 * (1 - ratio);
        for (const part of [fill, area, edge]) part.material.color.setHex(enemy ? 0xff6b5e : GREEN);
        bar.quaternion.copy(camera.quaternion);
        mesh.visible = !observer || !world.hidden(actor, observer);
      }
      if (drawGears) for (const p of world.projectiles) if (p.kind === 'gear') {
        const key = `gear:${p.key}`; visible.add(key);
        let mesh = meshes.get(key);
        if (!mesh) { mesh = createBrownGear(p.radius); meshes.set(key, mesh); scene.add(mesh); }
        mesh.position.set(p.x, groundHeightAt(p.x, p.z) + 1.1, p.z);
        mesh.userData.spinner.rotation.y = world.time * 18;
      }
      for (const [key, mesh] of meshes) if (!visible.has(key)) { dispose(mesh); meshes.delete(key); }
    },
    clear() { for (const mesh of meshes.values()) dispose(mesh); meshes.clear(); },
  };
}
