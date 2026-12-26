import * as THREE from 'three';

// 공장 스킨(공장장 탄, 용접공 블랙)의 총알·총구 불꽃·용접 불꽃. 보이는 것만 바꾸고 전투 상태는 건드리지 않는다.
const STEEL = 0xb9c4cf, PAINTS = [0xe2483d, 0xffd84d, 0x4cc26a, 0x3aa0e8, 0xf47fb4];
const SPARK_HOT = [0xfff3c0, 0xffc13d, 0xff7a1c, 0xb8330c], SPARK_ARC = [0xffffff, 0xa9efff, 0x4aa8ff, 0x2358d8];
// These parts are shared by every shot, so the combat scene's per-projectile dispose() must not free them.
const shared = part => { part.dispose = () => {}; return part; };

let bulletParts = null;
function buildBulletParts() {
  const metal = (color, emissive, emissiveIntensity = .55) => shared(new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity, metalness: .35, roughness: .38 }));
  const streak = (color, opacity = .6) => shared(new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
  const alongZ = geometry => shared(geometry.rotateX(Math.PI / 2));
  const cylinder = (radius, length, sides = 10) => alongZ(new THREE.CylinderGeometry(radius, radius, length, sides));
  const hexNut = new THREE.Shape(), hole = new THREE.Path();
  for (let i = 0; i < 6; i++) hexNut[i ? 'lineTo' : 'moveTo'](.17 * Math.cos(i * Math.PI / 3), .17 * Math.sin(i * Math.PI / 3));
  hole.absarc(0, 0, .08, 0, Math.PI * 2, true); hexNut.holes.push(hole);
  const nut = shared(new THREE.ExtrudeGeometry(hexNut, { depth: .1, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 1, curveSegments: 8 }).translate(0, 0, -.05));
  return {
    steel: metal(STEEL, 0x66737f), brass: metal(0xf4bd4a, 0x8a5a12, .7), dark: metal(0x59636e, 0x20262c), hot: metal(0xff8a3a, 0xff4a10, 1.5),
    paints: PAINTS.map(color => metal(color, color, .35)), paintStreaks: PAINTS.map(color => streak(color, .65)),
    fire: streak(0xff9a2e), arc: streak(0xffc65a, .5),
    tail: shared(new THREE.ConeGeometry(.085, .6, 8, 1, true).rotateX(-Math.PI / 2)),
    shaft: cylinder(.05, .44), nailTip: alongZ(new THREE.ConeGeometry(.05, .15, 10)), nailHead: cylinder(.125, .045, 14),
    screw: cylinder(.055, .32), thread: cylinder(.088, .022, 12), screwTip: alongZ(new THREE.ConeGeometry(.055, .13, 10)), screwHead: alongZ(new THREE.CylinderGeometry(.075, .125, .08, 12)),
    nut, bolt: cylinder(.085, .5, 12), boltHead: cylinder(.155, .13, 6), boltTip: alongZ(new THREE.CylinderGeometry(.05, .085, .08, 12)), ring: cylinder(.1, .03, 12),
  };
}
let paintTurn = 0;
// stage: 0 nail · 1 screw · 2 nut · 3 bolt · 4 red-hot bolt. Points along +z and is about as big as the standard round.
export function createFactoryBullet(stage) {
  const p = bulletParts ??= buildBulletParts(), root = new THREE.Group(), body = new THREE.Group();
  const put = (geometry, material, z = 0, parent = body) => { const mesh = new THREE.Mesh(geometry, material); mesh.position.z = z; parent.add(mesh); return mesh; };
  root.add(body);
  const tail = (material, z, scale = 1) => { put(p.tail, material, z, root).scale.set(scale, scale, 1); };
  let spin = 0;
  if (stage === 0) { put(p.shaft, p.steel, .02); put(p.nailTip, p.steel, .31); put(p.nailHead, p.steel, -.21); tail(p.fire, -.52); }
  else if (stage === 1) { put(p.screw, p.brass); for (let i = 0; i < 4; i++) put(p.thread, p.brass, -.06 + i * .07).rotation.y = .16; put(p.screwTip, p.brass, .22); put(p.screwHead, p.brass, -.2); tail(p.arc, -.52); spin = 26; }
  else if (stage === 2) { const paint = paintTurn++ % PAINTS.length; put(p.nut, p.paints[paint]); tail(p.paintStreaks[paint], -.36, 1.25); spin = 14; }
  else {
    const hot = stage === 4, scale = hot ? .85 : 1;
    put(p.bolt, hot ? p.hot : p.steel, .04); put(p.boltTip, hot ? p.hot : p.steel, .33); put(p.boltHead, hot ? p.dark : p.steel, -.25); put(p.ring, p.brass, -.14);
    tail(p.fire, -.6, hot ? 1.5 : 1.2); root.scale.setScalar(scale);
  }
  if (spin) { const from = performance.now(); body.children[0].onBeforeRender = () => { body.rotation.z = (performance.now() - from) / 1000 * spin; }; }
  return root;
}

function flashTexture(core, middle, outer, spikes) {
  const canvas = document.createElement('canvas'), size = canvas.width = canvas.height = 256, c = canvas.getContext('2d'), half = size / 2;
  const star = (radius, inner, color, turn) => {
    c.beginPath();
    for (let i = 0; i < spikes * 2; i++) { const r = i % 2 ? inner : radius * (i % 4 ? .72 : 1), a = turn + i * Math.PI / spikes; c.lineTo(half + r * Math.cos(a), half + r * Math.sin(a)); }
    c.closePath(); c.fillStyle = color; c.fill();
  };
  const glow = c.createRadialGradient(half, half, 0, half, half, half);
  glow.addColorStop(0, outer + 'cc'); glow.addColorStop(.45, outer + '66'); glow.addColorStop(1, outer + '00');
  c.fillStyle = glow; c.fillRect(0, 0, size, size);
  star(120, 42, outer, 0); star(94, 34, middle, .1); star(62, 26, core, .2);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; return texture;
}
function blotTexture(stops, wobble) {
  const canvas = document.createElement('canvas'), size = canvas.width = canvas.height = 128, c = canvas.getContext('2d'), half = size / 2;
  c.beginPath();
  for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r = 57 - wobble * (.5 + .3 * Math.sin(a * 5 + 1) + .2 * Math.sin(a * 11)); c.lineTo(half + r * Math.cos(a), half + r * Math.sin(a)); }
  c.closePath(); c.clip();
  const fill = c.createRadialGradient(half, half, 0, half, half, 57); for (const [at, color] of stops) fill.addColorStop(at, color);
  c.fillStyle = fill; c.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; return texture;
}

// groundAt(x, z): floor height. light(): true on 낮음·모바일, which get about a third of the sparks and no smoke.
export function createFactorySkinEffects(scene, groundAt, light = () => false) {
  const LIMIT = 260, sparks = [], timers = [], flashes = [], marks = [], seen = new Map();
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ toneMapped: false }), LIMIT);
  mesh.name = 'FactorySparks'; mesh.frustumCulled = false; mesh.count = 0; mesh.visible = false; mesh.setColorAt(0, new THREE.Color()); scene.add(mesh);
  const textures = {
    arc: flashTexture('#ffffff', '#b8f3ff', '#3d9dff', 8), muzzle: flashTexture('#fffbe0', '#ffd34d', '#ff7a1c', 7),
    puff: blotTexture([[0, 'rgba(120,126,134,.55)'], [.6, 'rgba(120,126,134,.3)'], [1, 'rgba(120,126,134,0)']], 4),
    char: blotTexture([[0, 'rgba(28,24,24,.85)'], [.55, 'rgba(34,28,26,.75)'], [.85, 'rgba(48,38,32,.35)'], [1, 'rgba(48,38,32,0)']], 14),
    glow: blotTexture([[0, 'rgba(255,240,190,1)'], [.3, 'rgba(255,176,60,.95)'], [.65, 'rgba(255,92,20,.7)'], [1, 'rgba(255,60,10,0)']], 16),
  };
  const matrix = new THREE.Matrix4(), rotation = new THREE.Quaternion(), scale = new THREE.Vector3(), heading = new THREE.Vector3(), forward = new THREE.Vector3(0, 0, 1);
  const color = new THREE.Color(), next = new THREE.Color(), point = new THREE.Vector3(), aim = new THREE.Vector3();
  const few = count => light() ? Math.max(2, Math.round(count * .35)) : count;

  function spark(position, velocity, palette, life = .4, size = .028) {
    if (sparks.length >= LIMIT) sparks.shift();
    sparks.push({ position: position.clone(), velocity, palette, life, maxLife: life, size, ground: groundAt(position.x, position.z) + .03 });
  }
  function burst(position, count, { palette = SPARK_HOT, direction = null, speed = 5, up = 2.4, spread = 1, life = .42, size = .028 } = {}) {
    for (let i = few(count); i > 0; i--) {
      const a = Math.random() * Math.PI * 2, pace = speed * (.45 + Math.random() * .75);
      const velocity = new THREE.Vector3(Math.cos(a) * spread, (Math.random() - .3) * spread, Math.sin(a) * spread);
      if (direction) velocity.add(direction);
      velocity.normalize().multiplyScalar(pace); velocity.y += up * Math.random();
      spark(position, velocity, palette, life * (.6 + Math.random() * .7), size * (.7 + Math.random() * .7));
    }
  }
  // follow: called every frame to keep the flash on a moving fist or barrel.
  function flash(texture, position, size, life, follow = null) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: textures[texture], transparent: true, depthWrite: false, toneMapped: false, rotation: Math.random() * Math.PI }));
    sprite.position.copy(position); sprite.scale.setScalar(size); sprite.renderOrder = 21; scene.add(sprite);
    flashes.push({ sprite, size, life, maxLife: life, follow });
  }
  function smoke(position) {
    if (light()) return;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: textures.puff, transparent: true, depthWrite: false, rotation: Math.random() * 6 }));
    sprite.position.copy(position); scene.add(sprite);
    flashes.push({ sprite, size: .7 + Math.random() * .4, life: .8, maxLife: .8, puff: true, drift: new THREE.Vector3((Math.random() - .5) * .5, 1.1, (Math.random() - .5) * .5) });
  }
  function scorch(position) {
    const y = groundAt(position.x, position.z), turn = Math.random() * 6;
    for (const [texture, size, life, lift] of [['char', 1.05, 1.8, .07], ['glow', .85, 1, .085]]) {
      const mark = new THREE.Mesh(new THREE.PlaneGeometry(size * 2, size * 2), new THREE.MeshBasicMaterial({ map: textures[texture], transparent: true, depthWrite: false, toneMapped: false }));
      mark.rotation.set(-Math.PI / 2, 0, turn); mark.position.set(position.x, y + lift, position.z); mark.renderOrder = texture === 'glow' ? 3 : 2; scene.add(mark);
      marks.push({ mark, life, maxLife: life });
    }
  }
  const after = (delay, run) => timers.push({ delay, run });

  // Welding sparks on the fists. Times match the Attack and Ultimate clips made by tools/author-motions.mjs.
  function punch(model, ultimate) {
    const hands = { R: model?.getObjectByName('handR'), L: model?.getObjectByName('handL') };
    if (!hands.R || !hands.L) return;
    const alive = () => Boolean(model.parent), hold = new THREE.Vector3();
    const fist = side => { hands[side].getWorldPosition(hold); hands[side].getWorldQuaternion(rotation); return hold.addScaledVector(aim.set(0, 1, 0).applyQuaternion(rotation), .16); };
    const ahead = () => { model.getWorldQuaternion(rotation); return new THREE.Vector3(0, 0, 1).applyQuaternion(rotation); };
    const strike = (delay, side, size, count) => after(delay, () => {
      if (!alive()) return;
      const at = fist(side).clone(), direction = ahead();
      flash('arc', at, size, .15, () => alive() ? fist(side) : null);
      burst(at, count, { direction: direction.clone().multiplyScalar(1.1), speed: 6.2 });
      burst(at, count * .4, { palette: SPARK_ARC, direction, speed: 4.4, life: .24, size: .034 });
    });
    const trail = (from, to, side) => { for (let t = from; t < to; t += .022) after(t, () => { if (alive()) burst(fist(side), 2, { speed: 1.5, up: 1, life: .36, size: .026 }); }); };
    if (!ultimate) { strike(.065, 'R', 1.25, 16); trail(.09, .22, 'R'); return; }
    strike(.065, 'R', 1.2, 14); trail(.09, .16, 'R');
    strike(.23, 'L', 1.5, 20); trail(.25, .33, 'L');
    for (const side of ['R', 'L']) { after(.31, () => { if (alive()) flash('arc', fist(side), .8, .12, () => alive() ? fist(side) : null); }); trail(.33, .42, side); }
    after(.43, () => {
      if (!alive()) return;
      const at = fist('R').clone().add(fist('L')).multiplyScalar(.5).addScaledVector(ahead(), .25), floor = groundAt(at.x, at.z);
      flash('arc', at, 2.3, .2); at.y = floor + .12;
      scorch(at); burst(at, 42, { speed: 7, up: 5.2, life: .62, size: .036 }); burst(at, 14, { palette: SPARK_ARC, speed: 5, up: 3, life: .32, size: .04 });
      for (let i = 0; i < 3; i++) after(.08 + i * .11, () => smoke(point.copy(at).add(aim.set((Math.random() - .5) * .8, .2, (Math.random() - .5) * .8))));
    });
  }

  function muzzleFlash(guns, stage) {
    const size = [.75, .62, 1.25, .95, .85][stage] ?? .7, left = guns.firingLeft, where = () => guns.muzzle(point, left);
    if (!where()) return;
    const direction = guns.muzzleDirection(new THREE.Vector3(), left);
    flash('muzzle', point, size, .075, where);
    burst(point, [5, 3, 9, 6, 3][stage] ?? 4, { direction: direction.multiplyScalar(2.2), speed: 6, up: 1, life: .2, size: .022 });
  }
  // Muzzle flash when one of this fighter's rounds appears, metal chips where it stops or goes through someone.
  function watchBullets(world, actor, guns, stageOf) {
    const now = new Set();
    let fired = -1;
    for (const p of world.projectiles) {
      if (p.kind !== 'tanBullet' || p.owner !== actor || world.time < p.start) continue;
      now.add(p.key);
      const known = seen.get(p.key), y = known?.y ?? groundAt(p.origin.x, p.origin.z) + 1.3;
      if (!known) fired = stageOf(p.gun);
      else if (p.pierceLeft < known.pierceLeft) burst(point.set(p.x, y, p.z), 7, { speed: 4 });
      seen.set(p.key, { x: p.x, z: p.z, y, yaw: p.yaw, pierceLeft: p.pierceLeft, stage: stageOf(p.gun),
        step: known ? Math.hypot(p.x - known.x, p.z - known.z) : 0 });
    }
    // The arm needs two frames to bring the barrel up.
    if (fired >= 0 && guns) after(.03, () => muzzleFlash(guns, fired));
    for (const [key, p] of seen) if (!now.has(key)) {
      seen.delete(key);
      // The bullet was last seen one step short of what it hit.
      const reach = Math.min(1.2, p.step + .25);
      const direction = new THREE.Vector3(-Math.cos(p.yaw), .3, -Math.sin(p.yaw));
      burst(point.set(p.x + Math.cos(p.yaw) * reach, p.y, p.z + Math.sin(p.yaw) * reach), [8, 4, 4, 8, 4][p.stage] ?? 5, { direction: direction.multiplyScalar(.6), speed: 4.2, life: .36 });
    }
  }

  return {
    punch, watchBullets,
    // The character page has no bullets: flash the barrel once per round instead.
    previewShots(guns, stage, count, interval) { for (let i = 0; i < count; i++) after(.03 + i * interval, () => muzzleFlash(guns, stage)); },
    update(dt) {
      for (const timer of timers) timer.delay -= dt;
      for (let i = 0; i < timers.length; i++) if (timers[i].delay <= 0) { const [timer] = timers.splice(i--, 1); timer.run(); }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.life -= dt;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        s.velocity.y -= 13 * dt; s.velocity.multiplyScalar(1 - Math.min(.9, dt * 1.6)); s.position.addScaledVector(s.velocity, dt);
        if (s.position.y < s.ground && s.velocity.y < 0) { s.position.y = s.ground; s.velocity.y *= -.4; s.velocity.x *= .6; s.velocity.z *= .6; }
      }
      sparks.forEach((s, i) => {
        const speed = s.velocity.length(), left = s.life / s.maxLife, width = s.size * (.35 + .65 * left);
        rotation.setFromUnitVectors(forward, speed > .01 ? heading.copy(s.velocity).divideScalar(speed) : forward);
        mesh.setMatrixAt(i, matrix.compose(s.position, rotation, scale.set(width, width, width + speed * .045)));
        const step = (1 - left) * (s.palette.length - 1), index = Math.min(s.palette.length - 2, Math.floor(step));
        mesh.setColorAt(i, color.setHex(s.palette[index]).lerp(next.setHex(s.palette[index + 1]), step - index));
      });
      mesh.count = sparks.length; mesh.visible = sparks.length > 0; mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i]; f.life -= dt;
        const left = f.life / f.maxLife, at = f.life > 0 && f.follow ? f.follow() : null;
        if (f.life <= 0 || (f.follow && !at)) { scene.remove(f.sprite); f.sprite.material.dispose(); flashes.splice(i, 1); continue; }
        if (at) f.sprite.position.copy(at);
        if (f.puff) { f.sprite.position.addScaledVector(f.drift, dt); f.sprite.scale.setScalar(f.size * (1.5 - left)); f.sprite.material.opacity = left * .8; }
        else { f.sprite.scale.setScalar(f.size * (.55 + .45 * Math.sin(Math.PI * Math.min(1, .35 + (1 - left) * .65)))); f.sprite.material.opacity = Math.min(1, left * 2.2); }
      }
      for (let i = marks.length - 1; i >= 0; i--) {
        const m = marks[i]; m.life -= dt;
        if (m.life <= 0) { scene.remove(m.mark); m.mark.geometry.dispose(); m.mark.material.dispose(); marks.splice(i, 1); continue; }
        m.mark.material.opacity = Math.min(1, m.life / m.maxLife * 1.6);
      }
    },
    clear() {
      timers.length = sparks.length = 0; seen.clear(); mesh.count = 0; mesh.visible = false;
      for (const f of flashes.splice(0)) { scene.remove(f.sprite); f.sprite.material.dispose(); }
      for (const m of marks.splice(0)) { scene.remove(m.mark); m.mark.geometry.dispose(); m.mark.material.dispose(); }
    },
    get counts() { return { sparks: sparks.length, flashes: flashes.length, marks: marks.length, timers: timers.length }; },
  };
}
