import { LITE_MODELS } from '../config/lite-models.js?v=1';

// Graphics quality 낮음 and 모바일 load the lightweight copies under assets/3d-lite (made by tools/build-lite-models.mjs).
let light = false;
export const setLightModels = on => { light = Boolean(on); };

// './assets/3d/red/walk-m1s.glb?v=1' → './assets/3d-lite/red/walk-m1s.glb?v=<hash>'. FBX sources have a GLB copy.
// Paths without a copy, and every path at the other qualities, come back unchanged.
export function modelUrl(url) {
  if (!light) return url;
  const match = /^(.*)assets\/3d\/([^?]+)/.exec(url), hash = match && LITE_MODELS[match[2]];
  return hash ? `${match[1]}assets/3d-lite/${match[2].replace(/\.fbx$/i, '.glb')}?v=${hash}` : url;
}

// Loads what an FBXLoader would return (the root group with its animations), from the GLB copy when there is one.
export function lightFbxLoader(fbxLoader, gltfLoader) {
  return {
    async loadAsync(url) {
      if (/\.fbx(?:\?|$)/i.test(url)) return fbxLoader.loadAsync(url);
      const { scene, animations } = await gltfLoader.loadAsync(url);
      const root = scene.children.length === 1 ? scene.children[0] : scene;
      root.removeFromParent();
      root.animations = animations;
      return root;
    },
  };
}
