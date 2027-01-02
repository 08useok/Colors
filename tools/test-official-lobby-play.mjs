// Public lobby: rotation map rule, time labels, mode windows and the remembered mode (official/lobby-play.js).
import assert from 'node:assert/strict';
import { LOBBY_MODES, rotationMaps, rotationMap, mapName, modeWindow, timeLabel, pickMode } from '../src/official/lobby-play.js';
import { modeOpen, activeRotation } from '../src/config/mode-rotation.js';

const kst = s => Date.parse(s + '+09:00'), BLOCK = 6 * 3600e3;
const DEC = kst('2026-12-01T00:00:00'), LAST = kst('2027-01-30T23:59:59'), JAN31 = kst('2027-01-31T00:00:00'), MAR16 = kst('2027-03-16T00:00:00');
// 정식 시즌 1-3 factory maps join the rotation on their dates only.
for (const [mode, index, name] of [['knockout', 15, '컨테이너 하역장'], ['soccer', 16, '압착기 구장'], ['goldRush', 17, '용광로 작업장'], ['showdown', 18, '폐공장 단지'], ['showdownPlus', 18, '폐공장 단지']]) {
  assert.deepEqual([LAST, JAN31, MAR16 - 1, MAR16].map(at => rotationMaps(mode, at).includes(index)), [false, true, true, false], mode);
  assert.equal(mapName(mode, index), name);
}
// 정식 시즌 1-4 spring maps: 3.16 – 4.26 only.
for (const [mode, index, name] of [['gemGrab', 19, '분수 광장'], ['hotZone', 20, '먹자골목'], ['chopWood', 21, '벚나무 길'], ['knockout', 22, '꽃 시장']]) {
  assert.deepEqual([MAR16 - 1, MAR16, kst('2027-04-26T23:59:59'), kst('2027-04-27T00:00:00')].map(at => rotationMaps(mode, at).includes(index)), [false, true, true, false], mode);
  assert.equal(mapName(mode, index), name);
}
assert.deepEqual(LOBBY_MODES.length, 8);
assert.deepEqual(rotationMaps('gemGrab', DEC), [0, 1, 2, 4, 5]);
assert.deepEqual(rotationMaps('hotZone', DEC), [0, 1, 2, 4, 5, 6, 7, 8]);
assert.deepEqual(rotationMaps('knockout', DEC), [0, 1, 2]);
assert.deepEqual(rotationMaps('chopWood', DEC), [0, 1, 2, 9, 10, 11]);
assert.deepEqual(rotationMaps('showdown', DEC), [0, 1, 2, 14]);
assert.deepEqual(rotationMaps('showdownPlus', DEC), [0, 1, 2, 14]);
for (const mode of LOBBY_MODES) for (const i of rotationMaps(mode, DEC)) assert.ok(mapName(mode, i), `${mode} ${i} has a name`);
assert.equal(mapName('gemGrab', 0), '크리스마스 광장');
assert.equal(mapName('chopWood', 9), '갈래 오솔길');

// Same map for the whole block, the next map in the next block, cycling through the list.
// Rotation blocks follow the clock in UTC (03·09·15·21 KST), so start at a block boundary.
const b = Math.floor(kst('2026-12-01T00:00:00') / BLOCK), t = b * BLOCK;
for (const mode of LOBBY_MODES) {
  assert.equal(rotationMap(mode, t + BLOCK - 1).index, rotationMap(mode, t).index, 'fixed within a block');
  // Every map of the mode comes up while the mode is open, one after another (200 blocks = 50 days).
  const seen = [];
  for (let k = 0; k < 200; k++) {
    const at = t + k * BLOCK;
    if (!modeWindow(mode, at).open && !['showdownPlus'].includes(mode)) continue;
    const i = rotationMap(mode, at).index;
    if (seen.at(-1) !== i) seen.push(i);
  }
  assert.deepEqual([...new Set(seen)].sort((x, y) => x - y), [...rotationMaps(mode, DEC)].sort((x, y) => x - y), `${mode} goes through all its maps`);
  const list = rotationMaps(mode, DEC), first = list.indexOf(seen[0]);
  assert.deepEqual(seen.slice(0, list.length), list.map((_, j) => list[(first + j) % list.length]), `${mode} maps in order`);
}

// Windows and labels.
assert.equal(timeLabel('showdown', t), '상시');
for (const mode of ['knockout', 'gemGrab', 'soccer', 'goldRush', 'chopWood', 'hotZone']) {
  const w = modeWindow(mode, t);
  assert.equal(w.open, modeOpen(mode, t));
  assert.notEqual(modeOpen(mode, w.until), w.open, `${mode} changes at its time`);
  assert.equal(modeOpen(mode, w.until - 1), w.open);
}
const open = activeRotation(t).modes[0], closed = ['knockout', 'gemGrab', 'soccer', 'goldRush', 'chopWood', 'hotZone'].find(m => !modeOpen(m, t));
const end = activeRotation(t).endsAt;
assert.equal(timeLabel(open, end - (2 * 3600e3 + 13 * 60e3)), '2시간 13분');
assert.equal(timeLabel(open, end - 42 * 60e3), '42분');
assert.equal(timeLabel(closed, end - 2 * 3600e3), '2시간 뒤 열림');
assert.equal(timeLabel(closed, end - 30 * 60e3), '30분 뒤 열림');
// Showdown+: last 7 days of the month (December: from the 25th).
assert.equal(timeLabel('showdownPlus', kst('2026-12-01T12:00:00')), '24일 뒤 열림');
assert.equal(modeWindow('showdownPlus', kst('2026-12-26T00:00:00')).open, true);
assert.equal(timeLabel('showdownPlus', kst('2026-12-29T12:00:00')), '2일 12시간');
assert.equal(timeLabel('showdownPlus', kst('2026-12-31T23:30:00')), '30분');

// Remembered mode: kept while open, else Showdown.
assert.equal(pickMode(undefined, t), 'showdown');
assert.equal(pickMode('nope', t), 'showdown');
assert.equal(pickMode(open, t), open);
assert.equal(pickMode(closed, t), 'showdown');
console.log('PASS official lobby: rotation maps per block, time labels, mode windows, remembered mode.');
