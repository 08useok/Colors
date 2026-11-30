import assert from 'node:assert/strict';
import fs from 'node:fs';
import {BLACK_WHITE_CHARACTERS} from '../src/config/black-white.js';
import {BETA_CHARACTERS} from '../src/config/beta-characters.js';
import {createBeta6Combat} from '../src/combat/beta6-combat.js';

const defs={...BETA_CHARACTERS,...BLACK_WHITE_CHARACTERS};
const advance=(world,seconds)=>{for(let t=0;t<seconds-1e-8;t+=1/60)world.update(1/60);};
const setup=(id,options={})=>{
  const world=createBeta6Combat(defs,{aimError:0,gadgets:true,...options});
  const actor=world.add(id,{automatic:false,next:0,team:'a'});
  const target=world.add('red',{automatic:false,next:Infinity,team:'b',x:2,hp:50000});
  return {world,actor,target};
};
{
  const {world,actor,target}=setup('black');
  const ally=world.add('red',{automatic:false,team:'a',x:1});
  const outside=world.add('red',{automatic:false,team:'b',x:0,z:2});
  assert(world.fire(actor,target,0));advance(world,.05);
  assert.equal(target.hp,47000);assert.equal(actor.charge,1);
  assert.equal(ally.hp,ally.d.maxHealth);assert.equal(outside.hp,outside.d.maxHealth);
  target.x=6;assert(!world.hidden(actor,target));advance(world,3.1);assert(world.hidden(actor,target));
  world.hit(target,actor,100);assert(!world.hidden(actor,target));
  actor.charge=5;assert(world.cast(actor,target));assert.equal(actor.charge,0);
  assert(Math.abs(actor.x-4.9)<1e-8);advance(world,.65);assert.equal(target.hp,43400);
}
{
  const {world,actor,target}=setup('black',{blocked:(x)=>x>3&&x<4});target.x=6;actor.charge=5;
  assert.equal(world.cast(actor,target),false);assert.equal(actor.charge,5);assert.equal(actor.x,0);
  actor.rootUntil=10;assert.equal(world.cast(actor,target),false);
}
{
  const {world,actor}=setup('black');actor.charge=5;
  assert.equal(world.cast(actor,{x:3,z:0,hp:1}),false,'no teleport to a synthetic fallback target');
  assert.equal(actor.charge,5);
}
{
  const {world,actor,target}=setup('white');target.x=5;
  assert(world.fire(actor,target,0));advance(world,.35);
  assert.equal(target.hp,48300);assert.equal(actor.charge,1);
  assert.equal(world.actors.filter(a=>a.isWhiteBug).length,1);
  advance(world,.2);assert.equal(target.hp,48300);assert.equal(actor.charge,1);
  assert(world.gadget(actor));actor.next=0;actor.ammo=3;assert(world.fire(actor,target,0));advance(world,.4);
  assert.equal(world.actors.filter(a=>a.isWhiteBug).length,6);
  actor.next=0;actor.ammo=3;assert(world.fire(actor,target,0));advance(world,.4);
  assert.equal(world.actors.filter(a=>a.isWhiteBug).length,6);
  const bug=world.actors.find(a=>a.isWhiteBug);world.hit(target,bug,1000);advance(world,.02);assert(!world.actors.includes(bug));
  actor.charge=6;assert(world.cast(actor,target));advance(world,.4);
  assert(world.actors.some(a=>a.isWhiteBug&&a.big&&a.hp===3000));assert.equal(actor.charge,0);
  advance(world,11);assert.equal(world.actors.filter(a=>a.isWhiteBug).length,0);
}
{
  const {world,actor,target}=setup('white',{blocked:x=>x>1&&x<3});target.x=5;
  assert(world.fire(actor,target,0));advance(world,.4);assert(target.hp<50000,'bottle crosses walls');
  world.remove(actor);assert(!world.actors.some(a=>a.isWhiteBug));
}
for(const id of ['black','white']) {
  const bytes=fs.readFileSync(new URL(`../assets/3d/${id}/normal/model-motions.glb`,import.meta.url));
  const gltf=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString());
  assert.equal(gltf.skins[0].joints.length,17);
  assert.deepEqual(gltf.animations.map(a=>a.name).sort(),['Attack','Idle','Ultimate','Walk']);
  assert(gltf.images.every(image=>image.bufferView!==undefined));
  for(const mesh of gltf.meshes)for(const p of mesh.primitives)assert(p.attributes.JOINTS_0!==undefined&&p.attributes.WEIGHTS_0!==undefined);
}
{ // Bots see stealthed Black only while it is revealed (attacked or hit in the last 3 s), even up close.
  const world=createBeta6Combat(defs,{aimError:0,gadgets:false,transforms:false,bounds:30});
  const black=world.add('black',{automatic:false,next:Infinity,team:'a',x:0});
  const bot=world.add('red',{automatic:true,team:'b',x:6});
  advance(world,1);assert(!bot.target,'stealthed Black beyond 3 tiles is not targeted');
  assert(Math.abs(bot.x-6)<1e-6,'bot waits instead of chasing');
  bot.x=2.5;advance(world,3);assert(!bot.target,'inside 3 tiles: still unseen while Black does not attack');
  black.next=0;assert(world.fire(black,bot,0));world.update(1/60);assert.equal(bot.target,black,'seen at once after Black attacks');
  const w2=createBeta6Combat(defs,{aimError:0,gadgets:false,transforms:false,bounds:30});
  const b2=w2.add('black',{automatic:false,next:Infinity,team:'a',x:0});
  const r2=w2.add('red',{automatic:true,team:'b',x:8});
  b2.revealedUntil=3;w2.update(1/60);assert.equal(r2.target,b2,'revealed Black is seen at once');
  const w3=createBeta6Combat(defs,{aimError:0,gadgets:false,transforms:false,bounds:30});
  w3.add('black',{automatic:false,next:Infinity,team:'a',x:0});
  const other=w3.add('cyan',{automatic:false,next:Infinity,team:'a',x:-6});
  const r3=w3.add('red',{automatic:true,team:'b',x:6});
  w3.update(1/60);assert.equal(r3.target,other,'bot goes for a visible enemy instead');
}
console.log('Black/White: melee, stealth, bot stealth detection, teleport/walls/root, bottles, bugs/limit/expiry/damage, gadgets and GLB checks passed');
