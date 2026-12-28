import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { clone as skeletonClone } from 'three/addons/utils/SkeletonUtils.js';

// The copies under assets/3d-opt and assets/3d-lite are meshopt-compressed, so every loader that reads them needs the decoder.
export const createModelLoader = manager => new GLTFLoader(manager).setMeshoptDecoder(MeshoptDecoder);

const KEEP = 10;
const files = new Map(); // url → { promise, ready }, least recently used first
const loader = createModelLoader();

function open(url) {
  let entry = files.get(url);
  if (!entry) {
    entry = { ready: false };
    entry.promise = loader.loadAsync(url).then(asset => { entry.ready = true; return asset; }, error => { if (files.get(url) === entry) files.delete(url); throw error; });
  }
  files.delete(url); files.set(url, entry);
  for (const [key, old] of files) { if (files.size <= KEEP) break; if (old.ready) files.delete(key); }
  return entry;
}

// What GLTFLoader returns, as a copy the caller may pose, repaint and dispose. '#walk-m2l' picks one clip of a merged file.
function copy(asset, clipName) {
  const scene = skeletonClone(asset.scene), paint = new Map();
  scene.traverse(part => {
    if (!part.isMesh) return;
    const own = material => { if (!paint.has(material)) paint.set(material, material.clone()); return paint.get(material); };
    part.material = Array.isArray(part.material) ? part.material.map(own) : own(part.material);
  });
  const clips = clipName ? asset.animations.filter(clip => clip.name === clipName) : asset.animations;
  return { scene, animations: clips.map(clip => clip.clone()) };
}

// Each file is downloaded and parsed once. `manager` (the loading screen) only hears about files that are not ready yet.
export function createModelCache(manager) {
  return {
    async loadAsync(address) {
      const [url, clipName] = address.split('#'), entry = open(url);
      if (entry.ready || !manager) return copy(await entry.promise, clipName);
      manager.itemStart(address);
      try { return copy(await entry.promise, clipName); }
      catch (error) { manager.itemError(url); throw error; }
      finally { manager.itemEnd(address); }
    },
  };
}
