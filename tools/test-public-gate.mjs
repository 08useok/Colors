// 테스트판에만 있는 것이 공개판에 나오지 않는지 확인한다(코드의 조건과 패치 노트).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { newCharacterReleased } from '../src/official/progression.js';
import { COLOR_BOX_START, colorBoxOpen } from '../src/official/color-box.js';
import { BETA9_PATCH_NOTES } from '../src/config/beta9-patch-notes.js';
const src = fs.readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8').replace(/\r/g, '');
assert.match(src, /const BEIGE_CREAM_AVAILABLE = IS_OFFICIAL_SEASON && \(IS_OFFICIAL_TEST \|\| newCharacterReleased\("beige"\)\);/);
assert.match(src, /if \(BEIGE_CREAM_AVAILABLE\) \{[^\n]*\}\n[^\n]*\n  else \{ delete BETA_CHARACTERS\.green\.pursuesWhileLowHealth; delete BETA_CHARACTERS\.gold\.botAimWindupLeadFactor; \}/);
assert.match(src, /IS_OFFICIAL_TEST \? rollStarGadget\(/);
assert.match(src, /IS_OFFICIAL_TEST && pending > 1 \?/);
assert.match(src, /duo = IS_OFFICIAL_TEST \? duoNext : null;/);
assert.match(src, /if \(IS_OFFICIAL_TEST\) \{\n    const duelButton[\s\S]{0,700}duoButton\.addEventListener\("click", openDuoRing\);\n  \}/);
assert.match(src, /fleesAroundWalls: \(\) => IS_OFFICIAL_TEST,/);
// 클로버와 올리브는 같은 시각(2027-04-06 00:00 KST)에 열리고, 공개 노트도 그때부터 보인다.
assert.match(src, /const CLOVER_OLIVE_AVAILABLE = IS_OFFICIAL_SEASON && \(IS_OFFICIAL_TEST \|\| newCharacterReleased\("clover"\)\);/);
for (const id of ['clover', 'olive']) { const at = Date.parse('2027-04-06T00:00:00+09:00'); assert.equal(newCharacterReleased(id, at - 1), false); assert.equal(newCharacterReleased(id, at), true); }
// 베이지와 크림은 같은 시각(2027-03-16 00:00 KST)에 열리고, 공개 노트도 그때부터 보인다.
for (const id of ['beige', 'cream']) { const at = Date.parse('2027-03-16T00:00:00+09:00'); assert.equal(newCharacterReleased(id, at - 1), false); assert.equal(newCharacterReleased(id, at), true); }
const open = BETA9_PATCH_NOTES.updates.filter(u => !u.testOnly), text = JSON.stringify(open);
for (const u of open) if (/베이지|크림 병/.test(JSON.stringify(u))) assert(Date.parse(u.showFrom) >= Date.parse('2027-03-16T00:00:00+09:00'), `${u.date} names Beige or Cream too early`);
for (const u of open) if (/클로버|올리브|화상/.test(JSON.stringify(u))) assert(Date.parse(u.showFrom) >= Date.parse('2027-04-06T00:00:00+09:00'), `${u.date} names Clover or Olive too early`);
for (const word of ['AI 대결', '듀오 링', '베이지 시제품', '크림 시제품', '클로버 시제품', '올리브 시제품', '모두 열기', '봇 · 그린과 골드', '봇 · 도망 길']) assert(!text.includes(word), word);
// 샤르트뢰즈 CC탄의 끌어당김도 베이지와 함께 열린다.
assert.match(src, /if \(BEIGE_CREAM_AVAILABLE\) \{[^\n]*BETA_CHARACTERS\.chartreuse\.ccPull = true;/); assert.equal(src.split('ccPull').length, 2);
assert(BETA9_PATCH_NOTES.updates.filter(u => JSON.stringify(u).includes('「끌어당김」')).every(u => u.testOnly || Date.parse(u.showFrom) >= Date.parse('2027-03-16T00:00:00+09:00')));
// 컬러 상자도 같은 시각에 보석 추가 보상을 대신한다.
assert.equal(colorBoxOpen(COLOR_BOX_START - 1), false); assert.equal(colorBoxOpen(COLOR_BOX_START), true); assert.equal(COLOR_BOX_START, Date.parse('2027-03-16T00:00:00+09:00'));
for (const u of open) if (JSON.stringify(u).includes('컬러 상자')) assert(Date.parse(u.showFrom) >= COLOR_BOX_START);
console.log('public gate passed');
