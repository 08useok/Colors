import * as THREE from 'three';

export function createSeasonSkinMotion(model, clips, options = {}) {
  const mixer = new THREE.AnimationMixer(model);
  const actions = {};
  for (const name of ['Idle', 'WalkStart', 'Walk', 'WalkStop', 'Attack', 'Ultimate', 'Gadget', 'Catch']) {
    const source = clips.find(item => item.name === name);
    if (!source) {
      if (name === 'Idle' || name === 'Walk') throw new Error(`Character motion is missing ${name}`);
      continue;
    }
    const clip = source.clone();
    const first = Math.min(...clip.tracks.filter(track=>track.times.length).map(track=>track.times[0]));
    if (Number.isFinite(first) && first > 0) for (const track of clip.tracks) track.shift(-first);
    clip.resetDuration();
    // Preserve the original reference cadence despite 30 fps export rounding.
    const classicDuration = clips.some(item=>item.name==='WalkStart') ? {WalkStart:13/30,Walk:1.35,WalkStop:25/30}[name] : null;
    if (classicDuration && clip.duration > 0) {
      for (const track of clip.tracks) track.scale(classicDuration/clip.duration);
      clip.resetDuration();
    }
    actions[name] = mixer.clipAction(clip);
    if (['WalkStart', 'WalkStop', 'Attack', 'Ultimate', 'Gadget', 'Catch'].includes(name)) {
      actions[name].setLoop(THREE.LoopOnce, 1);
      actions[name].clampWhenFinished = true;
    }
  }
  let current = 'Idle';
  let castRemaining = 0;
  let castElapsed = 0;
  let castProfile = null;
  let blend = null;
  let stoppedFor = 0;
  let idlePhase = 0;
  const baseScaleY = model.scale?.y;
  const idleIsStatic = actions.Idle.getClip().tracks.every(track => {
    const width=track.getValueSize?.() ?? 0;
    return !width || Array.from(track.values).every((value,index)=>Math.abs(value-track.values[index%width])<1e-5);
  });
  actions.Idle.play();
  for (const [name, action] of Object.entries(actions)) action.setEffectiveWeight(name === 'Idle' ? 1 : 0);
  mixer.update(0);

  // Match the planted/swinging leg before entering a stop or resuming a stride.
  // Compare the current blend, rather than only the last requested action.
  function matchingTime(name) {
    const clip=actions[name].getClip();
    const legs=clip.tracks.filter(track=>/quaternion$/.test(track.name)&&/pelvis|hips?|thigh|shin|foot|upleg|leg|calf/i.test(track.name));
    if(!legs.length)return 0;
    const candidates=Object.values(actions).filter(action=>action.getEffectiveWeight()>.001).map(action=>({
      weight:action.getEffectiveWeight(),time:action.time,
      tracks:new Map(action.getClip().tracks.map(track=>[track.name,track])),
    }));
    const samples=legs.map(track=>({track,interpolant:track.createInterpolant(),sources:candidates.map(source=>{
      const match=source.tracks.get(track.name);
      return match?{weight:source.weight,value:Array.from(match.createInterpolant().evaluate(source.time))}:null;
    }).filter(Boolean)}));
    const limit=clip.duration*(name==='WalkStop'?.45:1);
    let best=0,bestError=Infinity;
    for(let i=0;i<25;i++) {
      const time=limit*i/25;
      let error=0;
      for(const sample of samples){
        const q=sample.interpolant.evaluate(time);
        for(const source of sample.sources){const dot=Math.abs(q[0]*source.value[0]+q[1]*source.value[1]+q[2]*source.value[2]+q[3]*source.value[3]);error+=source.weight*(1-Math.min(1,dot));}
      }
      if(error<bestError){bestError=error;best=time;}
    }
    return best;
  }

  function play(name) {
    const next = actions[name];
    const weights=Object.fromEntries(Object.entries(actions).map(([key,action])=>[key,action.getEffectiveWeight()]));
    const time=['WalkStop','Walk'].includes(name)?matchingTime(name):0;
    next.reset().play();
    next.time=time;
    // A new transition starts from every currently visible pose. Rapid input changes
    // cannot leave an older action fading independently behind the next crossfade.
    blend={weights,elapsed:0,duration:['Attack','Ultimate','Gadget','Catch'].includes(name)?.07:name==='Idle'?.24:.18};
    current = name;
  }

  return {
    mixer,
    hasAttack: Boolean(actions.Attack),
    get current() { return current; },
    // ultimate: true, false, 'Gadget' for the few characters with a gadget clip, or 'Catch' (only when idle).
    cue(ultimate, { restart = true } = {}) {
      const name = ['Gadget', 'Catch'].includes(ultimate) ? ultimate : ultimate ? 'Ultimate' : 'Attack';
      if (!actions[name]) return false;
      if (name === 'Catch' && (castRemaining > 0 || !['Idle', 'WalkStop'].includes(current))) return false;
      if (!restart && current === name && castRemaining > 0) return true;
      play(name);
      castProfile = options.attackProfile?.(ultimate) ?? null;
      castElapsed = 0;
      castRemaining = castProfile?.duration ?? actions[name].getClip().duration;
      actions[name].paused = Boolean(castProfile && options.mapAttackTime);
      return true;
    },
    update(dt, moving) {
      stoppedFor=moving?0:stoppedFor+dt;
      if (castRemaining > 0 && castProfile && options.mapAttackTime) {
        castElapsed += dt;
        actions[current].time = options.mapAttackTime(castElapsed, castProfile, actions[current].getClip().duration);
      }
      castRemaining = Math.max(0, castRemaining-dt);
      if (castRemaining === 0) {
        if (actions.WalkStart && actions.WalkStop) {
          const finished = () => actions[current].time >= actions[current].getClip().duration - .001;
          if (moving) {
            if (current === 'WalkStop') play('Walk');
            else if (!['WalkStart','Walk'].includes(current)) play('WalkStart');
            else if (current === 'WalkStart' && finished()) play('Walk');
          } else {
            if (['WalkStart','Walk'].includes(current) && stoppedFor >= .06) play('WalkStop');
            else if (current === 'WalkStop' && finished()) play('Idle');
            else if (['Attack','Ultimate','Gadget','Catch'].includes(current)) play('Idle');
          }
        } else {
          const name = moving ? 'Walk' : 'Idle';
          if (current !== name) play(name);
        }
      }
      if(blend) {
        blend.elapsed+=dt;
        const progress=Math.min(1,blend.elapsed/blend.duration);
        const eased=progress*progress*(3-2*progress);
        for(const [name,action]of Object.entries(actions)){
          action.setEffectiveWeight(blend.weights[name]*(1-eased)+(name===current?eased:0));
          if(progress===1&&name!==current)action.stop();
        }
        if(progress===1)blend=null;
      }
      mixer.update(dt);
      // Static exported idles get a tiny breath anchored at the existing model pivot.
      // Authored breathing clips keep their own motion.
      if(baseScaleY!==undefined){
        idlePhase+=dt;
        model.scale.y=baseScaleY*(1+(idleIsStatic ? .0018*Math.sin(idlePhase*Math.PI*.8)*actions.Idle.getEffectiveWeight() : 0));
      }
    },
  };
}

export function prepareSeasonSkin(model) {
  // Separate pivot keeps normalization out of the animated rig's transforms.
  model.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(model.getObjectByName('geometry_0') || model, true);
  const center = bounds.getCenter(new THREE.Vector3());
  const scale = 2.7 / (bounds.max.y-bounds.min.y);
  const root = new THREE.Group();
  root.scale.setScalar(scale);
  root.position.set(-center.x*scale, -bounds.min.y*scale, -center.z*scale);
  root.add(model);
  model.traverse(part => {
    if (!part.isMesh) return;
    part.castShadow = true;
    part.receiveShadow = true;
    part.frustumCulled = false;
  });
  return root;
}
