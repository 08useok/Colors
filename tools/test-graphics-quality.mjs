import assert from 'node:assert/strict';
import fs from 'node:fs';
import { modelUrl, setLightModels, lightFbxLoader } from '../src/visuals/model-quality.js';
import { LITE_MODELS } from '../src/config/lite-models.js';
import { OPTIMIZED_MODELS } from '../src/config/optimized-models.js';

const red = './assets/3d/red/walk-m1s.glb?v=1', mint = 'https://x.test/Colors/assets/3d/mint/normal/walk-m2l.fbx?v=3';
assert.equal(modelUrl(red), `./assets/3d-opt/red/walk.glb?v=${OPTIMIZED_MODELS['red/walk-m1s.glb']}#walk-m1s`, '걷기 파일 3개는 하나로 합친 파일을 쓴다');
assert.equal(modelUrl(mint), `https://x.test/Colors/assets/3d-opt/mint/normal/walk.glb?v=${OPTIMIZED_MODELS['mint/normal/walk-m2l.fbx']}#walk-m2l`);
setLightModels(true);
assert.equal(modelUrl(red), `./assets/3d-lite/red/walk.glb?v=${LITE_MODELS['red/walk-m1s.glb']}#walk-m1s`);
assert.equal(modelUrl(mint), `https://x.test/Colors/assets/3d-lite/mint/normal/walk.glb?v=${LITE_MODELS['mint/normal/walk-m2l.fbx']}#walk-m2l`);
assert.match(modelUrl('./assets/3d/gold/skins/pharaoh-guardian/walk-m1s.fbx?v=1'), /pharaoh-guardian\/walk-m1s\.glb\?v=\w+$/, '걷기 파일이 하나뿐인 스킨은 그대로');
assert.equal(modelUrl('./assets/3d/none/new.glb?v=1'), './assets/3d/none/new.glb?v=1', '가벼운 모델이 없으면 원본');
setLightModels(undefined); assert.match(modelUrl(red), /3d-opt\/red\/walk\.glb/);

// A GLB copy comes back in the shape an FBXLoader returns.
const root = { removeFromParent() { this.detached = true; } };
const loader = lightFbxLoader({ loadAsync: async () => 'fbx' }, { loadAsync: async () => ({ scene: { children: [root] }, animations: ['walk'] }) });
assert.equal(await loader.loadAsync('a.fbx?v=1'), 'fbx');
assert.equal(await loader.loadAsync('a.glb?v=1'), root); assert.deepEqual(root.animations, ['walk']); assert.ok(root.detached);

// Every model the game picks keeps the original's skeleton and clips, and is lighter.
const at = f => new URL(`../assets/${f}`, import.meta.url);
const json = f => { const b = fs.readFileSync(at(f)); return JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))); };
const clips = j => (j.animations ?? []).map(a => a.name).filter(n => !n.startsWith('Key|')), joints = j => (j.skins ?? []).map(s => s.joints.length);
const WALK = /walk-(?:m1s|m2l|m3e)(?=\.)/, merged = f => WALK.test(f) && LITE_MODELS[f.replace(WALK, 'walk-m2l')];
const copyOf = f => (merged(f) ? f.replace(WALK, 'walk') : f).replace(/\.fbx$/, '.glb');
const sameRig = (made, file) => {
  assert.ok(made.extensionsRequired.includes('EXT_meshopt_compression'), `${file}: 압축`);
  if (merged(file)) assert.deepEqual(clips(made), ['walk-m1s', 'walk-m2l', 'walk-m3e'], file);
  else if (!file.endsWith('.fbx')) assert.deepEqual(clips(made), clips(json(`3d/${file}`)), file);
  if (file.endsWith('.fbx')) assert.ok(made.skins.length && made.animations.length, file);
  else assert.deepEqual(joints(made), joints(json(`3d/${file}`)), file);
};
for (const file of Object.keys(LITE_MODELS)) {
  const lite = `3d-lite/${copyOf(file)}`;
  assert.ok(fs.statSync(at(lite)).size < fs.statSync(at(`3d/${file}`)).size, file);
  sameRig(json(lite), file);
}
const triangles = j => j.meshes.flatMap(m => m.primitives).reduce((n, p) => n + j.accessors[p.indices].count / 3, 0);
for (const file of Object.keys(OPTIMIZED_MODELS)) {
  const opt = `3d-opt/${copyOf(file)}`, made = json(opt);
  assert.ok(fs.statSync(at(opt)).size < 1.8 * 1048576, `${file}: 파일이 너무 크다`);
  assert.ok(triangles(made) <= 45000, file); assert.ok(LITE_MODELS[file], `${file}: 낮음·모바일용도 있어야 한다`);
  sameRig(made, file);
}
// See-through materials do not write depth: an FBX copy marked that way shows its far side through its back.
for (const dir of ['3d-lite', '3d-opt']) for (const file of Object.keys(dir === '3d-lite' ? LITE_MODELS : OPTIMIZED_MODELS)) if (file.endsWith('.fbx'))
  assert.ok(json(`${dir}/${copyOf(file)}`).materials.every(m => (m.alphaMode ?? 'OPAQUE') === 'OPAQUE'), file);
for (const dir of ['3d', '3d-lite']) assert.ok(json(`${dir}/crystal/normal/classic-locomotion.glb`).materials.every(m => (m.alphaMode ?? 'OPAQUE') === 'OPAQUE'), `${dir} crystal`);
for (const page of ['index.html', 'official.html']) assert.match(fs.readFileSync(new URL(`../${page}`, import.meta.url), 'utf8'), /<option value="mobile">모바일<\/option>/, page);
console.log(`PASS graphics quality: ${Object.keys(LITE_MODELS).length} light, ${Object.keys(OPTIMIZED_MODELS).length} reduced models`);
