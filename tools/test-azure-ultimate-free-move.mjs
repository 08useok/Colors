// 베타·정식 애저 빅 웨이브: 파도가 나가는 동안 애저가 묶이지 않고 이동·공격할 수 있는지 확인한다.
import assert from 'node:assert/strict';
import {BETA_CHARACTERS} from '../src/config/beta-characters.js';
import {applyBeta7Balance} from '../src/config/beta7-balance.js';
import {applyBeta8Balance} from '../src/config/beta8-balance.js';
import {applyBeta9Balance} from '../src/config/beta9-balance.js';
import {createBeta6Combat} from '../src/combat/beta6-combat.js';

let defs=structuredClone(BETA_CHARACTERS);
defs=applyBeta7Balance(defs)??defs; defs=applyBeta8Balance(defs)??defs; defs=applyBeta9Balance(defs)??defs;
const advance=(world,seconds)=>{for(let t=0;t<seconds-1e-8;t+=1/60)world.update(1/60);};
const setup=()=>{
  const world=createBeta6Combat(defs,{aimError:0,gadgets:false,transforms:false,bounds:24});
  const azure=world.add('azure',{automatic:false,next:Infinity,team:'a',x:0});
  const target=world.add('red',{automatic:false,next:Infinity,team:'b',x:4,hp:99999});
  azure.charge=azure.u.chargeRequired;
  return {world,azure,target};
};
{
  const {world,azure,target}=setup();
  assert(world.cast(azure,target));advance(world,.4);
  assert(!azure.wave,'azure is not held while the big wave travels');
  azure.next=0;azure.ammo=3;assert(world.fire(azure,target,0),'azure can attack while the big wave travels');
  advance(world,1.5);
  assert.equal(99999-target.hp,defs.azure.ultimate.damage+defs.azure.surfDamage,'big wave and surf both hit');
  assert(Math.abs(azure.x-defs.azure.surfDashDistance)<1e-6,'surf ride is not pulled back to the big wave origin');
}
{
  const {world,azure,target}=setup();
  assert(world.cast(azure,target));advance(world,.4);
  azure.x=-3;advance(world,.2);assert.equal(azure.x,-3,'azure stays where it moved during the big wave');
}
console.log('Azure big wave: free movement and attacks while the wave travels passed');
