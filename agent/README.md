# Mira in Sage Étoile

[Open the agent](https://laozhuca.github.io/mira/agent/)

The interface, speech timing, background gallery and browser fallbacks are adapted from [Joi2](https://github.com/laozhuca/joi2/tree/fd69e831263cfece04fbbe59770adca3ff1b299c). The page uses the same Cloud Run service, including its Joi system prompt, Fish speech and account store. Self-introductions are adapted for Mira. Signed-out storage is separate. Signing in shares history and deletion with Joi. Firebase public configuration and offline voice weights load from the sibling /joi2/ site.

The fitted Sage walk blends into a resting pose. The renderer applies procedural arm gestures and the avatar's facial morphs and jaw during speech.

Serve this folder as static files over HTTPS. The production API accepts the laozhuca.github.io origin. To rebuild the renderer install three@0.174.0 and esbuild, then run `PATH=node_modules/.bin:$PATH sh src/build.sh`. The supplied rig.bin is ready to use. To repack the original fitted model with NumPy and Pillow installed, run `python src/pack.py /path/to/Mira-Sage-Fitted.glb`.
