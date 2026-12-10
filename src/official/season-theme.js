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
export const SEASON_1_1_1_PUBLIC = false;
export const SEASON_1_2_PUBLIC = false;
const within = (s, now) => now >= s.start && now < s.end;
export const season111Active = (now, { test = false } = {}) => (test || SEASON_1_1_1_PUBLIC) && within(SEASON_1_1_1, now);
export const season12Active = (now, { test = false } = {}) => (test || SEASON_1_2_PUBLIC) && within(SEASON_1_2, now);
// Same preview clock as the Christmas event: ?xmasDate=YYYY-MM-DD moves the test page to noon KST of that day.
export function themeNow({ test = false, search = '' } = {}) {
  const day = test ? new URLSearchParams(search).get('xmasDate') : null;
  const at = day ? Date.parse(`${day}T12:00:00+09:00`) : NaN;
  return Number.isFinite(at) ? at : Date.now();
}
