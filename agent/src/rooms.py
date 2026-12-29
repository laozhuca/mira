"""Build Mira's rooms at her scale, bake light into vertex colours and write small GLBs.

usage: python3 rooms.py <room> <samples>
Blender axes: x right, y away from the visitor, z up, metres. Mira stands at the origin and walks in from (-1.14, 1.95).
COLOR_0 = sqrt(light / 4): R daylight, G lamplight, B glow of lamps themselves."""
import bpy, sys, os, json, struct, io, math
import numpy as np
from mathutils import Vector, Matrix
from PIL import Image
ROOM, SAMPLES = sys.argv[1], int(sys.argv[2])
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; C = S.collection
parts = []      # dicts: obj, tex, tint, double
mats = {}
TILE = dict(concrete=2.4, walnut=1.1, oak=1.7, pale=3, terrazzo=.9, deck=1.05, rugjute=.55, rugwool=.5, white=1, poster=1)
Image.new('RGB', (8, 8), (255, 255, 255)).save('img/white.jpg')

def material(tex, tint, image=None, glow=0):
    key = (tex, tuple(tint), glow)
    if key in mats: return mats[key]
    m = bpy.data.materials.new(str(key)); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = image or bpy.data.images.load(os.path.abspath(f'img/{tex}.jpg'), check_existing=True)
    x = nt.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1
    x.inputs[7].default_value = (*tint, 1)
    d = nt.nodes.new('ShaderNodeBsdfDiffuse'); o = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(t.outputs[0], x.inputs[6]); nt.links.new(x.outputs[2], d.inputs[0]); nt.links.new(d.outputs[0], o.inputs[0])
    mats[key] = m; return m

def mesh(name, V, F, UV, tex, tint=(1, 1, 1), glow=0, double=False):
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); u = me.uv_layers.new(name='uv')
    loops = np.empty(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', loops)
    u.data.foreach_set('uv', np.asarray(UV, 'f4')[loops].ravel())
    ob = bpy.data.objects.new(name, me); C.objects.link(ob); me.materials.append(material(tex, tint, glow=glow))
    parts.append(dict(obj=ob, tex=tex, tint=tint, double=double, glow=glow)); return ob

def quad(o, a, b, tex, tint=(1, 1, 1), step=.1, glow=0, fit=False, double=False):
    """grid from corner o along a and b; faces a x b"""
    o, a, b = Vector(o), Vector(a), Vector(b); n = max(1, round(a.length / step)); m = max(1, round(b.length / step)); T = TILE[tex]
    V, UV, F = [], [], []
    for j in range(m + 1):
        for i in range(n + 1):
            V.append(o + a * (i / n) + b * (j / m)); UV.append((i / n, j / m) if fit else (i / n * a.length / T, j / m * b.length / T))
    for j in range(m):
        for i in range(n):
            k = j * (n + 1) + i; F.append((k, k + 1, k + n + 2, k + n + 1))
    return mesh('q', V, F, UV, tex, tint, glow, double)

def box(x0, x1, y0, y1, z0, z1, tex, tint=(1, 1, 1), step=.12, skip='', glow=0):
    X, Y, Z = (x1 - x0, 0, 0), (0, y1 - y0, 0), (0, 0, z1 - z0)
    if 'f' not in skip: quad((x0, y0, z0), X, Z, tex, tint, step, glow)
    if 'k' not in skip: quad((x1, y1, z0), (x0 - x1, 0, 0), Z, tex, tint, step, glow)
    if 'l' not in skip: quad((x0, y1, z0), (0, y0 - y1, 0), Z, tex, tint, step, glow)
    if 'r' not in skip: quad((x1, y0, z0), Y, Z, tex, tint, step, glow)
    if 't' not in skip: quad((x0, y0, z1), X, Y, tex, tint, step, glow)
    if 'b' not in skip: quad((x0, y1, z0), X, (0, y0 - y1, 0), tex, tint, step, glow)

def lathe(x, y, profile, tex, tint=(1, 1, 1), glow=0, n=24):
    """surface of revolution from (radius, z) pairs, listed bottom to top for an outside face"""
    V, UV, F = [], [], []
    for j, (r, z) in enumerate(profile):
        for i in range(n + 1):
            a = 2 * math.pi * i / n; V.append((x + r * math.cos(a), y + r * math.sin(a), z)); UV.append((i / n, z))
    for j in range(len(profile) - 1):
        for i in range(n):
            k = j * (n + 1) + i; F.append((k, k + 1, k + n + 2, k + n + 1))
    return mesh('l', V, F, UV, tex, tint, glow, True)

def ball(x, y, z, r, tex='white', tint=(1, 1, 1), glow=0, n=12):
    lathe(x, y, [(r * math.sin(math.pi * k / 8), z - r * math.cos(math.pi * k / 8)) for k in range(9)], tex, tint, glow, n)

def prop(name, x, y, height=None, width=None, turn=0, z=0, lite=0):
    """a Meshy model: its front faces the visitor, turned clockwise from above by `turn` degrees"""
    old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'mesh/{name}.glb')
    ob = next(o for o in bpy.data.objects if o not in old and o.type == 'MESH'); bpy.context.view_layer.update()
    if lite:                                   # fewer triangles for pieces far from the camera
        d = ob.modifiers.new('d', 'DECIMATE'); d.ratio = lite; bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier='d')
    me = ob.data; me.transform(ob.matrix_world); ob.parent = None; ob.matrix_world = Matrix()
    P = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    lo, hi = P.min(0), P.max(0); s = height / (hi[2] - lo[2]) if height else width / (hi[0] - lo[0])
    P = (P - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]]) * s; a = -math.radians(turn)
    P = P @ np.array([[math.cos(a), math.sin(a), 0], [-math.sin(a), math.cos(a), 0], [0, 0, 1]]) + [x, y, z]
    me.vertices.foreach_set('co', P.astype('f4').ravel()); me.update()
    for m in me.materials:
        img = next(n.image for n in m.node_tree.nodes if n.type == 'TEX_IMAGE')
    if name not in TILE:
        b = img.packed_file.data if img.packed_file else open(bpy.path.abspath(img.filepath), 'rb').read()
        Image.open(io.BytesIO(b)).convert('RGB').resize((1024, 1024), Image.LANCZOS).save(f'img/tex-{name}.jpg', quality=86)
    me.materials.clear(); me.materials.append(material('tex-' + name, (1, 1, 1)))
    parts.append(dict(obj=ob, tex='tex-' + name, tint=(1, 1, 1), double=True, glow=0)); return ob

LAMPS = []
def lamp(x, y, z, watts, radius=.08, colour=(1, .72, .42)):
    d = bpy.data.lights.new('p', 'POINT'); d.energy = watts; d.shadow_soft_size = radius; d.color = (1, 1, 1)
    o = bpy.data.objects.new('p', d); o.location = (x, y, z); C.objects.link(o); LAMPS.append(o)
def strip(x0, x1, y, z, watts, down=True):
    d = bpy.data.lights.new('a', 'AREA'); d.shape = 'RECTANGLE'; d.size = x1 - x0; d.size_y = .05; d.energy = watts
    o = bpy.data.objects.new('a', d); o.location = ((x0 + x1) / 2, y, z); o.rotation_euler = (0 if down else math.pi, 0, 0); C.objects.link(o); LAMPS.append(o)

L, R, BACK, FRONT, H = -2.6, 3.2, 3.4, -5.0, 2.75
CHAR, BLACK, STEEL = (.17, .17, .19), (.03, .03, .035), (.42, .43, .45)
W = (.9, .89, .87)

def shell(floor, holes, wall='concrete', tint=(1, 1, 1), backwall=None, floortint=(1, 1, 1)):
    """floor, ceiling, side walls and a back wall with window openings (x0, x1, z0, z1), left to right"""
    quad((L, FRONT, 0), (R - L, 0, 0), (0, BACK - FRONT, 0), floor, floortint, .06)
    quad((L, BACK, H), (R - L, 0, 0), (0, FRONT - BACK, 0), 'white', W, .15)
    quad((L, FRONT, 0), (0, BACK - FRONT, 0), (0, 0, H), wall, tint, .12)
    quad((R, BACK, 0), (0, FRONT - BACK, 0), (0, 0, H), wall, tint, .12)
    def back(x0, x1, z0, z1):
        if x1 - x0 > .01 and z1 - z0 > .01:
            tex, tn = (backwall((x0 + x1) / 2) if backwall else (wall, tint)); quad((x0, BACK, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), tex, tn, .08)
    cuts = sorted({L, R, *[h[0] for h in holes], *[h[1] for h in holes], *([SPLIT] if SPLIT is not None else [])})
    for x0, x1 in zip(cuts, cuts[1:]):
        h = next((h for h in holes if h[0] <= x0 and h[1] >= x1), None)
        if h: back(x0, x1, 0, h[2]); back(x0, x1, h[3], H)
        else: back(x0, x1, 0, H)
SPLIT = None

def front(wall='concrete', tint=(1, 1, 1), plant='strelitzia', cabinet=True):
    """the wall behind the visitor, seen when the camera goes round; light still comes in through it"""
    n = len(parts); y = FRONT
    quad((R, y, 0), (L - R, 0, 0), (0, 0, H), wall, tint, .12)
    box(-1.95, -.95, y, y + .05, 0, 2.15, 'white', BLACK, .3, 'fb'); box(-1.9, -1.0, y + .05, y + .07, .01, 2.1, 'walnut', (.8, .8, .8), .12, 'fb')
    box(-1.12, -1.09, y + .07, y + .12, .95, 1.25, 'white', (.7, .7, .7), .2)
    if cabinet:
        box(.2, 2.0, y, y + .4, .12, .68, 'walnut', (1, 1, 1), .1, 'f')
        for x in (.8, 1.4): box(x - .004, x + .004, y + .4, y + .402, .14, .66, 'white', BLACK, .5)
        box(.67, 1.53, y, y + .03, 1.22, 1.88, 'white', BLACK, .2, 'f'); quad((1.5, y + .032, 1.25), (-.8, 0, 0), (0, 0, .6), 'poster', (1, 1, 1), .1, fit=True)
        lathe(1.75, y + .2, [(.06, .68), (.07, .72), (.03, .8), (.02, .92)], 'white', (.85, .82, .78)); lathe(1.75, y + .2, [(.13, .9), (.1, 1.1), (.01, 1.105)], 'white', (1, .8, .55), glow=1)
        lamp(1.75, y + .36, .95, 9)
    prop(plant, 2.65, y + .55, height=1.5, turn=160, lite=.6); strip(-2.4, 3.0, y + .12, 2.7, 30)
    parts[n]['obj'].visible_diffuse = parts[n]['obj'].visible_shadow = False

def window(x0, x1, z0, z1, bars=(), t=.05, rail=None):
    D = .14     # wall thickness, then black frame
    y = BACK
    quad((x0, y, z0), (0, D, 0), (0, 0, z1 - z0), 'white', BLACK, .2); quad((x1, y + D, z0), (0, -D, 0), (0, 0, z1 - z0), 'white', BLACK, .2)
    quad((x0, y, z0), (x1 - x0, 0, 0), (0, D, 0), 'white', (.5, .5, .5), .1); quad((x0, y + D, z1), (x1 - x0, 0, 0), (0, -D, 0), 'white', BLACK, .2)
    for a, b, c, d in [(x0, x0 + t, z0, z1), (x1 - t, x1, z0, z1), (x0, x1, z0, z0 + t), (x0, x1, z1 - t, z1), *[(b - t / 2, b + t / 2, z0, z1) for b in bars], *([(x0, x1, rail, rail + t)] if rail else [])]:
        box(a, b, y + .04, y + .1, c, d, 'white', BLACK, .5)

def poster(x, z, w=.56, h=.75, y=None):
    y = BACK if y is None else y
    box(x - w / 2 - .03, x + w / 2 + .03, y - .03, y, z - h / 2 - .03, z + h / 2 + .03, 'white', BLACK, .2, 'k')
    quad((x - w / 2, y - .032, z - h / 2), (w, 0, 0), (0, 0, h), 'poster', (1, 1, 1), .1, fit=True)

def rug(x0, x1, y0, y1, tex): box(x0, x1, y0, y1, 0, .012, tex, (1, 1, 1), .06, 'b')

sun = ((-.55, 1, .62), 1.9, 1.7)      # direction to the sun, strength, sky
if ROOM == 'room':
    SPLIT = .35
    shell('pale', [(-2.35, .35, .06, 2.5)], backwall=lambda x: ('concrete', CHAR if x > .3 else (1, 1, 1)))
    window(-2.35, .35, .06, 2.5, (-1.45, -.55))
    rug(-1.7, 1.7, -1.3, 1.9, 'rugwool')
    prop('daybed', -1.0, 2.75, width=1.75); prop('strelitzia', -2.12, 1.75, height=1.35, turn=30)
    prop('desk', 1.55, 2.98, width=1.8); prop('chair', 1.35, 2.2, height=1.05, turn=205); poster(1.45, 1.95)
    lathe(.36, 3.1, [(.14, 0), (.14, .02), (.012, .025), (.012, 1.35)], 'white', BLACK)
    lathe(.36, 3.1, [(.02, 1.33), (.12, 1.34), (.15, 1.42), (.15, 1.62), (.12, 1.7), (.02, 1.71)], 'white', (1, .8, .55), glow=1)
    lamp(.36, 2.92, 1.5, 26); strip(.5, 3.0, 3.3, 2.7, 26); lamp(1.6, 2.6, 1.15, 5)
    front(tint=(1, 1, 1))
elif ROOM == 'kitchen':
    shell('pale', [(-.85, .95, 1.08, 2.15)]); window(-.85, .95, 1.08, 2.15, (.05,))
    def doors(x0, x1, z0, z1, y, n, tex='walnut', tint=(1, 1, 1)):
        w = (x1 - x0) / n
        for i in range(n): box(x0 + i * w + .004, x0 + (i + 1) * w - .004, y, y + .02, z0, z1, tex, tint, .12, 'k')
    box(-1.0, R, 2.82, BACK, .1, .86, 'white', BLACK, .2, 'kb'); doors(-1.0, 3.2, .1, .85, 2.8, 7)
    box(-1.02, R, 2.77, BACK, .87, .91, 'terrazzo', (1, 1, 1), .07, 'k')
    box(1.15, R, 3.05, BACK, 1.5, 2.3, 'walnut', (1, 1, 1), .1, 'k'); doors(1.15, 3.2, 1.5, 2.3, 3.03, 4)
    box(-1.95, -1.06, 2.7, BACK, 0, 1.95, 'white', STEEL, .1, 'k')          # fridge
    doors(-1.95, -1.06, .75, 1.93, 2.68, 2, 'white', STEEL); doors(-1.95, -1.06, .04, .74, 2.68, 1, 'white', STEEL)
    for x in (-1.55, -1.46): box(x, x + .02, 2.63, 2.66, .95, 1.7, 'white', (.75, .75, .77), .3)
    box(-2.6, -1.97, 2.8, BACK, 0, H, 'walnut', (1, 1, 1), .12, 'k'); box(-1.97, -1.04, 2.8, BACK, 1.97, H, 'walnut', (1, 1, 1), .12, 'k')
    box(1.05, 2.75, 1.25, 1.95, .86, .91, 'terrazzo', (1, 1, 1), .07); box(1.1, 2.7, 1.45, 1.9, 0, .86, 'walnut', (1, 1, 1), .1, 'bt')
    prop('stool', 1.45, 1.02, height=.92, turn=195); prop('stool', 2.1, 1.02, height=.92, turn=170)
    prop('espresso', 1.45, 3.08, height=.36, z=.91)
    lathe(1.75, 1.6, [(.05, .915), (.13, .95), (.16, 1.0)], 'white', (.85, .85, .83))
    for dx, dy, dz, c in [(-.06, 0, 0, (.9, .35, .05)), (.05, .05, 0, (.75, .08, .05)), (.04, -.06, 0, (.95, .6, .06)), (0, 0, .06, (.45, .6, .1))]: ball(1.75 + dx, 1.6 + dy, 1.0 + dz, .045, tint=c)
    box(.02, .05, 3.2, 3.23, .91, 1.25, 'white', (.12, .12, .13), .2); box(.02, .05, 3.0, 3.2, 1.22, 1.25, 'white', (.12, .12, .13), .2)
    for x in (1.45, 2.3):
        lathe(x, 1.6, [(.004, 1.98), (.004, H)], 'white', BLACK, n=6)
        lathe(x, 1.6, [(.12, 1.72), (.13, 1.82), (.07, 1.95), (.01, 1.98)], 'white', (1, .7, .4), glow=1); lamp(x, 1.6, 1.68, 16, .06)
    strip(1.2, 3.1, 3.2, 1.48, 16); strip(-2.5, 3.1, 2.6, 2.7, 34)
    front(plant='snake')
elif ROOM == 'bedroom':
    SPLIT = .45
    shell('pale', [(-1.75, .1, .35, 2.4)], backwall=lambda x: ('walnut', (1, 1, 1)) if x > .45 else ('concrete', CHAR if False else (1, 1, 1)))
    window(-1.75, .1, .35, 2.4, (-.82,))
    for x0, x1 in ((-2.15, -1.55), (-.12, .42)):                               # curtains
        V, UV, F = [], [], []; n, m = 60, 24
        for j in range(m + 1):
            for i in range(n + 1): V.append((x0 + (x1 - x0) * i / n, 3.27 + .035 * math.sin(i / n * 2 * math.pi * 7) * (1 + .3 * j / m), .02 + 2.6 * j / m)); UV.append((i / n, j / m))
        for j in range(m):
            for i in range(n): k = j * (n + 1) + i; F.append((k, k + 1, k + n + 2, k + n + 1))
        mesh('curtain', V, F, UV, 'white', (.93, .89, .82), double=True)
    box(-2.3, .5, 3.25, 3.28, 2.63, 2.66, 'white', BLACK, .5)
    rug(-1.5, 2.6, -1.2, 2.2, 'rugjute')
    prop('bed', 1.75, 2.3, width=1.75); prop('nightstand', .62, 3.05, height=1.0); prop('fiddle', -2.1, 2.6, height=1.9, turn=20)
    prop('beanbag', -1.95, 1.0, width=.95, turn=-35); poster(1.75, 1.85)
    lamp(.62, 2.8, .92, 18); lamp(.62, 3.05, 1.12, 8); strip(.5, 3.1, 3.32, 2.7, 34); lamp(-2.2, 1.9, .3, 6)
    front(plant='fiddle')
elif ROOM == 'gym':
    shell('oak', [(-2.2, 2.4, .05, 2.45)]); window(-2.2, 2.4, .05, 2.45, (-.67, .87))
    box(L, L + .03, -1, BACK, 0, H, 'walnut', (1, 1, 1), .12, 'lkb'); box(R - .03, R, -1, BACK, 0, H, 'walnut', (1, 1, 1), .12, 'rkb')
    prop('rower', -1.35, 2.72, width=1.9, turn=-8); prop('dumbbells', 1.65, 2.85, width=1.35); prop('snake', .55, 2.95, height=1.15)
    rug(1.0, 1.62, -.6, 1.2, 'rugwool')
    lathe(-2.15, 1.45, [(.13, 0), (.13, .02), (.14, .1), (.12, .2), (.05, .24)], 'white', BLACK)
    lathe(-2.15, 1.45, [(.06, .24), (.075, .27), (.06, .3)], 'white', BLACK)
    strip(-2.4, 3.0, 3.25, 2.7, 45); lamp(-2.2, 0, 2.4, 14); lamp(2.8, 0, 2.4, 14)
    front(cabinet=False, plant='snake')
    box(.2, 1.7, FRONT + .25, FRONT + .65, .4, .46, 'walnut', (1, 1, 1), .1); box(.25, .31, FRONT + .27, FRONT + .63, 0, .4, 'walnut'); box(1.59, 1.65, FRONT + .27, FRONT + .63, 0, .4, 'walnut')
else:
    BACK = 4.6; L, R, FRONT = -6.6, 7.0, -7.2        # wide enough for the camera to swing around her
    DL, DR = -3.3, 3.8; PL, PR = -3.3, 3.8
    quad((DL, -2.4, 0), (DR - DL, 0, 0), (0, 5.15, 0), 'deck', (1, 1, 1), .075)
    quad((DL, FRONT, 0), (DR - DL, 0, 0), (0, -2.4 - FRONT, 0), 'deck', (1, 1, 1), .16)
    for a, b in ((L, DL), (DR, R)): quad((a, FRONT, 0), (b - a, 0, 0), (0, 2.75 - FRONT, 0), 'concrete', (1, .98, .95), .13)
    PX0, PX1, PY0, PY1 = -1.75, .25, 2.85, 4.1                                # plunge pool with a stone rim
    for a in ((L, PX0, 2.75, BACK), (PX1, R, 2.75, BACK), (PX0, PX1, 2.75, PY0), (PX0, PX1, PY1, BACK)): quad((a[0], a[2], 0), (a[1] - a[0], 0, 0), (0, a[3] - a[2], 0), 'concrete', (1, .98, .95), .1)
    quad((PX0, PY0, -.08), (PX1 - PX0, 0, 0), (0, PY1 - PY0, 0), 'pale', (.2, .72, .82), .08)
    quad((PX0, PY1, -.08), (PX1 - PX0, 0, 0), (0, 0, .08), 'concrete'); quad((PX0, PY0, -.08), (0, PY1 - PY0, 0), (0, 0, .08), 'concrete'); quad((PX1, PY1, -.08), (0, PY0 - PY1, 0), (0, 0, .08), 'concrete')
    box(L, R, BACK, BACK + .2, 0, .75, 'concrete', (1, 1, 1), .1, 'kb')
    box(L - .2, L, FRONT, BACK + .2, 0, .75, 'concrete', (1, 1, 1), .16, 'b'); box(R, R + .2, FRONT, BACK + .2, 0, .75, 'concrete', (1, 1, 1), .16, 'b')
    for x0, x1, y0, y1 in ((-6.3, -5.7, -1.6, 2.6), (6.1, 6.7, -1.6, 2.6)):      # planters along the sides
        box(x0, x1, y0, y1, 0, .42, 'walnut', (1, .85, .7), .14, 'bt'); quad((x0 + .03, y0 + .03, .38), (x1 - x0 - .06, 0, 0), (0, y1 - y0 - .06, 0), 'white', (.1, .07, .05), .2)
        for k, (n, h) in enumerate((('strelitzia', 1.25), ('snake', .95), ('strelitzia', 1.05), ('snake', 1.05))): prop(n, (x0 + x1) / 2, y0 + .5 + k * 1.07, height=h, turn=70 * k, z=.12, lite=.35)
    prop('lemon', -2.25, 2.3, height=1.7); prop('eggchair', .95, 3.0, height=1.95, turn=20); prop('sofa', 2.55, 1.35, width=2.1, turn=75)
    prop('strelitzia', 1.95, 3.9, height=1.5); prop('snake', -2.35, 4.1, height=1.1); prop('strelitzia', -4.6, 4.0, height=1.6, turn=40, lite=.5); prop('strelitzia', 5.0, 4.0, height=1.45, turn=110, lite=.5); prop('beanbag', -4.4, 1.2, width=.95, turn=-60, lite=.6); prop('strelitzia', .55, 4.25, height=1.0, turn=80)
    for x, y in ((PL, BACK - .05), (PR, BACK - .05), (L + .15, .4), (R - .15, .4)): box(x - .05, x + .05, y - .05, y + .05, 0, 2.95, 'walnut', (1, .8, .6), .2)
    for (x0, y0, z0), (x1, y1, z1), n in [((PL, BACK - .05, 2.9), (PR, BACK - .05, 2.9), 14), ((PL, BACK - .05, 2.9), (L + .15, .4, 2.9), 11), ((PR, BACK - .05, 2.9), (R - .15, .4, 2.9), 11)]:
        pts = [(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t - 1.6 * t * (1 - t)) for t in np.linspace(0, 1, 40)]
        for a, b in zip(pts, pts[1:]): quad(a, Vector(b) - Vector(a), (0, 0, .012), 'white', BLACK, 9, double=True)
        for t in (np.arange(n) + .5) / n:
            p = (x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t - 1.6 * t * (1 - t) - .06); ball(*p, .032, tint=(1, .78, .45), glow=1, n=8); lamp(*p, 3.2, .04)
    n = len(parts); y = FRONT                                                   # the house, behind the visitor
    quad((R, y, 0), (L - R, 0, 0), (0, 0, 3.1), 'concrete', (1, 1, 1), .16); quad((2.6, y + .02, .05), (-5.2, 0, 0), (0, 0, 2.4), 'white', (.42, .33, .25), .2, glow=.22)
    for x in (-2.6, -.87, .87, 2.6): box(x - .04, x + .04, y + .02, y + .1, 0, 2.5, 'white', BLACK, .4)
    box(-2.64, 2.64, y + .02, y + .1, 2.42, 2.5, 'white', BLACK, .4); box(-3.2, 3.2, y, y + 1.1, 2.75, 2.87, 'walnut', (1, .85, .7), .16)
    prop('strelitzia', -3.4, y + .6, height=1.6, lite=.5); prop('lemon', 3.5, y + .7, height=1.6, lite=.3); strip(-2.6, 2.6, y + .6, 2.7, 60)
    for p in parts[n:n + 2]: p['obj'].visible_diffuse = p['obj'].visible_shadow = False
    sun = ((-.6, -.55, .9), 2.0, 1.0)

# ---- light
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; sky = w.node_tree.nodes['Background']; sky.inputs[0].default_value = (1, 1, 1, 1)
sd = bpy.data.lights.new('sun', 'SUN'); sd.angle = math.radians(4); so = bpy.data.objects.new('sun', sd); so.rotation_euler = Vector(sun[0]).to_track_quat('Z', 'Y').to_euler(); C.objects.link(so)
S.render.engine = 'CYCLES'; S.cycles.samples = SAMPLES; S.cycles.max_bounces = 5; S.cycles.device = 'CPU'
S.cycles.sample_clamp_indirect = 1.5; S.render.bake.target = 'VERTEX_COLORS'; S.render.bake.use_pass_color = False
for o in bpy.data.objects: o.select_set(False)
for p in parts:
    a = p['obj'].data.color_attributes.new('light', 'FLOAT_COLOR', 'POINT'); p['obj'].data.color_attributes.active_color = a; p['obj'].select_set(True)
bpy.context.view_layer.objects.active = parts[0]['obj']
def bake():
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, target='VERTEX_COLORS'); out = []
    for p in parts:
        a = p['obj'].data.color_attributes['light']; v = np.empty(len(a.data) * 4, 'f4'); a.data.foreach_get('color', v); out.append(v.reshape(-1, 4)[:, :3].mean(1))
    for k, p in enumerate(parts):       # even out what noise is left, along the edges of the mesh
        me = p['obj'].data; e = np.empty(len(me.edges) * 2, 'i4'); me.edges.foreach_get('vertices', e); e = e.reshape(-1, 2); v = out[k]; n = len(v)
        deg = np.bincount(e.ravel(), minlength=n)
        for _ in range(1 if p['tex'].startswith('tex-') else 3):
            v = .45 * v + .55 * np.where(deg > 0, (np.bincount(e[:, 0], v[e[:, 1]], n) + np.bincount(e[:, 1], v[e[:, 0]], n)) / np.maximum(deg, 1), v)
        out[k] = v
    return out
sky.inputs[1].default_value = sun[2]; sd.energy = sun[1]
for o in LAMPS: o.hide_render = True
day = bake()
sky.inputs[1].default_value = 0; so.hide_render = True
for o in LAMPS: o.hide_render = False
night = bake()

DAY, NIGHT = (.6, 9) if ROOM == 'backyard' else (1, 1) if ROOM == 'gym' else (1.35, 1)
day, night = [d * DAY for d in day], [g * NIGHT for g in night]

if ROOM != 'backyard':      # the open front lets in too much light near the door: soften it there
    for k, p in enumerate(parts):
        me = p['obj'].data; P = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', P); w = np.clip((-P[1::3] - .2) / 2, 0, 1)
        day[k] = day[k] * (1 - w) + .5 * np.tanh(day[k] / .62) * w

# ---- write: one primitive per texture + tint, no normals (the page shows the baked light)
SPAN = 8 if ROOM == 'backyard' else 6
groups = {}
for p, d, g in zip(parts, day, night):
    me = p['obj'].data; me.calc_loop_triangles(); nl = len(me.loops)
    vi = np.empty(nl, 'i4'); me.loops.foreach_get('vertex_index', vi); uv = np.empty(nl * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uv)
    P = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    tri = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('loops', tri)
    glow = np.full(len(P), float(p['glow']))
    if p['tex'] == 'tex-nightstand': z = P[:, 2] / P[:, 2].max(); glow[z > .8] = .8
    row = np.column_stack([vi, np.round(uv.reshape(-1, 2) * 8192)]).astype('i8'); u, first, inv = np.unique(row, axis=0, return_index=True, return_inverse=True)
    v = vi[first]; col = np.column_stack([d[v], g[v], glow[v]])
    G = groups.setdefault((p['tex'], tuple(p['tint']), p['double']), dict(P=[], U=[], C=[], I=[], n=0))
    t = uv.reshape(-1, 2)[first]; G['P'].append(np.column_stack([P[v, 0], P[v, 2], -P[v, 1]])); G['U'].append(np.column_stack([t[:, 0], 1 - t[:, 1]]))
    G['C'].append(col); G['I'].append(inv.ravel()[tri] + G['n']); G['n'] += len(v)
B = bytearray(); doc = dict(asset=dict(version='2.0'), extensionsUsed=['KHR_mesh_quantization'], extensionsRequired=['KHR_mesh_quantization'], scene=0, scenes=[dict(nodes=[0])],
    nodes=[dict(mesh=0, name=ROOM, scale=[SPAN] * 3)], meshes=[dict(primitives=[])], materials=[], textures=[], images=[], samplers=[dict(wrapS=10497, wrapT=10497, magFilter=9729, minFilter=9987)], accessors=[], bufferViews=[])
def view(b, target=None, stride=None):
    while len(B) % 4: B.append(0)
    v = dict(buffer=0, byteOffset=len(B), byteLength=len(b)); B.extend(b)
    if target: v['target'] = target
    if stride: v['byteStride'] = stride
    doc['bufferViews'].append(v); return len(doc['bufferViews']) - 1
def acc(a, ct, ty, target, norm=False, stride=None, mm=False):
    d = dict(bufferView=view(a.tobytes(), target, stride), componentType=ct, count=a.size if ty == 'SCALAR' else len(a), type=ty)
    if norm: d['normalized'] = True
    if mm: d['min'] = a[:, :3].min(0).tolist(); d['max'] = a[:, :3].max(0).tolist()
    doc['accessors'].append(d); return len(doc['accessors']) - 1
images = {}
for (tex, tint, double), G in groups.items():
    if tex not in images:
        f = f'img/{tex}.jpg'; im = Image.open(f).convert('RGB'); s = 8 if tex == 'white' else 1024 if tex.startswith('tex-') else 768
        if tex == 'poster': im = im.resize((480, 640), Image.LANCZOS)
        else: im = im.resize((s, s), Image.LANCZOS)
        b = io.BytesIO(); im.save(b, 'JPEG', quality=84); doc['images'].append(dict(bufferView=view(b.getvalue()), mimeType='image/jpeg')); doc['textures'].append(dict(source=len(doc['images']) - 1, sampler=0)); images[tex] = len(doc['textures']) - 1
    doc['materials'].append(dict(name=tex, doubleSided=double, pbrMetallicRoughness=dict(baseColorTexture=dict(index=images[tex]), baseColorFactor=[*map(float, tint), 1], metallicFactor=0)))
    P = np.concatenate(G['P']); assert abs(P).max() < SPAN
    P = np.column_stack([np.round(P / SPAN * 32767), np.zeros(len(P))]).astype('<i2'); I = np.concatenate(G['I']); c = np.concatenate(G['C'])
    c[:, :2] = np.sqrt(np.clip(c[:, :2], 0, 4) / 4); c = np.column_stack([np.round(np.clip(c, 0, 1) * 255), np.full(len(c), 255)]).astype('u1')
    I = I.astype('<u2') if G['n'] < 65536 else I.astype('<u4')
    doc['meshes'][0]['primitives'].append(dict(attributes=dict(POSITION=acc(P, 5122, 'VEC3', 34962, True, 8, True), TEXCOORD_0=acc(np.concatenate(G['U']).astype('<f4'), 5126, 'VEC2', 34962), COLOR_0=acc(c, 5121, 'VEC4', 34962, True)),
        indices=acc(I, 5123 if I.dtype == np.dtype('<u2') else 5125, 'SCALAR', 34963), material=len(doc['materials']) - 1))
while len(B) % 4: B.append(0)
doc['buffers'] = [dict(byteLength=len(B))]; j = json.dumps(doc, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
open(f'out/{ROOM}.glb', 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(j) + len(B)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(B), 0x4E4942) + B)
print('OUT', ROOM, os.path.getsize(f'out/{ROOM}.glb'), 'verts', sum(G['n'] for G in groups.values()), 'draws', len(groups), 'day', [round(float(x), 2) for x in np.percentile(np.concatenate(day), [5, 50, 95])], 'lamp', [round(float(x), 2) for x in np.percentile(np.concatenate(night), [5, 50, 95])])
