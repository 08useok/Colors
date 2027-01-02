// 게임이 받는 모델을 만든다. 원본(assets/3d)은 그대로 둔다.
// 모두 압축한다: 그림은 WebP, 메시와 동작은 meshopt. 걷기 파일 3개(출발·반복·정지)는 동작만 다르므로 walk.glb 하나로 합친다.
//   낮음·모바일용: assets/3d-lite, 목록은 src/config/lite-models.js
//   중간·높음용: assets/3d-opt, 목록은 src/config/optimized-models.js
//     면이 5만 개가 넘는 모델(HEAVY)만 면을 줄이고 나머지는 원본 면을 그대로 둔다. 면은 Blender의 Decimate로 줄인다(tools/decimate-models.py). Blender 위치가 다르면 BLENDER=<blender.exe>로 알려 준다.
//   node tools/build-lite-models.mjs            바뀐 원본만 다시 만든다
//   node tools/build-lite-models.mjs --check    원본이 바뀌었는데 다시 만들지 않은 모델이 있으면 실패한다
// FBX 원본은 먼저 GLB로 바꿔 둔다: 정적 서버로 tools/lite-fbx-export.html을 열고 exportFbx(주소)의 결과를
// <폴더>/<경로의 /를 __로 바꾼 이름>.glb로 저장한 뒤 LITE_FBX_DIR=<폴더>로 실행한다.
// 필요한 패키지: @gltf-transform/{core,extensions,functions}, sharp, meshoptimizer (npm i --no-save meshoptimizer)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'assets/3d');
const walk3 = dir => ['m1s', 'm2l', 'm3e'].map(m => `${dir}/walk-${m}`);
const glb = list => list.map(f => `${f}.glb`), fbx = list => list.map(f => `${f}.fbx`);
// Every model the official season can load.
export const SOURCES = [
  ...['red', 'green', 'blue', 'orange', 'yellow', 'cyan', 'purple', 'pink', 'ivory', 'chartreuse', 'ivory/skin-shopkeeper'].flatMap(id => glb(walk3(id))),
  ...['black/normal', 'white/normal', 'raspberry/berry-bow', 'crystal/normal', 'lavender/normal', 'salmon/normal',
    'red/skins/christmas-santa', 'green/skins/christmas-elf', 'raspberry/skins/champions', 'salmon/skins/champions'].map(dir => `${dir}/classic-locomotion.glb`),
  'brown/normal/model-motions.glb', 'maroon/normal/model-motions.glb', 'tan/normal/model-motions-60k.glb', 'maroon/skins/golden-belt/skin-rigged.glb', 'tan/skins/factory-boss/skin-rigged.glb', 'black/skins/welder/skin-rigged.glb',
  'hacienda/normal/model-motions.glb', 'hacienda/skins/ranch-owner/skin-rigged.glb', 'beige/normal/model-motions.glb', 'cream/normal/model-motions.glb',
  'clover/normal/model-motions.glb', 'olive/normal/model-motions.glb',
  // 새 단장 스킨(2027-03-16)
  ...['pink/skins/cotton-candy', 'ivory/skin-shopkeeper', 'orange/skins/citrus-luau-buddy', 'cyan/skins/aqua-scout', 'chartreuse/skins/pufferfish-boy'].map(dir => `${dir}/remodel.glb`),
  'orange/transform/motions.glb', 'chartreuse/transform/motions.glb', 'crimson/transform/motions.glb', 'salmon/normal/salmon-preview.glb',
  'environment/beta-wall/wall.glb', 'environment/beta-stairs/stairs.glb', 'environment/beta-obelisk/obelisk.glb',
  ...['mint/normal', 'azure/normal', 'pink/skins/cotton-candy'].flatMap(dir => fbx(walk3(dir))),
  ...fbx(['cyan/skins/aqua-scout', 'chartreuse/skins/pufferfish-boy', 'orange/skins/citrus-luau-buddy', 'azure/skins/blue-wave-buddy',
    'ivory/skins/skeleton', 'orange/skins/jack-o-lantern', 'purple/skins/potion-witch', 'lavender/skins/ghost-bride',
    'crystal/skins/gem-princess', 'green/skins/emerald-mummy', 'gold/skins/pharaoh-guardian', 'blue/skins/scarab-blue'].map(dir => `${dir}/walk-m1s`)),
];
const TRIANGLES = { 'environment/beta-wall/wall.glb': 1500, 'environment/beta-stairs/stairs.glb': 3000, 'environment/beta-obelisk/obelisk.glb': 2000 };
// Fine at 10,000 for the others; these two lose their feet and shoulders.
for (const f of walk3('mint/normal')) TRIANGLES[f + '.fbx'] = 20000;
for (const f of walk3('azure/normal')) TRIANGLES[f + '.fbx'] = 16000;
// At 10,000 a dark gap opens on the forearm.
TRIANGLES['maroon/normal/model-motions.glb'] = 12500;
// 판초와 모자가 여러 겹이라 10,000에서는 속옷이 비친다.
TRIANGLES['hacienda/skins/ranch-owner/skin-rigged.glb'] = 18000;
// 얼굴이 작은 입체라 10,000에서는 속눈썹과 실타래가 뭉개진다.
TRIANGLES['clover/normal/model-motions.glb'] = TRIANGLES['olive/normal/model-motions.glb'] = TRIANGLES['beige/normal/model-motions.glb'] = TRIANGLES['cream/normal/model-motions.glb'] = 18000;
TRIANGLES['pink/skins/cotton-candy/remodel.glb'] = TRIANGLES['ivory/skin-shopkeeper/remodel.glb'] = 36000;
// 색이 다른 옷 조각이 맞닿아 있어 많이 줄이면 줄무늬 사이가 벌어지고 리본이 뭉개진다. 옷은 가장자리를 두고 티 나지 않을 만큼만, 몸은 이 수까지 줄인다.
const LITE_BODY = { 'pink/skins/cotton-candy/remodel.glb': 7000, 'ivory/skin-shopkeeper/remodel.glb': 7000 };
// Over 50,000 triangles; 30,000 is what most characters have.
export const HEAVY = [
  ...['ivory', 'chartreuse', 'ivory/skin-shopkeeper'].flatMap(id => glb(walk3(id))), 'raspberry/berry-bow/classic-locomotion.glb',
  'tan/normal/model-motions-60k.glb', 'hacienda/normal/model-motions.glb', 'hacienda/skins/ranch-owner/skin-rigged.glb', 'beige/normal/model-motions.glb', 'cream/normal/model-motions.glb', 'clover/normal/model-motions.glb', 'olive/normal/model-motions.glb', 'crimson/transform/motions.glb',
  'pink/skins/cotton-candy/remodel.glb', 'ivory/skin-shopkeeper/remodel.glb', ...fbx([...walk3('mint/normal'), 'ivory/skins/skeleton/walk-m1s', 'lavender/skins/ghost-bride/walk-m1s']),
];
// Meshes left as they are: raspberry's body tears open when reduced, and her smooth head has plenty to spare.
// The ranch owner's poncho stripes smear when Blender merges faces across two colours, so only the body is reduced.
const KEEP = { 'raspberry/berry-bow/classic-locomotion.glb': ['Raspberry original body and bow'], 'hacienda/skins/ranch-owner/skin-rigged.glb': ['hacienda-owner'],
  'beige/normal/model-motions.glb': ['beige-base'], 'cream/normal/model-motions.glb': ['cream-base'],
  'clover/normal/model-motions.glb': ['clover-base'], 'olive/normal/model-motions.glb': ['olive-base'],
  'pink/skins/cotton-candy/remodel.glb': ['pink-skin'], 'ivory/skin-shopkeeper/remodel.glb': ['ivory-skin'] };
const KEEP_TRIANGLES = { 'hacienda/skins/ranch-owner/skin-rigged.glb': 44000, 'pink/skins/cotton-candy/remodel.glb': 42000, 'ivory/skin-shopkeeper/remodel.glb': 42000 };
// Reduced with meshoptimizer, not Blender: their textures are cut into tiny pieces, and Blender's Decimate
// pulls faces across the cuts, which leaves dark specks.
const SPLIT_TEXTURE = /^(mint\/|ivory\/skins\/skeleton\/|lavender\/skins\/ghost-bride\/)/;
const PROFILES = [
  { dir: 'assets/3d-lite', list: 'src/config/lite-models.js', name: 'LITE_MODELS', sources: SOURCES, triangles: f => TRIANGLES[f] ?? 10000, texture: 512, quality: 82, error: .05 },
  { dir: 'assets/3d-opt', list: 'src/config/optimized-models.js', name: 'OPTIMIZED_MODELS', sources: SOURCES, triangles: f => !HEAVY.includes(f) ? Infinity : KEEP[f] ? KEEP_TRIANGLES[f] ?? 34000 : 30000, texture: 2048, quality: 90, error: .02, blender: f => HEAVY.includes(f) && !SPLIT_TEXTURE.test(f) },
];
// walk-m1s (start), walk-m2l (loop) and walk-m3e (stop) hold the same mesh, textures and rig; only the clip differs.
const WALK = /walk-(m1s|m2l|m3e)(?=\.(?:glb|fbx)$)/;
const walkSet = f => ['m1s', 'm2l', 'm3e'].map(m => f.replace(WALK, `walk-${m}`));
const merged = f => WALK.test(f) && walkSet(f).every(x => SOURCES.includes(x));
// The hash is also the ?v= players' browsers cache by: raise BUILD when the way the copies are made changes.
const BUILD = '3';
const hash = f => { const h = crypto.createHash('sha1'); for (const x of merged(f) ? walkSet(f) : [f]) h.update(fs.readFileSync(path.join(SRC, x))); return h.update(BUILD).digest('hex').slice(0, 8); };
const outName = f => (merged(f) ? f.replace(WALK, 'walk') : f).replace(/\.fbx$/, '.glb');
for (const p of PROFILES) {
  p.out = path.join(root, p.dir); p.file = path.join(root, p.list);
  p.known = fs.existsSync(p.file) ? (await import(pathToFileURL(p.file)))[p.name] : {};
  p.stale = p.sources.filter(f => p.known[f] !== hash(f) || !fs.existsSync(path.join(p.out, outName(f))));
}

if (process.argv.includes('--check')) {
  const stale = PROFILES.flatMap(p => p.stale.map(f => `${p.dir}: ${f}`));
  if (stale.length) { console.error(`FAIL 가벼운 모델을 다시 만들어야 합니다 (node tools/build-lite-models.mjs):\n  ${stale.join('\n  ')}`); process.exit(1); }
  console.log(`PASS lite models: ${SOURCES.length} files match their sources`);
} else {
  const { NodeIO } = await import('@gltf-transform/core'), { ALL_EXTENSIONS, EXTMeshoptCompression } = await import('@gltf-transform/extensions');
  const F = await import('@gltf-transform/functions'), sharp = (await import('sharp')).default;
  const load = createRequire(process.env.MESHOPT_FROM ? path.join(process.env.MESHOPT_FROM, 'x.js') : import.meta.url);
  const { MeshoptSimplifier, MeshoptEncoder } = load('meshoptimizer'); await MeshoptSimplifier.ready; await MeshoptEncoder.ready;
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
  // Floats compress well once the digits nobody can see are zero: a grid of 1/16384 of the largest value.
  const roundFloats = accessor => {
    const a = accessor?.getArray(); if (!(a instanceof Float32Array)) return;
    let max = 0; for (const v of a) max = Math.max(max, Math.abs(v)); if (!max) return;
    const step = 2 ** (Math.ceil(Math.log2(max)) - 14); accessor.setArray(a.map(v => Math.round(v / step) * step));
  };
  const pack = async doc => {
    for (const p of doc.getRoot().listMeshes().flatMap(m => m.listPrimitives())) roundFloats(p.getAttribute('POSITION'));
    for (const a of doc.getRoot().listAnimations()) for (const s of a.listSamplers()) roundFloats(s.getOutput());
    // Positions stay floats: quantized ones would move the scale into the bones the game poses.
    await doc.transform(F.reorder({ encoder: MeshoptEncoder, target: 'size' }), F.quantize({ pattern: /^(NORMAL|TEXCOORD_\d|WEIGHTS_\d|JOINTS_\d)$/, patternTargets: /^$/, quantizeNormal: 10, quantizeTexcoord: 14, quantizeWeight: 8 }));
    doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
  };
  // Adds the loop and stop clips to the document of the start file. The three clips are named after their files.
  const addWalkClips = async (doc, file) => {
    const root = doc.getRoot(), buffer = root.listBuffers()[0], nodes = new Map(root.listNodes().map(n => [n.getName(), n]));
    const rig = r => r.listSkins().map(s => s.listJoints().map(j => j.getName()).join()).join('|') + r.listMeshes().flatMap(m => m.listPrimitives()).map(p => p.getAttribute('POSITION').getCount()).join();
    const own = rig(root), copy = a => doc.createAccessor().setType(a.getType()).setArray(a.getArray().slice()).setNormalized(a.getNormalized()).setBuffer(buffer);
    root.listAnimations()[0].setName('walk-m1s');
    for (const other of walkSet(file).slice(1)) {
      const from = (await io.read(source(other))).getRoot(), clip = from.listAnimations()[0], anim = doc.createAnimation(WALK.exec(other)[0]);
      if (rig(from) !== own) throw new Error(`${other}: 걷기 파일끼리 모델이 다릅니다`);
      for (const c of clip.listChannels()) {
        if (c.getTargetPath() === 'weights') continue;
        const target = nodes.get(c.getTargetNode().getName()), s = c.getSampler(); if (!target) throw new Error(`${other}: 뼈가 없습니다`);
        const sampler = doc.createAnimationSampler().setInput(copy(s.getInput())).setOutput(copy(s.getOutput())).setInterpolation(s.getInterpolation());
        anim.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(target).setTargetPath(c.getTargetPath()).setSampler(sampler));
      }
    }
  };
  const count = p => (p.getIndices() ?? p.getAttribute('POSITION')).getCount() / 3;
  // The rigs carry one empty shape key (every offset and weight is 0). Without it the vertices weld and shrink.
  const dropEmptyTargets = doc => {
    for (const mesh of doc.getRoot().listMeshes()) {
      const prims = mesh.listPrimitives(), used = prims.some(p => p.listTargets().some(t => t.listAttributes().some(a => a.getArray().some(v => Math.abs(v) > 1e-5))));
      if (used) continue;
      for (const p of prims) p.listTargets().forEach(t => p.removeTarget(t));
      mesh.setWeights([]);
      for (const anim of doc.getRoot().listAnimations()) for (const c of anim.listChannels()) if (c.getTargetPath() === 'weights' && c.getTargetNode()?.getMesh() === mesh) c.dispose();
    }
  };
  // Smooth normals shared by every vertex at the same position (for meshes simplified without their normals).
  const smoothNormals = (doc, p) => {
    const pos = p.getAttribute('POSITION'), index = p.getIndices().getArray(), n = pos.getCount(), sum = new Map(), keys = [], v = i => pos.getElement(i, []);
    for (let i = 0; i < n; i++) { const k = v(i).map(x => Math.round(x * 1e5)).join(); keys.push(k); if (!sum.has(k)) sum.set(k, [0, 0, 0]); }
    for (let i = 0; i < index.length; i += 3) {
      const [a, b, c] = [v(index[i]), v(index[i + 1]), v(index[i + 2])], e = b.map((x, j) => x - a[j]), g = c.map((x, j) => x - a[j]);
      const face = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
      for (let j = 0; j < 3; j++) { const s = sum.get(keys[index[i + j]]); s[0] += face[0]; s[1] += face[1]; s[2] += face[2]; }
    }
    const out = new Float32Array(n * 3);
    keys.forEach((k, i) => { const s = sum.get(k), l = Math.hypot(...s) || 1; out.set(s.map(x => x / l), i * 3); });
    p.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(out).setBuffer(doc.getRoot().listBuffers()[0]));
  };
  const source = file => file.endsWith('.fbx') ? path.join(process.env.LITE_FBX_DIR ?? '', file.replaceAll('/', '__').replace(/\.fbx$/, '.glb')) : path.join(SRC, file);
  // What Blender gets: the same meshes on a plain skeleton (every bone at the origin, named by number),
  // so that no bind pose can move the vertices on the way in or out.
  const plainRig = async (file, target, keep = []) => {
    const doc = await io.read(file), root = doc.getRoot();
    root.listAnimations().forEach(a => a.dispose());
    const meshes = root.listNodes().filter(n => n.getMesh()).map(n => ({ mesh: n.getMesh(), kept: keep.includes(n.getName()), count: n.getSkin().listJoints().length }));
    root.listSkins().forEach(s => s.dispose()); root.listNodes().forEach(n => n.dispose());
    const scene = root.listScenes()[0];
    meshes.forEach(({ mesh, kept, count }, m) => {
      const skin = doc.createSkin();
      for (let j = 0; j < count; j++) { const bone = doc.createNode(`m${m}_${j}`); scene.addChild(bone); skin.addJoint(bone); }
      scene.addChild(doc.createNode(`${kept ? 'keep' : 'mesh'}${m}`).setMesh(mesh).setSkin(skin));
      for (const p of mesh.listPrimitives()) p.listTargets().forEach(t => p.removeTarget(t));
    });
    await io.write(target, doc);
  };
  // Puts the mesh Blender reduced into the original document, which keeps its own skeleton, clips and materials.
  const transplant = async (doc, reducedFile) => {
    const reduced = (await io.read(reducedFile)).getRoot(), buffer = doc.getRoot().listBuffers()[0];
    const parts = root => root.listNodes().filter(n => n.getMesh()).flatMap(node => node.getMesh().listPrimitives().map(prim => ({ prim, skin: node.getSkin(), key: prim.getMaterial()?.getName() })));
    const from = new Map(parts(reduced).map(p => [p.key, p])), to = parts(doc.getRoot());
    if (from.size !== to.length || parts(reduced).length !== to.length) throw new Error(`${reducedFile}: 메시 구성이 원본과 다릅니다`);
    for (const { prim, skin, key } of to) {
      const src = from.get(key), joint = src.skin.listJoints().map(j => Number(j.getName().split('_')[1])), count = skin.listJoints().length;
      if (joint.some(j => !(j < count))) throw new Error(`${reducedFile}: 뼈 번호가 원본과 다릅니다`);
      const copy = a => doc.createAccessor().setType(a.getType()).setArray(a.getArray().slice()).setNormalized(a.getNormalized()).setBuffer(buffer);
      for (const name of prim.listSemantics()) prim.setAttribute(name, null);
      for (const name of ['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0']) if (src.prim.getAttribute(name)) prim.setAttribute(name, copy(src.prim.getAttribute(name))); // 단색 옷에는 TEXCOORD_0이 없다
      const joints = prim.getAttribute('JOINTS_0'); joints.setArray(Uint16Array.from(joints.getArray(), j => joint[j]));
      prim.setIndices(copy(src.prim.getIndices()));
    }
  };
  const build = async (file, profile, made) => {
    const isFbx = file.endsWith('.fbx'), src = path.join(SRC, file), input = source(file), out = path.join(profile.out, outName(file));
    const want = profile.triangles(file);
    let doc, prims, before;
    for (const keepNormals of [true, false]) {
      doc = await io.read(input); prims = () => doc.getRoot().listMeshes().flatMap(m => m.listPrimitives());
      before = prims().reduce((n, p) => n + count(p), 0); if (merged(file)) await addWalkClips(doc, file); dropEmptyTargets(doc);
      if (profile.blender?.(file)) await transplant(doc, path.join(profile.temp, file.replaceAll('/', '__') + '.glb'));
      if (!keepNormals) for (const p of prims()) { p.setAttribute('NORMAL', null); p.setAttribute('TANGENT', null); }
      const steps = [F.dedup({ propertyTypes: ['Accessor', 'Texture'] }), F.weld()];
      const body = !profile.blender?.(file) && LITE_BODY[file];
      if (body) steps.push(d => {
        for (const node of d.getRoot().listNodes().filter(n => n.getMesh())) for (const p of node.getMesh().listPrimitives())
          F.simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ...(KEEP[file].includes(node.getName()) ? { ratio: .5, error: .0015, lockBorder: true } : { ratio: body / count(p), error: profile.error }) });
      });
      else if (before > want && !profile.blender?.(file)) steps.push(F.simplify({ simplifier: MeshoptSimplifier, ratio: want / before, error: profile.error }));
      await doc.transform(...steps);
      if (!keepNormals) for (const p of prims()) smoothNormals(doc, p);
      // Split normals can lock too many vertices; only characters (skinned) may lose their hard edges.
      if (prims().reduce((n, p) => n + count(p), 0) <= Math.max(want * 1.3, 0) || !doc.getRoot().listSkins().length) break;
    }
    // Phong materials of the FBX sources: matte, and their emissive intensity of 0 has no GLB equivalent.
    // The exporter marks opaque FBX materials as see-through, which draws the far side over the near side.
    if (isFbx) for (const m of doc.getRoot().listMaterials()) m.setEmissiveFactor([0, 0, 0]).setMetallicFactor(0).setRoughnessFactor(1).setAlphaMode('OPAQUE');
    const steps = [F.resample(), F.dedup({ propertyTypes: ['Accessor', 'Texture'] }), F.textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [profile.texture, profile.texture], quality: profile.quality }), F.prune({ keepLeaves: true, keepAttributes: true })];
    await doc.transform(...steps); await pack(doc);
    fs.mkdirSync(path.dirname(out), { recursive: true }); await io.write(out, doc);
    for (const f of merged(file) ? walkSet(file) : [file]) made[f] = hash(f);
    const mb = f => (fs.statSync(f).size / 1048576).toFixed(2);
    console.log(`${file}  ${Math.round(before)} → ${Math.round(prims().reduce((n, p) => n + count(p), 0))}  ${mb(src)}${merged(file) ? '×3' : ''} → ${mb(out)} MB`);
  };
  for (const p of PROFILES) {
    p.stale = p.stale.filter(f => !merged(f) || /walk-m1s/.test(f));
    const made = { ...p.known };
    const decimate = p.blender ? p.stale.filter(p.blender) : [];
    if (decimate.length) {
      p.temp = fs.mkdtempSync(path.join(os.tmpdir(), 'decimate-'));
      const plain = f => path.join(p.temp, 'in_' + f.replaceAll('/', '__') + '.glb');
      await Promise.all(decimate.map(f => plainRig(source(f), plain(f), KEEP[f])));
      const jobs = Array.from({ length: 4 }, (_, i) => decimate.filter((_, k) => k % 4 === i)).filter(j => j.length);
      await Promise.all(jobs.map(job => run(process.env.BLENDER ?? 'C:/Program Files/Blender Foundation/Blender 5.1/blender.exe', ['-b', '--factory-startup', '--python-exit-code', '1', '-P', path.join(root, 'tools/decimate-models.py'), '--',
        ...job.flatMap(f => [String(p.triangles(f)), plain(f), path.join(p.temp, f.replaceAll('/', '__') + '.glb')])], { maxBuffer: 1e8 })));
    }
    for (const file of p.stale) await build(file, p, made);
    const rows = p.sources.map(f => `  '${f}': '${made[f]}',`).join('\n');
    if (p.temp) fs.rmSync(p.temp, { recursive: true });
    fs.writeFileSync(p.file, `// Made by tools/build-lite-models.mjs — do not edit. Source under assets/3d → its hash when ${p.dir} was built.\nexport const ${p.name} = {\n${rows}\n};\n`);
  }
}
