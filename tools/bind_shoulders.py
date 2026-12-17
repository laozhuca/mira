"""Check or repair the skin binding of Mira's Joi mesh in an exported GLB.

The lower hair is a separate mesh. For earlier exports, trace triangles
from the base of the bust below the jaw, including across UV seams.
Only the skin weights and the sparse Hair Sway displacements are writable.
"""
import argparse
import json
from pathlib import Path
import struct

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree


def lower_regions(points, triangles, separate):
    # Work in glTF metres. The plane cuts the hair free of the scalp.
    height = points[:, 1]
    below = height < 0.3295
    faces = triangles[below[triangles].any(axis=1)]
    seams = cKDTree(points).query_pairs(1e-6, output_type="ndarray")
    edges = np.vstack((faces[:, [0, 1]], faces[:, [1, 2]], faces[:, [2, 0]], seams))
    edges = edges[below[edges].all(axis=1)]
    graph = coo_matrix((np.ones(len(edges)), edges.T), shape=(len(points),) * 2)
    _, labels = connected_components(graph, directed=False)
    trunk = labels == labels[height.argmin()]
    hair = below & ~trunk
    # On this bust the lowest hair tip is at 253 mm. The highest part
    # of the shirt collar is at 244 mm. Guard against a different mesh.
    if height[trunk].max() < 0.32 or (not separate and (not hair.any() or height[hair].min() < 0.25)):
        raise ValueError("Unexpected hair or torso boundaries on Joi")
    return trunk, hair


def smooth(a, b, value):
    t = np.clip((value - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def bind(points, faces, weights, sway_indices, sway, separate):
    trunk, hair = lower_regions(points, faces, separate)
    height, depth = points[:, 1], points[:, 2]
    # Let the back of the neck bend higher than the underside of the jaw.
    # At the collar the full transform belongs to Chest, even at the sides.
    collar = 0.2475
    top = 0.32 - 0.021 * smooth(-0.025, 0.045, depth)
    neck = trunk & (height < top)
    chest = 1 - smooth(collar, 0.29, height[neck])
    jaw = weights[neck, 3]
    head = np.maximum(smooth(collar, top[neck], height[neck]), jaw)
    chest = np.minimum(chest, 1 - head)
    weights[neck] = np.column_stack((chest, 1 - head - chest, head - jaw, jaw))

    # Return any neck and chest influence on the lower locks to Head.
    # Preserve the existing jaw contribution at the face boundary.
    tips = hair & (weights[:, :2].sum(axis=1) > 0)
    weights[tips, :2] = 0
    weights[tips, 2] = 1 - weights[tips, 3]
    sway[trunk[sway_indices]] = 0

    fixed = height <= collar
    if not (weights[fixed] == [1, 0, 0, 0]).all() or sway[trunk[sway_indices]].any():
        raise ValueError("Shoulder vertices still respond to head or hair")
    if weights.min() < 0 or not np.allclose(weights.sum(axis=1), 1, atol=1e-6, rtol=0):
        raise ValueError("Invalid skin weights")
    if not separate and (weights[hair, :2].any() or not sway[hair[sway_indices]].any()):
        raise ValueError("Broken hair binding")


def process(data):
    size = struct.unpack_from("<I", data, 12)[0]
    doc = json.loads(data[20:20 + size])
    mesh = next(m for m in doc["meshes"] if m["name"] == "Joi")
    prim, = mesh["primitives"]
    attrs = prim["attributes"]
    joints = [doc["nodes"][idx]["name"] for idx in doc["skins"][0]["joints"]]
    if joints != ["Chest", "Neck", "Head", "Mandible"]:
        raise ValueError("Unexpected skeleton")

    def view(ref, fmt, cols):
        buf = doc["bufferViews"][ref["bufferView"]]
        if "byteStride" in buf or ref.get("byteOffset", 0):
            raise ValueError("Expected tightly packed Mira buffers")
        start = 28 + size + buf.get("byteOffset", 0)
        raw = memoryview(data)[start:start + buf["byteLength"]]
        return np.frombuffer(raw, dtype=fmt).reshape(-1, cols)

    def attr(name, fmt, cols):
        return view(doc["accessors"][attrs[name]], fmt, cols)

    if not (attr("JOINTS_0", "u1", 4) == np.arange(4)).all():
        raise ValueError("Unexpected joint order")
    target = prim["targets"][mesh["extras"]["targetNames"].index("Hair Sway")]
    sparse = doc["accessors"][target["POSITION"]]["sparse"]
    hair = next((m for m in doc["meshes"] if m["name"] == "Hair"), None)
    if hair is not None:
        locks, = hair["primitives"]
        slots = locks["attributes"]
        ids = view(doc["accessors"][slots["JOINTS_0"]], "u1", 4)
        weights = view(doc["accessors"][slots["WEIGHTS_0"]], "<f4", 4)
        if not (ids == np.arange(4)).all() or not (weights == [0, 0, 1, 0]).all():
            raise ValueError("Hair must follow Head only")
        names = hair["extras"]["targetNames"]
        if set(names) != {"Hair Sway", "Hair Back", "Hair Left", "Hair Right"}:
            raise ValueError("Unexpected hair controls")
        for name, target in zip(names, locks["targets"]):
            values = doc["accessors"][target["POSITION"]]["sparse"]["values"]
            if not view(values, "<f4", 3).any():
                raise ValueError(f"Empty corrective for {name}")
    bind(attr("POSITION", "<f4", 3), view(doc["accessors"][prim["indices"]], "<u4", 3),
         attr("WEIGHTS_0", "<f4", 4), view(sparse["indices"], "<u4", 1).ravel(),
         view(sparse["values"], "<f4", 3), hair is not None)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path)
    parser.add_argument("--output", type=Path, help="Write corrected GLB. Default is check only.")
    args = parser.parse_args()
    original = args.model.read_bytes()
    result = bytearray(original)
    process(result)
    if args.output:
        args.output.write_bytes(result)
    elif result != original:
        parser.error("Binding needs repair. Supply --output to save a corrected copy.")
    print("Shoulder and hair binding OK")
