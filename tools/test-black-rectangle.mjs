import assert from 'node:assert/strict';
import { BLACK_WHITE_CHARACTERS } from '../src/config/black-white.js';
import { BETA_CHARACTERS } from '../src/config/beta-characters.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { attackGuide } from '../src/config/aim-guides.js';
const definitions={...BETA_CHARACTERS,...BLACK_WHITE_CHARACTERS};
const advance=world=>{for(let i=0;i<4;i++)world.update(1/60);};
const cases=[[.1,1.4,true],[.1,-1.4,true],[2.9,1.4,true],[2.9,-1.4,true],[3,1.5,true],[3,-1.5,true],[0,1.5,true],[1.5,0,true],[3.001,0,false],[1.5,1.501,false],[1.5,-1.501,false],[-.001,1.4,false],[-2,0,false]];
let checks=0;
for(const yaw of [0,Math.PI/2,.7,Math.PI,-Math.PI/2])for(const [front,side,expected] of cases){
 const world=createBeta6Combat(definitions,{aimError:0});
 const actor=world.add('black',{automatic:false,next:0,team:0});
 const target=world.add('red',{automatic:false,next:Infinity,team:1,x:front*Math.cos(yaw)-side*Math.sin(yaw),z:front*Math.sin(yaw)+side*Math.cos(yaw),hp:50000});
 assert(world.fire(actor,target,yaw));advance(world);
 assert.equal(50000-target.hp,expected?3000:0,`${yaw}: front=${front},side=${side}`);
 assert.equal(actor.charge,expected?1:0,'charge only on an actual hit');checks+=2;
}
{
 const world=createBeta6Combat(definitions,{aimError:0,blocked:(x)=>x>1&&x<1.3});
 const actor=world.add('black',{automatic:false,next:0,team:0});
 const blocked=world.add('red',{automatic:false,next:Infinity,team:1,x:2,z:1.4,hp:50000});
 const clear=world.add('red',{automatic:false,next:Infinity,team:1,x:.5,z:1.4,hp:50000});
 const ally=world.add('red',{automatic:false,next:Infinity,team:0,x:.5,z:-1.4,hp:50000});
 assert(world.fire(actor,blocked,0));advance(world);
 assert.equal(blocked.hp,50000,'wall blocks the wide attack');
 assert.equal(clear.hp,47000,'clear target beside the attacker is hit');
 assert.equal(ally.hp,50000,'allies are excluded');
 assert.equal(actor.charge,1);checks+=4;
}
assert.deepEqual(attackGuide('black',definitions.black),[{type:'beam',range:3,width:3}]);checks++;
assert.equal(definitions.black.ultimate.chargeRequired,5);checks++;
console.log(`BLACK_RECTANGLE_TEST: ${checks} checks passed; width/range/rotation/cover/charge/guide`);
