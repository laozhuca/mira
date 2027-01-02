# Mira in Sage Étoile

[Open the agent](https://laozhuca.github.io/mira/agent/)

The interface, speech timing and background gallery are adapted from [Joi2](https://github.com/laozhuca/joi2/tree/fd69e831263cfece04fbbe59770adca3ff1b299c). The page uses the same Cloud Run service, including its Joi system prompt, Fish speech and account store. Self-introductions are adapted for Mira. Signed-out storage is separate. Signing in shares history and deletion with Joi. Firebase public configuration loads from the sibling /joi2/ site.

Mira follows the Sage walk with the studio stop and four rotating speech phrases. Live speech drives the face and jaw. No voice or language model runs in the browser: when the server can't be reached, the page (and a sign in VR) says so and keeps trying.

Serve this folder as static files over HTTPS. The production API accepts the laozhuca.github.io origin. To rebuild the renderer install three@0.174.0 and esbuild, then run `PATH=node_modules/.bin:$PATH sh src/build.sh`. The supplied rig.bin is ready to use. To repack the original fitted model with NumPy and Pillow installed, run `python src/pack.py /path/to/Mira-Sage-Fitted.glb`.

## Rooms

`rooms/*.glb` are the room, kitchen, bedroom, gym and backyard, built at Mira's scale; only the current one is in memory. `src/store.js` keeps Mira herself, her dances and yoga, the rooms and the outfits on disk (Cache Storage), so a later visit loads them from there; raise a file's `?v=` where it is named in `src/` when it changes. A dance is in memory only while she does it. `src/lean.js` looks after the pictures: once the graphics card has one, the page closes its own unpacked copy and keeps just the small file, which is unpacked again when the card needs it (another outfit, a lost graphics context, or a return to the page after a minute or more in the background, when everything on the card is let go). The furniture was made with Meshy from Gemini pictures, and Gemini painted the materials and the views outside (`rooms/view-*.jpg`). The backyard's view (`view-patio-*`) is one full turn, joined from three pictures by `src/views.py`: flat LA to the left, downtown behind Mira, Mount San Antonio to the right. The gym looks at a forest slope, the other rooms at the city. `src/rooms.py` places everything, bakes daylight and lamplight into the vertex colours with Blender (bpy) and writes the models; it reads the Gemini pictures from `img/` and the Meshy models from `mesh/`, which are not kept here. `src/rooms.js` mixes the two lights for the time of day in Los Angeles. The pictures in `bg/` only show if a 3D room can't load.

In VR (`src/vr.js`) everything is scaled so that Mira's eyes are at 1.55 m, and a visitor who sits is raised to 1.6 m. `src/floors.json` says where they can walk; after changing a room, run `python3 src/floors.py > src/floors.json`. The controls are listed above `showVR` in `app.js`. `src/vr-buttons.js` floats the same buttons (`vrMenu` in `app.js`) above either hand when A or B (X or Y) is pushed on its controller; one controller is enough for everything.

The camera sits just above Mira's eyes (`CAMERA_HEIGHT` in `src/avatar-rig.js`). Dragging takes it all the way around her; `FREE` in `src/rooms.js` keeps it clear of walls and furniture.

## Motion

The existing Sage rig supplies the approach stride, clothing and hair. The packed motion adds the studio landing and gestures 34–37. Poses are local joint quaternions plus hip translation. The neck follows each phrase while head controls, facial expressions and speech timing remain live. Pauses shorter than 220 ms keep the current gesture running.

To refresh the motion before rebuilding the renderer, run `python src/pack-motion.py /path/to/rig.glb /path/to/Mira-Talk.json` with the Midnight studio walk-to-stand rig and matching motion library. The bundled data requires no extra network request.

## Wardrobe

Use the shirt button to see Mira in full and select a look. Sage Étoile
ships with the base rig. Riviera Stripes, Honey Linen, Vamp Noir and
Cocoa Crochet load on demand and reuse the animated skeleton. The last
successful choice is stored locally under `mira-agent-outfit`.

From the agent directory, run `python3 src/wardrobe.py /path/to/full.bin`
with the matching Walk Studio export to regenerate garment packs and lining
textures. The WebP thumbnails are separate. Rebuild rig.js with
`sh src/build.sh` after changing src/wardrobe.js.

Cloud Lounge (a tan cropped tee and white sweatpants) is made by `src/lounge.py` from her rest shape and worn by `src/lounge.js`: its `wardrobe/lounge.bin` holds the cloth, which bones move it and which skin it follows. The tee and the pants are soft: `src/drape.js` simulates a coarse net over each (weight, lag, swing, contact with her skin and the floor), held at the collar, the waistband and the cuffs, and the graphics card moves the detailed cloth with it. While she wears it, the skin well inside the cloth isn't drawn. It belongs to the body mesh in `rig.bin`, point by point, so it must be made again if that mesh changes.

`src/hips.js` adds one helper bone per hip that turns half as far as the leg, and evens out how the skin and the clothes there are shared among hip and thigh, so a raised leg doesn't fold into a notch. `src/elbows.js` adds helper bones to each arm when the model loads (three at the elbow, three along the forearm, three through the wrist), and plays the bent shapes in `src/elbows.json`, which were fitted to the outlines of reference arms; sleeves follow them too. `src/wrists.json` holds two more, for the skin that folds when a hand bends to the palm or back. The shapes belong to the body mesh in `rig.bin`, point by point, so they must be made again if that mesh changes. Her hands are a separate model, `hands.bin` (painted by Gemini, built by Meshy, joints and weights from a Blender rig, driven by her own finger bones); `src/hands.js` puts it on in place of the hands in `rig.bin`. Her feet are done the same way: `feet.bin`, with 14 toe bones per foot, and `src/feet.js`. `src/wrists.js` bends, tilts and turns the hands on top of the body's own motion; `wristsAt` in `avatar.js` decides when.

While she waits, Mira checks her nails, plays with her hair, shifts her weight, checks her hip, checks her shoulder, stretches her neck, puts her hands behind her back, tucks her hair behind both ears, runs her fingers through it, twirls a strand or brushes her fringe aside, in a new order each round. `src/idle.py` fits these eleven clips to her from motion captures of short videos and writes `src/idle.json`; `avatar.js` picks the clips and adds the eyes and the smile.

In the clips where she touches her hair (Hair, Neck, Tuck, Sweep, Twirl, Fringe) it gives way to her hand. `src/hair-touch.py` works out from the shape of her hand and hair in each frame how far the hair is pushed in or lifted, and writes `src/hair-touch.json`. `src/hair-touch.js` applies it, with live springs on top for the drag, the swing and the settling. If one of them changes, run `src/hair-touch.py` again.

Her hanging hands take a soft curl and move their fingers a little on their own (`src/relax.js`); this fades out as an arm lifts into a gesture.

## Yoga

The yoga button plays `yoga.bin`: palms together, tree, warrior two, cross-legged with closed eyes, and back to her usual stance. The motion was captured from a reference video (Gemini pictures, animated and tracked on Comfy Cloud) and fitted to her skeleton by `src/yoga.py`, which keeps standing feet in place and her seat on the floor. Channels are stored one after the other as differences between frames; `learn` in `src/motion.js` reads them. Both ends are the last frame of the walk's stop, so the clip must be made again if that changes. She keeps on whatever she is wearing. During the sequence `src/secondary.js` also lets her soft parts hang the way gravity pulls in each pose, relative to how she stands.

## Dance

The dance button plays `dance.bin` (13 seconds at 30 frames a second, plus a step in and out of her usual stance). The motion was captured with SAM 3D Body on Comfy Cloud from a studio video of a dancer and fitted to her skeleton by `src/dance.py`: the camera's tilt is taken out, standing feet stay in place and lie flat although the dancer wore heels, and hands that would sink into her hips are moved out. It is stored and played the same way as the yoga, and there is no music with it. While she dances her soft parts hang on looser springs (`lively` in `src/motion.js`, `src/secondary.js`): they trail behind, swing past and settle.

The second dance, `sway.bin` (under 8 seconds, plus the way in and out), comes from a video that shows its dancer only down to the thighs. Her arms, torso and head are captured the same way, how far her hips swing is measured from the outline of her dress, and `src/dance.py` makes up the legs: the standing leg, the softened knee with its heel raised, and small steps when the weight shifts. Knees, feet and stance turn with her hips. Her hand on her neck, the two-finger pose, the wrists that roll down and the closing fist are read off the video by eye, as the capture opens blurred fingers.

The third, `groove.bin` (13 seconds, plus the way in and out), shows its dancer down to the knees. It is made like the second, but the blue hem at her hips gives their tilt as well as their swing, and Mira's feet follow her as she moves about. Its hand gestures (open palms, pointing fingers, finger hearts) were too small and blurred for the capture, so `src/dance.py` holds them as tables read off the video: `TURN` for where each hand faces, `SHAPE` and `POINTS` for the fingers.

`cheer.bin` is the fourth dance, made the same way (`python3 src/dance.py DIR cheer`). Her hand gestures were keyed by eye from the video: fists, thumb, open palm and pointing. Arms the capture lost behind her back or on her hip are held in place, her travel over the floor is shortened to fit the rooms, and it ends with both hands behind her back, before the video's closing close-up.

She looks at the camera most of the time (`src/gaze.js`): with her eyes first, and with neck and head for what is further to the side. This holds while the camera is within 60 degrees of straight ahead of her body; beyond that she lets go. A glance around the room, her nails or a thought take her eyes off it for a moment, and in yoga only her eyes follow.
