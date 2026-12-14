"""Generate reproducible lens, traversal and resource samples from tests/lake.ts."""
import os,json,copy
from pathlib import Path
root=Path(os.environ["D"])
def write(name,a):
 (root/(name+".json")).write_text(json.dumps(a,ensure_ascii=False,separators=(',',':')))
shots=json.loads((root/"positions.json").read_text())
flow=json.loads((root/"passage.json").read_text())
def frame(name,season=0,mm=35,ratio=16/9,area='',at=None):
 f=copy.deepcopy(shots[name] if type(name)==str else flow[name])
 f['moment']['season']=season
 if mm:f['moment']['photo']=dict(mm=mm,ratio=ratio,ev=-.09,focus=220 if name!='horizontal' else 33,blur=.098)
 else:f['moment']['photo']=None
 if at is not None:f['t']=at
 f['area']=area
 return f
write('photos',[frame('horizontal',0,50)]+[frame('bench',s,35) for s in [1,0,2,3]]+[frame('jetty',s,35) for s in [1,0,2,3]])
write('vertical',[frame('portrait',s,50,9/16) for s in [0,1,2,3]])
write('pairs',[frame(n,0,0) for n in ['tunnel','fuji','stream','downstream','village',885]])
write('extras',[frame(n,0,0) for n in [236,359,397,429,438,553,675,770,880,934,1006,1035,1059,1089,1104,1154,1204,1244,1283,1364,1480,1587,1618,1731,1788,1840,1920,2024,2059,2134,2184,2246,2300,2402,2461,2520,2606,2696,2720,2785,2840,2890,3050,3105,3160,3221,3287,3382,3420,3500,3534,3556,3581,3615,3661,3706,3807]])
area=[]
for label,i in [('隧道',375),('山谷',543),('铁路桥',726),('水鏡站',1026),('村道',1287),('木步桥',1623),('湖岸',2856),('栈桥反射',2122),('栈桥关闭',2122),('摄影预览',2122)]:
 for j in range(28):
  f=frame(i+j,mm=35 if label=='摄影预览' else 0,area=label)
  if '栈桥' in label or '摄影' in label:
   f=frame('view',mm=35 if label=='摄影预览' else 0,area=label,at=(i+j)/10)
   if '关闭' in label:f['moment']['reflectionOff']=True
  area.append(f)
write('regions',area)
write('every', [flow[i] for i in range(940,3730,40)]+[frame('view',s,m,r) for s in [1,0,2,3] for m,r in [(24,1.5),(35,16/9),(50,9/16),(85,1.5)]])
mem=[]
for cycle in range(4):
 for n in [58,160,270,352,441,535,636,732,830,935,1020,1120,1216,1377,1430]:
  f=frame(0,0,0,area='c'+str(cycle))
  f.update(d=n+1441.3564*cycle)
  mem.append(f)
  if n==935:
   for s in [1,0,2,3,0]:
    for m in [0,85,0]:
     t=frame('jetty',s,m,area='c'+str(cycle))
     t['d']=f['d']
     mem.append(t)
write('recheck',mem)
