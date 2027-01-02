import { LITE_MODELS } from '../config/lite-models.js?v=10';
import { OPTIMIZED_MODELS } from '../config/optimized-models.js?v=6';

// Graphics quality 낮음 and 모바일 load the lightweight copies under assets/3d-lite, 중간 and 높음 the compressed copies
// under assets/3d-opt (both made by tools/build-lite-models.mjs).
let light = false;
export const setLightModels = on => { light = Boolean(on); };

// './assets/3d/red/skins/a.glb?v=1' → './assets/3d-lite/red/skins/a.glb?v=<hash>'. FBX sources have a GLB copy.
// The three walk files share one copy: 'red/walk-m2l.glb' → 'red/walk.glb?v=<hash>#walk-m2l' (model-cache.js picks the clip).
// Paths without a copy come back unchanged.
export function modelUrl(url) {
  const match = /^(.*)assets\/3d\/([^?]+)/.exec(url), hash = match && (light ? LITE_MODELS : OPTIMIZED_MODELS)[match[2]];
  if (!hash) return url;
  const list = light ? LITE_MODELS : OPTIMIZED_MODELS, walk = /walk-(?:m1s|m2l|m3e)(?=\.\w+$)/.exec(match[2])?.[0];
  const shared = walk && list[match[2].replace(walk, 'walk-m2l')] ? walk : null;
  const file = (shared ? match[2].replace(walk, 'walk') : match[2]).replace(/\.fbx$/i, '.glb');
  return `${match[1]}assets/${light ? '3d-lite' : '3d-opt'}/${file}?v=${hash}${shared ? '#' + shared : ''}`;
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
