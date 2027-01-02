import * as THREE from 'three';
import { SPRING_COLORS, bakeStatic, blossomTree } from './spring-arenas.js?v=1';

// The lobby's stone walls, stairs and pillars load as models after the page starts; brighten each one once it is there.
const STONE_MODELS = new Set(['beta-wall-model', 'scarab-temple-stairs', 'beta-obelisk-model']);
const brightStone = new WeakMap();
function tintStone(map) {
  map.traverse(node => {
    if (!STONE_MODELS.has(node.name) || node.userData.springTint) return;
    node.userData.springTint = true;
    node.traverse(part => {
      if (!part.isMesh || Array.isArray(part.material) || !part.material.map) return;
      if (!brightStone.has(part.material)) { const m = part.material.clone(); m.color.setRGB(1.5, 1.72, 2.25); m.metalness = 0; brightStone.set(part.material, m); }
      part.material = brightStone.get(part.material);
    });
  });
}

function signTexture(draw, width, height) {
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4;
  return texture;
}

// 정식 시즌 1-4 「봄 장터」 lobby: a sunny street market. Four shops for the segment's fighters stand on the lawn around the
// centre room, and the market gate, a fountain and more stalls stand behind the north room. Everything is outside the
// walkable rooms or on the parapets: collision, entrances and teleports are untouched. No real lights are added.
// secondOpen: Olive's and Clover's stalls stay shuttered until their release day.
export function createSpringLobby(map, { petalDensity = 1, secondOpen = true } = {}) {
  const root = new THREE.Group(); root.name = 'official-spring-market'; map.add(root);
  const backdrop = new THREE.Group(); backdrop.name = 'official-spring-backdrop'; root.add(backdrop); // the lawn shops overlap the match arenas, so hide with the map
  const C = SPRING_COLORS, standard = (color, roughness = .8, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const M = { wood: standard(C.wood), plank: standard(0xc79a68), cream: standard(C.cream), red: standard(C.red), rose: standard(C.rose), leaf: standard(C.leaf, 1), dark: standard(0x4a3a34), white: standard(0xffffff, .6),
    stone: standard(0xd8cbb8, .9), blossom: standard(C.blossom, .95), petal: standard(C.petal, .95), yellow: standard(0xf6c64d), mint: standard(0x8fd3b6), sky: standard(0x8cc4e8), purple: standard(0xb18ad9), bread: standard(0xd99a55, .7), crust: standard(0xb87436, .75),
    iron: standard(0x5a6068, .5, .2), steel: standard(0xb9c2c9, .35, .6), olive: standard(0x7f8f3a), clover: standard(0x3fa35a), shutter: standard(0xa9b7ad, .7), roof: standard(0xb5654a), path: standard(0xe3d3b6, 1),
    bulb: new THREE.MeshStandardMaterial({ color: C.bulb, emissive: C.bulb, emissiveIntensity: 1.1 }), water: new THREE.MeshStandardMaterial({ color: 0x7fd0ea, roughness: .15, transparent: true, opacity: .85 }) };
  const mesh = (parent, geometry, material, x, y, z) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); parent.add(m); return m; };
  const box = (parent, w, h, d, material, x, y, z) => mesh(parent, new THREE.BoxGeometry(w, h, d), material, x, y, z);
  const ball = (parent, r, material, x, y, z) => mesh(parent, r < .5 ? new THREE.IcosahedronGeometry(r, r < .25 ? 0 : 1) : new THREE.SphereGeometry(r, 14, 10), material, x, y, z);
  const rod = (parent, r, h, material, x, y, z, r2 = r) => mesh(parent, new THREE.CylinderGeometry(r, r2, h, r < .15 ? 6 : r < 1 ? 12 : 24), material, x, y, z);
  const moving = group => { group.userData.moving = true; return group; };
  const spinners = [], street = new THREE.Group(); backdrop.add(street);

  // What each shop sells: `goods` on the counter and shelf, `icon` turning above the roof.
  const yarn = (parent, r, material, x, y, z) => { ball(parent, r, material, x, y, z); for (const a of [0, .9, 1.9]) { const t = mesh(parent, new THREE.TorusGeometry(r * .99, r * .07, 6, 22), M.white, x, y, z); t.rotation.set(a, a * 1.4, 0); } };
  const leafClover = (parent, r, x, y, z) => { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const l = ball(parent, r * .56, M.clover, x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, z); l.scale.z = .4; } const s = rod(parent, r * .08, r * 1.3, M.clover, x + r * .25, y - r * 1.15, z); s.rotation.z = .35; };
  const KINDS = {
    beige: { stripe: M.rose, icon(g) { yarn(g, .85, M.rose, 0, 0, 0); for (const s of [-1, 1]) { const n = rod(g, .07, 3, M.steel, 0, .1, .1 * s); n.rotation.z = s * .75; ball(g, .16, M.yellow, -s * 1.02, 1.2, .1 * s); } },
      goods(g) { [[-2.1, M.rose], [-1.35, M.mint], [-.6, M.yellow]].forEach(([x, m]) => yarn(g, .36, m, x, 2.0, 1.75)); [[.5, M.sky], [1.1, M.purple], [1.7, M.rose], [2.3, M.cream]].forEach(([x, m]) => { rod(g, .2, .7, m, x, 1.98, 1.75); rod(g, .27, .08, M.wood, x, 2.35, 1.75); });
        [-1.9, -1, -.1, .8, 1.7].forEach((x, i) => box(g, .7, .9, .08, [M.sky, M.rose, M.yellow, M.mint, M.purple][i], x, 3.2, -.9)); } },
    cream: { stripe: M.red, icon(g) { const b = rod(g, .55, 1.1, M.cream, 0, -.35, 0, .45); b.scale.z = 1; ball(g, .62, M.white, 0, .35, 0); ball(g, .45, M.white, 0, .85, 0); ball(g, .24, M.red, 0, 1.3, 0); },
      goods(g) { [-2.2, -1.5, -.8].forEach((x, i) => { const l = mesh(g, new THREE.CapsuleGeometry(.24, .5, 4, 10), i % 2 ? M.crust : M.bread, x, 1.88, 1.75); l.rotation.set(Math.PI / 2, 0, .25); }); rod(g, .55, .4, M.cream, .35, 1.82, 1.7); rod(g, .56, .12, M.rose, .35, 2.05, 1.7); ball(g, .14, M.red, .35, 2.2, 1.7);
        [1.25, 1.7, 2.15].forEach(x => { rod(g, .18, .55, M.white, x, 1.9, 1.75); rod(g, .09, .3, M.white, x, 2.3, 1.75); rod(g, .11, .1, M.red, x, 2.48, 1.75); }); [-1.6, -.6, .4, 1.4].forEach((x, i) => { const l = mesh(g, new THREE.CapsuleGeometry(.22, .5, 4, 10), i % 2 ? M.bread : M.crust, x, 3.0, -.8); l.rotation.z = Math.PI / 2; }); } },
    olive: { stripe: M.olive, icon(g) { const p = rod(g, 1, .22, M.iron, 0, 0, 0, .85); p.rotation.x = 1.15; const h = box(g, .24, 1.7, .18, M.wood, 1.25, -1.1, .12); h.rotation.z = .78; ball(g, .5, M.white, -.1, .1, .22).scale.z = .3; ball(g, .24, M.yellow, -.1, .1, .36).scale.z = .6; },
      goods(g) { [-1.9, -.8].forEach(x => { rod(g, .48, .14, M.iron, x, 1.72, 1.75); box(g, .14, .1, .8, M.wood, x, 1.75, 2.45); ball(g, .2, M.yellow, x, 1.84, 1.75).scale.y = .5; }); [.5, 1.1, 1.7, 2.3].forEach((x, i) => { rod(g, .2, .6, i % 2 ? M.olive : M.yellow, x, 1.92, 1.75); rod(g, .1, .2, M.wood, x, 2.3, 1.75); }); [-1.6, -.5, .6, 1.7].forEach(x => { rod(g, .34, .06, M.steel, x, 3.3, -.85).rotation.x = Math.PI / 2; }); } },
    clover: { stripe: M.clover, icon(g) { leafClover(g, 1, 0, .25, 0); },
      goods(g) { [-2.1, -1.4, -.7].forEach(x => { rod(g, .22, .36, M.red, x, 1.8, 1.75, .16); leafClover(g, .26, x, 2.3, 1.75); }); rod(g, .5, .8, M.sky, 1.4, 2.0, 1.7); ball(g, .5, M.white, 1.4, 2.5, 1.7); for (let i = 0; i < 5; i++) ball(g, .16, [M.red, M.yellow, M.clover, M.purple, M.rose][i], 1.15 + i * .13, 2.35 + (i % 2) * .18, 2.08);
        const wheel = rod(g, .95, .12, M.cream, 0, 3.25, -.8); wheel.rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) box(g, .34, .34, .08, i % 2 ? M.red : M.clover, Math.cos(i * .785) * .62, 3.25 + Math.sin(i * .785) * .62, -.7); } },
  };
  // A stall facing +z: wooden counter, posts, striped awning and a turning sign. Shut stalls roll the awning up and drop a shutter.
  const opening = new THREE.MeshStandardMaterial({ roughness: .8, map: signTexture((g, w, h) => {
    g.fillStyle = '#fff3dd'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d9503f'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#4a3a34'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 104px sans-serif'; g.fillText('4 . 6', w / 2, h * .38); g.fillStyle = '#d9503f'; g.font = '900 62px sans-serif'; g.fillText('OPEN', w / 2, h * .74);
  }, 320, 256) });
  const stall = (parent, kind, x, y, z, turn, size, open = true) => {
    const { stripe, goods, icon } = KINDS[kind], g = new THREE.Group(); g.name = `stall-${kind}`; g.position.set(x, y, z); g.rotation.y = turn; g.scale.setScalar(size); parent.add(g);
    box(g, 6.4, .2, 5, M.stone, 0, .1, .3); box(g, 5.6, 1.4, .9, M.plank, 0, .9, 1.75); box(g, 5.9, .14, 1.2, M.wood, 0, 1.62, 1.75);
    for (let i = -2; i <= 2; i++) box(g, .08, 1.3, .06, M.wood, i * 1.1, .9, 2.22);
    for (const sx of [-1, 1]) { box(g, .2, 4.2, .2, M.wood, sx * 2.75, 2.2, 2.1); box(g, .2, 4.8, .2, M.wood, sx * 2.75, 2.5, -1.2); box(g, .14, 3, 2.9, M.plank, sx * 2.75, 1.7, -.2).scale.z = .9; }
    box(g, 5.7, 4.2, .16, M.cream, 0, 2.3, -1.25); box(g, 5.2, .12, .7, M.wood, 0, 2.7, -.85);
    if (open) {
      goods(g);
      for (let i = 0; i < 9; i++) { const sx = (i - 4) * .7, m = i % 2 ? M.white : stripe, top = box(g, .7, .1, 4.5, m, sx, 4.72, .75); top.rotation.x = .2; const flap = box(g, .7, .42, .08, m, sx, 4.07, 2.97); flap.rotation.x = -.06; const scallop = rod(g, .35, .08, m, sx, 3.86, 2.98); scallop.rotation.x = Math.PI / 2; }
    } else {
      const roll = rod(g, .3, 6.2, stripe, 0, 4.6, 2.1); roll.rotation.z = Math.PI / 2; box(g, 6, .12, 3.6, M.wood, 0, 4.9, .4);
      for (let i = 0; i < 8; i++) box(g, 5.3, .3, .1, M.shutter, 0, 1.9 + i * .33, 1.98);
      mesh(g, new THREE.BoxGeometry(2.2, 1.76, .1), opening, 0, 3.05, 2.1);
    }
    const sign = moving(new THREE.Group()); sign.position.set(0, 6.5, .5); g.add(sign); icon(sign); bakeStatic(sign); rod(g, .07, 1.2, M.wood, 0, 5.3, .5); spinners.push({ sign, phase: x });
    return g;
  };

  // The lawn's four shops: Beige and Cream to the north, Olive and Clover to the south, all facing the centre room.
  stall(street, 'beige', -19.5, -2.55, -18.5, .62, 1.5); stall(street, 'cream', 19.5, -2.55, -18.5, -.62, 1.5);
  stall(street, 'olive', -20, -2.55, 15, 2.2, 1.35, secondOpen); stall(street, 'clover', 20, -2.55, 15, -2.2, 1.35, secondOpen);

  // Market gate, fountain and a row of stalls behind the north room.
  const square = new THREE.Group(); square.name = 'market-square'; square.position.set(0, -2.55, -84); street.add(square);
  rod(square, 24, .16, M.path, 0, .08, 0); box(square, 11, .14, 34, M.path, 0, .07, 14);
  const title = new THREE.MeshStandardMaterial({ roughness: .8, map: signTexture((g, w, h) => {
    g.fillStyle = '#d9503f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff3dd'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28);
    g.fillStyle = '#fff3dd'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 128px sans-serif'; g.fillText('봄 장터', w / 2, h * .42); g.font = '800 44px sans-serif'; g.fillText('SPRING MARKET', w / 2, h * .8);
  }, 768, 256) });
  for (const s of [-1, 1]) { box(square, 1.5, 15, 1.5, M.cream, s * 9, 7.5, 20); box(square, 2.1, .6, 2.1, M.red, s * 9, 15.2, 20); box(square, 2.1, 1, 2.1, M.stone, s * 9, .5, 20); ball(square, .9, M.bulb, s * 9, 16.4, 20); }
  box(square, 17, .5, .9, M.wood, 0, 14.6, 20); mesh(square, new THREE.BoxGeometry(12.6, 4.2, .4), title, 0, 12.2, 20.1);
  // Fountain: two basins, a column and drops that rise and fall.
  const fountain = new THREE.Group(); fountain.position.set(0, 0, 4); square.add(fountain);
  rod(fountain, 6, 1.3, M.stone, 0, .65, 0); rod(fountain, 5.4, .2, M.water, 0, 1.35, 0); rod(fountain, .8, 5, M.stone, 0, 3, 0, 1.1); rod(fountain, 2.9, .5, M.stone, 0, 5, 0, 1.6); rod(fountain, 2.5, .16, M.water, 0, 5.3, 0); rod(fountain, .4, 2, M.stone, 0, 6.2, 0); ball(fountain, .6, M.rose, 0, 7.5, 0);
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(.17, 6, 5), M.water, 72), at = new THREE.Object3D(); drops.frustumCulled = false; drops.position.set(0, -2.55, -80); backdrop.add(drops);
  // Town houses close the street; stalls stand in front of them.
  const houses = [[-25, M.cream, M.roof], [-16.5, M.rose, M.red], [16.5, M.mint, M.roof], [25, M.cream, M.red], [-34, M.sky, M.red], [34, M.yellow, M.roof], [-8, M.yellow, M.roof], [8, M.sky, M.red], [0, M.cream, M.roof]];
  houses.forEach(([x, wallMaterial, roofMaterial], i) => {
    const h = 9 + (i * 5 % 4) * 1.3, z = -20 + Math.abs(x) * .22; box(square, 8, h, 7, wallMaterial, x, h / 2, z);
    const roof = mesh(square, new THREE.CylinderGeometry(.01, 5.9, 3.6, 4, 1), roofMaterial, x, h + 1.8, z); roof.rotation.y = Math.PI / 4; roof.scale.z = .95;
    for (const wx of [-2.1, 2.1]) for (const wy of [h - 2.4, h - 5.6]) { box(square, 1.7, 1.9, .2, M.white, x + wx, wy, z + 3.5); box(square, 1.3, 1.5, .24, M.sky, x + wx, wy, z + 3.52); box(square, 1.9, .4, .5, M.leaf, x + wx, wy - 1.15, z + 3.7); for (const f of [-.5, 0, .5]) ball(square, .2, f ? M.rose : M.yellow, x + wx + f, wy - .85, z + 3.85); }
  });
  ['cream', 'beige', 'cream', 'beige'].forEach((kind, i) => stall(square, kind, [-21, -13.5, 13.5, 21][i], 0, [1, -7, -7, 1][i], [.75, .35, -.35, -.75][i], 1.15));

  // Blossom trees on the lawn, all outside the rooms.
  [[-32, -30, 1.9], [32, -30, 1.9], [-27, -46, 1.7], [27, -46, 1.7], [-13, -28.5, 1.35], [13, -28.5, 1.35], [-31, -17, 1.4], [31, -17, 1.4], [-32, 26, 1.8], [32, 26, 1.8], [-20, 29, 1.5], [20, 29, 1.5], [-30, 62, 2], [30, 62, 2], [-58, -24, 2], [58, -24, 2], [-58, 24, 2], [58, 24, 2], [-17, -62, 1.9], [17, -62, 1.9], [-44, -62, 2.2], [44, -62, 2.2]]
    .forEach(([x, z, size], i) => blossomTree(street, M, x, -2.6, z, size, i));
  // Flower patches on the grass.
  const flower = [M.rose, M.yellow, M.white, M.purple];
  for (let i = 0; i < 90; i++) { const a = i * 2.399, r = 17 + (i * 7.3 % 42), x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 15 || Math.abs(z) < 15 && Math.abs(x) > 27) continue; if (Math.abs(x) < 6 || Math.abs(z) < 6) continue; ball(street, .32, flower[i % 4], x, -2.35, z).scale.y = .6; }
  bakeStatic(street);

  // Lamp posts with flower baskets on the parapets, and bulbs with flags strung along the centre room's walls.
  const lamps = new THREE.Group(); root.add(lamps);
  for (const [x, z, y] of [[-9,-10,4.1],[9,-10,4.1],[-10,9,4.1],[10,9,4.1],[-47,-9,8.8],[-47,9,8.8],[47,-9,5.6],[47,9,5.6],[-9,-47,7.4],[9,-47,7.4],[-9,47,10.8],[9,47,10.8]]) {
    rod(lamps, .07, 2.6, M.wood, x, y + 1.3, z, .1); ball(lamps, .3, M.bulb, x, y + 2.75, z); rod(lamps, .36, .1, M.red, x, y + 3.02, z, .46);
    ball(lamps, .42, M.leaf, x, y + 1.5, z).scale.y = .75; for (let i = 0; i < 6; i++) ball(lamps, .14, flower[i % 4], x + Math.cos(i * 1.05) * .36, y + 1.62, z + Math.sin(i * 1.05) * .36);
  }
  const flags = [M.red, M.cream, M.leaf, M.yellow, M.rose], flag = new THREE.ConeGeometry(.24, .5, 3, 1);
  const string = (ax, az, bx, bz, y, sag = .7) => {
    const length = Math.hypot(bx - ax, bz - az), n = Math.round(length / .8), turn = -Math.atan2(bz - az, bx - ax); let last = null;
    for (let i = 0; i <= n; i++) {
      const t = i / n, p = new THREE.Vector3(ax + (bx - ax) * t, y - Math.sin(Math.PI * t) * sag, az + (bz - az) * t);
      if (last) { const d = p.clone().sub(last), r = rod(lamps, .025, d.length(), M.dark, ...last.clone().add(p).multiplyScalar(.5).toArray()); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
      if (i % 2) ball(lamps, .12, M.bulb, p.x, p.y - .14, p.z); else { const f = mesh(lamps, flag, flags[i / 2 % 5], p.x, p.y - .28, p.z); f.rotation.set(Math.PI, turn, 0); f.scale.z = .15; }
      last = p;
    }
  };
  string(-9, -10, 9, -10, 6.7); string(-9, -10, -10, 9, 6.7); string(9, -10, 10, 9, 6.7); string(-9, -47, 9, -47, 10); string(-47, -9, -47, 9, 11.4); string(47, -9, 47, 9, 8.2);
  bakeStatic(lamps);

  // Falling petals over the whole play area.
  const COUNT = Math.round(900 * petalDensity), AREA = 62, HEIGHT = 24, petal = new THREE.Shape(); petal.moveTo(0, -.22); petal.quadraticCurveTo(.21, 0, 0, .22); petal.quadraticCurveTo(-.21, 0, 0, -.22);
  const petals = new THREE.InstancedMesh(new THREE.ShapeGeometry(petal, 3), new THREE.MeshBasicMaterial({ color: 0xffb3cb, side: THREE.DoubleSide }), Math.max(1, COUNT)); petals.name = 'spring-petals'; petals.frustumCulled = false; petals.visible = COUNT > 0; root.add(petals);
  const fall = Array.from({ length: COUNT }, (_, i) => ({ x: ((i * 37.7) % 1000 / 500 - 1) * AREA, z: ((i * 91.3) % 1000 / 500 - 1) * AREA, phase: (i * .618) % 1, speed: .05 + (i % 7) * .006 }));

  let nextTint = 0;
  return {
    root, backdrop, petals,
    update(time) {
      if (!map.visible) return; // matches look the same
      if (time >= nextTint) { nextTint = time + .5; tintStone(map); }
      for (const { sign, phase } of spinners) { sign.rotation.y = time * .7 + phase; }
      for (let i = 0; i < 72; i++) {
        const low = i >= 24, t = (time * (low ? .75 : .95) + (i * .37) % 1) % 1, a = i * (low ? .1309 : .2618) * 2, r = low ? 2.5 + t * 2.4 : t * 2.1, y = low ? 5.2 + t * 1 - t * t * 5 : 7.9 + t * 3.4 - t * t * 5.6;
        at.position.set(Math.cos(a) * r, y, Math.sin(a) * r); at.rotation.set(0, 0, 0); at.updateMatrix(); drops.setMatrixAt(i, at.matrix);
      }
      drops.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < COUNT; i++) {
        const p = fall[i], t = (time * p.speed + p.phase) % 1, sway = time * 1.3 + i;
        at.position.set(p.x + Math.sin(sway) * .9 + t * 6, HEIGHT - t * (HEIGHT + 2), p.z + Math.cos(sway * .8) * .7); at.rotation.set(sway, sway * .7, i); at.updateMatrix(); petals.setMatrixAt(i, at.matrix);
      }
      petals.instanceMatrix.needsUpdate = true;
    },
  };
}
