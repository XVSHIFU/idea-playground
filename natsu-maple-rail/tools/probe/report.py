"""Tabulate the delivered scene probes. Run from the project root."""
from pathlib import Path
from math import ceil
from statistics import mean
import sys,json,csv

d=Path(sys.argv[1])
areas=['车内','车站','林间','神社']
labels=['行驶中车厢','青楓口駅','青枫林道','参道与庭院','四区合计']
tiers=['低','中','高']
rows=[]
def stat(key,live):
  records=json.loads((d/(key+'-metrics.json')).read_text())
  assert len(records)==(160 if live else 64)
  assert 'llvmpipe' in (d/(key+'.log')).read_text()[:180]
  used=[]
  for item in records:
    include=item['i']%40>=8 if live else item['i']>=16
    rows.append(dict(test=key,used=int(include),**item))
    if include: used.append(item)
  result=[]
  for area in areas+[None]:
    part=[x for x in used if not area or x['area']==area]
    assert len(part)==(32 if live else 12)*(1 if area else 4)
    m={k:mean(r[k] for r in part) for k in ['ms','tri','draw','shadowTri','shadowDraw','sh','maps']}
    m['fps']=1000/m['ms']
    m['main']=(m['tri']-m['shadowTri']-2)/10000
    m['p95']=sorted(r['ms'] for r in part)[ceil(.95*len(part))-1]
    m['tex']=max(r['textures'] for r in part)
    m['tiles']=sum(r['shadowDraw']>0 for r in part)
    result.append(m)
  return result
cases={}
for mode,n in [('std',3),('live',2)]:
 for k in range(n):
  cases[mode,k]=[stat(v+mode+str(k),mode=='live') for v in ['v41','v410']]
with open('measurements.csv','w',encoding='utf-8-sig',newline='') as f:
 wr=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n')
 wr.writeheader()
 wr.writerows(rows)
lines=[]
out=lines.append
def row(*cells):
 out('| '+' | '.join(map(str,cells))+' |')
def ab(a,b,key,n=1,divisor=1):
 return f'{a[key]/divisor:.{n}f} → {b[key]/divisor:.{n}f}'
def change(a,b):return f"{100*(b['ms']/a['ms']-1):+.1f}%"
out("""# 四季环线 · 4.10 渲染实测

**本机是 CPU 软件渲染，尚未达到 30 或 60 FPS。** 两版在同一台机器上依次执行相同的绘制任务。没有独立显卡、移动设备或实体触控屏的成绩，也没有据此推算硬件帧率。

## 同设备对比

表中箭头左边是从归档解压、重新运行的 4.1，右边是 4.10。两版均固定实际绘制尺寸 **960 × 540**。帧时间变化为正表示 4.10 用时增加。合计 FPS 用总帧数除以累计秒数。

| 测试 | 画质 | FPS | 平均帧时间 ms | P95 ms | 帧时间变化 |
| --- | --- | ---: | ---: | ---: | ---: |""")
for (mode,k),(first,second) in cases.items():
 a,b=first[-1],second[-1]
 row('连续移动' if mode=='live' else '固定机位',tiers[k],ab(a,b,'fps',2),ab(a,b,'ms'),ab(a,b,'p95'),change(a,b))
 print(mode,tiers[k],ab(a,b,'fps',2),change(a,b))
out("""
### 连续移动与停站探索

每区沿相同轨迹推进 40 帧，去掉前 8 帧。车内包含列车运动、起身、转头，后三个区域为停站后步行。姿态间隔为仿真时间 1/15 秒，渲染器不限帧。只在帧末同步读回。P95 是从快到慢排序的第 95 百分位帧耗时。最后一列为每区 32 帧中重画实时阴影的帧数。

| 档位 | 区域 | FPS | 均值 ms | P95 ms | 阴影更新 |
| --- | --- | ---: | ---: | ---: | ---: |""")
for k in range(2):
 for i,(a,b) in enumerate(zip(*cases['live',k])):
  if i<4:row(tiers[k],labels[i],ab(a,b,'fps',2),ab(a,b,'ms'),ab(a,b,'p95'),ab(a,b,'tiles',0))
out("""
### 固定机位与阴影成本

每区 4 个机位，四区构成一轮。共 4 轮，首轮用于编译与预热，每区保留 12 帧。切换位置频繁，单独同步实时阴影绘制，和连续行进组分开看。主场景三角形按提交计数，扣除阴影与全屏后处理，含实例展开和遮挡后未显示的图元。全帧调用包含阴影和后处理。阴影毫秒包括同步等待，已计入整帧。叶影查表、云影、风动的着色成本属于主绘制，未分离为单独时间。

| 档位 | 区域 | FPS | 均值 ms | 主场景万三角形 | 全帧调用 | 阴影万三角形 | 阴影调用 | 阴影 ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |""")
for k in range(3):
 for i,(a,b) in enumerate(zip(*cases['std',k])):
  row(tiers[k],labels[i],ab(a,b,'fps',2),ab(a,b,'ms'),ab(a,b,'main'),ab(a,b,'draw',0),ab(a,b,'shadowTri',2,10000),ab(a,b,'shadowDraw'),ab(a,b,'sh',2))
out("""
### 成本与画质

| 档位 | 输入纹理估算 MiB | 纹理对象峰值 | 阴影边长 | MSAA 上限 | 天际积云宽度上限 | 自适应像素上限 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |""")
for k in range(3):
 a,b=[r[-1] for r in cases['std',k]]
 row(tiers[k],ab(a,b,'maps'),ab(a,b,'tex',0),[640,1216,2048][k],[0,0,4][k],[2048,4096,6144][k],[518400,1296000,3100000][k])
out("""
纹理估算按各档 WebP 解码并缩放后的 RGBA8 尺寸及完整 mip 链估计，未计入浏览器持有的源图、环境反射探针、阴影和帧缓冲，不能视为实测显存。两版固定样本与阴影预算相同。本组比较两版相同的夏季场景。4.10 新增售货机与神社交互、标识等纹理。季节切换和山谷专测另列于验收报告。WebGL 2 设备仍受最大纹理尺寸、可用多重采样数和浮点帧缓冲支持的约束。

## 环境与边界

- Node.js 24、Three.js 0.180.0、Mesa 25.0.7、llvmpipe（LLVM 19.1.7，256 bits）、EGL / OpenGL ES 3.2、7 个渲染线程。在视频渲染结束后单独测量。关闭动态缩放以固定分辨率。机位、仿真时间、列车里程、速度及开门状态相同。
- 数据为调用项目真实 draw 到同步读回全部像素的墙钟时间，包含场景更新、裁剪、光照、绘制、后处理和像素读回。未含素材加载、音频、浏览器输入、布局、显示合成与视频编码。视频是逐帧离线录制，播放帧率不能说明实时性能。
- 样本数量有限，热机、系统负载、缓存和运行次序都会影响结果。4.1 归档中的历史测试在另一时段完成，本表使用本轮重测数据。
- [逐帧 CSV](measurements.csv) 用 used=1 标识计入统计的帧。固定组标为 std，连续组标为 live，档位后缀依次为 0、1、2。连续组 sh 未做 GPU 同步，不用于分摊阴影耗时。复现步骤见源码 tools/probe/README.md。
""")
Path('PERFORMANCE.md').write_text('\n'.join(lines))
