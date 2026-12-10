// Official Season 1-2 theme window (12.15 – 12.28 KST): test page by date, public page only when switched on.
import assert from 'node:assert/strict';
import { SEASON_1_2, SEASON_1_2_PUBLIC, season12Active, themeNow } from '../src/official/season-theme.js';

const kst = s => Date.parse(s + '+09:00');
assert.equal(SEASON_1_2_PUBLIC, false, 'public page keeps the Season 1 theme until it is switched on');
assert.equal(season12Active(kst('2026-12-14T23:59:59'), { test: true }), false);
assert.equal(season12Active(kst('2026-12-15T00:00:00'), { test: true }), true);
assert.equal(season12Active(kst('2026-12-25T12:00:00'), { test: true }), true, 'covers Christmas Day');
assert.equal(season12Active(kst('2026-12-28T23:59:59'), { test: true }), true);
assert.equal(season12Active(kst('2026-12-29T00:00:00'), { test: true }), false, 'stage 1-3 starts 12.29');
assert.equal(season12Active(kst('2026-12-20T12:00:00')), false, 'public page off');
assert.equal(themeNow({ test: true, search: '?xmasDate=2026-12-20' }), kst('2026-12-20T12:00:00'));
assert.ok(Math.abs(themeNow({ test: false, search: '?xmasDate=2026-12-20' }) - Date.now()) < 1000, 'preview only on the test page');
assert.deepEqual([...SEASON_1_2.gadgets], ['살몬', '그린', '옐로']);
console.log('PASS official season 1-2 theme: 12.15 – 12.28 on the test page, public page off, preview clock.');
