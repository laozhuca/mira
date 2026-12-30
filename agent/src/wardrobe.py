"""Build on-demand garments from Walk Studio's full.bin, using the agent's shared joint order."""
import gzip,sys,struct,json,io,copy,tempfile
from PIL import Image
from pathlib import Path
import pack

out=Path(__file__).resolve().parents[1]/'wardrobe'
out.mkdir(exist_ok=True)
raw=gzip.open(sys.argv[1]).read()
n=struct.unpack_from('<I',raw,12)[0]
g=json.loads(raw[20:20+n])
def view(i):
 v=g['bufferViews'][i]; p=28+n+v['byteOffset']
 return raw[p:p+v['byteLength']]
def texture(name,material,normal=False):
 m=g['materials'][material]
 t=(m['normalTexture'] if normal else m['pbrMetallicRoughness']['baseColorTexture'])['index']
 img=Image.open(io.BytesIO(view(g['images'][g['textures'][t]['source']]['bufferView'])))
 img.thumbnail((1536,1536),Image.Resampling.LANCZOS)
 img.convert('RGB').save(out/(name+'.jpg'),quality=92,subsampling=0,optimize=True)
texture('sand',26);texture('swim',21)

def build(name,first,last):
 # Garment nodes are temporarily skinned for the glTF loader. At runtime
 # the agent rebinds them to the existing Midnight skeleton.
 skin=g['skins'][0]
 dst=dict(asset={'version':'2.0'},scene=0,scenes=[{'nodes':[]}],nodes=[],skins=[{'joints':list(range(len(skin['joints'])))}],
          meshes=[],accessors=[],bufferViews=[],textures=[],images=[],materials=[],samplers=g['samplers'],animations=[])
 body=bytearray()
 lookup={}
 def copy_item(k,i):
  if (k,i) in lookup:return lookup[k,i]
  item=copy.deepcopy(g[k][i]); new=len(dst[k]);lookup[k,i]=new;dst[k].append(item)
  if k=='bufferViews':
   body.extend(bytes(-len(body)%4));item['byteOffset']=len(body);body.extend(view(i))
  elif k=='accessors':
   for row in [item]+([item['sparse'][sub] for sub in ['indices','values']] if 'sparse' in item else []):
    if 'bufferView' in row:row['bufferView']=copy_item('bufferViews',row['bufferView'])
  elif k=='images':item['bufferView']=copy_item('bufferViews',item['bufferView'])
  elif k=='textures':item['source']=copy_item('images',item['source'])
  elif k=='materials':
   for row in [item,item.get('pbrMetallicRoughness',{})]:
    for prop,ref in row.items():
     if prop.endswith('Texture'):ref['index']=copy_item('textures',ref['index'])
  elif k=='meshes':
   for p in item['primitives']:
    for row in [p['attributes']]+p['targets']:
     for prop,v in row.items():row[prop]=copy_item('accessors',v)
    p['indices']=copy_item('accessors',p['indices'])
    p['material']=copy_item('materials',p['material'])
  return new
 for i in skin['joints']:
  dst['nodes'].append({'name':g['nodes'][i]['name']})
 for i in range(first,last):
  m=g['meshes'][i]
  dst['scenes'][0]['nodes'].append(len(dst['nodes']))
  dst['nodes'].append(dict(mesh=copy_item('meshes',i),skin=0,name=m['name']))
 dst['buffers']=[dict(byteLength=len(body))]
 j=pack.dump(dst);j+=b' '*(-len(j)%4);body.extend(bytes(-len(body)%4))
 with tempfile.TemporaryDirectory() as d:
  src=Path(d)/'garment.glb'
  src.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(body),len(j),b'JSON')+j+struct.pack('<I4s',len(body),b'BIN\0')+body)
  pack.pack(src,out/(name+'.bin'))
for row in [('riviera',19,24),('amber',24,29),('vamp',29,32),('cocoa',32,38)]:build(*row)
