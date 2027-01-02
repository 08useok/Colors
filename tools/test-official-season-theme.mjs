// Official Season 1 segment themes: 정식 시즌 1-1-1 (12.15 – 12.28) and 정식 시즌 1-2 (12.29 – 1.30, Maroon).
// Test page by date, public page only when switched on, preview clock on the test page only.
import assert from 'node:assert/strict';
import { SEASON_1_1_1, SEASON_1_2, SEASON_1_1_1_PUBLIC, SEASON_1_2_PUBLIC, season111Active, season12Active, season13Active, season14Active, themeSegment, themeNow } from '../src/official/season-theme.js';

const kst = s => Date.parse(s + '+09:00'), test = { test: true };
assert.equal(SEASON_1_1_1_PUBLIC, true); assert.equal(SEASON_1_2_PUBLIC, true);
assert.equal(SEASON_1_1_1.name, '정식 시즌 1-1-1'); assert.equal(SEASON_1_2.name, '정식 시즌 1-2');
assert.equal(season111Active(kst('2026-12-14T23:59:59'), test), false);
assert.equal(season111Active(kst('2026-12-15T00:00:00'), test), true);
assert.equal(season111Active(kst('2026-12-25T12:00:00'), test), true, 'covers Christmas Day');
assert.equal(season111Active(kst('2026-12-28T23:59:59'), test), true);
assert.equal(season111Active(kst('2026-12-29T00:00:00'), test), false);
assert.equal(season12Active(kst('2026-12-28T23:59:59'), test), false);
assert.equal(season12Active(kst('2026-12-29T00:00:00'), test), true, '1-2 follows 1-1-1 without a gap');
assert.equal(season12Active(kst('2027-01-30T23:59:59'), test), true, 'last day 1.30');
assert.equal(season12Active(kst('2027-01-31T00:00:00'), test), false, 'the factory takes over from the ring');
assert.deepEqual(['2027-01-30T23:59:59', '2027-01-31T00:00:00', '2027-03-15T23:59:59', '2027-03-16T00:00:00'].map(t => season13Active(kst(t))), [false, true, true, false], 'the factory closes when the spring market opens');
assert.deepEqual(['2027-03-15T23:59:59', '2027-03-16T00:00:00', '2027-04-26T23:59:59', '2027-04-27T00:00:00'].map(t => season14Active(kst(t))), [false, true, true, true], 'the spring market stays until a newer theme, never back to Christmas');
assert.equal(themeSegment(kst('2027-01-30T23:59:59')).name, '정식 시즌 1-2');
assert.equal(themeSegment(kst('2027-01-31T00:00:00')).name, '정식 시즌 1-3');
assert.equal(themeSegment(kst('2027-03-16T00:00:00')).name, '정식 시즌 1-4');
assert.equal(themeSegment(kst('2027-04-27T00:00:00')).name, '정식 시즌 1');
for (const t of ['2026-12-10T12:00:00', '2026-12-20T12:00:00', '2027-01-10T12:00:00', '2027-02-10T12:00:00', '2027-03-20T12:00:00', '2027-05-01T12:00:00']) {
  assert.ok([season111Active(kst(t), test), season12Active(kst(t), test), season13Active(kst(t)), season14Active(kst(t))].filter(Boolean).length <= 1, 'one theme at a time');
  assert.ok(!(season111Active(kst(t), test) && season12Active(kst(t), test)), 'never both');
  assert.equal(season111Active(kst(t)), season111Active(kst(t), test), 'public page follows the 1-1-1 dates');
  assert.equal(season12Active(kst(t)), season12Active(kst(t), test), 'public page follows the 1-2 dates');
}
assert.equal(themeNow({ test: true, search: '?xmasDate=2026-12-20' }), kst('2026-12-20T12:00:00'));
// Test page defaults to 정식 시즌 1-2 (noon 12.29 until the real date passes it); the public page keeps the real clock.
const testNow = themeNow({ test: true });
assert.ok(testNow >= kst('2026-12-29T12:00:00') && season12Active(testNow, test) && !season111Active(testNow, test), 'test page shows 1-2');
assert.ok(Math.abs(themeNow({ test: false }) - Date.now()) < 1000, 'public page uses the real clock');
assert.ok(Math.abs(themeNow({ test: false, search: '?xmasDate=2026-12-20' }) - Date.now()) < 1000, 'preview only on the test page');
console.log('PASS official season themes: 1-1-1 12.15 – 12.28, 1-2 12.29 – 1.30, 1-3 1.31 – 3.15, 1-4 from 3.16, public page 1-1-1 and 1-2 on their dates, test page defaults to 1-2, preview clock.');
