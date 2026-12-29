# Mira in Sage Étoile

[Open the agent](https://laozhuca.github.io/mira/agent/)

The interface, speech timing, background gallery and browser fallbacks are adapted from [Joi2](https://github.com/laozhuca/joi2/tree/fd69e831263cfece04fbbe59770adca3ff1b299c). The page uses the same Cloud Run service, including its Joi system prompt, Fish speech and account store. Self-introductions are adapted for Mira. Signed-out storage is separate. Signing in shares history and deletion with Joi. Firebase public configuration and offline voice weights load from the sibling /joi2/ site.

The fitted Sage walk blends into a resting pose. The renderer applies procedural arm gestures and the avatar's facial morphs and jaw during speech.

Serve this folder as static files over HTTPS. The production API accepts the laozhuca.github.io origin. To rebuild the renderer install three@0.174.0 and esbuild, then run `PATH=node_modules/.bin:$PATH sh src/build.sh`. The supplied rig.bin is ready to use. To repack the original fitted model with NumPy and Pillow installed, run `python src/pack.py /path/to/Mira-Sage-Fitted.glb`.

## Rooms

`rooms/*.glb` are the room, kitchen, bedroom, gym and backyard, built at Mira's scale; one is downloaded at a time. The furniture was made with Meshy from Gemini pictures, and Gemini painted the materials and the views outside (`rooms/view-*.jpg`). `src/rooms.py` places everything, bakes daylight and lamplight into the vertex colours with Blender (bpy) and writes the models; it reads the Gemini pictures from `img/` and the Meshy models from `mesh/`, which are not kept here. `src/rooms.js` mixes the two lights for the time of day in Los Angeles. The pictures in `bg/` only show if a 3D room can't load.

The camera sits just above Mira's eyes (`CAMERA_HEIGHT` in `src/avatar-rig.js`). Dragging takes it all the way around her; `FREE` in `src/rooms.js` keeps it clear of walls and furniture.
