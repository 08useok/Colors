import assert from 'node:assert/strict';
import fs from 'node:fs';
import { modelUrl, setLightModels, lightFbxLoader } from '../src/visuals/model-quality.js';
import { LITE_MODELS } from '../src/config/lite-models.js';

const red = './assets/3d/red/walk-m1s.glb?v=1', mint = 'https://x.test/Colors/assets/3d/mint/normal/walk-m2l.fbx?v=3';
assert.equal(modelUrl(red), red, '중간·높음은 원본');
setLightModels(true);
assert.equal(modelUrl(red), `./assets/3d-lite/red/walk-m1s.glb?v=${LITE_MODELS['red/walk-m1s.glb']}`);
assert.equal(modelUrl(mint), `https://x.test/Colors/assets/3d-lite/mint/normal/walk-m2l.glb?v=${LITE_MODELS['mint/normal/walk-m2l.fbx']}`);
assert.equal(modelUrl('./assets/3d/none/new.glb?v=1'), './assets/3d/none/new.glb?v=1', '가벼운 모델이 없으면 원본');
setLightModels(undefined); assert.equal(modelUrl(red), red);

// A GLB copy comes back in the shape an FBXLoader returns.
const root = { removeFromParent() { this.detached = true; } };
const loader = lightFbxLoader({ loadAsync: async () => 'fbx' }, { loadAsync: async () => ({ scene: { children: [root] }, animations: ['walk'] }) });
assert.equal(await loader.loadAsync('a.fbx?v=1'), 'fbx');
assert.equal(await loader.loadAsync('a.glb?v=1'), root); assert.deepEqual(root.animations, ['walk']); assert.ok(root.detached);

// Every model the game picks keeps the original's skeleton and clips, and is lighter.
const at = f => new URL(`../assets/${f}`, import.meta.url);
const json = f => { const b = fs.readFileSync(at(f)); return JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))); };
const clips = j => (j.animations ?? []).map(a => a.name).filter(n => !n.startsWith('Key|')), joints = j => (j.skins ?? []).map(s => s.joints.length);
for (const file of Object.keys(LITE_MODELS)) {
  const lite = `3d-lite/${file.replace(/\.fbx$/, '.glb')}`;
  assert.ok(fs.statSync(at(lite)).size < fs.statSync(at(`3d/${file}`)).size, file);
  if (file.endsWith('.fbx')) { assert.ok(json(lite).skins.length && json(lite).animations.length, file); continue; }
  assert.deepEqual(clips(json(lite)), clips(json(`3d/${file}`)), file); assert.deepEqual(joints(json(lite)), joints(json(`3d/${file}`)), file);
}
for (const page of ['index.html', 'official.html']) assert.match(fs.readFileSync(new URL(`../${page}`, import.meta.url), 'utf8'), /<option value="mobile">모바일<\/option>/, page);
console.log(`PASS graphics quality: ${Object.keys(LITE_MODELS).length} light models`);
