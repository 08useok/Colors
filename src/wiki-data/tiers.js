// 캐릭터 티어(정식 시즌 1-2 공개판 수치). 7개 모드 평균이 강한 순서대로 적는다.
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
