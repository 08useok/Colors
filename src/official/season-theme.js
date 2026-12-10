// Official Season 1 stage themes. Stage 1-2 (12.15 00:00 – 12.29 00:00 KST, gadgets for Salmon · Green · Yellow) turns
// the Christmas plaza into Christmas Eve night. The test page (official.html) follows the dates and can be previewed
// with ?xmasDate=YYYY-MM-DD; the public page (index.html) shows it only once SEASON_1_2_PUBLIC is set to true.
export const SEASON_1_2 = Object.freeze({
  start: Date.parse('2026-12-15T00:00:00+09:00'), end: Date.parse('2026-12-29T00:00:00+09:00'),
  gadgets: Object.freeze(['살몬', '그린', '옐로']),
});
export const SEASON_1_2_PUBLIC = false;
export const season12Active = (now, { test = false } = {}) => (test || SEASON_1_2_PUBLIC) && now >= SEASON_1_2.start && now < SEASON_1_2.end;
// Same preview clock as the Christmas event: ?xmasDate=YYYY-MM-DD moves the test page to noon KST of that day.
export function themeNow({ test = false, search = '' } = {}) {
  const day = test ? new URLSearchParams(search).get('xmasDate') : null;
  const at = day ? Date.parse(`${day}T12:00:00+09:00`) : NaN;
  return Number.isFinite(at) ? at : Date.now();
}
