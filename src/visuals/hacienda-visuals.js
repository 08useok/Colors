import * as THREE from 'three';
import { hexCells } from '../config/hacienda.js?v=8';

const GOLD = 0xd9b23c, WOOD = 0x9e8022, ENEMY = 0xff5b46, FLASH = .35;

// Aim guide: up to five hexagon outlines. Local +z is the aim direction; corners point along it, like the engine's cells.
export function createHexAim() {
  const root = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(.92, 1, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, toneMapped: false, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.set(-Math.PI / 2, 0, Math.PI / 6); root.add(ring);
  }
  root.visible = false;
  return root;
}
export function updateHexAim(root, { distance, radius, count }) {
  const cells = hexCells({ x: 0, z: 0 }, 0, radius, count);
  root.children.forEach((ring, i) => {
    ring.visible = i < count; ring.scale.setScalar(radius);
    if (cells[i]) ring.position.set(cells[i].z, 0, distance + cells[i].x);
  });
}

function createCell(radius, fence) {
  const root = new THREE.Group(), flat = (geometry, opacity) => {
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }));
    mesh.rotation.x = -Math.PI / 2; root.add(mesh); return mesh;
  };
  const base = flat(new THREE.CircleGeometry(radius, 6), .16), fill = flat(new THREE.CircleGeometry(radius, 6), .34), edge = flat(new THREE.RingGeometry(radius * .93, radius, 6), .9);
  base.position.y = .03; fill.position.y = .04; edge.position.y = .05;
  let rails = null;
  if (fence) {
    rails = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: WOOD, roughness: .75 });
    for (let i = 0; i < 6; i++) {
      const at = i * Math.PI / 3, side = at + Math.PI / 6, flatReach = radius * Math.sqrt(3) / 2 * .97;
      const post = new THREE.Mesh(new THREE.BoxGeometry(.14, .75, .14), wood); post.position.set(Math.cos(at) * radius * .97, .37, Math.sin(at) * radius * .97); rails.add(post);
      for (const y of [.28, .56]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(radius * .95, .08, .06), wood);
        rail.position.set(Math.cos(side) * flatReach, y, Math.sin(side) * flatReach); rail.rotation.y = -side + Math.PI / 2; rails.add(rail);
      }
    }
    rails.visible = false; root.add(rails);
  }
  root.userData = { base, fill, edge, rails };
  return root;
}

// Draws every hexagon of the engine: a filling telegraph, a short burst flash, then the fence while it stays.
export function createHaciendaVisuals(scene, groundHeightAt) {
  const groups = new Map(), flashes = [];
  function dispose(group) {
    scene.remove(group); const used = new Set();
    group.traverse(part => { if (part.geometry) used.add(part.geometry); if (part.material) used.add(part.material); });
    for (const item of used) item.dispose();
  }
  const place = (cells, yaw, radius, fence) => {
    const group = new THREE.Group();
    for (const cell of cells) { const mesh = createCell(radius, fence); mesh.position.set(cell.x, groundHeightAt(cell.x, cell.z), cell.z); mesh.rotation.y = -yaw; group.add(mesh); }
    scene.add(group); return group;
  };
  const paint = (group, color) => { for (const cell of group.children) for (const part of ['base', 'fill', 'edge']) cell.userData[part].material.color.setHex(color); };
  const colorFor = (owner, observer) => observer && owner !== observer && (owner.team == null || owner.team !== observer.team) ? ENEMY : GOLD;
  return {
    update(world, observer = null) {
      const seen = new Set();
      for (const zone of world.zones) if (zone.kind === 'hex') {
        seen.add(zone.key);
        let group = groups.get(zone.key);
        if (!group) { group = place(zone.cells, zone.yaw, zone.cellRadius, zone.fence); groups.set(zone.key, group); paint(group, colorFor(zone.owner, observer)); }
        const progress = Math.min(1, Math.max(.02, (world.time - zone.placedAt) / (zone.burstAt - zone.placedAt)));
        for (const cell of group.children) {
          const { fill, rails } = cell.userData;
          fill.scale.setScalar(zone.burst ? 1 : progress); fill.material.opacity = zone.burst ? .12 : .34;
          if (rails) rails.visible = zone.burst;
        }
        if (zone.burst && !group.userData.flashed) {
          group.userData.flashed = true;
          const flash = place(zone.cells, zone.yaw, zone.cellRadius, false); paint(flash, colorFor(zone.owner, observer)); flashes.push({ flash, at: world.time });
        }
      }
      for (const [key, group] of groups) if (!seen.has(key)) { dispose(group); groups.delete(key); }
      for (let i = flashes.length - 1; i >= 0; i--) {
        const { flash, at } = flashes[i], left = 1 - (world.time - at) / FLASH;
        if (left <= 0 || left > 1) { dispose(flash); flashes.splice(i, 1); continue; }
        for (const cell of flash.children) { cell.position.y += .02; cell.userData.fill.material.opacity = left * .9; cell.userData.edge.material.opacity = left; cell.userData.base.material.opacity = 0; }
      }
    },
    clear() { for (const group of groups.values()) dispose(group); groups.clear(); for (const { flash } of flashes.splice(0)) dispose(flash); },
  };
}
