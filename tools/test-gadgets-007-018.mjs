import assert from 'node:assert/strict';
import {BETA_CHARACTERS} from '../src/config/beta-characters.js';
import {RASPBERRY_CHARACTER} from '../src/config/raspberry.js';
import {SALMON_CHARACTER} from '../src/config/salmon.js';
import {createBeta6Combat} from '../src/combat/beta6-combat.js';
import {GADGETS} from '../src/config/gadgets.js';
const defs={...structuredClone(BETA_CHARACTERS),raspberry:structuredClone(RASPBERRY_CHARACTER),salmon:structuredClone(SALMON_CHARACTER)};
const ids=['pink','crimson','gold','ivory','chartreuse','cyan','mint','azure','crystal','lavender','salmon','raspberry'];
const step=(w,s)=>{for(let i=0;i<Math.ceil(s*600);i++)w.update(1/600);};
const world=(extra={})=>createBeta6Combat(defs,{gadgets:true,bounds:24,aimError:0,...extra});
const add=(w,id,data={})=>w.add(id,{automatic:false,next:0,team:'a',...data});
{
 const w=world(),a=add(w,'pink'),ally=add(w,'red',{x:3}),enemy=add(w,'red',{x:2,team:'b'});
 assert(w.gadget(a));assert.equal(w.damageReductionFor(ally),.35);assert.equal(w.damageReductionFor(enemy),0);
 assert.equal(w.hit(enemy,ally,1000),650);assert(!w.gadget(a));step(w,2.6);assert.equal(w.damageReductionFor(ally),0);
}
{
 const w=world({blocked:x=>x>1.5&&x<2.5}),a=add(w,'crimson');
 assert(w.gadget(a,{angle:0}));assert(a.x>0&&a.x<1.5,'dash stops before a wall');assert.equal(a.z,0);
 const w2=world(),b=add(w2,'crimson');b.rootUntil=10;assert.equal(w2.gadget(b,{angle:0}),false);assert.equal(b.gadgetReadyAt,0);
}
{
 const w=world(),a=add(w,'gold',{coins:1234,record:{wins:9}}),b=add(w,'red',{x:1,team:'b',hp:100000});
 const ammo=a.ammo;assert(w.gadget(a,{angle:0}));step(w,.5);
 assert.equal(100000-b.hp,600,'five coins share one hit per enemy');assert.equal(a.charge,0);assert.equal(a.ammo,ammo);
 assert.equal(a.coins,1234);assert.deepEqual(a.record,{wins:9});
}
{
 const w=world(),a=add(w,'ivory'),b=add(w,'blue',{x:3,team:'b'}),health=a.hp;
 assert(w.gadget(a));assert(w.fire(b,a,Math.PI));step(w,.4);
 assert.equal(a.hp,health,'first bullet parried');assert.equal(b.d.maxHealth-b.hp,600,'plain counter shot');assert.equal(a.charge,0);assert.equal(a.gadgetParryUntil,0);
 b.next=0;b.ammo=3;w.fire(b,a,Math.PI);step(w,.2);assert(a.hp<health,'second bullet is not parried');
}
{
 const w=world(),a=add(w,'chartreuse'),b=add(w,'red',{team:'b'});
 assert(w.gadget(a));assert.equal(w.hit(b,a,1000),750);assert.equal(a.charge,0);step(w,3.1);assert.equal(w.damageReductionFor(a),0);
}
{
 const w=world({blocked:x=>x>3.5&&x<4.5}),a=add(w,'cyan'),b=add(w,'red',{x:2,team:'b'}),ally=add(w,'red',{x:1});
 const health=b.hp;assert(w.gadget(a));assert(b.x>2&&b.x<3.5,'push cannot skip a wall');assert.equal(b.hp,health);assert.equal(ally.x,1);
 // 11.22: 4-tile circle, pushed 30 tiles away (stops at the arena edge); enemies on every side are pushed.
 const open=world({bounds:40}),c=add(open,'cyan'),front=add(open,'red',{x:2,team:'b'}),back=add(open,'red',{x:-2,team:'b'});
 assert(open.gadget(c));assert(Math.abs(front.x-32)<1e-6,'pushed 30 tiles');assert(Math.abs(back.x+32)<1e-6,'behind is pushed too');
 // 11.27: the field lasts 6 s; an enemy who walks back in is pushed out again, and not after it ends.
 step(open,3);front.x=3;step(open,.1);assert(front.x>30,'re-entry within 6 s is pushed again');
 step(open,3);front.x=3;step(open,.1);assert(Math.abs(front.x-3)<1,'no push after 6 s');
}
{
 function run(gadget){
  const local=structuredClone(defs);Object.assign(local.mint,{icePerHit:1,freezeThreshold:50,burstCount:3,burstIntervalMs:100,attackWindup:0});
  const w=createBeta6Combat(local,{gadgets:true,aimError:0}),a=add(w,'mint'),b=add(w,'red',{x:3,team:'b',hp:100000});
  if(gadget)assert(w.gadget(a));w.fire(a,b,0);step(w,.6);return {a,b};
 }
 const plain=run(false),boost=run(true);assert.equal(boost.b.ice-plain.b.ice,2,'extra ice once for the entire volley');assert.equal(boost.b.hp,plain.b.hp);assert.equal(boost.a.charge,plain.a.charge);
}
{
 const w=world(),a=add(w,'azure'),ally=add(w,'red',{x:4}),p=add(w,'pink',{x:4});
 w.gadget(a);assert(Math.abs(w.damageReductionFor(ally)-.2)<1e-9);w.gadget(p);
 assert(Math.abs(w.damageReductionFor(ally)-.35)<1e-9,'strongest gadget guard, not multiplied');
 step(w,2.6);assert(Math.abs(w.damageReductionFor(ally)-.2)<1e-9);step(w,1.5);assert.equal(w.damageReductionFor(ally),0);
}
{
 const w=world(),a=add(w,'crystal'),enemy=add(w,'red',{team:'b'}),health=a.hp;
 w.gadget(a);assert.equal(a.gadgetShield,1800);assert.equal(w.hit(enemy,a,600,true),0);assert.equal(a.hp,health);assert.equal(enemy.charge,0);
 assert.equal(w.hit(enemy,a,2000),800);assert.equal(a.gadgetShield,0);assert.equal(a.hp,health-800);
 const w2=world(),b=add(w2,'crystal');w2.gadget(b);step(w2,3.1);assert.equal(b.gadgetShield,0,'barrier expires');
  const w3=world(),c=add(w3,'crystal'),attacker=add(w3,'red',{team:'b'});w3.gadget(c);
  w3.hit(attacker,c,c.hp,false,0,false,true);assert.equal(c.hp,0,'explicit execution bypasses absorption as well as guards');
}
{
 const w=world(),a=add(w,'lavender'),b=add(w,'red',{x:2,team:'b'}),far=add(w,'red',{x:4,team:'b'}),health=b.hp;
 assert(w.gadget(a));assert(Math.abs(b.x-4)<1e-8);assert.equal(far.x,4);assert.equal(b.hp,health);assert.equal(b.slowUntil,0);
}
{
 const w=world(),a=add(w,'salmon'),target=add(w,'red',{x:12,team:'b'});
 const original=structuredClone(a.u);w.gadget(a);assert.equal(w.cast(a,target),false);assert.equal(a.empoweredUltimate,'longCast','invalid cast keeps empowerment');
 a.charge=a.u.chargeRequired;assert(w.cast(a,target));const f=w.salmon.flights.find(f=>f.kind==='salmonRing');
 assert(Math.abs(f.x-original.castRange*1.25)<1e-8);assert(Math.abs((f.lands-f.start)-f.x/(original.throwSpeed*1.35)-original.installDelay)<1e-8);
 assert.equal(a.empoweredUltimate,null);assert.deepEqual(a.u,original,'base ultimate remains unchanged');
}
{
 const w=world(),a=add(w,'raspberry');a.rootUntil=1;assert.equal(w.gadget(a,{angle:0}),false);
 step(w,1.01);assert(w.gadget(a,{angle:0}));assert(Math.abs(a.x-4)<1e-8);step(w,.1);assert(a.gadgetHopHeight>0);step(w,.3);assert.equal(a.gadgetHopHeight,0);
}
for(const id of ids){assert(GADGETS[id]?.summary);const w=createBeta6Combat(defs),a=add(w,id);assert.equal(a.g,null);assert.equal(w.gadget(a),false,'gadget-off isolation '+id);}
assert.equal(Object.keys(GADGETS).length,20);
console.log('PASS #007–#018: ally guard targeting/expiry/stacking, dash walls/root, coin hit cap/no currency or charge, parry/counter, helmet, wall-safe push (30 tiles), volley ice, absorb shield, perfume push, long cast retention/range/speed and root hop; gadgets off unchanged.');
