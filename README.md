# Mira 3D Studio

[Open the studio](https://laozhuca.github.io/mira/) · [Single-file HTML](https://laozhuca.github.io/mira/mira-3d-studio.html) · [Animated GLB](Mira-3D.glb)

Pose Mira, play a voice sample, or try a local audio file. Audio you select stays in your browser. The sample lines use timed phonemes. Local audio uses estimated mouth motion.

Use **Teeth** to isolate the dental arches. Under **Fine-tune**, move **Jaw Open** between 0° and 12°. The upper teeth follow the skull and the lower teeth rotate with the mandible. **Lips Meet** controls the lip seal independently. The [speech targets](Mira-Visemes.json) give jaw angles in degrees.

## Development

Run `python3 -m http.server 3000` in the repository root and open http://localhost:3000/. The site uses relative links for GitHub Pages. The main files are `index.html`, `style.css`, `app.js` and `rig.js`. The renderer uses WebGL 2 with a software fallback.

Run `python3 tools/build_offline.py` after changing the studio or its assets. Commit the regenerated `mira-3d-studio.html` alongside the source. To use it offline, save the single-file HTML and open it locally.
