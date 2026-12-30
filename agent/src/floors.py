"""Where a visitor in VR can walk: one bit per 10 cm of floor, from the room models. Usage: floors.py > src/floors.json"""
import json, struct, sys, os
import numpy as np
from scipy.ndimage import binary_dilation, label
HERE = os.path.dirname(os.path.abspath(__file__)); STEP, X0, Z0, NX, NZ = .1, -7.5, -5, 150, 140
BODY = .24                      # how close a visitor's middle gets to walls and furniture
TYPES = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
def load(path):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; g = json.loads(b[20:20 + n]); data = b[28 + n:]
    def read(i, width):
        a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; t = np.dtype(TYPES[a['componentType']]); s = v.get('byteStride') or t.itemsize * width
        raw = np.frombuffer(data, 'u1', offset=v.get('byteOffset', 0) + a.get('byteOffset', 0), count=s * (a['count'] - 1) + t.itemsize * width)
        out = np.lib.stride_tricks.as_strided(raw, (a['count'], t.itemsize * width), (s, 1)).copy().view(t).astype('f8')
        return out / np.iinfo(t).max if a.get('normalized') else out
    for node in g['nodes']:
        if 'mesh' not in node: continue
        assert 'rotation' not in node and 'matrix' not in node and 'children' not in node
        for p in g['meshes'][node['mesh']]['primitives']:
            v = read(p['attributes']['POSITION'], 3) * node.get('scale', [1, 1, 1]) + node.get('translation', [0, 0, 0])
            yield v[read(p['indices'], 1).astype(int).reshape(-1, 3)]
def points(t):                  # points no more than 4 cm apart over every triangle
    side = np.linalg.norm(t - np.roll(t, 1, 1), axis=2).max(1); n = np.minimum(np.ceil(side / .04), 250).astype(int)
    for k in np.unique(n):
        a, b = np.meshgrid(np.arange(k + 1), np.arange(k + 1)); m = a + b <= k; a, b = a[m] / k, b[m] / k
        s = t[n == k]
        for part in np.array_split(s, max(1, len(s) * len(a) // 2000000)):
            yield (part[:, None, 0] * (1 - a - b)[None, :, None] + part[:, None, 1] * a[None, :, None] + part[:, None, 2] * b[None, :, None]).reshape(-1, 3)
out = {}
for room in ('room', 'kitchen', 'bedroom', 'gym', 'backyard'):
    solid, ground = np.zeros((NZ, NX), bool), np.zeros((NZ, NX), bool)
    for t in load(f'{HERE}/../rooms/{room}.glb'):
        for p in points(t):
            i = np.floor((p[:, 0] - X0) / STEP).astype(int); j = np.floor((p[:, 2] - Z0) / STEP).astype(int)
            ok = (i >= 0) & (i < NX) & (j >= 0) & (j < NZ); y = p[:, 1]
            s = ok & (y > .1) & (y < 1.85); solid[j[s], i[s]] = 1; f = ok & (abs(y) < .04); ground[j[f], i[f]] = 1
    r = int(BODY / STEP) + 1; a, b = np.mgrid[-r:r + 1, -r:r + 1]
    free = ~binary_dilation(solid | ~ground, a * a + b * b <= (BODY / STEP) ** 2, border_value=1)
    parts, _ = label(free); free = parts == parts[int(-Z0 / STEP), int(-X0 / STEP)]
    out[room] = [''.join('%x' % int(''.join('1' if c else '0' for c in row[k:k + 4]).ljust(4, '0'), 2) for k in range(0, NX, 4)) for row in free]
    print(room, '%.1f m2' % (free.sum() * STEP ** 2), file=sys.stderr)
    if '-v' in sys.argv:
        for j in range(0, NZ, 2): print(''.join('M' if (i, j) == (74, 50) else '.' if free[j, i] else '#' if solid[j, i] else ' ' for i in range(0, NX, 2)).rstrip(), file=sys.stderr)
json.dump({'step': STEP, 'x': X0, 'z': Z0, 'rows': out}, sys.stdout, separators=(',', ':'))
