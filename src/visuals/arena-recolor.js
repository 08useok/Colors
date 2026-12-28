// Shared by the season arena looks (champion-ring-arenas.js, factory-arenas.js): recolours an arena group without
// touching the original materials, so another look can replace it later on the same page.
const copies = new WeakMap(); // source material → Map(hex → one shared copy)

function recoloured(source, colorFor, mesh) {
  if (!source?.color || source.isMeshBasicMaterial) return source;
  const hex = colorFor(source, mesh);
  if (hex == null) return source;
  if (!copies.has(source)) copies.set(source, new Map());
  const made = copies.get(source);
  if (!made.has(hex)) {
    const copy = source.clone();
    copy.color.setHex(hex); copy.userData = { ...source.userData, arenaThemed: true };
    made.set(hex, copy);
  }
  return made.get(hex);
}

// colorFor(sourceMaterial, mesh) → new colour, or null to keep the original. Meshes with userData.arenaDecor are skipped.
export function recolorArena(group, colorFor) {
  group.traverse(mesh => {
    if (!(mesh.isMesh || mesh.isInstancedMesh) || mesh.userData.arenaDecor) return;
    const wall = mesh.userData.wallRoot ?? mesh;
    const apply = material => Array.isArray(material) ? material.map(m => recoloured(m, colorFor, wall)) : recoloured(material, colorFor, wall);
    // Wall models load later and replace this box: beta-wall.js asks for the themed material then.
    if (mesh.userData.betaWall) mesh.userData.themeWallMaterial = apply;
    const last = mesh.userData.arenaTheme, source = last && last.themed === mesh.material ? last.source : mesh.material;
    const themed = apply(source);
    mesh.userData.arenaTheme = { source, themed }; mesh.material = themed;
  });
}

// One decor group per look; only the current one is visible.
export function showArenaDecor(group, name, build) {
  const all = group.userData.arenaDecors ??= {};
  if (!all[name]) {
    all[name] = build(); all[name].name = name;
    all[name].traverse(part => { part.userData.arenaDecor = true; });
    group.add(all[name]);
  }
  for (const [key, decor] of Object.entries(all)) decor.visible = key === name;
  return all[name];
}
