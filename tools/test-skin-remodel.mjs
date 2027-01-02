// 새 단장 스킨 5종: 2027-03-16에 나오고, 옛 스킨과 id가 같으며, 파일과 동작이 모두 있고, 컬러 상자에는 초희귀만 들어간다.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { SEASON_SKIN_MODELS, seasonSkinReleased } from '../src/config/season-skin-models.js';
import { SKINS } from '../src/config/skins.js';
import { LITE_MODELS } from '../src/config/lite-models.js';
import { OPTIMIZED_MODELS } from '../src/config/optimized-models.js';
import { colorBoxSkins } from '../src/official/color-box.js';
import { buyShopSkin } from '../src/official/progression.js';
const root = new URL('../', import.meta.url), glb = path => { const b = fs.readFileSync(new URL(path, root)); return JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))); };
const remodeled = Object.values(SEASON_SKIN_MODELS).filter(skin => skin.remodel), at = Date.parse('2027-03-16T00:00:00+09:00');
assert.deepEqual(remodeled.map(s => s.name).sort(), ['복어 샤트', '솜사탕 핑크', '잠수부 시안', '점원 아이보리', '트로피컬 오렌지']);
for (const skin of remodeled) {
  const old = SKINS[skin.id], path = `${skin.folder}/${skin.file}`;
  assert.deepEqual([old.character, old.rarity, old.cost, old.name], [skin.character, skin.rarity, skin.cost, skin.name], 'same skin as before');
  assert.deepEqual([skin.cost, skin.gems], skin.rarity === 'epic' ? [2500, 225] : [1000, undefined], skin.name);
  assert.deepEqual([seasonSkinReleased(skin, at - 1), seasonSkinReleased(skin, at)], [false, true], skin.name);
  const owned = { coins: 9999, ownedSkins: [skin.id], official: { gems: 999 } };
  assert.equal(buyShopSkin(owned, skin).reason, 'owned', 'earlier buyers keep it');
  assert(LITE_MODELS[path] && OPTIMIZED_MODELS[path], path);
  for (const dir of ['3d', '3d-opt', '3d-lite']) {
    const model = glb(`assets/${dir}/${path}`), clips = model.animations.map(a => a.name);
    if (skin.walkRig) assert(clips.some(name => /Running/.test(name)), skin.name);
    // Attack 동작이 있으면 캐릭터 고유의 공격 자세 대신 그 동작이 나온다.
    else { for (const name of ['Idle', 'Walk', 'WalkStart', 'WalkStop']) assert(clips.includes(name), skin.name + name); assert(!clips.includes('Attack'), skin.name); }
  }
}
const pool = colorBoxSkins({ ownedCharacters: remodeled.map(s => s.character), ownedSkins: [] }, remodeled);
assert.equal(pool.length, 4); assert(!pool.some(s => s.character === 'chartreuse'));
console.log('PASS skin remodel');
