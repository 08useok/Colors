# Blender에서 모델의 면을 줄인다(Decimate). tools/build-lite-models.mjs가 중간·높음용 사본(assets/3d-opt)을 만들 때 부른다.
#   blender -b --factory-startup -P tools/decimate-models.py -- <목표 삼각형 수> <입력.glb> <출력.glb> [다음 모델 세 값 ...]
# 출력에는 메시와 뼈 가중치만 쓴다. 뼈대·모션·재질은 build-lite-models.mjs가 원본 것을 그대로 쓴다.
import sys
import bmesh
import bpy

args = sys.argv[sys.argv.index('--') + 1:]
jobs = list(zip(map(int, args[0::3]), args[1::3], args[2::3]))
SMALL = 1500  # 총·장식처럼 작은 부품은 그대로 둔다
HOLE = 24     # 가장자리가 이보다 짧은 틈은 메운다. 그대로 줄이면 틈이 벌어져 눈에 띈다


def fill_small_holes(mesh):
    bm = bmesh.new(); bm.from_mesh(mesh)
    uv = bm.loops.layers.uv.active
    old = set(bm.faces)
    bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=HOLE)
    new = [f for f in bm.faces if f not in old]
    for f in new:
        # 바로 옆 면의 색을 이어받는다
        near = next((l.face for e in f.edges for l in e.link_loops if l.face in old), None)
        for l in f.loops:
            same = [x for x in l.vert.link_loops if x.face in old]
            pick = next((x for x in same if x.face is near), same[0] if same else None)
            if uv and pick: l[uv].uv = pick[uv].uv
        if near: f.material_index = near.material_index; f.smooth = True
    n = len(new); bm.to_mesh(mesh); bm.free()
    return n


tris = lambda o: sum(len(p.vertices) - 2 for p in o.data.polygons)

for want, source, out in jobs:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=source)
    for o in list(bpy.data.objects):
        if o.name.lower().startswith('icosphere'): bpy.data.objects.remove(o)
    meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    before = {o.name: tris(o) for o in meshes}
    big = [o for o in meshes if before[o.name] > SMALL and not o.name.startswith('keep')]
    ratio = (want - sum(before[o.name] for o in meshes if o not in big)) / sum(before[o.name] for o in big)
    for o in big:
        bpy.context.view_layer.objects.active = o
        for x in bpy.context.selected_objects: x.select_set(False)
        o.select_set(True)
        if o.data.shape_keys: o.shape_key_clear()  # 리깅 때 생긴 빈 모양 키
        # 원본의 음영을 줄인 면에 옮기려고 사본을 남긴다
        ref = o.copy(); ref.data = o.data.copy(); ref.modifiers.clear(); ref.parent = None; ref.matrix_world = o.matrix_world
        bpy.context.scene.collection.objects.link(ref)
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.mesh.remove_doubles(threshold=max(o.dimensions) / max(o.matrix_world.to_scale()) * 1e-5)  # 이음새를 붙여 틈이 안 생기게
        bpy.ops.object.mode_set(mode='OBJECT')
        print('HOLES', o.name, fill_small_holes(o.data))
        m = o.modifiers.new('decimate', 'DECIMATE'); m.ratio = min(1, ratio * before[o.name] / max(1, tris(o))); m.use_collapse_triangulate = True
        while o.modifiers[0] != m: bpy.ops.object.modifier_move_up(modifier=m.name)
        bpy.ops.object.modifier_apply(modifier=m.name)
        t = o.modifiers.new('normals', 'DATA_TRANSFER'); t.object = ref; t.use_loop_data = True; t.data_types_loops = {'CUSTOM_NORMAL'}; t.loop_mapping = 'POLYINTERP_NEAREST'
        while o.modifiers[0] != t: bpy.ops.object.modifier_move_up(modifier=t.name)
        bpy.ops.object.modifier_apply(modifier=t.name)
        bpy.data.objects.remove(ref)
    print('DECIMATED', source, sum(before.values()), '->', sum(tris(o) for o in meshes))
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_animations=False, export_skins=True, export_morph=False, export_materials='EXPORT', export_image_format='NONE', export_apply=False)
