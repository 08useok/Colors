import assert from 'node:assert/strict';
import fs from 'node:fs';
import {wikiCharacters,wikiAttackStats,WIKI_EDITIONS,GADGETS} from '../src/wiki-data/current.js';
import {BETA_CHARACTERS} from '../src/config/beta-characters.js';
import {BETA8_COUNTER_CYCLE} from '../src/config/beta8-counter-targets.js';
const before=JSON.stringify(BETA_CHARACTERS);
const {black}=wikiCharacters('official');
assert.deepEqual([black.maxHealth, black.attackDamage, black.attackCooldown],[9000,3000,0.4]);
assert.equal(wikiCharacters('main').red.attackDamage,2200);
assert.equal(wikiCharacters('main').salmon.directDamage,2000);
assert.match(wikiCharacters('main').salmon.basicAttack.description,/2,000 피해/);
assert.equal(wikiCharacters('beta').red.attackDamage,1700);
assert.equal(wikiCharacters('official').red.ultimate.duration,2);
assert.equal(Object.keys(GADGETS).length,20);
for(const edition of Object.keys(WIKI_EDITIONS)) {
 const characters=wikiCharacters(edition);
 assert.equal(Object.keys(characters).length,edition==='main'?17:edition==='beta'?18:28);
 assert.equal(Boolean(characters.black),edition==='official');
 for(const [id,d]of Object.entries(characters)) {
  const attack=wikiAttackStats(id,d);
  assert(Number.isFinite(d.color)&&Number.isFinite(d.maxHealth)&&attack.damage>0&&attack.range>0,edition+' '+id);
 }
}
assert.equal(JSON.stringify(BETA_CHARACTERS),before,'wiki must not mutate game definitions');
let source=fs.readFileSync(new URL('../src/wiki.js',import.meta.url),'utf8');
source=source.replace(/from (["'])(\.\/[^"']+)\1/g,(_,quote,path)=>'from '+quote+new URL('../src/'+path.slice(2),import.meta.url).href+quote);
source+='\nexport {renderHome,renderCharacters,renderSystems,renderShop,renderPatches,renderHistory,renderTiers,openCharacter,openGuide,search,routeFromPath};';
// 출시 전 캐릭터는 숨기고 출시일부터 보인다: 정식은 지금과 모두 출시된 뒤(2027.04.06)를 둘 다 본다.
const {wikiReleased}=await import('../src/wiki-data/official-live.js'),realNow=Date.now,allOut=Date.parse('2027-04-06T00:00:00+09:00');
for(const [edition,clock]of [...Object.keys(WIKI_EDITIONS).map(id=>[id,realNow()]),['official',allOut]])for(const language of ['ko','en']) {
 Date.now=()=>clock;const visible=Object.keys(wikiCharacters(edition)).filter(id=>edition!=='official'||wikiReleased(id));
 const elements=new Map();
 function element(selector){
  if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',open:false,dataset:{},style:{setProperty(){}},classList:{toggle(){},add(){},remove(){}},addEventListener(){},showModal(){this.open=true;},close(){this.open=false;},focus(){}});
  return elements.get(selector);
 }
 globalThis.document={documentElement:{lang:language},querySelector:element,querySelectorAll:()=>[],addEventListener(){}};
 globalThis.window={__WIKI_BASE__:'/Colors/',addEventListener(){}};
 globalThis.localStorage={getItem:()=>language,setItem(){}};
 globalThis.location={pathname:'/Colors/wiki/',search:edition==='official'?'':'?edition='+edition,href:'https://example.test/Colors/wiki/?edition='+edition};
 if(edition==='main'&&language==='en'){
  delete window.__WIKI_BASE__;
  location.pathname='/Colors/wiki.html';location.href='https://example.test/Colors/wiki.html';
 }
 globalThis.history={pushState(a,b,path){assert(path.startsWith('/Colors/wiki/'));assert(path.includes('edition='+edition),'edition preserved in deep links');}};
 const wiki=await import('data:text/javascript;base64,'+Buffer.from(source+'\n// '+edition+' '+language+' '+clock).toString('base64'));
 for(const name of ['renderHome','renderCharacters','renderSystems','renderShop','renderPatches','renderHistory','renderTiers']) {
  const html=wiki[name]();assert(!/NaN|undefined/.test(html),edition+' '+language+' '+name);
 }
 const initialPath=location.pathname;
 location.pathname='/Colors/wiki/characters/'+(edition==='official'?'black':'red')+'/index.html';
 assert.equal(wiki.routeFromPath().character,edition==='official'?'black':'red');
 location.pathname=initialPath;
 const cards=wiki.renderCharacters();
 assert.equal((cards.match(/class="character-card"/g)??[]).length,visible.length);
 if(clock===allOut)assert.equal(visible.length,28);
 if(edition==='official'){const t=wiki.renderTiers();assert(t.includes(clock===allOut?'1-3':'1-2'),'tier text names its season');}
 if(edition==='official'){const tiers=wiki.renderTiers();for(const id of ['brown','tan','hacienda','beige','cream','clover','olive'].filter(id=>!visible.includes(id))){assert(!tiers.includes('char:'+id),'unreleased '+id+' in tiers');element('#dialog-content').innerHTML='';wiki.openCharacter(id,false);assert.equal(element('#dialog-content').innerHTML,'','unreleased '+id+' article');}}
 const cycle=BETA8_COUNTER_CYCLE.filter(id=>visible.includes(id));
 for(const id of visible) {
  wiki.openCharacter(id);
  const article=element('#dialog-content').innerHTML;
  assert(!/NaN|undefined/.test(article),edition+' '+language+' article '+id);
  assert(article.includes('class="counter-chain'),edition+' '+language+' counter line '+id);
  const index=cycle.indexOf(id);
  if(index<0){assert(article.includes('counter-chain-none'),edition+' '+id+' outside cycle');continue;}
  const before=cycle[(index+cycle.length-1)%cycle.length],after=cycle[(index+1)%cycle.length];
  const chain=article.slice(article.indexOf('class="counter-chain"'));
  const links=[...chain.matchAll(/data-open="char:([a-z]+)"/g)].slice(0,2).map(m=>m[1]);
  assert.deepEqual(links,[before,after],edition+' '+id+' counter neighbours from counter cycle');
 }
 if(edition==='official'){wiki.openCharacter('purple',false);assert(element('#dialog-content').innerHTML.includes('독침'));assert(element('#dialog-content').innerHTML.includes('mode-pick'),'recommended modes');assert(element('#dialog-content').innerHTML.includes('2026.12.15'),'patch notes feed the fighter history');}
 for(const guide of ['combat','maps','modes','account','champions','transform','models']) {
  wiki.openGuide(guide,false);assert(element('#dialog-content').innerHTML.length>100);
 }
 wiki.search(language==='ko'?'살몬':'Salmon');assert(element('#search-results').innerHTML.includes('char:salmon'));
}
Date.now=realNow;
for(const id of ['crystal','lavender','salmon','raspberry','black','white','maroon','brown','tan','hacienda','beige','cream','clover','olive']){
 const html=fs.readFileSync(new URL(`../wiki/characters/${id}/index.html`,import.meta.url),'utf8');
 assert(html.includes('../../boot.js?v=history-1'),'new character deep link cache version');
}
assert(fs.readFileSync(new URL('../wiki/boot.js',import.meta.url),'utf8').includes('src/wiki.js?v=guides-75'));
// 정식 시즌 1 수치·노트·역사는 게임 설정에서 읽고, 날짜에 맞춰 바뀐다.
const {officialCharacters,officialNotes}=await import('../src/wiki-data/official-live.js');
assert(JSON.stringify(officialNotes(Date.parse('2026-12-31T12:00:00+09:00'))).includes('영어 지원'),'English support is in the patch notes');
const {HISTORY,historyVisible}=await import('../src/wiki-data/history.js');
const at=day=>Date.parse(day+'T00:00:00+09:00');
const official=now=>officialCharacters(wikiCharacters('official'),now);
const s11=official(at('2026-12-29')-1),s12=official(at('2026-12-29')),s13=official(at('2027-01-31'));
// 1-3부터 이동속도는 네 등급뿐이다.
assert.deepEqual(['pink','maroon','red','green','crimson','black','mint','azure','crystal','yellow'].map(id=>s13[id].moveSpeedMultiplier),[1.2,1.2,1.2,1.2,1.2,1.2,1.1,1.1,1,.9]);
for(const c of Object.values(s13))assert.ok([.9,1,1.1,1.2].includes(c.moveSpeedMultiplier));
assert.deepEqual([s12.red.moveSpeedMultiplier,s12.yellow.moveSpeedMultiplier],[1.25,1]);
assert(JSON.stringify(officialNotes(at("2027-01-31"))).includes("이동속도 등급 통일")&&!JSON.stringify(officialNotes(at("2027-01-31")-1)).includes("이동속도 등급 통일"));
assert.deepEqual([s11.purple.maxHealth,s11.yellow.electricDamage,s11.white.bottleDamage],[5000,2700,1400]);
assert.deepEqual([s12.purple.maxHealth,s12.yellow.electricDamage,s12.white.bottleDamage,s12.white.ultimate.damage],[6000,2400,2700,6400]);
assert.match(s12.white.basicAttack.description,/2,700 피해/);
assert.deepEqual([s12.pink.healCircleDamage,s13.pink.healCircleDamage],[2400,2700]);
assert(JSON.stringify(officialNotes(at('2027-01-31'))).includes('질풍 강타 사거리')&&!JSON.stringify(officialNotes(at('2027-01-31')-1)).includes('질풍 강타 사거리'));
assert(JSON.stringify(officialNotes(at('2027-01-31'))).includes('가젯 궁극기 충전')&&!JSON.stringify(officialNotes(at('2027-01-31')-1)).includes('가젯 궁극기 충전'));
assert.deepEqual([s12.gold.gadget.range,s13.gold.gadget.range],[7,9]);assert(s13.gold.gadget.summary.includes('쫓아갑니다')&&JSON.stringify(officialNotes(at('2027-01-31'))).includes('골드 가젯 · 돈 뿌리기')&&!JSON.stringify(officialNotes(at('2027-01-31')-1)).includes('골드 가젯 · 돈 뿌리기'));
assert.deepEqual([s12.azure.surfDamage,s13.azure.surfDamage],[3000,2800]);assert(s12.azure.basicAttack.description.includes('3000 피해')&&s13.azure.basicAttack.description.includes('2800 피해'));
assert.deepEqual([s12.gold.maxHealth,s13.gold.maxHealth,s12.salmon.maxHealth,s13.salmon.maxHealth],[7000,7300,7000,7300]);
assert.deepEqual([s12.blue.bulletRange,s13.blue.bulletRange],[20,15]);assert(s13.blue.basicAttack.description.includes('15타일'));
assert.deepEqual(s11.maroon,s12.maroon,'maroon page shows release numbers before the release');
assert.equal(JSON.stringify(BETA_CHARACTERS),before,'live numbers must not mutate game definitions');
const newest=now=>officialNotes(now)[0].date;
assert.equal(newest(at('2026-12-29')-1),'2026.12.28');assert.equal(newest(at('2026-12-29')),'2026.12.29');
assert(!JSON.stringify(officialNotes(at('2028-01-01'))).includes('자아분열'),'test-page notes stay out of the wiki');
for(const [name,day]of [['용접공 블랙','2027-01-31'],['공장장 탄','2027-02-23'],['목장 주인 하시엔다','2027-02-23'],['새 캐릭터 · 베이지','2027-03-16'],['새 캐릭터 · 크림','2027-03-16'],['새 캐릭터 · 클로버','2027-04-06'],['새 캐릭터 · 올리브','2027-04-06'],['배틀 패스 · 컬러 상자','2027-03-16'],['스킨 · 새 단장 5종','2027-03-16'],['정식 시즌 1-4 봄 장터 로비','2027-03-16'],['봄 장터 경기장','2027-03-16'],['정식 시즌 1-4 봄 장터 맵 4종','2027-03-16'],['정식 시즌 1-4 이벤트 「장터 도장」','2027-03-16'],['정식 시즌 1-4 음악','2027-03-16'],['봇 이동','2027-01-02']]){
 assert(!JSON.stringify(officialNotes(at(day)-1)).includes(name),name+' before release');assert(JSON.stringify(officialNotes(at(day))).includes(name),name+' released');
}
const seen=now=>historyVisible(now).flatMap(g=>g.events.flatMap(e=>e.chars??[]));
assert(!seen(at('2026-12-28')).includes('maroon'));
assert.deepEqual(seen(Infinity).sort(),Object.keys(wikiCharacters('official')).sort(),'every fighter debuts once');
const eras=now=>JSON.stringify(historyVisible(now));
assert(!eras(at('2027-03-16')-1).includes('봄 장터')&&eras(at('2027-03-16')).includes('정식 시즌 1-4 · 봄 장터'),'1-4 history opens with the season');
const dates=HISTORY.flatMap(g=>g.events.map(e=>e.date));assert.deepEqual(dates,[...dates].sort());
// 게임 파일의 ?v=를 올리면 위키도 같은 번호로 불러야 옛 파일이 남지 않는다.
const game=fs.readFileSync(new URL('../src/beta-season.js',import.meta.url),'utf8');
for(const [,name,v]of fs.readFileSync(new URL('../src/wiki-data/official-live.js',import.meta.url),'utf8').matchAll(/from '\.\.\/([\w/.-]+)\?v=([^']+)'/g))
 assert(game.includes('./'+name+'?v='+v),'wiki uses the game version of '+name);
// 티어: 공개된 캐릭터만, 모든 모드의 등급과 의존도를 갖는다.
const {TIERS,TIERS_1_3,TIER_MODES,tierSetAt}=await import('../src/wiki-data/tiers.js');
assert.deepEqual(Object.keys(TIERS).sort(),Object.keys(s12).filter(id=>!['brown','tan','hacienda','beige','cream','clover','olive'].includes(id)).sort());
assert.deepEqual(Object.keys(TIERS_1_3).sort(),[...Object.keys(TIERS),'brown','tan','hacienda','beige','cream'].sort());
// 1-3이 시작하는 2027-01-31 0시에 새 티어로 바뀐다. 출시 전 캐릭터는 위키가 따로 숨긴다.
assert.equal(tierSetAt(Date.parse('2027-01-30T23:59:59+09:00')).tiers,TIERS);assert.equal(tierSetAt(Date.parse('2027-01-31T00:00:00+09:00')).tiers,TIERS_1_3);
for(const [id,t]of [...Object.entries(TIERS),...Object.entries(TIERS_1_3)]){assert([t.overall,t.team,t.duel].every(n=>Number.isInteger(n)&&n>=0&&n<=5),id);assert.match(t.modes,new RegExp(`^[0-5]{${TIER_MODES.length}}$`));assert(t.best.length>=1&&t.best.length<=3&&t.best.every(m=>TIER_MODES.some(([id])=>id===m)),id+' best');for(const k of ['gadget','ultimate','mode'])assert([1,2,3].includes(t[k]),id+' '+k);}
// Official gadgets and abilities all have English text, before and after each segment's balance change.
{
 const {officialCharacters}=await import('../src/wiki-data/official-live.js'),{fillEnglish}=await import('../src/wiki-data/official-english.js');
 for(const at of ['2026-12-27','2026-12-30','2027-02-03']) for(const [id,c] of Object.entries(fillEnglish(officialCharacters(wikiCharacters('official'),Date.parse(at))))) for(const key of ['gadget','basicAttack','ultimate','special']) {
  const p=c[key];if(!p)continue;const ko=p.summary??p.description,en=p.summaryEn??p.descriptionEn;
  if(p.name)assert(p.nameEn&&!/[가-힣]/.test(p.nameEn),`${at} ${id} ${key} English name: ${p.name}`);
  if(ko)assert(en&&!/[가-힣]|undefined/.test(en),`${at} ${id} ${key} English text: ${ko}`);
 }
}
console.log('PASS: main/beta/official data isolation; 17/18/22 fighters; both languages; six routes; all character articles; counter lines from the counter cycle, current guides, search, subpath links and unchanged game definitions. Rendering uses a DOM adapter; browser visuals are unverified.');
