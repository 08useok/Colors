// 브라운(톱니 던지기·회복 장치 설치)과 블랙(그림자 주먹·3연타), 하시엔다(육각 영역·영역 확장), 베이지(바늘 투척·실타래·찌르기), 크림(병 투척·비행)의 Attack·Ultimate·Gadget 모션을 GLB에 넣는다.
// 사용: node tools/author-motions.mjs <brown|black|hacienda|beige|cream> <입력.glb> <출력.glb>  (다시 실행하면 이 모션들만 새로 쓴다)
// 자세는 Idle 첫 프레임을 기준으로 월드 방향으로 적고, 발은 두 마디 IK로 제자리에 고정한다. 앞은 +Z, 오른손은 -X.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const req = createRequire(process.env.GLTF_ROOT ?? import.meta.url);
const { NodeIO } = await import(pathToFileURL(req.resolve('@gltf-transform/core')));
const [who, input, output] = process.argv.slice(2), FPS = 30;

const add = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, s) => a.map(v => v * s);
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => mul(a, 1 / Math.hypot(...a));
const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const inv = q => [-q[0], -q[1], -q[2], q[3]], rot = (q, v) => qm(qm(q, [...v, 0]), inv(q)).slice(0, 3);
const axis = (a, t) => [...mul(unit(a), Math.sin(t / 2)), Math.cos(t / 2)];
const between = (a, b) => { const x = unit(a), y = unit(b), c = cross(x, y), w = 1 + dot(x, y); return w < 1e-5 ? axis([1, 0, 0], Math.PI) : unit([...c, w]); };
const slerp = (a, b, t) => { let d = dot(a, b); if (d < 0) { b = mul(b, -1); d = -d; } if (d > .9995) return unit(add(mul(a, 1 - t), mul(b, t))); const o = Math.acos(d); return add(mul(a, Math.sin((1 - t) * o) / Math.sin(o)), mul(b, Math.sin(t * o) / Math.sin(o))); };
// pitch: 앞으로 숙임, yaw: 왼쪽(+X)으로 돌림, roll: 기울임 (라디안)
const turn = (pitch = 0, yaw = 0, roll = 0) => qm(qm(axis([0, 1, 0], yaw), axis([1, 0, 0], pitch)), axis([0, 0, 1], roll));

const io = new NodeIO(), doc = await io.read(input), root = doc.getRoot();
for (const a of root.listAnimations()) if (['Attack', 'Ultimate', 'Gadget'].includes(a.getName())) { for (const s of a.listSamplers()) { const o = s.getOutput(); s.dispose(); if (o && !o.listParents().some(p => p !== root)) o.dispose(); } a.dispose(); }
const joints = root.listSkins()[0].listJoints(), J = Object.fromEntries(joints.map(j => [j.getName(), j]));
const parent = Object.fromEntries(joints.flatMap(p => p.listChildren().map(c => [c.getName(), p.getName()])));
const rest = {};
for (const j of joints) rest[j.getName()] = { t: j.getTranslation(), r: j.getRotation() };
for (const c of root.listAnimations().find(a => a.getName() === 'Idle').listChannels()) { const o = c.getSampler().getOutput().getElement(0, []), n = c.getTargetNode().getName(); if (c.getTargetPath() === 'rotation') rest[n].r = unit(o); if (c.getTargetPath() === 'translation') rest[n].t = o; }
const order = []; const walk = n => { order.push(n); for (const c of J[n].listChildren()) walk(c.getName()); }; walk('pelvis');
const world = pose => { const w = {}; for (const n of order) { const p = w[parent[n]]; w[n] = p ? { r: qm(p.r, pose[n].r), t: add(p.t, rot(p.r, pose[n].t)) } : { r: pose[n].r, t: pose[n].t }; } return w; };
const W0 = world(rest);

// 자세 하나: 몸통은 Idle 대비 회전, 팔은 월드 방향.
function keyPose({ drop = 0, shift = 0, pelvis, spine, chest, head, armR, foreR, armL, foreL }) {
  const D = { pelvis: turn(...(pelvis ?? [])), spine: turn(...(spine ?? pelvis ?? [])), chest: turn(...(chest ?? [])), neck: turn(...(head ?? [])), head: turn(...(head ?? [])) }, abs = {}, out = {};
  const aim = (n, dir) => { const y = rot(W0[n].r, [0, 1, 0]), f = [0, 0, 1]; return qm(qm(between(f, dir), between(y, f)), W0[n].r); };
  for (const n of order) {
    const arm = { 'upper_arm.R': armR, 'forearm.R': foreR, 'upper_arm.L': armL, 'forearm.L': foreL }[n], p = abs[parent[n]];
    abs[n] = D[n] ? qm(D[n], W0[n].r) : arm ? aim(n, arm) : p ? qm(p, rest[n].r) : W0[n].r;
    out[n] = { r: p ? qm(inv(p), abs[n]) : abs[n], t: n === 'pelvis' ? add(rest[n].t, [0, -drop, shift]) : rest[n].t };
  }
  return out;
}
function plantFeet(pose) {
  const w = world(pose);
  for (const s of ['L', 'R']) {
    const [th, sh, ft] = ['thigh.', 'shin.', 'foot.'].map(n => n + s), hip = w[th].t, foot = W0[ft].t, a = Math.hypot(...rest[sh].t), b = Math.hypot(...rest[ft].t);
    const d = Math.min(Math.hypot(...sub(foot, hip)), (a + b) * .9995), dir = unit(sub(foot, hip)), k = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - k * k));
    const out = [s === 'L' ? .25 : -.25, 0, 1], bend = unit(sub(out, mul(dir, dot(out, dir)))), knee = add(hip, add(mul(dir, k), mul(bend, h)));
    const rT = qm(between(sub(W0[sh].t, W0[th].t), sub(knee, hip)), W0[th].r), rS = qm(between(sub(W0[ft].t, W0[sh].t), sub(add(hip, mul(dir, d)), knee)), W0[sh].r);
    pose[th] = { ...pose[th], r: qm(inv(w[parent[th]].r), rT) }; pose[sh] = { ...pose[sh], r: qm(inv(rT), rS) }; pose[ft] = { ...pose[ft], r: qm(inv(rS), W0[ft].r) };
  }
  return pose;
}
const smooth = t => t * t * (3 - 2 * t);
function clip(name, duration, keys) {
  const poses = keys.map(k => ({ at: k.at, pose: k.idle ? rest : keyPose(k) })), n = Math.round(duration * FPS), times = Array.from({ length: n + 1 }, (_, i) => i / FPS), rows = [];
  for (const t of times) {
    let i = poses.findIndex(p => p.at > t + 1e-6); if (i < 0) i = poses.length - 1; const A = poses[Math.max(0, i - 1)], B = poses[i], k = smooth(Math.min(1, Math.max(0, (t - A.at) / (B.at - A.at)))), mix = {};
    for (const b of order) mix[b] = { r: slerp(A.pose[b].r, B.pose[b].r, k), t: add(mul(A.pose[b].t, 1 - k), mul(B.pose[b].t, k)) };
    // fly: 발을 땅에 붙이지 않는 정도(0~1)
    const fly = (keys[Math.max(0, i - 1)].fly ?? 0) * (1 - k) + (keys[i].fly ?? 0) * k, free = { ...mix }, planted = plantFeet(mix);
    if (fly) for (const b of order) planted[b] = { ...planted[b], r: slerp(planted[b].r, free[b].r, fly) };
    rows.push(planted);
  }
  const buffer = root.listBuffers()[0], time = doc.createAccessor().setType('SCALAR').setArray(new Float32Array(times)).setBuffer(buffer), anim = doc.createAnimation(name);
  for (const j of joints) for (const [path, key, type] of [['rotation', 'r', 'VEC4'], ['translation', 't', 'VEC3']]) {
    const b = j.getName(), v = rows.map(r => r[b][key]); if (path === 'rotation') for (let i = 1; i < v.length; i++) if (dot(v[i - 1], v[i]) < 0) v[i] = mul(v[i], -1);
    const s = doc.createAnimationSampler().setInput(time).setOutput(doc.createAccessor().setType(type).setArray(new Float32Array(v.flat())).setBuffer(buffer)).setInterpolation('LINEAR');
    anim.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(j).setTargetPath(path).setSampler(s));
  }
}
if (who === 'brown') {
// 톱니는 누르는 순간 나가므로 젖힌 자세에서 바로 시작해 0.07초에 팔을 뻗는다.
clip('Attack', .5, [
  { at: 0, drop: .012, pelvis: [0, -.2], chest: [-.06, -.5], head: [0, -.05], armR: [-.9, .3, -.3], foreR: [-.6, .8, 0], armL: [.35, -.15, .9], foreL: [-.1, .1, 1] },
  { at: .0667, drop: .03, shift: .015, pelvis: [.05, .2], chest: [.16, .5], head: [.04, .08], armR: [-.1, .12, 1], foreR: [.05, .05, 1], armL: [.75, -.55, -.2], foreL: [.55, -.2, .6] },
  { at: .1667, drop: .035, shift: .018, pelvis: [.06, .24], chest: [.2, .62], head: [.05, .08], armR: [.3, -.4, .85], foreR: [.6, -.3, .7], armL: [.75, -.6, -.35], foreL: [.55, -.3, .5] },
  { at: .2667, drop: .025, shift: .012, pelvis: [.04, .16], chest: [.13, .42], head: [.03, .05], armR: [.1, -.65, .7], foreR: [.35, -.45, .8], armL: [.65, -.75, -.1], foreL: [.4, -.6, .5] },
  { at: .5, idle: true },
]);
// 두 손으로 들어 올렸다가 바닥에 내려 박고, 눌러 고정한 뒤 일어선다.
clip('Ultimate', .9, [
  { at: 0, idle: true },
  { at: .1, drop: 0, pelvis: [-.04], chest: [-.18], head: [-.12], armR: [-.3, .85, .5], foreR: [.25, .9, .45], armL: [.3, .85, .5], foreL: [-.25, .9, .45] },
  { at: .2333, drop: .095, shift: -.02, pelvis: [.3], chest: [.62], head: [.18], armR: [-.22, -.65, .75], foreR: [.12, -.75, .7], armL: [.22, -.65, .75], foreL: [-.12, -.75, .7] },
  { at: .3333, drop: .08, shift: -.018, pelvis: [.26], chest: [.55], head: [.12], armR: [-.24, -.55, .8], foreR: [.14, -.7, .72], armL: [.24, -.55, .8], foreL: [-.14, -.7, .72] },
  { at: .5333, drop: .09, shift: -.02, pelvis: [.29], chest: [.6], head: [.1], armR: [-.22, -.62, .77], foreR: [.12, -.75, .7], armL: [.22, -.62, .77], foreL: [-.12, -.75, .7] },
  { at: .9, idle: true },
]);
} else if (who === 'black') {
// 판정은 누르는 순간이라 주먹을 젖힌 자세에서 시작해 0.07초에 온몸으로 뻗고, 앞을 크게 가로지른다.
clip('Attack', .5, [
  { at: 0, drop: .015, pelvis: [0, -.25], chest: [-.05, -.6], head: [0, .1], armR: [-1, .35, -.25], foreR: [-.75, .55, .3], armL: [.45, -.3, .8], foreL: [-.2, .1, 1] },
  { at: .0667, drop: .04, shift: .02, pelvis: [.08, .15], chest: [.18, .4], head: [.02, -.05], armR: [-.25, .1, 1], foreR: [-.1, .05, 1], armL: [.85, -.35, -.3], foreL: [.7, .1, -.1] },
  { at: .1667, drop: .05, shift: .025, pelvis: [.1, .3], chest: [.24, .75], head: [.02, -.15], armR: [.5, -.1, .85], foreR: [.9, -.05, .4], armL: [.8, -.4, -.6], foreL: [.7, .05, -.5] },
  { at: .2667, drop: .035, shift: .018, pelvis: [.07, .22], chest: [.18, .55], head: [.02, -.08], armR: [.35, -.4, .8], foreR: [.7, -.3, .5], armL: [.75, -.55, -.35], foreL: [.5, -.4, -.1] },
  { at: .5, idle: true },
]);
// 적 뒤로 이동한 뒤 0 / 0.2 / 0.4초에 맞는다: 오른손 훅, 왼손 훅, 두 팔을 들어 올려 내려치기.
clip('Ultimate', .9, [
  { at: 0, drop: .02, pelvis: [0, -.25], chest: [-.05, -.6], head: [0, .1], armR: [-1, .3, -.2], foreR: [-.6, .5, .5], armL: [.5, -.2, .8], foreL: [-.2, .4, .9] },
  { at: .0667, drop: .045, shift: .02, pelvis: [.08, .25], chest: [.15, .55], head: [.02, -.1], armR: [.05, .1, 1], foreR: [.8, .1, .6], armL: [.9, -.1, -.4], foreL: [.6, .45, .2] },
  { at: .1333, drop: .035, shift: .015, pelvis: [.05, .25], chest: [.1, .6], head: [.02, -.1], armR: [.3, -.3, .8], foreR: [.4, .3, .8], armL: [1, .25, -.2], foreL: [.6, .5, .5] },
  { at: .2333, drop: .045, shift: .02, pelvis: [.08, -.25], chest: [.15, -.55], head: [.02, .1], armR: [-.9, -.1, -.4], foreR: [-.6, .45, .2], armL: [-.05, .1, 1], foreL: [-.8, .1, .6] },
  { at: .3333, drop: 0, shift: -.01, pelvis: [-.08], chest: [-.28], head: [-.12], armR: [-.55, 1, .1], foreR: [-.15, 1, -.1], armL: [.55, 1, .1], foreL: [.15, 1, -.1] },
  { at: .4333, drop: .085, shift: .01, pelvis: [.24], chest: [.52], head: [-.1], armR: [-.2, -.35, 1], foreR: [.1, -.5, .9], armL: [.2, -.35, 1], foreL: [-.1, -.5, .9] },
  { at: .5667, drop: .08, shift: .01, pelvis: [.22], chest: [.48], head: [-.08], armR: [-.3, -.5, .85], foreR: [0, -.6, .8], armL: [.3, -.5, .85], foreL: [0, -.6, .8] },
  { at: .9, idle: true },
]);
} else if (who === 'hacienda') {
// 땅을 짚어 가리키면 0.3초 뒤 육각 영역이 터진다: 치켜든 손에서 시작해 앞 땅으로 크게 내리긋고, 터질 때까지 손바닥으로 누른다.
clip('Attack', .5, [
  { at: 0, drop: 0, shift: -.008, pelvis: [-.04, -.2], chest: [-.16, -.42], head: [.02, .08], armR: [-.55, .95, .1], foreR: [-.15, 1, .15], armL: [.55, -.4, .6], foreL: [.1, -.05, 1] },
  { at: .1, drop: .045, shift: .015, pelvis: [.1, .14], chest: [.3, .36], head: [.08, -.02], armR: [-.18, -.1, 1], foreR: [-.05, -.4, .95], armL: [.8, -.5, -.35], foreL: [.6, -.1, -.3] },
  { at: .3, drop: .055, shift: .018, pelvis: [.12, .18], chest: [.36, .42], head: [.06, -.04], armR: [-.16, -.3, .95], foreR: [-.02, -.55, .85], armL: [.8, -.45, -.45], foreL: [.65, 0, -.35] },
  { at: .5, idle: true },
]);
// 영역 확장: 두 팔을 가슴 앞에 모아 웅크렸다가, 온몸을 펴며 양옆으로 활짝 벌린다.
clip('Ultimate', .9, [
  { at: 0, idle: true },
  { at: .1333, drop: .08, shift: -.005, pelvis: [.16], chest: [.42], head: [.2], armR: [-.35, -.45, .8], foreR: [.85, .15, .55], armL: [.35, -.45, .8], foreL: [-.85, .15, .55] },
  { at: .3, drop: 0, shift: .01, pelvis: [-.08], chest: [-.3], head: [-.14], armR: [-1, .28, .25], foreR: [-.9, .45, .3], armL: [1, .28, .25], foreL: [.9, .45, .3] },
  { at: .6, drop: .004, shift: .008, pelvis: [-.07], chest: [-.26], head: [-.1], armR: [-1, .2, .3], foreR: [-.9, .38, .35], armL: [1, .2, .3], foreL: [.9, .38, .35] },
  { at: .9, idle: true },
]);
} else if (who === 'beige') {
// 바늘은 누르는 순간 나간다: 귀 옆에 든 손에서 시작해 다트처럼 앞으로 뿌리고 아래로 흘린다.
clip('Attack', .45, [
  { at: 0, drop: .01, pelvis: [-.03, -.22], chest: [-.1, -.52], head: [0, .06], armR: [-.75, .55, -.25], foreR: [.1, .95, .35], armL: [.35, -.1, .9], foreL: [-.1, .05, 1] },
  { at: .0667, drop: .03, shift: .015, pelvis: [.06, .16], chest: [.18, .42], head: [.03, .02], armR: [-.12, .22, 1], foreR: [0, .02, 1], armL: [.8, -.5, -.25], foreL: [.6, -.2, .2] },
  { at: .1667, drop: .035, shift: .018, pelvis: [.08, .22], chest: [.24, .55], head: [.03, .03], armR: [.12, -.3, .95], foreR: [.3, -.55, .8], armL: [.8, -.55, -.4], foreL: [.6, -.25, 0] },
  { at: .45, idle: true },
]);
// 실타래를 두 팔로 크게 던지고, 실을 움켜쥔 채 몸을 젖히며 두 번 당긴다.
clip('Ultimate', 1.1, [
  { at: 0, drop: .02, pelvis: [-.05, -.2], chest: [-.2, -.5], head: [.02, .1], armR: [-.75, .7, -.3], foreR: [-.2, 1, .1], armL: [.3, .35, .9], foreL: [-.1, .5, .9] },
  { at: .1, drop: .05, shift: .02, pelvis: [.1, .15], chest: [.32, .4], head: [-.02, -.05], armR: [-.1, .15, 1], foreR: [.02, .05, 1], armL: [.45, -.45, .75], foreL: [-.2, -.1, 1] },
  { at: .3333, drop: .045, shift: .015, pelvis: [.06, .05], chest: [.18, .12], head: [-.02, 0], armR: [-.2, -.05, 1], foreR: [.12, .08, 1], armL: [.25, -.2, .95], foreL: [-.15, .05, 1] },
  { at: .5667, drop: .09, shift: -.045, pelvis: [-.12, -.25], chest: [-.2, -.42], head: [.12, .2], armR: [-.75, -.35, -.45], foreR: [.25, .1, .95], armL: [.2, -.15, .95], foreL: [-.2, .05, 1] },
  { at: .8, drop: .1, shift: -.05, pelvis: [-.12, .2], chest: [-.2, .36], head: [.12, -.16], armR: [-.2, -.25, .95], foreR: [.2, .05, 1], armL: [.75, -.35, -.45], foreL: [-.25, .1, .95] },
  { at: 1.1, idle: true },
]);
// 가젯 찌르기: 큰 바늘을 허리에서 두 손으로 잡아 0.1초에 온몸으로 내지르고 잠깐 버틴다.
clip('Gadget', .5, [
  { at: 0, drop: .03, shift: -.03, pelvis: [-.04, -.35], chest: [.02, -.6], head: [0, .3], armR: [-.55, -.65, -.5], foreR: [.25, -.05, .95], armL: [.05, -.6, .75], foreL: [-.6, -.05, .8] },
  { at: .1, drop: .07, shift: .045, pelvis: [.14, .15], chest: [.3, .3], head: [-.06, -.1], armR: [.02, -.02, 1], foreR: [.12, .02, 1], armL: [-.02, -.12, 1], foreL: [-.12, .05, 1] },
  { at: .2667, drop: .065, shift: .04, pelvis: [.13, .13], chest: [.28, .26], head: [-.05, -.08], armR: [.02, -.06, 1], foreR: [.12, 0, 1], armL: [-.02, -.16, 1], foreL: [-.12, .03, 1] },
  { at: .5, idle: true },
]);
} else if (who === 'cream') {
// 병은 0.1초 뒤에 손을 떠난다: 머리 뒤로 넘긴 팔을 포물선을 그리듯 위에서 앞으로 던진다.
clip('Attack', .5, [
  { at: 0, drop: .02, shift: -.02, pelvis: [-.08, -.18], chest: [-.24, -.4], head: [-.04, .08], armR: [-.45, .85, -.45], foreR: [-.05, .75, -.7], armL: [.35, .15, .95], foreL: [.05, .35, .95] },
  { at: .1, drop: .005, shift: .01, pelvis: [.03, .1], chest: [.1, .3], head: [-.06, 0], armR: [-.15, .8, .7], foreR: [0, .62, .8], armL: [.7, -.35, .25], foreL: [.45, -.3, .7] },
  { at: .2, drop: .035, shift: .02, pelvis: [.1, .18], chest: [.28, .46], head: [-.04, -.02], armR: [0, -.05, 1], foreR: [.12, -.35, .95], armL: [.8, -.55, -.3], foreL: [.6, -.3, .2] },
  { at: .5, idle: true },
]);
// 도망치기: 0.1초에 웅크렸다가 뛰어올라, 1초 동안 두 팔을 앞으로 뻗고 엎드려 난다. 내릴 때 무릎을 굽힌다.
clip('Ultimate', 1.4, [
  { at: 0, idle: true },
  { at: .1, drop: .1, pelvis: [.18], chest: [.4], head: [-.1], armR: [-.5, -.7, -.5], foreR: [-.4, -.5, -.6], armL: [.5, -.7, -.5], foreL: [.4, -.5, -.6] },
  { at: .2667, fly: 1, pelvis: [.95], spine: [.98], chest: [1], head: [.35], armR: [-.32, .12, 1], foreR: [-.1, .16, 1], armL: [.32, .12, 1], foreL: [.1, .16, 1] },
  { at: .6333, fly: 1, pelvis: [1.05, .05, .1], spine: [1.05, .05, .1], chest: [1.02, .05, .1], head: [.35], armR: [-.36, .2, 1], foreR: [-.14, .22, 1], armL: [.36, .02, 1], foreL: [.14, .06, 1] },
  { at: 1, fly: 1, pelvis: [.9, -.05, -.08], spine: [.9, -.05, -.08], chest: [.85, -.05, -.08], head: [.3], armR: [-.4, .1, 1], foreR: [-.2, .15, 1], armL: [.4, .18, 1], foreL: [.2, .2, 1] },
  { at: 1.1333, drop: .1, pelvis: [.16], chest: [.36], head: [0], armR: [-.85, -.2, .4], foreR: [-.6, .1, .8], armL: [.85, -.2, .4], foreL: [.6, .1, .8] },
  { at: 1.4, idle: true },
]);
} else throw new Error('brown, black, hacienda, beige, cream 중에서 골라 주세요');
await io.write(output, doc);
console.log(root.listAnimations().map(a => `${a.getName()} ${a.listChannels().length}`).join(', '));
