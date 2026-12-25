# Mira 3D Studio

[Studio](index.html) · [Offline HTML](mira-3d-studio.html) · [Rigged GLB](Mira-3D.glb) · [Walk Studio](https://laozhuca.github.io/mira/walk/) · [Talk Studio](https://laozhuca.github.io/mira/talk/)

Mira has six fitted expressions and four fitted speech poses. Try **Grin** and **Laugh** to compare the cheeks, lips and jaw. Select **Neutral** to rest the face. **Intensity** blends any preset, and **Fine-tune** lets you mix individual controls. **Teeth** isolates the two dental arches.

### Grin close-up

Open [Grin from the front](mira-3d-studio.html?pose=Grin), [from the left](mira-3d-studio.html?pose=Grin&angle=-45) or [from the right](mira-3d-studio.html?pose=Grin&angle=45). Reduce **Intensity** to watch the upper lip settle over the teeth. The lower lip rolls inward as the corners lift. The two inner cheek surfaces shade the back of the smile. Grin keeps its 2.2° jaw opening and shares the same teeth with Laugh.

### Smile close-up

Compare the [front](index.html?pose=Smile), [left cheek](index.html?pose=Smile&angle=45) and [right cheek](index.html?pose=Smile&angle=-45) at 175% zoom. The links show the full Smile pose with idle movement turned off. Drag the model to change the angle or use Intensity to watch the cheeks lift and the folds form.

The Smile pose uses the cheek depth and the two distinct creases from the 3D smile reference. The surface around each fold has extra vertices so the crease stays attached to the cheek during blending. The same cheek fit is used in the animated smile.

### Neutral to Smile

[Play the smile](index.html?smile=1) or choose **Play smile** below the model. Drag the timeline to pause. With the timeline focused, use the left and right arrow keys to step by one frame. You can orbit the head, zoom in or switch the lighting while paused. Close the timeline to restore your previous pose. The **Smile** tile remains available as a static expression.

| Frame at 24 fps | Movement |
|---|---|
| [17](index.html?smile=1&frame=17) | Partial blink during the chin lift |
| [42](index.html?smile=1&frame=42) | Head tilt and downward gaze |
| [54](index.html?smile=1&frame=54) | Both eyes shut as the lips meet |
| [64](index.html?smile=1&frame=64) | Lids start to open at slightly different rates |
| [80](index.html?smile=1&frame=80) | Widest smile as the head returns |
| [120](index.html?smile=1&frame=120) | Softer held expression |

The twelfth GLB animation, **Neutral to Smile**, runs for 121 frames at 24 fps. It holds the final pose for one frame. The head rotation and translation are estimates from a single frontal view. **Smile Mouth** controls the corners and cheeks, **Smile Eyes** controls the lids and gaze, **Soft Part** opens the resting lips slightly and **Lip Lift** raises them as the chin comes up. Independent blink, brow, squint and gaze keys complete the movement. Idle and speech animation are suspended during the take. The source video is separate from the studio.

### Eye close-ups

Open a link below to inspect a pose at 225% with idle motion off. In **Fine-tune**, use **Blink L** or **Blink R** to close either eye, or move the **Gaze** sliders. Left and right are Mira's own sides. Under **Lip sync**, use **Eye motion** to adjust how strongly the eyes follow speech. It starts at **25%**. Set it to 0% for steady eyes or 100% for the full fitted movement. It works during playback and on the four speech poses. A full-strength expression such as Laugh takes priority over speech around the eyes. **Idle motion** independently adds blinks and gaze shifts.

[Smile](mira-3d-studio.html?eyes=Smile) · [Grin](mira-3d-studio.html?eyes=Grin) · [Laugh](mira-3d-studio.html?eyes=Laugh) · [Wink](mira-3d-studio.html?eyes=Wink) · [Surprise](mira-3d-studio.html?eyes=Surprise) · [Pout](mira-3d-studio.html?eyes=Pout)

[Ah](mira-3d-studio.html?eyes=Ah) · [Oh](mira-3d-studio.html?eyes=Oh) · [Ee](mira-3d-studio.html?eyes=Ee) · [F/V](mira-3d-studio.html?eyes=FV)

### Mouth and jaw

Compare [Grin](mira-3d-studio.html?pose=Grin), [Laugh](mira-3d-studio.html?pose=Laugh) and [Ee](mira-3d-studio.html?pose=Ee) from the front at 175% zoom. Choose **Teeth** to see both arches follow the 3.85° clockwise tilt of Mira’s face. Adjust **Jaw Open** in **Fine-tune** to check the hinge.

Open [Grin in profile](mira-3d-studio.html?profile=Grin) or [Laugh in profile](mira-3d-studio.html?profile=Laugh) to inspect the lips and teeth at 150% zoom with idle motion off. Switch poses to keep the same camera angle. Use the center control to return to the front.

Inspect [Ah](mira-3d-studio.html?voice=Ah), [Oh](mira-3d-studio.html?voice=Oh), [Ee](mira-3d-studio.html?voice=Ee) or [F/V](mira-3d-studio.html?voice=FV) up close. To compare lip projection, start in [profile](mira-3d-studio.html?profile=Ah) and switch between the four visemes. Ah opens the jaw by 7.5°. Oh rounds the lips and keeps the teeth covered. Ee exposes both rows. F/V tucks the lower lip against the upper front teeth.

The built-in lines use timed phonemes. Locally selected audio stays in the browser. Its mouth shapes are estimated from sound energy and frequency. Playing a voice gives speech control of the mouth while preserving the expression around the eyes.

## Hair and neck

Inspect the tilt at frame 61 from the [front](index.html?smile=1&frame=61&angle=0), [side](index.html?smile=1&frame=61&angle=-69) and [back](index.html?smile=1&frame=61&angle=180). Drag the timeline to check the space between the bob and neck.

The hanging locks are a separate **Hair** mesh bound only to **Head**. They share the Hair Sway control with the upper hair on **Joi**. The lower locks have three additional shape keys, Hair Back, Hair Left and Hair Right. These follow head pitch and roll to clear the nape. Both GLB takes include the corrective weights. The studio also applies them during idle motion and speech. The Blender project drives these keys from the local Head rotation.

## Shoulder binding

The shirt, collar and shoulders follow **Chest**. The neck blends into **Head**, and the lower hair moves independently of the torso. Compare [rest](index.html?smile=1&frame=0) with [the head tilt](index.html?smile=1&frame=44) while scrubbing the smile. To isolate the hair, close the timeline, turn off Idle motion and move **Hair Sway** in **Fine-tune**.

## Rig

| Expression controls | Speech controls |
|---|---|
| Smile, Grin, Wink, Laugh, Surprise, Pout | Ah, Ee, Oh, F V |

The ten fitted poses each have a named morph and a matching animation clip in the GLB. The first animation is a combined performance. The next ten animate individual poses from rest to full strength and back. Play an individual clip to apply the jaw rotation with the shape. For programmatic use, apply the same weights to all matching morphs, including the eyes, catchlights, lashes, mouth lining and tongue.

The upper teeth follow Head. The lower teeth follow Mandible. For custom playback, rotate Mandible by the jaw angle around the unit vector in its `extras.hingeAxis` field, expressed in head-local glTF coordinates. The same axis is in `Mira-Visemes.json`. The built-in clips already include this rotation. [Mira-Visemes.json](Mira-Visemes.json) gives angles in degrees and weights from 0 to 1. The studio's [presets](poses.json) and voice samples store Jaw Open as a fraction of the 12° range. Lip Part is 1 minus Lips Meet. The fitted poses include their lip movement.

## Expression detail

Smile, Grin, Laugh, Wink, Surprise and Pout each use 11 landmarks per eyelid. Ah, Oh, Ee and F/V use 25% of the fitted eye motion, including the lids, brows, irises, highlights and lashes. The GLB and Blender file include that default directly in the morphs. The studio reads the baked strength and height cutoff from the head mesh in `extras.speechEyes`. It averages nearby voice samples for the eyes while using the original timing for the mouth. The slider changes only the live preview. The studio and Blender rig fade the lid displacement during a blink so the blink can fully close over a pose. When using the raw GLB in another engine, implement the same blend for simultaneous blinks and expressions. See `influence` in [rig.js](rig.js).

The head's optional `extras.lidColor` stores vertex indices and unpremultiplied sRGB RGBA bytes for the skin revealed by Wink and Blink. These use the same buffer view convention as the tint layers below.

The laugh also raises the cheeks, widens the nostrils and opens the jaw by 6.2°. The dental arches are fitted once at rest and remain rigid during playback.

The studio and companion Blender file fade in shading along the cheek folds, eyelids and lips, with speech-dependent shadows on the teeth and tongue. The GLB stores these optional layers on the corresponding meshes under `extras.poseTint`. Each pose maps to two buffer view indices. The first contains little-endian unsigned 32-bit vertex indices. The second contains signed 8-bit RGB offsets for those vertices. Divide by 255, multiply by the pose weight and add to a unit RGB multiplier on the base vertex color in display space. Standard glTF viewers play the geometry and jaw clips without this shading.

The Grin lip colour layer on Joi uses `extras.poseColor`. Each entry references a buffer view of little-endian unsigned 32-bit vertex indices and a second view of RGBA bytes. Blend the RGB over the painted skin before lighting, using alpha times the local morph weight. The studio fades this layer with the lip shape during speech. The companion Blender file drives it from the same control.

## Development

Run `python3 -m http.server 3000` in this directory and open http://localhost:3000/. The static site uses relative links and WebGL 2 with a software fallback.

Run `python3 tools/build_offline.py` after changing the studio or its assets. Save the resulting `mira-3d-studio.html` to use the studio offline.

To check a newly exported model with the current Joi mesh, run `python3 tools/bind_shoulders.py Mira-3D.glb` with NumPy and SciPy installed. Add `--output corrected.glb` to save a repaired copy. This tool checks the separate Hair mesh and its four shape keys. It traces the torso below the jaw, blends neck weights and removes torso displacement from Hair Sway. It also accepts earlier exports that contain both surfaces on Joi. It expects the current skeleton, scale and buffer layout. The browser and offline builder do not use these libraries.
