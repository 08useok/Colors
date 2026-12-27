import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TAN_GUNS } from '../config/tan.js?v=5';

// Tan's five guns, in TAN_GUNS order. Each GLB has its origin at the grip, the barrel along +z and up along +y.
// The factory set belongs to the 공장장 탄 skin and has the same grip, so both share the firing poses.
export const TAN_GUN_MODELS = ['pistol', 'smg', 'shotgun', 'assault-rifle', 'minigun'].map(name => `./assets/3d/tan/weapons/${name}.glb?v=1`);
const GUN_SETS = {
  standard: TAN_GUN_MODELS,
  factory: ['nail-gun', 'drill', 'paint-sprayer', 'rivet-gun', 'bolt-cannon'].map(name => `./assets/3d/tan/skins/factory-boss/guns/${name}.glb?v=1`),
};

const GUN_SCALE = 1.3, PALM = .06;   // model units, before the character is scaled to game size
const REST_PITCH = .4, ROTOR_SPEED = 26;
const TWIN_MINIGUN_SCALE = .8;
const STOW_END = .20, DRAW_END = .38, CHANGE_END = .6, OVERDRIVE_END = .46;
const STOW_GRIP = [-.105, -.185, .014];
const RAISED_GRIP = [-.06, -.055, .15];
const TWIN_RAISED_GRIP = [-.105, -.086, .14];
const { lerp, smoothstep } = THREE.MathUtils;

// Positions relative to the right shoulder in rig units. The twin stance
// mirrors the target about the body for the left hand.
const FIRE_POSES = [
  { grip: [-.012, -.039, .201], lean: -.04, turn: .27, lift: .37, kick: .028, settle: .24 },
  { grip: [.05, -.114, .122], lean: .18, turn: -.04, lift: .14, kick: .017, settle: .14 },
  { grip: [.037, -.15, .025], lean: .02, turn: .12, lift: .52, kick: .061, settle: .48 },
  { grip: [.009, -.093, .058], lean: .21, turn: .18, lift: .17, kick: .027, settle: .27 },
  { grip: [-.06, -.168, .115], twin: true, carryPitch: .25, lean: .21, turn: 0, lift: .065, kick: .021, settle: .16 },
];

function sampleGunChange(change, profile, carryWeight) {
  const time = change.elapsed;
  const restingPitch = profile.carryPitch ?? REST_PITCH;
  const overdrive = change.overdrive;
  if (overdrive) {
    const brace = Math.sin(Math.PI * Math.min(1, time / OVERDRIVE_END)) ** 2;
    const [x, y, z] = profile.grip;
    return {
      profile: { ...profile, grip: [x - .035 * brace, y + .045 * brace, z + .02 * brace], lean: profile.lean + .16 * brace },
      weight: carryWeight, pitch: restingPitch - .4 * brace, scale: 1, spool: brace,
    };
  }
  if (time < STOW_END) {
    const lower = smoothstep(time, 0, .15);
    return {
      profile: { ...profile, grip: STOW_GRIP, lean: .16, turn: .34 },
      weight: lower, pitch: lerp(restingPitch, .94, lower),
      scale: lerp(1, .015, smoothstep(time, .11, STOW_END)), spool: 0,
    };
  }
  const lift = smoothstep(time, STOW_END, DRAW_END);
  const settle = smoothstep(time, DRAW_END, CHANGE_END);
  const raisedGrip = profile.twin ? TWIN_RAISED_GRIP : RAISED_GRIP;
  const grip = STOW_GRIP.map((value, axis) => lerp(lerp(value, raisedGrip[axis], lift), profile.grip[axis], settle));
  return {
    profile: { ...profile, grip, lean: lerp(.16, profile.lean, settle), turn: lerp(.34, profile.turn, lift) },
    weight: lerp(1, carryWeight, settle), pitch: lerp(lerp(.94, -.25, lift), restingPitch, settle),
    scale: lerp(.015, 1, smoothstep(time, STOW_END, .32)), spool: 0,
  };
}

function createFirePose(model, hand, leftHand) {
  const spine = model.getObjectByName('spine');
  const rig = model.getObjectByName('pelvis')?.parent;
  if (!rig || !spine || !leftHand) return null;
  const bones = [spine, hand.parent.parent, hand.parent, hand, leftHand.parent.parent, leftHand.parent, leftHand];
  const saved = bones.map(() => new THREE.Quaternion());
  const origin = new THREE.Vector3(), elbow = new THREE.Vector3(), wrist = new THREE.Vector3();
  const direction = new THREE.Vector3(), pole = new THREE.Vector3(), oldAxis = new THREE.Vector3(), newAxis = new THREE.Vector3();
  const rotation = new THREE.Quaternion(), world = new THREE.Quaternion(), parent = new THREE.Quaternion();
  const rigRotation = new THREE.Quaternion(), gunRotation = new THREE.Quaternion();
  const grip = new THREE.Vector3(), target = new THREE.Vector3(), forward = new THREE.Vector3();
  const armAxis = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(1, 0, 0);
  let applied = false;

  function turnBone(bone, current, desired, weight) {
    bone.getWorldQuaternion(world);
    rotation.setFromUnitVectors(current.normalize(), desired.normalize()).multiply(world);
    bone.parent.getWorldQuaternion(parent);
    bone.quaternion.slerp(rotation.premultiply(parent.invert()), weight);
  }

  // Solve the shoulder and elbow in the plane defined by their target and
  // elbow direction. Clamping reach keeps both elbows bent on this short rig.
  function aimArm(handBone, goal, sideSign, weight) {
    const forearm = handBone.parent, upper = forearm.parent;
    upper.getWorldPosition(origin);
    forearm.getWorldPosition(elbow);
    handBone.getWorldPosition(wrist);
    const upperLength = origin.distanceTo(elbow), forearmLength = elbow.distanceTo(wrist);
    direction.copy(goal).sub(origin);
    const reach = THREE.MathUtils.clamp(direction.length(), Math.abs(upperLength - forearmLength) + .001, upperLength + forearmLength - .003);
    direction.normalize();
    pole.set(sideSign * .82, -1, -.13).applyQuaternion(rigRotation);
    pole.addScaledVector(direction, -pole.dot(direction)).normalize();
    const along = (upperLength ** 2 - forearmLength ** 2 + reach ** 2) / (2 * reach);
    const bend = Math.sqrt(Math.max(0, upperLength ** 2 - along ** 2));
    target.copy(origin).addScaledVector(direction, reach);
    newAxis.copy(direction).multiplyScalar(along).addScaledVector(pole, bend);
    turnBone(upper, oldAxis.copy(elbow).sub(origin), newAxis, 1);
    forearm.getWorldPosition(elbow);
    handBone.getWorldPosition(wrist);
    turnBone(forearm, oldAxis.copy(wrist).sub(elbow), newAxis.copy(target).sub(elbow), 1);
    handBone.getWorldQuaternion(world);
    turnBone(handBone, oldAxis.copy(armAxis).applyQuaternion(world), newAxis.copy(forward), 1);
    for (const bone of [upper, forearm, handBone]) bone.quaternion.slerp(saved[bones.indexOf(bone)], 1 - weight);
  }

  function aimGrip(handBone, profile, sideSign, kick, weight) {
    handBone.parent.parent.getWorldPosition(grip);
    rig.worldToLocal(grip);
    grip.x -= sideSign * profile.grip[0];
    grip.y += profile.grip[1] + kick * .45;
    grip.z += profile.grip[2] - kick;
    aimArm(handBone, rig.localToWorld(grip), sideSign, weight);
  }

  return {
    restore() {
      if (!applied) return;
      bones.forEach((bone, i) => bone.quaternion.copy(saved[i]));
      applied = false;
    },
    apply(profile, weight, recoil, pitch, leftKick) {
      bones.forEach((bone, i) => saved[i].copy(bone.quaternion));
      applied = true;
      rig.getWorldQuaternion(rigRotation);
      gunRotation.copy(rigRotation).multiply(rotation.setFromAxisAngle(side, pitch));
      forward.set(0, 0, 1).applyQuaternion(gunRotation);
      spine.rotateY(profile.turn * weight);
      spine.rotateX((profile.lean - recoil * profile.lift * .6) * weight);
      const kick = recoil * profile.kick;
      aimGrip(hand, profile, -1, leftKick ? 0 : kick, weight);
      if (profile.twin) aimGrip(leftHand, profile, 1, leftKick ? kick : 0, weight);
    },
  };
}

// The authored guns have about 20 small parts: join the ones sharing a material, keeping the minigun's rotor separate.
function joinParts(source) {
  source.updateMatrixWorld(true);
  const rotorNode = source.getObjectByName('Rotor'), root = new THREE.Group(), rotor = rotorNode && new THREE.Group();
  if (rotor) { rotor.name = 'Rotor'; rotorNode.matrixWorld.decompose(rotor.position, rotor.quaternion, rotor.scale); root.add(rotor); }
  const groups = new Map();
  source.traverse(part => {
    if (part.name === 'Muzzle') root.userData.muzzle = part.getWorldPosition(new THREE.Vector3()).toArray();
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

const loading = new Map();
export function loadTanGuns(set = 'standard') {
  if (!loading.has(set)) loading.set(set, Promise.all(GUN_SETS[set].map(async url => joinParts((await new GLTFLoader().loadAsync(url)).scene)))
    .catch(error => { loading.delete(set); throw error; }));
  return loading.get(set);
}

// Layer the firing pose over the walk/idle mixer, keeping foot motion active.
export function attachTanGuns(model, templates) {
  const hand = model.getObjectByName('handR'), leftHand = model.getObjectByName('handL');
  if (!hand) return null;
  function makeHolder(handBone) {
    const group = new THREE.Group();
    group.scale.setScalar(GUN_SCALE);
    group.position.y = PALM;
    handBone.add(group);
    return group;
  }
  function copyGun(template) {
    const gun = template.clone();
    gun.traverse(part => { if (part.isMesh) { part.material = part.material.clone(); part.castShadow = true; part.frustumCulled = false; } });
    return gun;
  }
  const holder = makeHolder(hand);
  const guns = templates.map(copyGun);
  holder.add(...guns);
  const minigun = guns.length - 1;
  const leftHolder = leftHand && makeHolder(leftHand);
  const leftGun = leftHolder && copyGun(templates[minigun]);
  const rotors = guns.map(gun => gun.getObjectByName('Rotor')), leftRotor = leftGun?.getObjectByName('Rotor');
  if (leftGun) {
    leftHolder.add(leftGun);
    leftGun.scale.setScalar(TWIN_MINIGUN_SCALE);
    guns[minigun].scale.setScalar(TWIN_MINIGUN_SCALE);
  }
  const facing = new THREE.Quaternion(), wrist = new THREE.Quaternion(), tilt = new THREE.Quaternion(), side = new THREE.Vector3(1, 0, 0);
  const pose = createFirePose(model, hand, leftHand);
  let pitch = REST_PITCH, shown = -1, burst = null, change = null, weight = 0, carryWeight = 0, rotorSpeed = 0, firingLeft = false;
  function show(stage) {
    if (stage === shown) return;
    shown = stage;
    guns.forEach((gun, i) => { gun.visible = i === stage; });
    if (leftHolder) leftHolder.visible = stage === minigun;
  }
  function alignHolder(handBone, gunHolder) {
    handBone.getWorldQuaternion(wrist);
    gunHolder.quaternion.copy(wrist.invert().multiply(facing));
  }
  show(0);
  const heldGun = left => left && leftGun ? leftGun : guns[shown];
  return {
    get stage() { return shown; },
    // Which barrel fired last (the twin miniguns take turns), and where that barrel ends in the world.
    get firingLeft() { return firingLeft; },
    muzzle(target, left = false) {
      const gun = heldGun(left);
      gun.updateWorldMatrix(true, false);
      return target.fromArray(gun.userData.muzzle ?? [0, .09, .2]).applyMatrix4(gun.matrixWorld);
    },
    muzzleDirection(target, left = false) { return target.set(0, 0, 1).transformDirection(heldGun(left).matrixWorld); },
    restorePose() { pose?.restore(); },
    changeGun(actor, overdrive = false) {
      change = { actor, stage: actor.gunStage, overdrive, elapsed: 0 };
      burst = null;
      weight = 0;
    },
    fire(actor, { preview = false } = {}) {
      // A shot during an upgrade brings the new gun out immediately.
      if (change && !change.overdrive) change.elapsed = Math.max(DRAW_END, change.elapsed);
      const stage = actor?.gunStage ?? 0;
      const gunStage = Math.min(guns.length - 1, stage + Number(actor?.empoweredAttack === 'testFire'));
      const gun = TAN_GUNS[gunStage];
      const trialStream = gun.stream && preview; // the character page plays a whole burst from one press
      const interval = trialStream ? gun.attackCooldown : gun.interval ?? 0;
      const lastShot = interval * ((trialStream ? gun.hitsPerCharge : gun.count) - 1);
      const leftFirst = gun.stream && !trialStream && burst?.actor === actor && burst.gunStage === gunStage && !burst.leftFirst;
      burst = { actor, stage, gunStage, interval, lastShot, elapsed: 0, leftFirst };
    },
    update(dt, { actor = null } = {}) {
      const stage = actor?.gunStage ?? 0;
      if (burst && (burst.actor !== actor || burst.stage !== stage || actor?.hp <= 0)) {
        burst = null;
        weight = 0;
      }
      if (change && (change.actor !== actor || change.stage !== stage || actor?.hp <= 0)) change = null;
      if (change) {
        change.elapsed += dt;
        if (change.elapsed >= (change.overdrive ? OVERDRIVE_END : CHANGE_END)) change = null;
      }
      const stowing = change && !change.overdrive && change.elapsed < STOW_END;
      const equipped = Math.min(minigun, stage + Number(actor?.empoweredAttack === 'testFire'));
      const gunStage = change ? stage - Number(stowing) : burst?.gunStage ?? equipped;
      show(gunStage);
      const profile = FIRE_POSES[gunStage];
      let recoil = 0, targetWeight = 0, leftKick = false;
      if (burst) {
        const since = burst.elapsed - burst.lastShot;
        targetWeight = 1 - THREE.MathUtils.smoothstep(since, profile.settle * .3, profile.settle);
        const phase = burst.interval && since < 0 ? burst.elapsed % burst.interval : since;
        // Fast kick with a longer recovery for the shotgun. Automatic fire
        // repeats the kick on each shot without resetting the overall stance.
        const peak = gunStage === 2 ? .065 : .033;
        recoil = THREE.MathUtils.smoothstep(phase, 0, peak) *
          (1 - THREE.MathUtils.smoothstep(phase, peak, Math.min(profile.settle * .82, since < 0 ? burst.interval : Infinity)));
        if (profile.twin && leftGun) {
          const shot = burst.interval ? Math.floor((Math.min(burst.elapsed, burst.lastShot) + 1e-6) / burst.interval) : 0;
          leftKick = Boolean(burst.leftFirst) !== Boolean(shot % 2);
        }
        burst.elapsed += dt;
      }
      if (burst) firingLeft = leftKick;
      weight += (targetWeight - weight) * (1 - Math.exp(-dt * (targetWeight > weight ? 48 : 27)));
      if (targetWeight === 0 && weight < .01) burst = null;
      // Keep both grips through idle, walking and walking to a stop.
      carryWeight = profile.twin && !(actor?.hp <= 0) ? Math.min(.94, carryWeight + dt * 9) : 0;
      const poseWeight = weight + carryWeight * (1 - weight);
      const targetPitch = (profile.carryPitch ?? REST_PITCH) * (1 - weight) - recoil * profile.lift * weight;
      const transition = change && sampleGunChange(change, profile, carryWeight);
      pitch += ((transition?.pitch ?? targetPitch) - pitch) * Math.min(1, dt * 38);
      const armWeight = transition?.weight ?? poseWeight;
      if (armWeight > .01) pose?.apply(transition?.profile ?? profile, armWeight, recoil, pitch, leftKick);
      const gripScale = GUN_SCALE * (transition?.scale ?? 1);
      holder.scale.setScalar(gripScale);
      model.getWorldQuaternion(facing).multiply(tilt.setFromAxisAngle(side, pitch));
      alignHolder(hand, holder);
      if (leftHolder?.visible) {
        leftHolder.scale.setScalar(gripScale);
        alignHolder(leftHand, leftHolder);
      }
      const spool = Math.max(transition?.spool ?? 0, targetWeight);
      rotorSpeed += ((rotors[gunStage] ? spool * ROTOR_SPEED : 0) - rotorSpeed) * Math.min(1, dt * 16);
      if (rotors[gunStage]) rotors[gunStage].rotation.z += dt * rotorSpeed;
      if (profile.twin && leftRotor) leftRotor.rotation.z -= dt * rotorSpeed;
    },
  };
}
