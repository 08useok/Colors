// 정식 시즌 1 위키 자료: 수치·가젯·패치 노트를 게임 설정에서 직접 읽는다.
// 적용 순서와 날짜는 beta-season.js(공개판)와 같다. 1-2·1-3 수치와 노트는 그 날짜 00:00(KST)이 지나야 보인다.
import { BETA_CHARACTERS } from '../config/beta-characters.js?v=0.5.27';
import { applyBeta7Balance } from '../config/beta7-balance.js?v=20';
import { applyBeta8Balance } from '../config/beta8-balance.js?v=10';
import { applyBeta9Balance, applyOfficialBalance, applyOfficial12Balance, applyOfficial13Balance } from '../config/beta9-balance.js?v=69';
import { RASPBERRY_CHARACTER } from '../config/raspberry.js?v=10';
import { BLACK_WHITE_CHARACTERS } from '../config/black-white.js?v=1';
import { MAROON } from '../config/maroon.js?v=7';
import { BROWN } from '../config/brown.js?v=7';
import { TAN } from '../config/tan.js?v=6';
import { HACIENDA } from '../config/hacienda.js?v=8';
import { BEIGE } from '../config/beige.js?v=5';
import { CREAM } from '../config/cream.js?v=8';
import { CLOVER } from '../config/clover.js?v=2';
import { OLIVE } from '../config/olive.js?v=3';
import { GADGETS } from '../config/gadgets.js?v=20261223';
import { BETA9_PATCH_NOTES } from '../config/beta9-patch-notes.js?v=242';
import { SEASON_1_2, SEASON_1_3 } from '../official/season-theme.js?v=10';
import { gadgetStage, NEW_CHARACTERS, newCharacterReleased } from '../official/progression.js?v=35';

const plain = v => v && typeof v === 'object' && !Array.isArray(v);
function merge(base, live) {
  for (const [key, value] of Object.entries(live)) {
    if (plain(value) && plain(base[key])) merge(base[key], value);
    else if (value !== undefined) base[key] = value;
  }
  return base;
}

function gameCharacters(now) {
  const c = applyBeta8Balance(applyBeta7Balance(BETA_CHARACTERS));
  c.raspberry = structuredClone(RASPBERRY_CHARACTER);
  c.orange.orangeUltimateEnabled = true;
  c.purple.purpleUltimateEnabled = true;
  applyBeta9Balance(c);
  Object.assign(c, structuredClone(BLACK_WHITE_CHARACTERS));
  applyOfficialBalance(c);
  if (now >= SEASON_1_2.start) { c.maroon = structuredClone(MAROON); applyOfficial12Balance(c); }
  // 출시 전에도 마룬 문서는 출시 수치(1-2 적용 후)를 보여 준다.
  else c.maroon = applyOfficial12Balance({ maroon: structuredClone(MAROON) }).maroon;
  if (now >= SEASON_1_3.start) applyOfficial13Balance(c);
  c.brown = structuredClone(BROWN);
  c.brown.attackDamage = c.brown.gearDamage;
  c.tan = structuredClone(TAN);
  c.tan.attackDamage = c.tan.damage; // 권총
  c.hacienda = structuredClone(HACIENDA);
  c.hacienda.attackDamage = c.hacienda.hexDamage;
  c.beige = structuredClone(BEIGE);
  c.beige.attackDamage = c.beige.needleDamage;
  c.cream = structuredClone(CREAM);
  c.cream.attackDamage = c.cream.creamDamage;
  c.clover = structuredClone(CLOVER);
  c.clover.attackDamage = c.clover.cloverDamage;
  c.olive = structuredClone(OLIVE);
  c.olive.attackDamage = c.olive.panDamage;
  for (const [id, d] of Object.entries(c)) if (!d.gadget && GADGETS[id]) d.gadget = GADGETS[id];
  return structuredClone(c);
}

// snapshot(위키 자료)에는 색·영문 이름처럼 게임 설정에 없는 것이 있어, 그 위에 게임 수치를 덮는다.
export function officialCharacters(snapshot, now = Date.now()) {
  const live = gameCharacters(now);
  for (const id of Object.keys(snapshot)) if (live[id]) merge(snapshot[id], live[id]);
  return snapshot;
}

// 출시 전 캐릭터는 위키에 나오지 않고, 출시일이 되면 문서·검색·티어에 함께 나온다.
export const wikiReleased = (id, now = Date.now()) => !NEW_CHARACTERS[id] || newCharacterReleased(id, now);

export const gadgetOpensAt = id => gadgetStage(id)?.at ?? null;

// 게임의 공개판과 같은 조건으로 거른다(beta-season.js renderBetaPatchNotes).
const both = text => [text, text];
export function officialNotes(now = Date.now()) {
  return BETA9_PATCH_NOTES.updates
    .filter(u => !u.testOnly && (!u.showFrom || now >= Date.parse(u.showFrom)))
    .map(u => {
      const sections = ['new', 'system', 'balance', 'fix'].filter(key => u.sections[key]?.length).map(key => ({
        key,
        items: u.sections[key].map(i => ({ target: both(i.target), dir: i.dir, scope: i.scope, text: i.text && both(i.text), lines: (i.lines ?? []).map(([stat, before, after]) => both(`${stat}: ${before} → ${after}`)) })),
      }));
      // 11.03 전체 밸런스 패치는 캐릭터별 수치가 노트의 상세 목록(groups)에만 있다.
      if (u.date === '2026.11.03') sections[0].items.push(...BETA9_PATCH_NOTES.groups.filter(g => g.label.endsWith('11.03')).flatMap(g => g.characters.map(c => ({
        target: both(c.name), dir: g.type, lines: c.changes.map(([stat, before, after]) => both(`${stat}: ${before} → ${after}`)),
      }))));
      return { date: u.date, title: u.title && both(u.title), sections };
    });
}
