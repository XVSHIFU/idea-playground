"""Tabulate the 5.0 offline measurements, preserving warm-up and outlier rows."""
import json,os,csv,math,statistics
from pathlib import Path
D=Path(os.environ['D'])
def rows(name):return json.loads((D/(name+'-metrics.json')).read_text())
def metric(rr):
 def mean(key):return statistics.mean(r[key] for r in rr)
 t=sorted(r['ms'] for r in rr)
 return [round(mean('ms'),2),round(1000/mean('ms'),2),t[math.ceil(.95*len(t))-1],round(mean('tri')),round(mean('draw'),1),round(mean('shadowTri')),round(mean('shadowDraw'),1),round(mean('sh'),2),sum(r.get('reflects',0) for r in rr),rr[-1]['maps']]
allrows=[]
def add(key,warm=None):
 rr=rows(key)
 allrows.extend([dict(run=key,keep=int(bool(warm and warm(i))),**r) for i,r in enumerate(rr)])
 return [r for i,r in enumerate(rr) if warm(i)] if warm else rr
def table(rr):return ['| '+' | '.join(map(str,r))+' |' for r in rr]
lines=['# 5.0 山与湖之间 · 绘制记录','',
'本轮没有独立显卡、手机真机和浏览器原生 WebGL 2 的帧率结果。以下为 Linux 上的 Mesa 25.0.7 llvmpipe，7 个 CPU 软件光栅线程，EGL 与 OpenGL ES 3.2。用同一份 Three.js 绘图代码和素材，固定 960 × 540，含主场景、阴影、反射、后处理和同步 RGBA 读回。没有把离线视频的帧率列为性能。','',
'## 旧站行程复测','',
'同一台机器上先从恢复包构建 4.10，再构建 5.0。每区域连续取 40 帧，前 8 帧预热。合计按 128 个有效帧的平均耗时换算 FPS。未开动态缩放。下表单位为毫秒和 FPS。','',
'| 画质 | 位置 | 4.10 毫秒 | 5.0 毫秒 | 4.10 FPS | 5.0 FPS |','|---|---|---:|---:|---:|---:|']
oldData=[]
for q in [1,0]:
 a,b=[add(k+str(q),lambda i:i%40>=8) for k in ['old','new']]
 for area in list(dict.fromkeys(r['area'] for r in a))+['合计']:
  u,v=[metric([r for r in rr if area=='合计' or r['area']==area]) for rr in [a,b]]
  oldData.append([['低','中'][q],area,u[0],v[0],u[1],v[1]])
lines+=table(oldData)+['','这是单轮对照，调度和着色器缓存都会影响结果。旧版此前的 6.42 FPS 与 5.33 FPS 属于另一次测试。这里保留本机本轮重测值。','',
'## 新增路段和水面','',
'每段取 28 帧，去掉前 6 帧。对应的模拟时钟每帧前进 0.1 秒。反射列为 22 个有效帧中真正重绘倒影的次数，其余帧按原矩阵投影。栈桥两组保持相同机位、季节和时间，关闭组仍绘制水、波纹和天空近似色。摄影预览按 35 mm，实际导出另列。','',
'| 画质 | 位置 | 平均 ms | FPS | P95 ms | 三角形 | 绘制 | 阴影三角形 | 阴影绘制 | 阴影提交 ms | 反射 | 输入纹理 MiB |','|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|']
newData=[]
for q in [1,0,2]:
 rr=add('zones'+str(q),lambda i:i%28>=6)
 for area in dict.fromkeys(r['area'] for r in rr):
  newData.append([['低','中','高'][q],area,*metric([r for r in rr if r['area']==area])])
lines+=table(newData)+['',
'P95 是这一小段帧耗时的第 95 百分位数。阴影提交耗时没有单独等待 GPU，不能解释为独立光栅时间。输入纹理以原始像素和 mipmap 估算，不包括环境贴图预过滤、深度、渲染目标、着色器和 CPU 位图缓存，不能作为显存峰值。高档请求 4 重多采样，低中档不请求多采样。','',
'## 拍照、切档和回收','',
'下表使用正式摄影编码函数，含绘制、同步像素读回、PNG 编码和校验用的额外读回。含首次编译的冷帧与随后样本分开。该组与离线输出重叠，仅用于估计保存成本。','',
'| 照片 | 尺寸 | 首次 ms | 后续样本毫秒 |','|---|---|---:|---|']
for k,n,a in [('print','木桥及湖边长椅','1920 × 1080'),('jet','栈桥竖幅','1080 × 1920')]:
 rr=add(k)
 lines+=table([[n,a,rr[0]['ms'],'、'.join(str(r['ms']) for r in rr[1:])]])
rec=add('recovery')
lines+=['','低档按相同顺序重放四轮里程取样，每轮在栈桥按春、夏、秋、冬、夏切换，每次进出 85 mm 摄影。按最后同一机位检查 Three.js 的 renderer.info.memory。','',
'| 轮次 | 几何体 | 纹理 |','|---|---:|---:|']+table([[i+1,r['geometries'],r['textures']] for i,r in enumerate(rec[29::30])])
for i in range(3):assert len(add('route'+str(i)))==86
lines+=['',
'首轮会建立缓存。稳定计数只能排除这次路径中可见的对象数逐圈累加，未覆盖驱动、浏览器进程内存和长时间挂起。四季共享结构，替换时释放花木、粒子与落叶资源。两站和铁路分区共用基础树种。地图离开湖区后保留已建的几何缓存，停止水面反射。','',
'另按低、中、高各取 86 个状态，覆盖行车、站外、原路返回、四季和四种焦距。三档都使用同一条 60 Hz 的正常步速输入记录，完整逐帧影片仅低档。查阅 measurements.csv 可见全部样本，keep=1 参与连续行程或分区均值，其余行为预热、导出与功能检查。复测命令见 tools/probe/README.md。']
Path('PERFORMANCE.md').write_text('\n'.join(lines)+'\n')
with open('measurements.csv','w') as f:
 w=csv.DictWriter(f,lineterminator='\n',fieldnames=['run','keep','i','area','ms','tri','draw','shadowTri','shadowDraw','sh','reflects','maps','geometries','textures'])
 w.writeheader();w.writerows(allrows)
(D/'values.json').write_text(json.dumps(dict(old=oldData,new=newData),ensure_ascii=False))
print('\n'.join(table(oldData[:5])+table(newData[:10])))
