"""Generate the published table directly from the EGL readback runs."""
import csv,json,itertools,statistics,math
from pathlib import Path
import os
d=Path(os.environ.get('D',Path(__file__).parent/'10.0'))
table=[]
raw=[]
for n in ['old','now','oldz','nowz','zones','eco','thermal']:
 values=json.loads((d/(n+'-metrics.json')).read_text())
 for label,items in itertools.groupby(values,key=lambda x:x['area']):
  frames=list(items)
  for k,rec in enumerate(frames):
   raw.append(dict(series=n,warmup=int(k<8),**rec))
  a=frames[8:]
  ms=sorted(i['ms'] for i in a)
  mean=statistics.mean(ms)
  p95=ms[math.ceil(.95*len(a))-1]
  meanof=lambda name:round(statistics.mean(i[name] for i in a))
  table.append(dict(batch=n,name=label,mean=mean,p95=p95,ms=f'{mean:.2f}',high=f'{p95:.2f}',tri=meanof('tri'),draw=meanof('draw'),geo=frames[-1]['geometries'],tex=frames[-1]['textures'],maps=a[-1]['maps'],rss=max(i.get('rss',0) for i in frames),end=frames[-1].get('rss',0),worst=max(i['ms'] for i in frames)))
with open('measurements.csv','w',encoding='utf-8-sig') as f:
 writer=csv.DictWriter(f,lineterminator='\n',fieldnames=list(dict.fromkeys(k for item in raw for k in item)))
 writer.writeheader()
 writer.writerows(raw)
lines=['''# 10.0 运行测量

**浏览器实时帧率、手机与实体显卡均未验证。** 下列测量使用同一 Linux 执行环境中的 Mesa 25.0.7 llvmpipe，LLVM 19.1.7，256 位，7 个软件绘制线程。项目的 Three.js 渲染器通过 EGL 与 OpenGL ES 3.2 适配器工作。每帧从调用绘制到同步读回 RGBA，含阴影和必要的倒影。未计网页合成、声音、PNG 编码、录像压缩和资源网络传输。

960 × 540 定幅，关闭动态分辨率。同一组轨迹输入，5.0 取自改动前归档，10.0 取自整合后的版本。每区舍弃前八帧作预热。旧线四区各保留 32 帧，其余各保留 20 帧。P95 表示按帧耗时从快到慢排列后，覆盖 95% 样本的耗时。短测易受共享 CPU 负载影响，数毫秒差异不足以证明改进。用户原记录中 193.79 和 49.14 毫秒分别属于历史林道和栈桥测试。此处使用此次重新跑出的基准。

## 原线中档复测

|区域|5.0 均值 / P95 毫秒|10.0 均值 / P95 毫秒|10.0 三角形|绘制调用|
|---|---:|---:|---:|---:|''']
for b in [q for q in table if q['batch'] in ('now','nowz')]:
 a=next(q for q in table if q['batch'].startswith('old') and q['name']==b['name'])
 lines.append(f"|{b['name']}|{a['ms']} / {a['high']}|{b['ms']} / {b['high']}|{b['tri']:,}|{b['draw']}|")
lines.append('''
## 旅途和天气

|区域|中档均值 / P95 毫秒|低档均值 / P95 毫秒|中档 RSS 峰值 MiB|三角形|绘制调用|
|---|---:|---:|---:|---:|---:|''')
for b in [q for q in table if q['batch']=='zones']:
 a=next((q for q in table if q['batch']=='eco' and q['name']==b['name']),None)
 eco=a['ms']+' / '+a['high'] if a else '未测'
 lines.append(f"|{b['name']}|{b['ms']} / {b['high']}|{eco}|{b['rss']}|{b['tri']:,}|{b['draw']}|")
lines.append('''
RSS 是整个 Node 进程驻留物理内存，包括驱动、上一段已加载模型、缓存和渲染目标，不能相加。低、中档图像解码与上传预算估算分别为 142.8、212.9 MiB，不等同于显卡显存占用。表中三角形和绘制调用为每帧所有绘制通道累计的均值，含需要更新的阴影与反射。首次加载和着色器编译会让部分帧慢得多，详见原始记录。

## 切换资源

连续四轮，每轮跨 12 个地点或时刻，每处三帧，循环四季并进入和退出取景器。保留全量地图中的公共材质和两处重点建筑，海岸线按 50 米地块进入或退出可见区，驶离后释放较远实例和独占地形网格。水鏡湖仅在岸线可见时更新镜像，外海用不同的波面着色器。

|轮次|结束几何体数|结束纹理数|结束 RSS MiB|包含首次切入的最长帧 毫秒|
|---|---:|---:|---:|---:|''')
for a in table:
 if a['batch']=='thermal':lines.append(f"|{1+int(a['name'])}|{a['geo']}|{a['tex']}|{a['end']}|{a['worst']:.1f}|")
lines.append('''
四轮末尾的几何体和纹理计数一致。进程驻留内存有增长，仍需长时间实机观察。热测期间原线树林开销最高，换乘时两列车并存也会增加绘制量。软件环境远未达到每秒 30 或 60 帧。支线出入水鏡的林区裁剪、标灯与带路修复后重跑了 zones、eco、thermal。旧线四区和栈桥沿用前一轮相同设置的样本。最后另在支线 82 米外关闭湖对岸远景，针对受影响机位重绘复查，没有重跑全表。

原始逐帧数据见 measurements.csv。old、now 为旧线四区，oldz、nowz 为栈桥开关，zones 为中档沿线，eco 为低档，thermal 为切换。sh 是阴影提交时间，不能单独解读成 GPU 时间。复核工具和输入保存在 tools/probe。''')
Path('PERFORMANCE.md').write_text('\n'.join(lines)+'\n')
print('\n'.join(s for s in lines if s.startswith('|')))
