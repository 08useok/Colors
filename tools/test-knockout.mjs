import assert from 'node:assert/strict';
import {createKnockoutMatch,advanceKnockout,knockoutSafeHalf} from '../src/config/knockout.js';
import {EVENT_MAPS,eventMap,mapBlocked} from '../src/config/event-maps.js';
import {createBeta6Combat} from '../src/combat/beta6-combat.js';
import {BETA_CHARACTERS} from '../src/config/beta-characters.js';
import {applyBeta7Balance} from '../src/config/beta7-balance.js';
const fighters=()=>['a','a','a','b','b','b'].map(team=>({team,health:100,maxHealth:100,dead:false}));
let m=createKnockoutMatch(),f=fighters();
assert.equal(advanceKnockout(m,f,2),null);assert.equal(advanceKnockout(m,f,3),'start');
f.filter(a=>a.team==='b').forEach(a=>a.dead=true);
assert.equal(advanceKnockout(m,f,4),'round-end');assert.equal(m.wins.a,1);
assert.equal(advanceKnockout(m,f,5),null);assert.equal(advanceKnockout(m,f,7),'next-round');
f=fighters();assert.equal(advanceKnockout(m,f,10),'start');f.filter(a=>a.team==='b').forEach(a=>a.health=0);
assert.equal(advanceKnockout(m,f,11),'match-end');assert.equal(m.winner,'a');assert.equal(m.wins.a,2);assert.equal(advanceKnockout(m,f,12),null);
m=createKnockoutMatch();f=fighters();advanceKnockout(m,f,3);f.forEach(a=>a.dead=true);assert.equal(advanceKnockout(m,f,4),'round-end');assert.equal(m.lastWinner,null);assert.deepEqual(m.wins,{a:0,b:0});
m=createKnockoutMatch();f=fighters();advanceKnockout(m,f,3);f[5].health=0;advanceKnockout(m,f,93);assert.equal(m.lastWinner,'a');
m=createKnockoutMatch();f=fighters();advanceKnockout(m,f,3);f[5].health=50;advanceKnockout(m,f,93);assert.equal(m.lastWinner,'a');
assert.equal(knockoutSafeHalf(0),19.5);assert.equal(knockoutSafeHalf(45),19.5);assert.equal(knockoutSafeHalf(85),0);
const defs=applyBeta7Balance(BETA_CHARACTERS);
for(const allowRevives of [true,false]) {
 const events=[],w=createBeta6Combat(defs,{allowRevives,onEvent:e=>events.push(e)}),pink=w.add('pink',{team:'a',automatic:false}),ally=w.add('red',{team:'a',automatic:false}),enemy=w.add('red',{team:'b',automatic:false});
 pink.charge=pink.u.chargeRequired;ally.hp=0;
 assert.equal(w.cast(pink,enemy),allowRevives);assert.equal(ally.hp>0,allowRevives);
 ally.hp=1;ally.invulnerableUntil=0;ally.encoreUntil=100;ally.encoreOwner=pink;
 // Encore revives a fallen ally where it fell after 3 seconds (not instantly).
 w.hit(enemy,ally,100000);assert.equal(ally.hp,0);for(let i=0;i<174;i++)w.update(1/60);assert.equal(ally.hp,0,'still down before 3 s');for(let i=0;i<12;i++)w.update(1/60);assert.equal(ally.hp>0,allowRevives);
 const hp=pink.hp;w.hit(ally,pink,100);assert.equal(pink.hp,hp,'friendly fire');
}
{ // 앙코르로 곧 부활할 사람은 라운드를 이어 가지만, 시간이 끝나면 쓰러진 것으로 센다.
 const start=()=>{const m=createKnockoutMatch();advanceKnockout(m,fighters(),3);return m;}, down=(team,reviving)=>fighters().map((x,i,l)=>x.team===team?{...x,dead:true,health:0,reviving:reviving&&l.findIndex(y=>y.team===team)===i}:x);
 let k=start();assert.equal(advanceKnockout(k,down('a',true),10),null);assert.equal(advanceKnockout(k,down('a',false),11),'round-end');assert.equal(k.lastWinner,'b');
 k=start();assert.equal(advanceKnockout(k,down('a',true),93),'round-end');assert.equal(k.lastWinner,'b');
 k=start();assert.equal(advanceKnockout(k,down('a',true).map(x=>x.team==='b'?{...x,dead:true,health:0}:x),10),'round-end');assert.equal(k.lastWinner,'a');
}
for(let i=0;i<3;i++) {const l=eventMap('knockout',i,20,20,[[0,-15,2],[-6,-15,2],[6,-15,2],[-6,15,2],[0,15,2],[6,15,2]]);for(const x of [-6,0,6])for(const z of [-15,15])assert(!mapBlocked(l,x,z));}
assert.equal(EVENT_MAPS.knockout.length,3);
console.log('PASS: best of 3, countdown/intermission, simultaneous draw, timeout, poison bounds, no revival, default revival preserved, friendly fire, 3 maps and 6 spawns');
{ // 새 라운드에 궁극기 충전과 가젯의 남은 대기시간을 넘기면 그만큼 기다려야 한다.
 const w=createBeta6Combat(defs,{gadgets:true}),a=w.add('crimson',{team:'a',automatic:false,charge:1,gadgetReadyAt:3});w.add('red',{team:'b',automatic:false,x:9});
 assert.equal(a.charge,1);assert.equal(w.gadget(a,{angle:Math.PI}),false);for(let i=0;i<181;i++)w.update(1/60);assert.equal(w.gadget(a,{angle:Math.PI}),true);
}
