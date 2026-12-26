// 공장 스킨 2종: 테스트판에만 있고, 파일이 모두 있으며, 총 모양만 바뀌고 전투 수치는 그대로다.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { SEASON_SKIN_MODELS } from '../src/config/season-skin-models.js';
import { TAN_GUNS } from '../src/config/tan.js';
const root = new URL('../', import.meta.url), has = path => fs.existsSync(new URL(path.replace('./', '').split('?')[0], root));
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const glb = path => { const b = fs.readFileSync(new URL(path, root)); return JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))); };
const tan = SEASON_SKIN_MODELS.official1_tan_factory_boss, black = SEASON_SKIN_MODELS.official1_black_welder;
assert.deepEqual([tan.effect, tan.guns, black.effect], ['tools', 'factory', 'welding']);
for (const skin of [tan, black]) { assert.equal(skin.testOnly, true, skin.name); assert.equal(skin.rarity, 'hero', skin.name); }
for (const [id, dir] of [['tan', 'factory-boss'], ['black', 'welder']]) for (const base of ['assets/3d', 'assets/3d-lite'])
  assert(has(`${base}/${id}/skins/${dir}/skin-rigged.glb`), `${base} ${dir}`);
const clips = glb('assets/3d/black/skins/welder/skin-rigged.glb').animations.map(a => a.name);
for (const name of ['Attack', 'Ultimate']) assert(clips.some(clip => clip === name), 'welder ' + name);

const source = read('src/visuals/tan-guns.js'), names = source.match(/factory: \[([^\]]+)\]/)[1].match(/[a-z-]+/g);
assert.equal(names.length, TAN_GUNS.length);
for (const [stage, name] of names.entries()) {
  const model = glb(`assets/3d/tan/skins/factory-boss/guns/${name}.glb`), nodes = model.nodes.map(node => node.name);
  assert(nodes.includes('Muzzle'), name + ' muzzle');
  assert.equal(nodes.includes('Rotor'), stage === 1 || stage === 4, name + ' rotor');
}
// 이 효과 파일은 그리기만 한다: 피해나 사거리를 건드리는 코드가 없어야 한다.
assert.doesNotMatch(read('src/visuals/factory-skin-effects.js'), /\.hp\s*[-+]?=[^=]|damage\s*=|radius\s*=[^=>]/);
console.log('PASS factory skins');
