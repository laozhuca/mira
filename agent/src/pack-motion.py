"""Bake Midnight stop and the four Studio phrases into the Sage skeleton order."""
import sys,json,struct,gzip,base64
from pathlib import Path
import numpy as np
raw=Path(sys.argv[1]).read_bytes()
length=struct.unpack_from('<I',raw,12)[0]
g=json.loads(raw[20:20+length])
lib=json.loads(Path(sys.argv[2]).read_text())
stop=g['animations'][2]
bones=[node['name'].split(':')[-1] for node in g['nodes'][:52]]
n=len(stop['extras']['cameraPath'])
frames=np.zeros((n,3+4*len(bones)))
for c in stop['channels']:
 i=c['target']['node']
 if i>=len(bones):continue
 acc=g['accessors'][stop['samplers'][c['sampler']]['output']]
 at=length+28+g['bufferViews'][acc['bufferView']]['byteOffset']+acc.get('byteOffset',0)
 j,k=(0,3) if c['target']['path']=='translation' else (3+i*4,4)
 frames[:,j:j+k]=np.frombuffer(raw,'<f4',n*k,at).reshape(n,k)
frames[:,2]-=.51
clips={'stop':[0,n,stop['extras']['framesPerSecond']]}
chunks=[frames]
for key,channels in lib['tracks'].items():
 phrase=np.tile(frames[-1],(len(channels['body']),1))
 for name,items in channels.items():
  a=np.array(items)
  if name=='legs':
   phrase[:,:3]=a[:,:3]
   phrase[:,2]-=.51
   a=a[:,3:]
  for j,b in enumerate(lib['bones'][name]):
   k=3+4*bones.index(b)
   phrase[:,k:k+4]=a[:,j*4:j*4+4]
 clips[key]=[sum(map(len,chunks)),len(phrase),lib['fps']]
 chunks.append(phrase)
values=np.vstack(chunks)
assert np.allclose(np.linalg.norm(values[:,3:].reshape(-1,4),axis=1),1,atol=1e-5)
values[:,:3]*=20000
values[:,3:]*=32767
packed=base64.b64encode(gzip.compress(values.round().astype('<i2').tobytes(),mtime=0)).decode()
Path(__file__).with_name('motion.json').write_text(json.dumps(dict(bones=bones,clips=clips,data=packed)))
