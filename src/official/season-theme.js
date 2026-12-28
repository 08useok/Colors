// Official Season 1 segment themes (names always carry 「정식 시즌」, apart from the gadget rollout's 「N차 공개」):
// - 정식 시즌 1-1-1 (12.15 00:00 – 12.29 00:00 KST): the Christmas plaza turns into Christmas Eve night.
// - 정식 시즌 1-2 (12.29 00:00 – 1.31 00:00 KST, last day 1.30): Maroon's launch, 「챔피언의 링」.
// The test page (official.html) follows the dates and can be previewed with ?xmasDate=YYYY-MM-DD; the public page
// (index.html) shows a segment only once its PUBLIC flag is set to true.
export const SEASON_1_1_1 = Object.freeze({
  name: '정식 시즌 1-1-1', start: Date.parse('2026-12-15T00:00:00+09:00'), end: Date.parse('2026-12-29T00:00:00+09:00'),
  gadgets: Object.freeze(['살몬', '그린', '옐로']),
});
export const SEASON_1_2 = Object.freeze({
  name: '정식 시즌 1-2', start: Date.parse('2026-12-29T00:00:00+09:00'), end: Date.parse('2027-01-31T00:00:00+09:00'),
  character: '마룬',
});
// 정식 시즌 1-3 (1.31 00:00 – 3.16 00:00 KST, last day 3.15): factory arenas and maps (its lobby is not made yet).
export const SEASON_1_3 = Object.freeze({
  name: '정식 시즌 1-3', start: Date.parse('2027-01-31T00:00:00+09:00'), end: Date.parse('2027-03-16T00:00:00+09:00'),
});
export const SEASON_1_1_1_PUBLIC = true;
export const SEASON_1_2_PUBLIC = true;
const within = (s, now) => now >= s.start && now < s.end;
export const season111Active = (now, { test = false } = {}) => (test || SEASON_1_1_1_PUBLIC) && within(SEASON_1_1_1, now);
// 1-3 has no theme of its own yet: the ring look stays on after 1-2 ends (it used to fall back to the Christmas plaza
// in late January). When a newer theme is added, end this one at that theme's start.
export const season12Active = (now, { test = false } = {}) => (test || SEASON_1_2_PUBLIC) && now >= SEASON_1_2.start;
// Factory arenas (visuals/factory-arenas.js): matches only, 1.31 – 3.15. The lobby keeps the ring until 1-3 has its own.
export const season13ArenaActive = now => within(SEASON_1_3, now);
// Segment shown in the lobby title while the ring theme is on: 1-2, then 1-3, then the season name.
export const ringSegment = now => within(SEASON_1_2, now) ? { name: SEASON_1_2.name, label: 'SEASON 1-2', launch: SEASON_1_2.character }
  : within(SEASON_1_3, now) ? { name: SEASON_1_3.name, label: 'SEASON 1-3' } : { name: '정식 시즌 1', label: 'SEASON 1' };
// Same preview clock as the Christmas event: ?xmasDate=YYYY-MM-DD moves the test page to noon KST of that day.
// Without it the test page runs on 정식 시즌 1-2 (from 12.16): before 12.29 it shows noon of 12.29, so 1-2 work is checked there.
export const TEST_PAGE_SEGMENT = SEASON_1_2;
export function themeNow({ test = false, search = '' } = {}) {
  const day = test ? new URLSearchParams(search).get('xmasDate') : null;
  const at = day ? Date.parse(`${day}T12:00:00+09:00`) : NaN;
  if (Number.isFinite(at)) return at;
  return test ? Math.max(Date.now(), TEST_PAGE_SEGMENT.start + 12 * 3600 * 1000) : Date.now();
}
