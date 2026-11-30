import { CHARACTERS } from './characters.js';
import { BETA_CHARACTERS } from './beta-characters.js';
import { applyBeta7Balance } from './beta7-balance.js';
import { applyBeta8Balance } from './beta8-balance.js';
import { applyBeta9Balance } from './beta9-balance.js';
import { RASPBERRY_CHARACTER } from './raspberry.js';
import { BLACK_WHITE_CHARACTERS } from './black-white.js';
export { beta6Ultimate as wikiUltimate } from './beta6-balance.js';

export const WIKI_UPDATED='2026.11.12';
export const WIKI_EDITIONS={
 main:['메인 · 시즌 8 · v1.8.1','Main · Season 8 · v1.8.1'],
 beta:['베타 · 시즌 9 챔피언스','Beta · Season 9 Champions'],
 official:['정식 시즌 1 · 개발 버전','Official Season 1 · Development'],
};
export const WIKI_NAMES={crystal:['크리스탈','Crystal'],lavender:['라벤더','Lavender'],salmon:['살몬','Salmon'],raspberry:['라즈베리','Raspberry'],black:['블랙','Black'],white:['화잇','White']};
const colors={azure:0x007fff,crystal:0x6ee7ff,lavender:0xb48be8,salmon:0xfe7974,raspberry:0xd6336c,black:0,white:0xffffff};
export function wikiCharacters(edition='main') {
 const stats=applyBeta8Balance(applyBeta7Balance(BETA_CHARACTERS));
 stats.orange.orangeUltimateEnabled=true;stats.purple.purpleUltimateEnabled=true;
 if(edition!=='main'){
  stats.raspberry=structuredClone(RASPBERRY_CHARACTER);
  applyBeta9Balance(stats);
  Object.assign(stats,structuredClone(BLACK_WHITE_CHARACTERS));
 }
 return Object.fromEntries(Object.entries(stats).map(([id,definition])=>[id,{
  ...structuredClone(CHARACTERS[id]??{}),...definition,color:CHARACTERS[id]?.color??colors[id]??0xffffff,
 }]));
}
export function wikiAttackStats(id,d) {
 if(id==='lavender')return {damage:d.sprayDamage,range:d.attackRange};
 if(id==='salmon')return {damage:d.directDamage,range:d.attackRange};
 if(id==='raspberry')return {damage:d.vineDamage,range:d.vineRange};
 if(id==='black')return {damage:d.attackDamage,range:d.attackRange};
 if(id==='white')return {damage:d.bottleDamage,range:d.attackRange};
 if(d.attackDamage!=null)return {damage:d.attackDamage*(d.attackCount??1),range:d.attackRange};
 if(d.boomerangDamage!=null)return {damage:d.boomerangDamage*d.boomerangAngles.length,range:d.boomerangRange};
 if(d.bulletDamage!=null)return {damage:d.bulletDamage,range:d.bulletRange};
 if(d.bombDamage!=null)return {damage:d.bombDamage+d.bombSplashDamage*d.bombDirectHitJuiceCount,range:d.bombRange};
 if(d.electricDamage!=null)return {damage:d.electricDamage,range:d.electricRange};
 if(d.spreadLineDamage!=null)return {damage:d.spreadLineDamage*d.spreadLineCount,range:d.spreadLineRange};
 if(d.stage1Damage!=null)return {damage:d.stage1Damage,range:d.stage1Range};
 if(d.iceCreamDamage!=null)return {damage:d.iceCreamDamage,range:d.iceCreamRange};
 if(d.chartreuseDamage!=null)return {damage:d.chartreuseDamage,range:d.chartreuseRange};
 if(d.needleDamage!=null)return {damage:d.needleDamage,range:d.needleRange};
 if(d.iceBulletDamage!=null)return {damage:d.iceBulletDamage*d.burstCount,range:d.iceBulletRange};
 if(d.surfDamage!=null)return {damage:d.surfDamage,range:d.surfLength};
 if(d.crystalDamage!=null)return {damage:d.crystalDamage,range:d.crystalRange};
 return {damage:d.healCircleDamage??0,range:d.healCircleRange??0};
}
export const CURRENT_WIKI_PATCHES=[
 {version:'v1.8.1',date:'2026.11.11',title:['메인 · 3대3 진영','Main · 3v3 camera orientation'],items:[['사커 킥·찹 우드에서도 내 진영이 화면 아래쪽에 오도록 카메라와 입력 방향을 맞췄습니다.','Soccer Kick and Chop Wood orient the camera and controls with your team at the bottom.']]},
 {version:'BETA 9',date:WIKI_UPDATED,title:['베타 · 챔피언스와 전용 맵','Beta · Champions and dedicated maps'],items:[
  ['젬 그랩·녹아웃 각 9명으로 시작해 8명이 남으면 사커 킥 최종전으로 진행합니다. 전체 플레이어 공통 기록으로 순위를 매깁니다.','Gem Grab and Knockout begin with nine characters each; eight survivors advance to Soccer Kick. Rankings use shared player records.'],
  ['3라운드부터 두 모드의 생존 캐릭터를 교환합니다. 우승 보상은 가젯이며 구체 효과는 미확정입니다.','The surviving groups swap modes from round three. The champion reward is a gadget; its effect is pending.'],
  ['녹아웃 전용 맵 「물길 협곡」: 물은 걷기를 막지만 투사체와 시야는 통과합니다.','The dedicated Knockout map Waterway Canyon uses water that blocks walking but allows projectiles and vision.'],
 ]},
 {version:'DEV 2026.11.12',date:WIKI_UPDATED,title:['모델·걷기와 정식 시즌 1 개발','Models, locomotion and Official Season 1 development'],items:[
  ['블랙·화잇의 모델과 전투 시제품을 베타·정식 개발 페이지에 연결했습니다. 메인 시즌 8에는 포함되지 않습니다.','Black and White models and combat prototypes are wired into beta and official development pages, not the main Season 8 roster.'],
  ['후속 기본 모델 6종과 새 스킨 4종에 기존 걷기 스타일과 출발·정지 전환을 적용했습니다. 실제 플레이 시각 검증은 미확인입니다.','Six later base models and four new skins use the classic walking style and start/stop transitions. In-game visual verification remains unconfirmed.'],
  ['정식 시즌 1 경쟁전은 실제 플레이어를 매칭하고 20초 뒤 빈 자리를 봇으로 채웁니다.','Official Season 1 ranked matches players and fills remaining seats with bots after 20 seconds.'],
 ]},
].map(p=>({...p,summary:p.title,impact:['적용 범위는 각 항목의 메인·베타·개발 표시를 따릅니다.','Scope follows each item’s main, beta or development label.']}));
