# 10.0 重放

使用下文列出的 Linux EGL/GLES 运行环境、Node 24、Python 3。请在全新解压副本的根目录执行。网页不依赖这些工具。复测从当前包调用正式渲染器，适配层只处理无窗口的 GL 调用与读回。执行以下命令会在临时目录保存输出。

```sh
npm ci
npm test
npm install --prefix tools/probe
export D="$(mktemp -d)" VER=ten LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=7
cp tools/probe/10.0/*.json "$D/"
node_modules/.bin/esbuild src/ride.ts --bundle --packages=external --platform=node --format=esm --outfile=tools/probe/ten.mjs
node_modules/.bin/esbuild src/exposure.ts --bundle --packages=external --platform=node --format=esm --outfile=tools/probe/exposure.mjs
node_modules/.bin/esbuild tests/coast.ts --bundle --platform=node --outfile="$D/coast.cjs"
TIDE_DIR="$D" node "$D/coast.cjs"
NAME=repeat SAMPLES=zone BENCH=1 node tools/probe/cost.mjs 960 540 1
NAME=post SAMPLES=prints PRINT=1 MSAA=1 node tools/probe/five.mjs 1920 1080 2
NAME=portrait SAMPLES=upright PRINT=1 MSAA=1 node tools/probe/five.mjs 1080 1920 2
```

运行 `SAMPLES=east NAME=sample node tools/probe/five.mjs 768 432 0 2930 2940` 可抽查未加速控制器轨迹的十帧。轨迹文件每秒 10 个样本，控制器每秒 60 步。edits.json 的每项给出原行程开始秒、结束秒、播放倍率和成片开始秒。设置 VIDEO=1 可向 FFmpeg 发送原始 RGBA 数据，需要垂直翻转。原始测量 .json 保留在 10.0/。用 `D=tools/probe/10.0 python3 tools/probe/perf10.py` 可据此重写本地报告与 CSV。复测 5.0 需要切换到对应恢复包、使用相同轨迹和 5.0 材质。老版网页与脚本见对应归档，下面命令为历史操作记录。

# 复现 5.0

从项目根目录执行。用下面历史说明中的 Linux 环境和 Node 24。相邻目录 rail410 解压 4.10 的源码。测试会覆盖当前目录的 PERFORMANCE.md 和 measurements.csv。5.0/ 目录保留发布时的取景参数和各组原始记录。游程坐标可从正式控制器重新生成。生产页面无需这些工具。

```sh
npm ci
npm ci --prefix ../rail410
npm install --prefix tools/probe
export D=/tmp/mizu VER=v5 LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=7
bash tools/probe/lines.sh ../rail410
MSAA=1 PRINT=1 NAME=print SAMPLES=photos node tools/probe/five.mjs 1920 1080 2 0 5
MSAA=1 PRINT=1 NAME=jet SAMPLES=vertical node tools/probe/five.mjs 1080 1920 2
python3 tools/probe/lake-report.py
```

运行 `SAMPLES=passage NAME=walk5 node tools/probe/five.mjs 960 540 0` 可重放正常步速全程并存 PNG 帧。日志每秒 10 帧，控制器每秒 60 步。镜头使用测试输入转头，摄影走正式曝光和编码路径。既有采样值复表时可设 `D=$(mktemp -d)` 并导出，把 5.0 下的 *-metrics.json 复制到该目录再运行 lake-report.py。下文为先前版本记录，仅适用于对应版本的源码。

# 复现 4.10 的绘制、录制和读回

网页不依赖本目录。Linux 上使用 Three.js 0.180.0、与网页一致的 src/ride.ts、EGL 无窗口表面、OpenGL ES 3 和 Mesa llvmpipe。适配层仅提供本场景需要的接口。不能用它验证浏览器权限、触控、显存峰值或合成速度。

以下命令从项目根目录运行。需要 Node 24、Linux x64、libEGL.so.1、libGLESv2.so.2、Python 3 和 FFmpeg。供比较的原始 4.1 包在网站 /versions/4.1.zip，另行解压到相邻目录 rail41。重新测量会重写本目录之外的性能报告和逐帧 CSV，建议在干净的解压副本上运行。

```sh
npm ci
npm install --prefix tools/probe
npm ci --prefix ../rail41
export LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=7
export D=/tmp/kaede
mkdir -p "$D"
bash tools/probe/measure.sh ../rail41 "$D/bench"
```

同设备对比使用 960 × 540 实际像素。静止组依次对两版使用 16 个机位并重复四次，去掉第一轮。连续组使用四个区段的相同轨迹，每个区段的 40 帧中去掉前 8 帧。计时从 draw 开始到同步像素读回结束。静止组对阴影绘制额外同步。低、中、高分别请求 0、0、4 个抗锯齿样本。

## 重放正式控制器

```sh
export D=/tmp/kaede LP_NUM_THREADS=7 LIBGL_ALWAYS_SOFTWARE=1 VER=v410
mkdir -p "$D"
cp tools/probe/pair.json "$D/"
for job in src/ride.ts:v410 tools/mix.ts:mix410 tools/probe/july.ts:july tools/probe/compat.ts:compat src/exposure.ts:exposure; do
 node_modules/.bin/esbuild "${job%:*}" --bundle --packages=external --platform=node --format=esm --outfile="tools/probe/${job#*:}.mjs"
done
node tools/test.mjs "$D/tour"
node tools/probe/july.mjs
node_modules/.bin/esbuild tests/circuit.ts --bundle --platform=node --outfile="$D/trip.cjs"
node "$D/trip.cjs" "$D/replay"
for key in tour410 valley410 drink410 pray410; do
 cp "$D/replay-$key.json" "$D/$key.json"
 cp "$D/replay-$key-audio.json" "$D/$key-audio.json"
done
node tools/probe/album.mjs
node tools/probe/compat.mjs
bash tools/probe/ring.sh valley410 drink410 pray410 tour410
bash tools/probe/ring.sh movie0 movie1 movie2 movie3
```

输入以 60 Hz 经过 Journey 和 Visit，摄影、手中瓶子和签纸也使用项目的真实状态。签文随机，每次重跑内容可能不同。行驶时刻、坐标、手动转向与交互数据来自这次仿真。三段专题片每秒 12 帧，完整影片每秒 10 帧。声音来自项目原有 Web Audio 合成器和到站广播。按仿真时间 1 倍播放。录制没有浏览器面板和准星。对照影片的分章与发行压缩可在导出后另行处理。兼容影片 4 段均为同一夏季路线，长 30 秒，生成文件 clip0 至 clip3，部署时重命名为 ring0 至 ring3。

## 同机位照片与切换测试

```sh
SAMPLES=seasonal NAME=scene MSAA=1 node tools/probe/run.mjs 1920 1080 2
for key in postcard closeup; do
 PRINT=1 SAMPLES=$key NAME=$key MSAA=1 node tools/probe/run.mjs 1920 1280 2
done
PRINT=1 SAMPLES=portrait NAME=portrait MSAA=1 node tools/probe/run.mjs 1080 1920 2
PRINT=1 SAMPLES=wide NAME=wide MSAA=1 node tools/probe/run.mjs 1920 1080 2
BENCH=1 NAME=mem SAMPLES=memory node tools/probe/run.mjs 480 270 0
BENCH=1 SWITCH=1 NAME=swap SAMPLES=memory node tools/probe/run.mjs 480 270 0 0 40
BENCH=1 NAME=pass SAMPLES=valley410 node tools/probe/run.mjs 960 540 1 110 158
```

- seasonal 按春、夏、秋、冬各生成八个相同机位。PRINT 调用和浏览器相同的 capture 以及 PNG 编码函数。输出不含系统界面。
- memory 在四季间循环五次，每季观察车厢、石阶、富士山、林道和庭院。SWITCH 还在每帧更换阴影和场景细节档位，适配器的输入纹理尺寸保持原档。浏览器异步解码、缓存占用和真实显存需另测。pass 取山谷段 48 帧，去掉前 8 帧。
- 项目源码含贴图与模型的生成方法。使用或分发合成广播请保留 README 与 public/mori/Mei-license.txt 中的署名。
- 4.10 子目录附上本版实际使用的机位、四季输出参数、章节标记、摄影元数据和三个专项测试的原始计数。严格对齐历史取景时，在执行 album.mjs 前将 4.10/stills.json 复制到输出目录。
