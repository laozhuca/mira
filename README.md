# Mira 3D Studio

[Studio](index.html) · [Offline HTML](mira-3d-studio.html) · [Rigged GLB](Mira-3D.glb)

Mira has six fitted expressions and four fitted speech poses. Try **Grin** and **Laugh** to compare the cheeks, lips and jaw. Select **Neutral** to rest the face. **Intensity** blends any preset, and **Fine-tune** lets you mix individual controls. **Teeth** isolates the two dental arches.

The built-in lines use timed phonemes. Locally selected audio stays in the browser. Its mouth shapes are estimated from sound energy and frequency. Playing a voice gives speech control of the mouth while preserving the expression around the eyes.

## Rig

| Expression controls | Speech controls |
|---|---|
| Smile, Grin, Wink, Laugh, Surprise, Pout | Ah, Ee, Oh, F V |

The ten fitted poses each have a named morph and a matching animation clip in the GLB. The first animation is a combined performance. The next ten animate individual poses from rest to full strength and back. Play an individual clip to apply the jaw rotation with the shape. For programmatic use, apply the same weights to all matching morphs, including the mouth lining and tongue.

The jaw is a local X rotation on Mandible. The upper teeth follow Head. [Mira-Visemes.json](Mira-Visemes.json) gives angles in degrees and weights from 0 to 1. The studio's [presets](poses.json) and voice samples store Jaw Open as a fraction of the 12° range. Lip Part is 1 minus Lips Meet. The fitted poses include their lip movement.

## Expression detail

The upper and lower eyelids have separate contours. The laugh also raises the cheeks, widens the nostrils and opens the jaw by 6.2°. The dental arches use broader incisors and a curved row of premolars and molars. Each row has 14 individually modeled crowns and stays rigid during playback. The `crownRanges` list in each dental mesh’s glTF extras gives the vertex ranges for the gums and individual crowns. Use **Teeth** to inspect the arches, or compare **Grin** and **Laugh** at full intensity.

The studio and companion Blender file fade in shading along the cheek folds, eyelids and lips. The GLB stores these optional layers on the head mesh under `extras.poseTint`. Each pose maps to two buffer view indices. The first contains little-endian unsigned 32-bit vertex indices. The second contains signed 8-bit RGB offsets for those vertices. Divide by 255, multiply by the pose weight and add to a unit RGB multiplier on the base vertex color in display space. Standard glTF viewers play the geometry and jaw clips without this shading.

## Development

Run `python3 -m http.server 3000` in this directory and open http://localhost:3000/. The static site uses relative links and WebGL 2 with a software fallback.

Run `python3 tools/build_offline.py` after changing the studio or its assets. Save the resulting `mira-3d-studio.html` to use the studio offline.
