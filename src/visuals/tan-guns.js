import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Tan's five guns, in TAN_GUNS order. Each GLB has its origin at the grip, the barrel along +z and up along +y.
export const TAN_GUN_MODELS = ['pistol', 'smg', 'shotgun', 'assault-rifle', 'minigun'].map(name => `./assets/3d/tan/weapons/${name}.glb?v=1`);

const GUN_SCALE = 1.3, PALM = .06;   // model units, before the character is scaled to game size
const REST_PITCH = .4, ROTOR_SPEED = 26, TEST_FIRE_LINGER = 1.1;

// The authored guns have about 20 small parts: join the ones sharing a material, keeping the minigun's rotor separate.
function joinParts(source) {
  source.updateMatrixWorld(true);
  const rotorNode = source.getObjectByName('Rotor'), root = new THREE.Group(), rotor = rotorNode && new THREE.Group();
  if (rotor) { rotor.name = 'Rotor'; rotorNode.matrixWorld.decompose(rotor.position, rotor.quaternion, rotor.scale); root.add(rotor); }
  const groups = new Map();
  source.traverse(part => {
    if (!part.isMesh) return;
    let spins = false;
    part.traverseAncestors(parent => { if (parent === rotorNode) spins = true; });
    const key = `${spins}|${part.material.uuid}`, matrix = spins ? rotorNode.matrixWorld.clone().invert().multiply(part.matrixWorld) : part.matrixWorld;
    const geometry = part.geometry.clone().applyMatrix4(matrix);
    if (!part.material.map) for (const name of Object.keys(geometry.attributes)) if (!['position', 'normal'].includes(name)) geometry.deleteAttribute(name);
    if (!groups.has(key)) groups.set(key, { spins, material: part.material, parts: [] });
    groups.get(key).parts.push(geometry);
  });
  for (const { spins, material, parts } of groups.values()) (spins ? rotor : root).add(new THREE.Mesh(mergeGeometries(parts), material));
  return root;
}

let loading = null;
export function loadTanGuns() {
  loading ??= Promise.all(TAN_GUN_MODELS.map(async url => joinParts((await new GLTFLoader().loadAsync(url)).scene)))
    .catch(error => { loading = null; throw error; });
  return loading;
}

// Puts the guns in the right hand of a prepared Tan model. update() goes after the body animation: it shows the
// current gun and keeps the barrel facing where Tan faces, lowered while he is not shooting.
export function attachTanGuns(model, templates) {
  const hand = model.getObjectByName('handR'), holder = new THREE.Group();
  if (!hand) return null;
  const guns = templates.map(template => {
    const gun = template.clone();
    gun.traverse(part => { if (part.isMesh) { part.material = part.material.clone(); part.castShadow = true; part.frustumCulled = false; } });
    holder.add(gun);
    return gun;
  });
  holder.scale.setScalar(GUN_SCALE);
  holder.position.y = PALM;
  hand.add(holder);
  const facing = new THREE.Quaternion(), wrist = new THREE.Quaternion(), tilt = new THREE.Quaternion(), side = new THREE.Vector3(1, 0, 0);
  let pitch = REST_PITCH, shown = -1, tested = 0;
  function show(stage) {
    if (stage === shown) return;
    shown = stage;
    guns.forEach((gun, i) => { gun.visible = i === stage; });
  }
  show(0);
  return {
    get stage() { return shown; },
    // actor: the engine fighter, or nothing in the lobby (pistol).
    update(dt, { actor = null, firing = false } = {}) {
      const stage = actor?.gunStage ?? 0, top = guns.length - 1;
      // 시험 사격 brings out the next gun from the button press until its shots are out.
      tested = actor?.empoweredAttack === 'testFire' ? TEST_FIRE_LINGER : Math.max(0, tested - dt);
      show(Math.min(top, stage + (tested > 0 ? 1 : 0)));
      pitch += ((firing ? 0 : REST_PITCH) - pitch) * Math.min(1, dt * (firing ? 30 : 8));
      model.getWorldQuaternion(facing);
      hand.getWorldQuaternion(wrist);
      holder.quaternion.copy(wrist.invert().multiply(facing).multiply(tilt.setFromAxisAngle(side, pitch)));
      const rotor = firing && guns[shown].getObjectByName('Rotor');
      if (rotor) rotor.rotation.z += dt * ROTOR_SPEED;
    },
  };
}
