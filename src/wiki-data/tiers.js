// 캐릭터 티어(정식 시즌 1-2 수치, 2026.12.27). 강한 순서대로 적는다.
// modes는 TIER_MODES 순서의 등급, gadget·ultimate·mode는 의존도(3 높음, 2 보통, 1 낮음).
// best는 추천 모드(잘하는 순서로 최대 3개).
// 밸런스가 바뀌면 7개 모드와 1대1을 다시 재서 고친다.
export const TIERS_UPDATED = '2026.12.27';
// 핫 존 등급만 구역별 게이지 규칙과 실제 맵 8개로 다시 쟀다. 종합·3대3 등급과 의존도는 12.27 그대로.
export const HOT_ZONE_TIERS_UPDATED = '2026.12.30';
export const TIER_MODES = [
  ['knockout', ['녹아웃', 'Knockout']], ['gemGrab', ['젬 그랩', 'Gem Grab']], ['hotZone', ['핫 존', 'Hot Zone']], ['soccer', ['사커 킥', 'Soccer Kick']],
  ['chopWood', ['찹 우드', 'Chop Wood']], ['showdown', ['쇼다운', 'Showdown']], ['goldRush', ['골드 러쉬', 'Gold Rush']],
];
export const TIERS = {
  blue: {overall:'S', team:'B', duel:'S', modes:'SACDCSB', gadget:3, ultimate:1, mode:3, best:['showdown','knockout']},
  crystal: {overall:'S', team:'A', duel:'S', modes:'ABSABSC', gadget:3, ultimate:1, mode:1, best:['showdown','hotZone','knockout']},
  yellow: {overall:'A', team:'B', duel:'S', modes:'ABCCBSA', gadget:1, ultimate:1, mode:2, best:['showdown']},
  orange: {overall:'A', team:'B', duel:'A', modes:'ABACBAA', gadget:3, ultimate:1, mode:1, best:['knockout','showdown','goldRush']},
  black: {overall:'B', team:'B', duel:'C', modes:'DCBSBAS', gadget:2, ultimate:1, mode:2, best:['soccer','goldRush','showdown']},
  green: {overall:'B', team:'B', duel:'C', modes:'BBCABCA', gadget:2, ultimate:1, mode:1, best:['goldRush','soccer']},
  red: {overall:'B', team:'A', duel:'S', modes:'ABAABCB', gadget:3, ultimate:3, mode:2, best:['knockout','soccer','hotZone']},
  chartreuse: {overall:'B', team:'C', duel:'B', modes:'ABCCCSS', gadget:1, ultimate:2, mode:2, best:['showdown','goldRush']},
  purple: {overall:'B', team:'B', duel:'C', modes:'SABCACB', gadget:1, ultimate:2, mode:2, best:['knockout','chopWood']},
  mint: {overall:'B', team:'C', duel:'B', modes:'CBABBBS', gadget:1, ultimate:1, mode:1, best:['goldRush']},
  raspberry: {overall:'B', team:'B', duel:'S', modes:'BACBDSC', gadget:3, ultimate:1, mode:3, best:['showdown']},
  cyan: {overall:'B', team:'B', duel:'A', modes:'BBBABBB', gadget:3, ultimate:1, mode:1, best:['soccer','gemGrab']},
  ivory: {overall:'C', team:'B', duel:'D', modes:'AAACADB', gadget:1, ultimate:2, mode:2, best:['chopWood','gemGrab','knockout']},
  pink: {overall:'C', team:'A', duel:'C', modes:'BBBAADD', gadget:2, ultimate:1, mode:3, best:['chopWood','soccer']},
  white: {overall:'C', team:'B', duel:'C', modes:'BBBBADC', gadget:3, ultimate:2, mode:2, best:['chopWood']},
  lavender: {overall:'C', team:'B', duel:'D', modes:'BBABBDB', gadget:2, ultimate:2, mode:2, best:['hotZone','chopWood','soccer']},
  gold: {overall:'C', team:'C', duel:'D', modes:'BCBCBCA', gadget:1, ultimate:1, mode:1, best:['goldRush']},
  salmon: {overall:'D', team:'C', duel:'B', modes:'CBBBBCD', gadget:2, ultimate:3, mode:1, best:['gemGrab','soccer','hotZone']},
  maroon: {overall:'D', team:'B', duel:'B', modes:'CCCABDD', gadget:3, ultimate:1, mode:3, best:['soccer']},
  crimson: {overall:'D', team:'C', duel:'C', modes:'DCCACDC', gadget:2, ultimate:1, mode:3, best:['soccer']},
  azure: {overall:'D', team:'C', duel:'S', modes:'CBBBBDD', gadget:2, ultimate:2, mode:2, best:['chopWood','soccer','hotZone']},
};
