"""Bundle the static site as a single, offline HTML page using only Python 3."""

import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "mira-3d-studio.html"
TYPES = {
    ".glb": "model/gltf-binary",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".json": "application/json",
    ".wav": "audio/x-wav",
}


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def encode(name):
    path = ROOT / name
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{TYPES[path.suffix]};base64,{data}"


def replace(text, source, target):
    if source not in text:
        raise ValueError(f"Expected to find {source!r} in the studio source")
    return text.replace(source, target)


def build():
    names = ["Mira-3D.glb", "poses.json", "voice.json"]
    names += sorted(p.name for p in ROOT.glob("p*.webp"))
    names += sorted(p.name for p in ROOT.glob("*.wav"))
    assets = {name: encode(name) for name in names}
    html = replace(read("index.html"), "cat.svg", encode("cat.svg"))
    html = replace(html, '<link rel="stylesheet" href="style.css">',
                   "<style>" + read("style.css") + "</style>")
    html = replace(html, 'href="Mira-3D.glb" download',
                   'href="#" download="Mira-3D.glb"')
    loader = """const assets=EMBED
const bytesOf=name=>{
 const str=assets[name].split(',')[1]
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(str)
 const s=atob(str),b=new Uint8Array(s.length)
 for(let j=0;j<b.length;j++)b[j]=s.charCodeAt(j)
 return b
}
const fetchAsset=async n=>new Response(bytesOf(n))
document.querySelector('.download').addEventListener('click',function(){
 if(this.getAttribute('href')==='#')this.href=URL.createObjectURL(new Blob([bytesOf('Mira-3D.glb')],{type:'model/gltf-binary'}))
})
""".replace("EMBED", json.dumps(assets))
    rig = replace(read("rig.js"), "export async", "async")
    app = replace(read("app.js"), "import {loadRig} from './rig.js'\n", "")
    js = replace(rig + "\n" + app, "fetch(", "fetchAsset(")
    js = replace(js, "c.url||line.value+'.wav'", "c.url||assets[line.value+'.wav']")
    js = replace(js, '''src="p'+(visemes?i+7:i)+'.webp"''',
                 '''src="'+assets["p"+(visemes?i+7:i)+".webp"]+'"''')
    js = replace(js, "new Audio('0.wav')", "new Audio(assets['0.wav'])")
    if any(s in js for s in ("fetch(", 'src="p', "import ")):
        raise ValueError("Check the offline build for external dependencies")
    return replace(html, '<script src="app.js" type="module"></script>',
                   '<script type="module">' + loader + js + '</script>')


if __name__ == "__main__":
    OUTPUT.write_bytes(build().encode("utf-8"))
    print(f"Wrote {OUTPUT.name} ({OUTPUT.stat().st_size:,} bytes)")
