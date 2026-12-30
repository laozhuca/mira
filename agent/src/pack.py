"""Pack the web viewer, quantizing dense geometry and sparse deformations."""
import json,gzip,base64,struct,re,pathlib,io,sys,subprocess
import numpy as np
from PIL import Image
root=pathlib.Path(__file__).resolve().parent.parent
def dump(o):return json.dumps(o,separators=(',',':')).encode()
def save(file,buf):
 (root/file).write_bytes(buf);print(file,len(buf))
def pack(source=None,output='rig.bin'):
 b=pathlib.Path(source or sys.argv[1]).read_bytes()
 n=struct.unpack_from('<I',b,12)[0];g=json.loads(b[20:20+n])
 # Encode the geometry streams independently. Keep original animation floats.
 formats={}
 for acc in g['accessors']:
  if 'sparse'in acc:
   sp=acc['sparse']
   formats[sp['values']['bufferView']]='delta'
   formats[sp['indices']['bufferView']]='i'+str(sp['indices']['componentType'])
  if 'bufferView'in acc and acc['componentType']==5126 and acc['type'] in ('VEC2','VEC3','VEC4') and acc['count']>400:
   formats[acc['bufferView']]='fine'
 for m in g['meshes']:
  p=m['primitives'][0]
  for key,k in p['attributes'].items():
   if g['accessors'][k]['componentType']==5126:
    formats[g['accessors'][k]['bufferView']]='fine' if key=='POSITION' else 'attrib'
 for anim in g['animations']:
  for sm in anim['samplers']:
   for k in [sm['input'],sm['output']]:formats.pop(g['accessors'][k]['bufferView'],None)
 pictures={im['bufferView']:i for i,im in enumerate(g['images'])}
 streams=[];meta=[]
 for i,q in enumerate(g['bufferViews']):
  pos=n+28+q['byteOffset'];r=b[pos:pos+q['byteLength']]
  fmt=formats.get(i,'copy');scale=0
  if i in pictures:
   j=pictures[i]
   if j not in [6,7]:
    im=Image.open(io.BytesIO(r))
    if 'A' not in im.getbands() and 'transparency' not in im.info:
     size=1536
     im.thumbnail((size,size),Image.Resampling.LANCZOS)
     out=io.BytesIO();im.save(out,'JPEG',quality=91 if j==3 else 86)
     if len(out.getvalue())<len(r):r=out.getvalue();fmt='jpg'
  elif fmt in ('delta','fine','attrib'):
   vals=np.frombuffer(r,'<f4')
   scale={'delta':100000,'fine':18000,'attrib':8192}[fmt]
   if np.max(abs(vals))*scale<32766:
    u=np.rint(vals*scale).astype('<i2')
    r=u.view('u1').reshape(-1,2).T.tobytes();fmt='q'
   else:fmt='copy'
  elif fmt.startswith('i'):
   ty={'i5121':'u1','i5123':'<u2','i5125':'<u4'}[fmt]
   u=np.frombuffer(r,ty)
   r=np.diff(u,prepend=np.zeros(1,dtype=ty)).tobytes()
  streams.append(r);meta.append([fmt,len(r),scale])
 header=dump([len(b),n,meta])
 save(output,gzip.compress(struct.pack('<I',len(header))+header+b[:28+n]+b''.join(streams),5))
if __name__=='__main__':pack()
