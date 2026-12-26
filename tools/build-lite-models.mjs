// 낮음·모바일 그래픽용 가벼운 모델을 만든다: assets/3d/... → assets/3d-lite/... , 목록은 src/config/lite-models.js.
//   node tools/build-lite-models.mjs            바뀐 원본만 다시 만든다
//   node tools/build-lite-models.mjs --check    원본이 바뀌었는데 다시 만들지 않은 모델이 있으면 실패한다
// FBX 원본은 먼저 GLB로 바꿔 둔다: 정적 서버로 tools/lite-fbx-export.html을 열고 exportFbx(주소)의 결과를
// <폴더>/<경로의 /를 __로 바꾼 이름>.glb로 저장한 뒤 LITE_FBX_DIR=<폴더>로 실행한다.
// 필요한 패키지: @gltf-transform/{core,extensions,functions}, sharp, meshoptimizer (npm i --no-save meshoptimizer)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'assets/3d'), OUT = path.join(root, 'assets/3d-lite'), LIST = path.join(root, 'src/config/lite-models.js');
const walk3 = dir => ['m1s', 'm2l', 'm3e'].map(m => `${dir}/walk-${m}`);
const glb = list => list.map(f => `${f}.glb`), fbx = list => list.map(f => `${f}.fbx`);
// Every model the official season can load.
export const SOURCES = [
  ...['red', 'green', 'blue', 'orange', 'yellow', 'cyan', 'purple', 'pink', 'ivory', 'chartreuse', 'ivory/skin-shopkeeper'].flatMap(id => glb(walk3(id))),
  ...['black/normal', 'white/normal', 'raspberry/berry-bow', 'crystal/normal', 'lavender/normal', 'salmon/normal',
    'red/skins/christmas-santa', 'green/skins/christmas-elf', 'raspberry/skins/champions', 'salmon/skins/champions'].map(dir => `${dir}/classic-locomotion.glb`),
  'brown/normal/model-motions.glb', 'brown/normal/model-motions-60k.glb', 'maroon/normal/model-motions.glb', 'tan/normal/model-motions-60k.glb', 'maroon/skins/golden-belt/skin-rigged.glb',
  'orange/transform/motions.glb', 'chartreuse/transform/motions.glb', 'salmon/normal/salmon-preview.glb',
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
const DEFAULT_TRIANGLES = 10000, TEXTURE = 512;
const hash = file => crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
const { LITE_MODELS: known } = fs.existsSync(LIST) ? await import(pathToFileURL(LIST)) : { LITE_MODELS: {} };
const outName = f => f.replace(/\.fbx$/, '.glb');
const stale = SOURCES.filter(f => known[f] !== hash(path.join(SRC, f)) || !fs.existsSync(path.join(OUT, outName(f))));

if (process.argv.includes('--check')) {
  if (stale.length) { console.error(`FAIL 가벼운 모델을 다시 만들어야 합니다 (node tools/build-lite-models.mjs):\n  ${stale.join('\n  ')}`); process.exit(1); }
  console.log(`PASS lite models: ${SOURCES.length} files match their sources`);
} else {
  const { NodeIO } = await import('@gltf-transform/core'), { ALL_EXTENSIONS } = await import('@gltf-transform/extensions');
  const F = await import('@gltf-transform/functions'), sharp = (await import('sharp')).default;
  const load = createRequire(process.env.MESHOPT_FROM ? path.join(process.env.MESHOPT_FROM, 'x.js') : import.meta.url);
  const { MeshoptSimplifier } = load('meshoptimizer'); await MeshoptSimplifier.ready;
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS), made = { ...known };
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
  const build = async file => {
    const isFbx = file.endsWith('.fbx'), src = path.join(SRC, file), out = path.join(OUT, outName(file));
    const input = isFbx ? path.join(process.env.LITE_FBX_DIR ?? '', file.replaceAll('/', '__').replace(/\.fbx$/, '.glb')) : src;
    const want = TRIANGLES[file] ?? DEFAULT_TRIANGLES;
    let doc, prims, before;
    for (const keepNormals of [true, false]) {
      doc = await io.read(input); prims = () => doc.getRoot().listMeshes().flatMap(m => m.listPrimitives());
      before = prims().reduce((n, p) => n + count(p), 0); dropEmptyTargets(doc);
      if (!keepNormals) for (const p of prims()) { p.setAttribute('NORMAL', null); p.setAttribute('TANGENT', null); }
      const steps = [F.dedup({ propertyTypes: ['Accessor', 'Texture'] }), F.weld()];
      if (before > want) steps.push(F.simplify({ simplifier: MeshoptSimplifier, ratio: want / before, error: .05 }));
      await doc.transform(...steps);
      if (!keepNormals) for (const p of prims()) smoothNormals(doc, p);
      // Split normals can lock too many vertices; only characters (skinned) may lose their hard edges.
      if (prims().reduce((n, p) => n + count(p), 0) <= Math.max(want * 1.3, 0) || !doc.getRoot().listSkins().length) break;
    }
    // Phong materials of the FBX sources: matte, and their emissive intensity of 0 has no GLB equivalent.
    if (isFbx) for (const m of doc.getRoot().listMaterials()) m.setEmissiveFactor([0, 0, 0]).setMetallicFactor(0).setRoughnessFactor(1);
    const steps = [F.resample(), F.textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [TEXTURE, TEXTURE], quality: 82 }), F.prune({ keepLeaves: true, keepAttributes: true })];
    await doc.transform(...steps);
    fs.mkdirSync(path.dirname(out), { recursive: true }); await io.write(out, doc);
    made[file] = hash(src);
    const mb = f => (fs.statSync(f).size / 1048576).toFixed(2);
    console.log(`${file}  ${Math.round(before)} → ${Math.round(prims().reduce((n, p) => n + count(p), 0))}  ${mb(src)} → ${mb(out)} MB`);
  };
  for (const file of stale) await build(file);
  const rows = SOURCES.map(f => `  '${f}': '${made[f]}',`).join('\n');
  fs.writeFileSync(LIST, `// Made by tools/build-lite-models.mjs — do not edit. Source under assets/3d → its hash when assets/3d-lite was built.\nexport const LITE_MODELS = {\n${rows}\n};\n`);
}
