import { LITE_MODELS } from '../config/lite-models.js?v=4';
import { OPTIMIZED_MODELS } from '../config/optimized-models.js?v=1';

// Graphics quality 낮음 and 모바일 load the lightweight copies under assets/3d-lite, 중간 and 높음 the reduced copies of the
// heaviest models under assets/3d-opt (both made by tools/build-lite-models.mjs).
let light = false;
export const setLightModels = on => { light = Boolean(on); };

// './assets/3d/red/walk-m1s.glb?v=1' → './assets/3d-lite/red/walk-m1s.glb?v=<hash>'. FBX sources have a GLB copy.
// Paths without a copy come back unchanged.
export function modelUrl(url) {
  const match = /^(.*)assets\/3d\/([^?]+)/.exec(url), hash = match && (light ? LITE_MODELS : OPTIMIZED_MODELS)[match[2]];
  return hash ? `${match[1]}assets/${light ? '3d-lite' : '3d-opt'}/${match[2].replace(/\.fbx$/i, '.glb')}?v=${hash}` : url;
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
