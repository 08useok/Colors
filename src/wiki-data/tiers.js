import { SEASON_1_3 } from '../official/season-theme.js?v=9';

// 캐릭터 티어. TIERS는 정식 시즌 1-2 수치, TIERS_1_3은 1-3 수치이며 1-3이 시작하면 바뀐다. 7개 모드 평균이 강한 순서대로 적는다.
// 0은 OP, 1~5는 승률 순위를 20%씩 나눈 티어. modes는 TIER_MODES 순서다.
// OP: 팀 모드 65%, 1대1 75%, 쇼다운·골드 러쉬 1위 비율 25% 이상. 종합·3대3은 두 모드 이상에서 OP일 때.
// gadget·ultimate·mode는 의존도(3 높음, 2 보통, 1 낮음). best는 추천 모드(2티어 이상을 강한 순서로 최대 3개, 없으면 가장 나은 하나).
// 출시 전 캐릭터는 여기에 있어도 위키가 숨긴다(official-live.js wikiReleased).
export const TIERS_UPDATED = '2026.12.30';
export const DEPENDENCE_UPDATED = '2026.12.27'; // 가젯·궁극기 의존도를 잰 날
export const TIER_MODES = [
  ['knockout', ['녹아웃', 'Knockout']], ['gemGrab', ['젬 그랩', 'Gem Grab']], ['hotZone', ['핫 존', 'Hot Zone']], ['soccer', ['사커 킥', 'Soccer Kick']],
  ['chopWood', ['찹 우드', 'Chop Wood']], ['showdown', ['쇼다운', 'Showdown']], ['goldRush', ['골드 러쉬', 'Gold Rush']],
];
export const TIERS = {
  crystal: {overall:1, team:1, duel:1, modes:'2302224', gadget:3, ultimate:1, mode:2, best:['hotZone','showdown','knockout']},
  orange: {overall:1, team:1, duel:2, modes:'1214222', gadget:3, ultimate:1, mode:1, best:['knockout','hotZone','showdown']},
  black: {overall:1, team:3, duel:5, modes:'5431311', gadget:2, ultimate:1, mode:2, best:['goldRush','showdown','soccer']},
  yellow: {overall:1, team:3, duel:2, modes:'0154512', gadget:1, ultimate:1, mode:2, best:['knockout','showdown','gemGrab']},
  blue: {overall:0, team:4, duel:2, modes:'0155502', gadget:3, ultimate:1, mode:3, best:['showdown','knockout','gemGrab']},
  cyan: {overall:2, team:2, duel:2, modes:'2222323', gadget:3, ultimate:1, mode:1, best:['soccer','showdown','gemGrab']},
  mint: {overall:2, team:3, duel:3, modes:'3223331', gadget:1, ultimate:1, mode:1, best:['goldRush','gemGrab','hotZone']},
  chartreuse: {overall:2, team:4, duel:3, modes:'2455411', gadget:1, ultimate:2, mode:2, best:['showdown','goldRush','knockout']},
  purple: {overall:3, team:2, duel:3, modes:'1145133', gadget:1, ultimate:2, mode:2, best:['knockout','chopWood','gemGrab']},
  red: {overall:3, team:1, duel:1, modes:'2322343', gadget:3, ultimate:3, mode:1, best:['knockout','hotZone','soccer']},
  lavender: {overall:3, team:2, duel:5, modes:'3413142', gadget:2, ultimate:2, mode:2, best:['hotZone','chopWood','goldRush']},
  ivory: {overall:3, team:2, duel:5, modes:'4315134', gadget:1, ultimate:2, mode:2, best:['chopWood','hotZone']},
  raspberry: {overall:3, team:5, duel:0, modes:'3253523', gadget:3, ultimate:1, mode:2, best:['showdown','gemGrab']},
  gold: {overall:4, team:5, duel:5, modes:'4534431', gadget:1, ultimate:1, mode:1, best:['goldRush']},
  pink: {overall:4, team:1, duel:4, modes:'3421254', gadget:2, ultimate:1, mode:3, best:['soccer','chopWood','hotZone']},
  white: {overall:4, team:4, duel:4, modes:'3334243', gadget:3, ultimate:2, mode:1, best:['chopWood']},
  salmon: {overall:4, team:3, duel:3, modes:'5133435', gadget:2, ultimate:3, mode:2, best:['gemGrab']},
  green: {overall:5, team:3, duel:4, modes:'4342155', gadget:2, ultimate:1, mode:3, best:['chopWood','soccer']},
  azure: {overall:5, team:4, duel:1, modes:'4533345', gadget:2, ultimate:2, mode:2, best:['soccer']},
  maroon: {overall:5, team:5, duel:3, modes:'5541454', gadget:3, ultimate:1, mode:3, best:['soccer']},
  crimson: {overall:5, team:5, duel:4, modes:'5540555', gadget:2, ultimate:1, mode:3, best:['soccer']},
};
export const TIERS_1_3 = {
  orange: {overall:1, team:1, duel:1, modes:'1413122', gadget:2, ultimate:1, mode:1, best:['knockout','hotZone','chopWood']},
  black: {overall:1, team:3, duel:5, modes:'5530311', gadget:2, ultimate:1, mode:2, best:['soccer','showdown','goldRush']},
  yellow: {overall:1, team:4, duel:1, modes:'1335412', gadget:1, ultimate:1, mode:2, best:['showdown','knockout','goldRush']},
  cyan: {overall:1, team:2, duel:2, modes:'3412322', gadget:3, ultimate:1, mode:1, best:['hotZone','soccer','goldRush']},
  chartreuse: {overall:1, team:4, duel:3, modes:'2444411', gadget:2, ultimate:1, mode:2, best:['goldRush','showdown','knockout']},
  mint: {overall:2, team:2, duel:3, modes:'5123231', gadget:1, ultimate:1, mode:1, best:['goldRush','gemGrab','hotZone']},
  ivory: {overall:2, team:1, duel:4, modes:'2115233', gadget:1, ultimate:1, mode:1, best:['gemGrab','hotZone','chopWood']},
  brown: {overall:2, team:2, duel:3, modes:'1124422', gadget:2, ultimate:1, mode:1, best:['knockout','gemGrab','hotZone']},
  red: {overall:2, team:1, duel:1, modes:'2310144', gadget:3, ultimate:2, mode:2, best:['soccer','hotZone','chopWood']},
  purple: {overall:2, team:2, duel:4, modes:'1244132', gadget:3, ultimate:2, mode:1, best:['knockout','chopWood','goldRush']},
  blue: {overall:3, team:5, duel:2, modes:'1255511', gadget:3, ultimate:1, mode:3, best:['showdown','goldRush','knockout']},
  crystal: {overall:3, team:2, duel:0, modes:'2523224', gadget:2, ultimate:1, mode:2, best:['showdown','knockout','hotZone']},
  lavender: {overall:3, team:1, duel:5, modes:'3502343', gadget:1, ultimate:2, mode:2, best:['hotZone','soccer']},
  white: {overall:3, team:3, duel:4, modes:'5243133', gadget:1, ultimate:1, mode:1, best:['chopWood','gemGrab']},
  gold: {overall:3, team:4, duel:5, modes:'3434331', gadget:1, ultimate:1, mode:1, best:['goldRush']},
  tan: {overall:3, team:3, duel:3, modes:'4225133', gadget:1, ultimate:1, mode:1, best:['chopWood','hotZone','gemGrab']},
  salmon: {overall:4, team:3, duel:2, modes:'4122424', gadget:2, ultimate:1, mode:1, best:['gemGrab','hotZone','soccer']},
  raspberry: {overall:4, team:5, duel:0, modes:'4153513', gadget:1, ultimate:1, mode:3, best:['showdown','gemGrab']},
  pink: {overall:4, team:1, duel:2, modes:'3232244', gadget:3, ultimate:1, mode:3, best:['soccer','chopWood','gemGrab']},
  azure: {overall:4, team:3, duel:2, modes:'3332344', gadget:2, ultimate:1, mode:2, best:['soccer']},
  green: {overall:4, team:3, duel:4, modes:'4440255', gadget:2, ultimate:1, mode:3, best:['soccer','chopWood']},
  crimson: {overall:5, team:4, duel:3, modes:'5530555', gadget:1, ultimate:1, mode:3, best:['soccer']},
  hacienda: {overall:5, team:4, duel:4, modes:'2343355', gadget:1, ultimate:1, mode:3, best:['knockout']},
  cream: {overall:5, team:5, duel:5, modes:'3354553', gadget:1, ultimate:1, mode:2, best:['gemGrab']},
  beige: {overall:5, team:5, duel:5, modes:'5355445', gadget:1, ultimate:2, mode:2, best:['gemGrab']},
  maroon: {overall:5, team:5, duel:3, modes:'4550555', gadget:3, ultimate:1, mode:3, best:['soccer']},
};

const SETS = [
  { season: '1-2', from: 0, updated: TIERS_UPDATED, dependence: DEPENDENCE_UPDATED, tiers: TIERS },
  { season: '1-3', from: SEASON_1_3.start, updated: '2027.01.01', dependence: '2026.12.31', tiers: TIERS_1_3,
    dependenceNote: [' 녹아웃·사커 킥·쇼다운에서 이동속도를 통일하기 전에 잰 값입니다.', ' They come from Knockout, Soccer Kick, and Showdown, before movement speeds were unified.'] },
];
export const tierSetAt = now => SETS.findLast(s => now >= s.from);
