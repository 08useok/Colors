import * as THREE from 'three';

export function createWhiteBottle(large=false) {
  const root=new THREE.Group();
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,.48,10),new THREE.MeshStandardMaterial({color:0xe6ffff,roughness:.3}));
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.14,10),new THREE.MeshStandardMaterial({color:0x84ddd2}));
  cap.position.y=.29;root.add(body,cap);
  if(large)root.scale.setScalar(1.6);
  return root;
}

export function createBlackWhiteVisuals(scene,groundHeightAt) {
  const meshes=new Map();
  function dispose(mesh) {
    scene.remove(mesh);
    const geometries=new Set(),materials=new Set();
    mesh.traverse(part=>{if(part.geometry)geometries.add(part.geometry);if(part.material)materials.add(part.material);});
    for(const geometry of geometries)geometry.dispose();
    for(const material of materials)material.dispose();
  }
  function bug(actor) {
    const group=new THREE.Group();
    const shell=new THREE.Mesh(new THREE.SphereGeometry(.3,12,8),new THREE.MeshStandardMaterial({color:0xf9ffff}));
    shell.scale.set(.8,.65,1.3);group.add(shell);
    const dark=new THREE.MeshStandardMaterial({color:0x454b55});
    for(const side of [-1,1]) {
      const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),dark);eye.position.set(side*.1,.09,.32);group.add(eye);
      for(let i=0;i<3;i++) {
        const leg=new THREE.Mesh(new THREE.BoxGeometry(.32,.035,.035),dark);
        leg.position.set(side*.29,-.1,(i-1)*.19);leg.rotation.z=side*.3;group.add(leg);
      }
    }
    if(actor.big)group.scale.setScalar(1.8);
    return group;
  }
  return {
    update(world,drawBottles=false,observer=null) {
      const visible=new Set();
      for(const actor of world.actors) if(actor.isWhiteBug&&actor.hp>0) {
        const key=`bug:${actor.key}`;visible.add(key);
        let mesh=meshes.get(key);if(!mesh){mesh=bug(actor);meshes.set(key,mesh);scene.add(mesh);}
        mesh.position.set(actor.x,groundHeightAt(actor.x,actor.z)+.25+Math.sin(world.time*18)*.025,actor.z);
        mesh.rotation.y=Math.PI/2-actor.angle;
        mesh.visible=!observer||!world.hidden(actor,observer);
      }
      if(drawBottles)for(const p of world.projectiles) if(p.kind==='whiteBottle') {
        const key=`bottle:${p.key}`;visible.add(key);
        let mesh=meshes.get(key);if(!mesh){mesh=createWhiteBottle(p.ultimate);meshes.set(key,mesh);scene.add(mesh);}
        const t=Math.min(1,p.traveled/Math.max(.01,p.reach));
        mesh.position.set(p.x,groundHeightAt(p.x,p.z)+1.1*(1-t)+Math.sin(t*Math.PI)*3+.3,p.z);
        mesh.rotation.z=world.time*8;
      }
      for(const [key,mesh]of meshes)if(!visible.has(key)){dispose(mesh);meshes.delete(key);}
    },
    clear(){for(const mesh of meshes.values())dispose(mesh);meshes.clear();},
  };
}
