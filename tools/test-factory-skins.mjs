// 공장 스킨 2종: 정한 날에 공개판에 나오고, 파일이 모두 있으며, 총 모양만 바뀌고 전투 수치는 그대로다.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { SEASON_SKIN_MODELS, seasonSkinReleased } from '../src/config/season-skin-models.js';
import { buyShopSkin } from '../src/official/progression.js';
import { TAN_GUNS } from '../src/config/tan.js';
const root = new URL('../', import.meta.url), has = path => fs.existsSync(new URL(path.replace('./', '').split('?')[0], root));
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const glb = path => { const b = fs.readFileSync(new URL(path, root)); return JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))); };
const tan = SEASON_SKIN_MODELS.official1_tan_factory_boss, black = SEASON_SKIN_MODELS.official1_black_welder;
assert.deepEqual([tan.effect, tan.guns, black.effect], ['tools', 'factory', 'welding']);
const ranch = SEASON_SKIN_MODELS.official1_hacienda_ranch_owner;
for (const [skin, day, rarity, cost, gems] of [[black, '2027-01-31', 'hero', 5000, 450], [tan, '2027-02-23', 'hero', 5000, 450], [ranch, '2027-02-23', 'epic', 2500, 225]]) {
  const at = Date.parse(day + 'T00:00:00+09:00');
  assert.deepEqual([skin.shop, skin.testOnly, skin.rarity, skin.cost, skin.gems], [true, undefined, rarity, cost, gems], skin.name);
  assert.deepEqual([seasonSkinReleased(skin, at - 1), seasonSkinReleased(skin, at)], [false, true], skin.name);
  // 코인이나 보석 중 하나만 줄고, 모자라거나 이미 있으면 아무것도 바뀌지 않는다.
  const state = (coins, own) => ({ coins, ownedSkins: [], official: { gems: own } });
  let s = state(cost, gems); assert(buyShopSkin(s, skin).ok); assert.deepEqual(s, { coins: 0, ownedSkins: [skin.id], official: { gems } });
  assert.equal(buyShopSkin(s, skin, 'gems').reason, 'owned'); assert.equal(s.official.gems, gems);
  s = state(cost, gems); assert(buyShopSkin(s, skin, 'gems').ok); assert.deepEqual(s, { coins: cost, ownedSkins: [skin.id], official: { gems: 0 } });
  s = state(cost - 1, gems - 1); assert.equal(buyShopSkin(s, skin).reason, 'coins'); assert.equal(buyShopSkin(s, skin, 'gems').reason, 'gems'); assert.deepEqual(s, state(cost - 1, gems - 1));
}
assert.equal(buyShopSkin({ coins: 0, ownedSkins: [], official: { gems: 9999 } }, SEASON_SKIN_MODELS.official1_maroon_golden_belt, 'gems').reason, 'currency');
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
