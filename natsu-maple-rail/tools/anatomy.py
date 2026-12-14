"""Sample CC0 MPFB body topology, without helper cubes or add-on code.
python3 tools/anatomy.py /path/to/mpfb2 > /tmp/masks.json
"""
import sys,gzip,json
from pathlib import Path
import numpy as np
data=Path(sys.argv[1])/'src/mpfb/data'
points=[]
groups={}
for line in (data/'3dobjs/base.obj').read_text().splitlines():
    a=line.split()
    if not a: continue
    if a[0]=='v': points.append(list(map(float,a[1:])))
    if a[0]=='g': group=groups.setdefault(a[1],[])
    if a[0]=='f': group.append([int(x.split('/')[0])-1 for x in a[1:]])
F=np.array(groups['body'])
def pose(female=False,age=0):
    root=np.array(points)
    for target,f in (('young',1-age),('old',age)):
        if not f: continue
        path=data/'targets/macrodetails'/('asian-'+('female' if female else 'male')+'-'+target+'.target.gz')
        for l in gzip.open(path):
            v=l.split()
            if v and v[0].isdigit(): root[int(v[0])] += np.asarray(v[1:],float)*f
    return root
def joints(v):
    return {k:v[np.unique(a)].mean(axis=0) for k,a in groups.items() if k.startswith('joint-')}
def part(arr, use):
    faces=F[use[F].all(1)]
    idx, tri=np.unique(faces,return_inverse=True)
    tri=tri.reshape(-1,4)
    return dict(p=np.round(arr[idx],6).reshape(-1).tolist(),i=tri[:,[0,1,2,0,2,3]].ravel().tolist())
unit=lambda a:a/np.linalg.norm(a)
def shape(v,shop=False):
    j=joints(v)
    eye=j['joint-l-eye']
    h=(v-[0,eye[1],eye[2]-(.69 if shop else .754)])*.1
    face=part(h,(h[:,1]>-.124)&(abs(h[:,0])<.11))
    base=j['joint-l-hand']
    finger=lambda i,n=1:j[f'joint-l-finger-{i}-{n}']
    y=unit(base-np.mean([finger(i) for i in range(2,6)],axis=0))
    z=unit(np.cross(finger(5)-finger(2),y))
    x=unit(np.cross(y,z))
    hand=(v-base)@np.array([x,y,z]).T*.1
    return h,face,hand,finger
def mask(v,shop):
    h,f,w,_=shape(v,shop)
    # converge fingers, keep the thumb free, wrap the fingertips across the seam
    w[:,0]*=1-.32*np.clip((-w[:,1]-.066)/.095,0,1)
    w[:,0]+=np.clip((-w[:,0]-.04)/.038,0,1)*.021
    w[:,2]+=.007*np.clip(-w[:,1]/.08,0,1)
    w[:,2]-=.008*np.clip((-w[:,1]-.12)/.055,0,1)**2
    return dict(face=f,hand=part(w,(w[:,1]<.032)&(abs(w[:,0])<.12)&(abs(w[:,2])<.1)))
print(json.dumps([mask(pose(),False),mask(pose(True),True),mask(pose(False,.61),False)]))
