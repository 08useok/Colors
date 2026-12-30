// 테스트판에만 있는 것이 공개판에 나오지 않는지 확인한다(코드의 조건과 패치 노트).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BETA9_PATCH_NOTES } from '../src/config/beta9-patch-notes.js';
const src = fs.readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8').replace(/\r/g, '');
assert.match(src, /const BEIGE_CREAM_AVAILABLE = IS_OFFICIAL_SEASON && IS_OFFICIAL_TEST;/);
assert.match(src, /if \(BEIGE_CREAM_AVAILABLE\) \{[^\n]*\}\n[^\n]*\n  else \{ delete BETA_CHARACTERS\.green\.pursuesWhileLowHealth; delete BETA_CHARACTERS\.gold\.botAimWindupLeadFactor; \}/);
assert.match(src, /IS_OFFICIAL_TEST \? rollStarGadget\(/);
assert.match(src, /IS_OFFICIAL_TEST && pending > 1 \?/);
assert.match(src, /duo = IS_OFFICIAL_TEST \? duoNext : null;/);
assert.match(src, /if \(IS_OFFICIAL_TEST\) \{\n    const duelButton[\s\S]{0,700}duoButton\.addEventListener\("click", openDuoRing\);\n  \}/);
assert.match(src, /fleesAroundWalls: \(\) => IS_OFFICIAL_TEST,/);
const text = JSON.stringify(BETA9_PATCH_NOTES.updates.filter(u => !u.testOnly));
for (const word of ['AI 대결', '듀오 링', '베이지', '크림 시제품', '모두 열기', '봇 · 그린과 골드', '봇 · 도망 길']) assert(!text.includes(word), word);
console.log('public gate passed');
