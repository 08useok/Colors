import * as THREE from 'three';
import { recolorArena, showArenaDecor } from './arena-recolor.js?v=1';

// 정식 시즌 1-3 「공장」 match arenas: steel floors, orange container cover, dark outer walls, coolant water, and
// decor outside the field (hazard strip, chimneys, pipes, beacons). Colours and decor only: collision, spawns,
// objectives and team colours are untouched, and decor is never added to the solids.
export const FACTORY_COLORS = { steel: 0x4c555e, dark: 0x2b3138, orange: 0xd9772b, yellow: 0xf2b81f, pipe: 0x7d8a94, beacon: 0xffa31a };
const RECOLOR = new Map([
  // floors → steel plates and concrete
  [0xd8b578, 0x748598], // Gem Grab / Hot Zone
  [0x937448, 0x5b6c7e], // Gold Rush
  [0x628749, 0x586a7a], // Chop Wood
  [0x514062, 0x43515f], // Knockout
  [0x3a5291, 0x51616f], [0x263a6e, 0x3e4c59], // Showdown checker
  [0x39a96b, 0x3f8468], [0x43b574, 0x4a9276], // Soccer stripes (artificial turf)
  [0x2f6f7d, FACTORY_COLORS.yellow], // Gem altar base
  // bushes stay green so they still read as hiding places; water → teal coolant
  [0x3b7138, 0x47703a], [0x3b6e35, 0x47703a], [0x246b3a, 0x3a6b38], [0x2c733a, 0x40743c], [0x347b3a, 0x487c42],
  [0x279fc0, 0x1fa59a],
]);
const COVER_TINT = 0xffa257, OUTER_TINT = 0x858f9c; // multiply the stone wall texture

export function themeFactoryArena(group, { halfWidth, halfDepth }) {
  const cover = mesh => Math.abs(mesh.position.x) < halfWidth - .4 && Math.abs(mesh.position.z) < halfDepth - .4;
  recolorArena(group, (material, mesh) => {
    const hex = material.color.getHex();
    if (hex === 0x9b7952) return cover(mesh) ? FACTORY_COLORS.orange : FACTORY_COLORS.steel;
    if (material.map && hex === 0xffffff) return cover(mesh) ? COVER_TINT : OUTER_TINT;
    return RECOLOR.get(hex) ?? null;
  });
}

// Yellow / black warning stripes, repeated along a strip.
export function hazardTexture() {
  const size = 64, data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++)
    data.set((x + y) % size < size / 2 ? [242, 184, 31, 255] : [28, 30, 34, 255], (y * size + x) * 4);
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.LinearFilter; texture.minFilter = THREE.LinearMipmapLinearFilter; texture.generateMipmaps = true; texture.needsUpdate = true;
  return texture;
}

export function addFactoryDecor(group, { halfWidth, halfDepth, floorY = 0, margin = 1.6 }) {
  return showArenaDecor(group, 'factory-arena-decor', () => {
    const decor = new THREE.Group(), hazard = hazardTexture();
    const standard = (color, metalness = .5, roughness = .5) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const steel = standard(FACTORY_COLORS.steel), dark = standard(FACTORY_COLORS.dark), pipe = standard(FACTORY_COLORS.pipe, .7, .35), yellow = standard(FACTORY_COLORS.yellow, .2, .6);
    const beacon = new THREE.MeshStandardMaterial({ color: FACTORY_COLORS.beacon, emissive: FACTORY_COLORS.beacon, emissiveIntensity: 1.6 });
    const add = (geometry, material, x, y, z) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, floorY + y, z); decor.add(m); return m; };
    const x = halfWidth + margin, z = halfDepth + margin;
    // Hazard strip around the field.
    const strip = (width, depth, px, pz) => {
      const map = hazard.clone(); map.repeat.set(width / 1.2, depth / 1.2); map.needsUpdate = true;
      add(new THREE.BoxGeometry(width, .16, depth), new THREE.MeshStandardMaterial({ map, roughness: .8 }), px, .1, pz);
    };
    for (const s of [-1, 1]) { strip(2 * x + 1.2, 1.2, 0, s * z); strip(1.2, 2 * z - 1.2, s * x, 0); }
    // Corner chimneys with yellow bands and a beacon, low enough to stay out of the match camera.
    const chimney = new THREE.CylinderGeometry(.75, .95, 2.8, 16), rim = new THREE.CylinderGeometry(.9, .9, .22, 16), band = new THREE.CylinderGeometry(.87, .9, .35, 16), lamp = new THREE.SphereGeometry(.26, 12, 8);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const px = sx * (x + 1.4), pz = sz * (z + 1.4);
      add(chimney, dark, px, 1.4, pz); add(band, yellow, px, 1.7, pz); add(rim, steel, px, 2.85, pz); add(lamp, beacon, px, 3.15, pz);
    }
    // Two pipes a side with joints.
    const joint = new THREE.CylinderGeometry(.34, .34, .3, 12);
    for (const s of [-1, 1]) for (const [offset, y] of [[1.2, .55], [2, .55]]) {
      add(new THREE.CylinderGeometry(.24, .24, 2 * z, 10), pipe, s * (x + offset), y, 0).rotation.x = Math.PI / 2;
      add(new THREE.CylinderGeometry(.24, .24, 2 * x, 10), pipe, 0, y, s * (z + offset)).rotation.z = Math.PI / 2;
      for (const t of [-.5, 0, .5]) {
        add(joint, steel, s * (x + offset), y, t * z).rotation.x = Math.PI / 2;
        add(joint, steel, t * x, y, s * (z + offset)).rotation.z = Math.PI / 2;
      }
    }
    const spot = new THREE.SpotLight(0xffe2c0, 26, 0, Math.PI / 4, .6, 1.2);
    spot.position.set(0, floorY + 26, 0); spot.target.position.set(0, floorY, 0); spot.castShadow = false;
    decor.add(spot, spot.target);
    return decor;
  });
}
