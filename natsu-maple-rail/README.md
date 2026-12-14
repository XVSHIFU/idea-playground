# 驶向夏天的列车 · 16.0 旅行的记忆

[开始旅行](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/) · [汐見的傍晚](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=inn) · [只读手账](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/report.html#memory) · [写手账、做明信片、备份与构建](MEMORY-16.md) · [验证范围](ACCEPTANCE.md) · [同机性能](PERFORMANCE.md)

在乘车手记里打开「这一趟」。两线三站仍可自由往返。想留念时，可以把自己的照片、票根、站章和一句话收在同一页。当前源码包已含兼容录像，构建使用 Node 24、npm ci、npm test、npm run build。下列历史版本的独立下载、补取影片与构建路径说明只适用于对应版本。

# 驶向夏天的列车 · 15.0 在这里生活

[开始旅行](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/)　[时刻表](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=service)　[水鏡换乘](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=transfer)　[汐見傍晚](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=inn)　[新操作与验收](LIFE-15.md)　[性能数据](PERFORMANCE.md)

## 14.0 山海之间的光

[14.0 画面和验收](LIGHT-14.md) · [四季对照](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/report.html#light) · [实测与限制](PERFORMANCE.md)

## 13.0 同一扇窗的四季

[GitHub Pages 乘车入口](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/) · [旅行指南](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/report.html) · [回到小创意游乐场](https://xvshifu.github.io/idea-playground/)

[四季同机位与上版对照](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/report.html#seasons) · [13.0 说明与素材](SEASONS-13.md) · [帧耗时](PERFORMANCE.md)

默认是夏日空车。网址加 `?season=spring`、`?season=summer`、`?season=autumn` 或 `?season=winter` 直接选季节。需要薄雾、阵雨或飘雪请打开乘车手记里的时令与天气。按 P 取景、Ctrl 或 Command 配合 Enter 导出。游玩帧间隔用 `?record=1` 开启，Alt + L 下载本机记录。

## 此版本从 GitHub 发布

进入本目录，用 Node.js 22.12+ 运行 `npm ci` 和 `npm run dev`。修改 TypeScript 后运行 `npm test` 和 `npm run build`，一起提交源码和更新后的 `app/`。后者只有浏览器运行的 JavaScript。项目根目录的 index.html、report.html、三份 CSS 及 public 下的模型、字体和影片直接由浏览器读取。请勿手改 app 下的打包代码。

在游乐场仓库根目录运行 `npm run check`、`npm test`、`npm run build` 和 `npm run verify:pages`。推送 main 后沿用已有 Actions 发布。无需第二个站点、额外密钥或单独部署服务。入口登记见 integration.json，改动后用 `npm run project:add -- natsu-maple-rail --enable` 同步。下文旧版独立建站命令及恢复包路径只作历史记录。

存档和相册保存在当前浏览器。若从旧站迁移，先在旧站的「乘车手记 → 旅行存档」导出当前进度，在这里用「导入存档」恢复。照片请留在旧站或逐张下载，进度文件不包含照片。

## 试乘

[从空座到空座](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?guest=1) · [在青楓口直接同行](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=lake&guest=1) · [后排三版对照与有声节选](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/report.html#passage)

- 默认独自乘车。想看乘客上车，从原起点选「有人同行」，留出前门和前排座位。青楓口有人上车，到水鏡下车。自动运行时约第 41 秒和 152 秒开门。改变车速、占座和挡门都会影响实际过程。
- 「静谧旅行」只保留营业店员。「无人世界」在营业时段可以自助取用。同行方式在手记设置中四选一。旧进度依次优先恢复无人、静谧、同行和独自。
- 单击锁定视角，Esc 解锁，再按打开菜单。H 或眼睛图标进入纯观景。按 1 到 4 切换机位，默认自然过渡 0.95 秒，转头会接管。E 起身和交互，WASD 行走，P 摄影。
- 「时令与天气」可以直接应用。在青楓線车内、前方还有隧道时，也可勾选「出隧道时换季」，在同一面板取消。行驶中位置和窗外视差继续更新。
- 无 WebGL 2 的浏览器可在试映页观看 12.0 乘客和过道短片。旧的兼容影片只演示录制的路段，不能走动、切换天气或恢复三维存档。

[新增人物与许可](ASSETS-12.md) · [同条件性能表](PERFORMANCE.md) · [验收和限制](ACCEPTANCE.md) · [11.1 恢复点](https://github.com/XVSHIFU/idea-playground/tree/e009ffd2697acfaa46638490bd282a338b88f119/natsu-maple-rail)

测试页使用独立的内存行程。打开[固定分辨率测试](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?measure=1)或[自适应测试](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?measure=auto)，结束后点「导出 JSON」。软件渲染时全程可能需要几分钟。普通游玩保留动态分辨率。

以下为历次记录。

# 驶向夏天的列车 · 11.0 乘车手记

[从起点出发](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/) · [在山线上展开手记](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=lake&guide=1) · [在海线上展开手记](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=coast&guide=1)

轻触或移动鼠标唤出乘车条，点「乘车手记」展开。已锁定鼠标时先按 Esc 释放，再按一次打开。左窗保留线路、时间和站名。右侧的玻璃向乘客内倾，随指针与观察方向轻轻转动。在手记首页拖动面板外的窗景可以转头，轻点空白处可以合上。按住滑块时停止跟随。可在设置关闭「面板随视角轻移」，系统已要求减少动态效果时自动关闭。使用普通浏览器即可。

山线和海线分别有一幅沿线插画。点击画中的站牌翻看本机相册中的沿线照片。实时乘车时，画上的小车按里程移动，返程方向相反。乘车条、画卷下方与线路图共用同一份下车预约。亮灯和勾号表示已预约。进站后依照门区状态显示相应操作。在行进中的手记首页，旅程可以继续。查看详情、设置、相册或存档会暂停旅程。未预约时，列车开门等候期间打开首页也会暂停。

无 WebGL 2 时自动使用观景影片。小车表示视频进度，原片、影片选择与播放控制可用。实时换乘、下车、时令、拍摄与旅行进度需要三维模式。以前保存的照片和进度保留在原浏览器中。11.0 首次使用浮光玻璃，可以在三维模式的设置中换回原有三款材质。新偏好使用 railStock11 和 railFloat，兼容影片使用玻璃界面。

山线与海线插画由本项目使用图像生成工具制作，放在 public/print 下的 kaede.webp 和 sea.webp。线路标注、列车位置、云、徽章和功能图标由 src/atlas.ts、src/etching.ts 与界面代码绘制。插画只用于手记。模型、字体和场景素材沿用原项目，下文保留原始来源与许可说明。

使用 Node 24，按顺序运行 npm ci、npm test、npm run build。源码包随附实时场景资源。兼容影片单独通过 node tools/films.mjs 从原网址取回，然后重新构建。站点仓库在 public/versions/10.1.zip 保留上一版的完整源码。发布时运行 node tools/deploy.mjs 只剔除构建目录里的冗余副本。10.1 恢复包不嵌进当前下载包。以下为历次版本说明，当前界面操作以上文为准。

# 驶向夏天的列车 · 10.1 乘车手记

[进入列车](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/) · [比较三款材质](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=paper&finish=indigo) · [看海线票](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=paper&finish=walnut&line=sea) · [恢复 10.0](https://natsu-maple-rail-7az4.xushifu716.chatgpt.site/versions/10.0.zip)

手记平时收起。单击画面可请求锁定，Esc 释放，再按一次打开手记。在手记里按 Esc 逐级返回。H 切换纯观景，轻触也能恢复。纸面右上角的设置可以更换材质，并进入“选择旅程”。本次沿用原有旅行进度和相册键，只新增材质偏好 railStock。

在车票下半部分预约或取消下车。已停靠时，关闭手记不会发车。出站后可以用同一位置的带路功能返回。天气预设先用缩略图试选，应用时才改变世界。P 取景，按快门或 Enter，将一份 PNG 写到本机相册，再查看或下载。Ctrl 或 ⌘ 加 Enter 可同时请求下载。保存失败时先导出、重试或放弃该张照片。存档、照片均保存在当前浏览器。

## 构建与授权

Node 24，运行 npm ci、npm test、npm run build。npm run dev 可本地开发。压缩包包含可构建的实时场景和手记。离线观景视频另用 node tools/films.mjs 从原站取回，完成后重新构建。历史恢复包不嵌套。

材质样张可用 node tools/folio-demo.mjs Handbook.html https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/ 生成。它内含项目原片、字体和界面样式。材质试样不使用私人数据、不会存档或模拟真实乘车。

两组票面、图标由 src/imprint.ts 原创。纤维、织物和木纹由 tools/stock.mjs 生成，成品随包附带，构建时不依赖 sharp。标题使用 Noto Serif CJK 子集，许可证见 public/print/Noto-CJK-license.txt。原场景素材来源及其许可见下文。

测试入口仅供开发。将 index.html 复制为 after-tmp.html，将入口替换为 /tests/folio-browser.ts，在本机开发服务中选择 ?test=check、?test=blocked、?test=demo、?test=timing 等参数。?test=touchTest 需在脚本加载前让测试视口启用粗指针。仅测试页面接管本页的存储接口，使用独立数据库。详细边界见 ACCEPTANCE.md。

以下为历史说明，界面操作以本页 10.1 部分为准。

# 驶向夏天的列车 · 10.0 直到海边

[原起点](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/)　[潮風線](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=coast)　[乘车手记](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/report.html)　[存档和相册示例](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=book)　[验收](ACCEPTANCE.md)　[性能](PERFORMANCE.md)

从青枫林出发，青楓口駅可以买麦茶。想换乘时，在青楓口起步后打开手记选择在水鏡下车。沿站台走到中间出口，穿过木站房，右转沿 ② 潮風線 的有顶通道到第二站台。依站名和车内目的地确认开往汐見的车。对着座位按 E 坐下，出现「继续旅程」后再按 E 发车。认错车可以再起身，必要时从手记选择起身。乘客还在门口时稍等。

- 潮風線从水鏡到汐見长 1,195.26 米。默认速度下，从发车操作至对面开门约 161 秒。去程按 4 或转向左窗看海，返程按 3 看行驶方向。终点折返时车体原地换向，站台在车体的同一侧。沿有顶通道回到 ① 青楓線 可返回原环线。主线和支线各有一列车，未乘坐的车在换乘站等候。
- 出汐見駅后沿坡道走，街角小店在当地 06:00 到 20:00 开门，柜台前按 E 问好、选饮料。沿海去沙滩、渔港、防波堤内侧，再走住宅小路回站。这一圈约 508 米。中途可以坐下或用手记带路返回。穿过小店的路线在打烊前可以退出，夜里从店外通行。安静旅行会减少路人，店内服务保留。
- 单击锁定视角，第一次 Esc 释放，第二次 Esc 打开乘车手记。无法锁定时拖动。WASD 行走，Shift 快走，1–4 切换，E 交互，P 摄影。手记里的时间与天气有 24 小时滑杆和四档流速。锁定时刻只固定天色，云、水和列车继续运动。闪电可关闭，雷声可调轻。
- P 取景后可以直接下载 PNG，或点「存相册」。在手记内看大图、按地点等条件筛选、收藏、导出或删除。进度保存在当前来源的 localStorage，相册保存在 IndexedDB。没有账号或云端同步。手动存档和自动记录各保留一份，自动记录在旅程活动期间约每 16 秒尝试一次，切至后台也会尝试。已有自动记录时先选择继续、手动保存或从头出发，避免误覆盖。清除浏览器数据前请将进度导出为 JSON，照片逐张导出。存储受限时可先导出文件，再调整站点权限和可用空间。
- 手记里的继续旅行会校验进度版本和可行走位置。门缝、开关门中或起身中会回到同车过道或本站通道并提示。示例页使用隔离的演示存储，不会覆盖个人进度。

## 启动和入口

Node.js 22.18+，建议使用 Node 24。项目根目录运行 `npm ci`、`npm run dev`。`npm test` 执行仿真和回归测试。`npm run build` 构建到 dist，请在域名根目录提供静态服务。解压源码即可构建三维版。若需在无 WebGL 2 时离线看兼容影片，可先运行 `node tools/films.mjs`，下载原站点提供的七段 MP4。源码包不嵌套历史版本或影片，示例相册在解压版用内附的 WebP 展示，在线版另附三张高清原片。

| 地址参数 | 体验 |
| --- | --- |
| `?mode=coast` | 在水鏡始发，支线直达汐見 |
| `?mode=lake&sky=rain` | 青楓口始发，夏日阵雨 |
| `?sky=mist`、`summer`、`rain`、`glow`、`snow` | 春晨薄雾、盛夏午后、夏日阵雨、深秋晚霞、冬夜飘雪 |
| `?mode=book` | 在浏览器重开一次汐見存档，操作示例相册 |
| `?mode=coast&video=1` | 仅观看沿海侧窗约 88 秒的影片 |

## 新增资产和依赖

7.0 和 10.0 使用原有的车厢模型、环境灯光与本地材质。海岸地形、线路、站棚、住宅、小店、船只、缆绳、灯火、关节人物、骑行动作和海浪均由项目代码生成。新标牌用 `tools/tide.py`、Noto CJK（SIL OFL 1.1）制作，提供栅格结果。新增风雨、雷、远海、海浪、脚步与提示音使用 Web Audio 合成。新增部分没有下载第三方人物、动作、商业曲目或额外站名录音。既有语音和第三方许可原文见 public/mori 和下文。Three.js 使用 MIT 许可。打包工具与离线测量工具的依赖版本在 package-lock.json 及 tools/probe/package.json 中。

## 原线使用和历史说明

下面保留早期版本的操作说明、素材来源和制作记录。范围、入口与测量以本页上方及 10.0 验收记录为准。
# 驶向夏天的列车 · 7.0 从朝雾到夜雨

在 WebGL 2 实时版的菜单内选择时间与天气，调整时刻、流速、天气和闪电。?mode=lake&sky=rain 可从青楓口出发。sky 可选 mist、summer、rain、glow、snow。下方沿用 5.0 路线与复测资料。
[乘车](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/) · [从青楓口开往水鏡](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/?mode=lake) · [影集与记录](https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/report.html) · [两站验收](ACCEPTANCE.md) · [性能](PERFORMANCE.md) · [历史](ROADMAP.md) · [4.10 源码](https://natsu-maple-rail-7az4.xushifu716.chatgpt.site/versions/4.10.zip)

一辆电车沿 1,441.36 米环线行驶，默认 28.83 公里/小时。直行匀速折合约 180 秒一圈，另计进出站和停留。保留原起点、神社和林道。青楓口駅距起点 270 米，水鏡駅在 935 米。两站均在列车左侧。乘客离车时列车留在原处。

## 本地运行

使用 Node.js 22.18+ 和 npm。解压后在根目录运行以下命令。

```sh
npm ci
npm run dev
```

用支持 WebGL 2 的浏览器访问 Vite 的本地地址。开发版和生产版都从网站根路径加载资源。静态发布使用 `npm run build`，目录是 `dist`。源码压缩包内已有可独立运行的三维资产，无需下载额外模型或音频。兼容影片另行提供。运行 `node tools/films.mjs` 将湖畔夏季试乘和原版四机位短片下载至 public/film，再启动或构建。没有 WebGL 2 时仅可观景。报告页中的历史包与在线资料链接指向发布站。

| 入口 | 内容 |
| --- | --- |
| `/` | 原起点出发，默认夏季，两站循环 |
| `/?mode=lake` | 从青楓口駅起步，已选在水鏡駅下车，到站等候。之后正常续行 |
| `/?mode=preview` | 原神社预览，默认 30 秒一段，不停站 |
| `/?mode=film` | 4.10 的原四机位夏季前 30 秒，沿线神社 |
| `/?mode=lake&video=1` | 夏季青楓口至水鏡开门，单段约 96 秒，不含下车步行 |
| `/?quality=low` | 低档，另有 `medium` 与 `high`，可在菜单切换 |

## 去水鏡駅散步

1. 选择湖畔试乘。想看洞口可选 3 号机位，出隧道后按 4 看左窗。约 52 秒进入富士山开阔段，约 73 秒过桥，约 95 秒车门全开。时刻取决于车速与设备。坐着不动也能等候。
2. E 起身，转向任一端，走到左侧敞开的门，直走跨上站台。穿过站房，沿「湖畔・桟橋」木路牌走向溪水。木步桥上转向上游，能看到铁路钢梁和桥台。过桥后顺溪向下，在湖边转向栈桥。车站、湖岸、栈桥的木椅都可以按 E 坐下或起身。
3. 站在栈桥尽头，从水线向远山微微抬头。按 P，选 50 mm 和 9∶16，山与倒影可同时入镜。湖岸树下的长椅适合横幅。按 Esc 打开菜单换季。按 P 退出摄影后再走动。
4. 沿岸绕回村口，过小桥回站台，或在菜单中选「沿原路返回列车」。带路功能只回本站。进门后走离门区，在过道中段朝空座按 E 坐下，再按 E 发车。也能用菜单发车。列车绕回青楓口駅后仍可沿石阶上山。

## 实际乘坐

- 轻点或拖动画面可启用声音。点击扬声器可调总音量，M 静音。空格暂停，F 全屏。首次打开时静音。
- 1 至 4 键依次切换靠窗、车厢中部、前方观景与侧窗。3 号保留早期版本的前方观景位置，回到步行状态会退到隔断后的乘客区域。步行无法进入驾驶室。
- E 起身，WASD 行走，Shift 快走。在任一坐姿或站姿下单击三维画面可锁定鼠标，移动即可转头。首次 Esc 释放指针并清除按键，不改变朝向或暂停列车。未锁定时按 Esc 打开设置，关闭后须主动单击重锁。可调整灵敏度和垂直反转。如果环境不允许原生锁定，按住拖动转头。触屏滑动转头，左下摇杆移动，右侧情境按钮交互。把镜头晃动拉至零可关闭步行起伏。
- 从原起点上车时可在菜单选择「在青楓口下车探索」，下一站切换后可选「在水鏡下车探索」，或起身走到车厢任一端的门边按 E。首次巡航约 19 秒开始看见灯笼，约 22 至 23 秒从 1 号机位看参道，约 24.4 秒从 4 号机位看石阶。第 270 米停车，约 41 秒车门全开。
- 正常观景时开门停留约 13 秒，随后关门再启动。主动选择下车或跨上站台后，列车会一直等候。人站在门中间时禁止关门，车门未关好时禁止牵引。
- 从左门走到站台，在木制长椅旁按 E 休息，或到站房墙上的时刻表前按 E 查看。经过站房中央的通道，循指路牌走约 88.44 米石板小路。参道共 32 级，每级高约 15.1 厘米，尽头是可以散步的庭院。
- 沿原路回到站台，也可在菜单选择「沿原路返回列车」。它沿同一条路实际走回车内。移动或按 E 可以中途取消。若站在狭窄的边角未能起步，向通道中央走几步再选择。
- 走进敞开的左门，远离门槛，朝空座位按 E 入座，再按 E 继续旅程。也可以直接在车内菜单选择「继续旅程」。

## 四季环线

- 未锁定时按 Esc，或点菜单。用「沿线四季」选春樱、夏枫、秋叶或冬雪，再关闭菜单。季节切换沿用车速、站停、当前位置、视角和坐姿。只重新创建当前物候的枝条、花叶、落物。车厢、建筑、地形、灯笼与轨道共用同一套几何和碰撞。
- 靠近青楓口駅售货机按 E，点选一瓶或按 1、2、3。按键对应冷麦茶、玻璃瓶汽水和柠檬苏打。在出货口附近再按 E，拖动、左右键或用滑块转动瓶子，按 E 饮用。取货前可以离开再回来。没有支付与库存系统。
- 在林道中段木椅、站台两张长椅和庭院靠右的长椅都能按 E 坐下休息，E 再次起身。进入庭院，正面靠近赛钱箱按 E 摇铃参拜。右侧绘马架前按 E 抽签，E 或 Esc 收起。绘马和赛钱箱是陈设，不需要花钱。
- P 进入取景器。画面可以拖动转头。选 24、35、50、85 mm，横向 16∶9、3∶2 或竖向 9∶16。点「调节」可控制焦点距离、景深及 ±1.5 EV 曝光。白色快门或 Enter 导出长边 1920 像素的无界面 PNG。P 退出并恢复原来朝向，按 Esc 退出则保留鼠标自由状态。拍摄不让人离开当前位置，行驶中的列车继续前进。自动带路期间先用 E 停止带路。
- 从青楓口关门起步后约 50 秒，按 4 看左侧窗。开阔段集中在里程约 640 至 801 米。近处电线杆、屋顶、树影与远处不同山脊从同一视点投影，富士山在世界坐标中固定。没有强制转头。远景按虚构地形造型，沿途高坡民居与山路不可达。水鏡村口开放公共小路，民居只开放外部。

## 盛夏观景位置

- 在第一个林间空隙看深蓝坐垫上的窗影，随后看左侧车窗的山脊。行驶距离只决定列车和景物位置。环境时间由 Journey.seconds 推进，车站停车、换机位与调速不会重置它。主动暂停、打开菜单或隐藏标签页时环境时间停止。低帧率下保留控制器单步时间上限，仿真可能慢于墙钟。
- 走下前门后，在附近长椅坐下，朝车头方向稍微抬头，可以看到檐下风铃。经过的阵风使纸条偏转，达到足够摆幅时发声。树叶声从沿路不同位置传来。
- 沿石板路接近参道时先看铁路弯道，抬头看云。登阶后在石灯笼与栏杆之间朝山谷侧看，可以望见山脊。观景缺口通过缩小视线内的树木取得，根部继续跟随已测地面。

## 实现与模型

- `src/service.ts` 用停靠对象分配坐标变换、落脚高度、座位、发车提示、时刻表和寻路。两站各有停车姿态。换季和出入摄影不会重建 Journey。青楓口的售货机保留待取状态。
- `src/crossings.ts`、`src/forest.ts` 处理洞门、铁路桥和路基断面。车内各点按自身里程遮光。`src/ambience.ts` 和 `src/sound.ts` 合成回声、梁上轮声、三处水声和水鏡駅提示音。日语广播只在青楓口使用。
- `src/lakeside.ts` 给站房、村道、溪谷与步行地面共用一组测量数据。`src/minato.ts` 组装车站、民居和步桥。`src/delta.ts` 生成并分区显示湖岸、河床、草木和石滩。`src/waters.ts` 通过镜像相机、世界空间波纹与深浅水混合显示水面。山体和天空共用同一组世界坐标。远峰与车厢里程控制的近景解耦。

- `src/calendar.ts` 定义季节与取景参数。`src/phenology.ts` 由种子生成分枝、花簇、银杏叶、沿路堆积层和风中飘落的实例，换季时移除、释放旧组的几何、材质与花叶图。基础林木及大部分地表直接读季节参数。`src/valley.ts` 为山谷建立两段局部地形和三层山脊，另以有沟壑、山顶和积雪的独立曲面表示富士山。仅将远景深度写入远平面前的狭窄区间。
- `src/visit.ts` 保存交互状态，`src/stops.ts` 管理面板、键盘优先级与指针交接。`src/objects.ts` 在场景内搭建瓶子、纸签和铃绳。摄影从玩家相机取景，`src/lens.ts` 用深度采样近似景深，`src/exposure.ts` 从当前图形缓冲读回并编码 PNG。摄像机不离开旅客。浏览器需支持 CompressionStream 和文件下载。


- `src/track.ts` 保留既有十二个扇区的闭合 Catmull–Rom 曲线、弧长采样和前后转向架姿态。`src/district.ts`、`src/frame.ts` 将 134–307 米间的山坡、树木、站台和建筑定位到同一条铁路。车窗和步行共用同一份景物。
- `src/journey.ts` 实现车门联锁、停站、步行和摄像机过渡。移动按不大于 1/90 秒的步长积分。人物由直立胶囊的水平投影与竖向实体测试，地面高度由 `src/site.ts` 与 `src/path.ts` 的可行走区域提供，石阶采用连续坡度和阻尼平滑。过门时把视点在车身与固定站台坐标系之间转换。普通步速 1.48 m/s，快走 2.54 m/s，站立眼高 1.638 米。自动返回使用同一套碰撞判定。
- `public/mori/kirara.glb.gz` 解压后为 GLB。车体长约 15.04 米，宽 2.63 米。站台侧门扇从旧模型中分离，单独驱动。`src/cabin.ts` 绑定环境遮蔽、座椅绒布、玻璃反射、扶手、吊环和内装。模型尺寸依照片估计，铭牌、站名和时刻表均为虚构道具。
- `src/craft.ts`、`src/station.ts`、`src/trail.ts`、`src/jinja.ts` 使用实例化的木瓦、梁柱、石材、刻面灯罩、漆木、绳结、路面与蕨草构建车站和神社。新增的木纹、石材、法线、粗糙度和遮蔽图由 `tools/hillside.py` 制作。单独导出的静态 GLB 可用 `tools/landmarks.ts` 重建，包含站房、步道、庭院和灯笼。树林、地表、轨道及动态投影在程序中生成。
- `src/forest.ts` 与 `src/grove.ts` 生成普通林段和神社区域植被。`src/stream.ts`、`src/cells.ts`、`src/budget.ts` 进行实例剔除、几何分区及低档车厢阴影简化。三档使用不同的分辨率上限、可见距离和植被细节，阴影贴图边长分别为 640、1216、2048。画质切换按需恢复源纹理，并释放原有 GPU 纹理和失效的阴影贴图。三档共用反射探针。渲染尺寸根据连续帧时间分段调整，参数见 `src/quality.ts`。站区实例按视锥压紧，独立投影列表保留画面外物体的阴影。
- `src/sky.ts` 用方向射线采样天际积云、中层碎云、高空卷云和低云。积云的消光与自遮挡来自离线密度场，使用世界方位、不同的平流速度和细节形变。天空不跟着扇区旋转。`src/weather.ts` 的太阳方向取车站测量坐标的 (2.18, 1, −0.95) 转到世界系后归一化。中层云平面约高 980 米。近景直射光查询同源的平滑云量表，山坡逐点采样。高云和天际积云只参与天空外观。
- `tools/orbit.ts` 逐扇区投影到环形图集，`tools/rays.ts` 投影车站和神社。取样沿固定日光投射方向，风场扰动采样位置，遮云时扩大阴影滤波。4.0 的 irradiance.json 只估计林段开阔度对漫反射补光和曝光的影响。车窗与室内构件、屋檐使用阴影贴图。间接光在局部林段作了美术调整。`src/lens.ts` 按车体坐标和深度限制近景运动模糊。室内反射为探针近似，无法反映每一只摆动的吊环。
- `src/sound.ts`、`src/ambience.ts` 用 Web Audio 合成车轮、机械、制动、风、虫鸟、风铃、脚步和远处水声。没有背景音乐。广播为合成日语，使用 [HTS Voice Mei](http://www.mmdagent.jp/)（MMDAgent Project Team，© 2009–2013 Nagoya Institute of Technology, Department of Computer Science，[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)）。使用 pyopenjtalk-plus 调整语速、音高、频段与回声，见 `tools/announce.py` 和 `public/mori/Mei-license.txt`。

树木风动在顶点着色器中执行。根系固定，弯曲幅度随枝梢高度和离根距离变化。风场主波向西偏北传播约 4.7 米每秒，风铃与 Web Audio 同用带滞后的局部采样。树影使用预投影近似，不逐枝实时投射。低档简化风动、天空和远山投影，中档加入卷云与山腰雾，高档提高云图上限并增加边缘细节。

## 操作复核

先运行 `npm test`。两圈三种车速见 `tests/service.ts`，默认速度从青楓口起步、过桥、下车环行、摄影、上车和再发车见 `tests/lake.ts`。5.0 试乘和散步为普通步速，全程没有使用 Shift。复测环境和指令见 [tools/probe](tools/probe/README.md)。

历史测试如下。

运行 `npm test` 检查上下车、门区占用、两端车门偏心跨越、时刻表、长椅、变速、暂停、庭院往返、树根净空、轨道闭合和模型部件。也可用 `node tools/test.mjs /tmp/ride` 导出 60 Hz 的位置与声音事件日志。4.10 演示使用 `tests/ride.ts` 、`tests/tour.ts` 和 `tests/circuit.ts` 产生的方向、行走与交互输入，通过正式控制器获得每一帧的姿态，去程为普通步速，返程部分路段使用控制器的快走。视频按 1 倍时间逐帧渲染。Linux 测量和导出方法在 [tools/probe](tools/probe/README.md)。主程序不会加载这份演示日志。

`tests/input-browser.ts` 用于在缺少 WebGL 2 时单独检查真实浏览器输入和菜单。锁定事件的自动化检查不代表浏览器已授予权限。仅在本地开发副本中，把 `index.html` 末尾的脚本入口临时换成 `/tests/input-browser.ts`。测试后恢复 `/src/main.ts`。


## 实际使用的外部素材

5.0 的建筑、桥、山壁、隧道、水面、音效和植被沿用下述资产及项目自制几何、材质与合成声音。使用 `tools/mizu.py` 和 Noto CJK（SIL OFL 1.1）排版新标牌，附栅格结果。青楓口的语音归属和许可见上文与 `public/mori/Mei-license.txt`。本轮没有添加外部照片、录音或扫描模型。

下列资源均按 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 提供。[Poly Haven 的授权说明](https://polyhaven.com/license)涵盖所用材质。网站只加载项目内预制的贴图。

| 来源 | 作者 | 实际用途 |
| --- | --- | --- |
| [Japanese Maple Leaf.jpg](https://commons.wikimedia.org/wiki/File:Japanese_Maple_Leaf.jpg) | Allyzilla，Wikimedia Commons | 从秋叶照片提取五裂叶片轮廓和相对明暗，用于叶面细节。青绿色、透光和正反面差异由着色器计算。另有自行绘制的七裂锯齿叶。 |
| [Trident Maple Bark](https://polyhaven.com/a/trident_maple_bark) | Charlotte Baglioni | 三角枫树皮的明度与法线，作为青枫树干的近似材质 |
| [Chinese Cedar Bark](https://polyhaven.com/a/chinese_cedar_bark) | Charlotte Baglioni | 杉木纹理和树皮沟槽，作为沿线杉树的近似材质 |
| [Velour Velvet](https://polyhaven.com/a/velour_velvet) | colormass、Rico Cilliers | 椅面明暗、粗糙度和细节法线。沿用深蓝色座椅配色。 |
| [Mossy Rock](https://polyhaven.com/a/mossy_rock)、[Forest Ground 01](https://polyhaven.com/a/forrest_ground_01) | Rob Tuytel | 岩石表面细节及林下地表明暗 |
| [Bicolour Gravel](https://polyhaven.com/a/bicolour_gravel) | Dimitrios Savva | 道砟明度，与单独建模的碎石合用 |
| Blender 随附的 `forest.exr` | Greg Zaal，Poly Haven | 沿用第一版的环境光和反射 |

近景枫树、小枝、车厢、座椅和吊环由本项目建模。没有采用整棵第三方枫树模型。海报和标牌来自 `tools/placards.py`，使用 Noto CJK 字体。历史参考照片没有作为贴图分发。新增瓶标、签纸、绘马与海报由 `tools/letterpress.py` 排版，使用 Noto CJK（SIL OFL 1.1），只包含栅格化字样。山体、饮料、铃绳、樱花、银杏、雪与互动音效由本项目生成。未引入新的外部扫描模型。

## 重新制作资产

正常运行无需 Python、编译器或联网下载贴图。仅在更换美术素材或重新布置植被时需要重做相关步骤。以下命令在项目目录执行，使用 Python 3、Pillow、NumPy、SciPy 和 ImageMagick。原始 CC0 照片版本按内容核对，避免新的照片尺寸破坏叶片定位。

```sh
python3 tools/sources.py /tmp/natsu-textures
python3 tools/botany.py /tmp/natsu-textures
convert public/mori/aoba.webp -alpha extract -flip -depth 8 gray:/tmp/mask.raw
node_modules/.bin/esbuild tools/sun.ts --bundle --format=esm --platform=node --outfile=/tmp/natsu-sun.mjs
node /tmp/natsu-sun.mjs
python3 tools/penumbra.py
# Rebuild the fixed-direction orbital map last.
node_modules/.bin/esbuild tools/orbit.ts --bundle --platform=node --outfile=/tmp/orbit.cjs
node /tmp/orbit.cjs
python3 tools/orbit.py
```

只改动树木布局时，从导出叶片遮罩的命令开始。`tools/penumbra.py` 会先写出旧版透光图供计算开阔度，须最后运行 `tools/orbit.py` 写回 4.1 环形透光图。调整太阳方向时，应同步修改 `src/weather.ts`、`src/light.ts`、`tools/orbit.ts`、`tools/rays.ts` 和积云预照明。下面的可选命令可重建云纹理。两个生成器都是本项目的程序化素材，无外部云照片。每个云体生成线程约占 0.52 GiB 内存。

```sh
g++ -fopenmp -ffast-math -O3 -std=c++17 tools/clouds.cpp -o /tmp/clouds
OMP_NUM_THREADS=3 /tmp/clouds >/tmp/clouds.rgb
convert -size 6144x576 -depth 8 rgb:/tmp/clouds.rgb -define webp:lossless=true public/mori/nyudo.webp
python3 tools/strata.py
```

座椅和车厢模型用下列命令重建，依赖 Linux 版 Embree 4。

```sh
g++ -O3 -std=c++17 tools/bake.cpp -o /tmp/natsubake -l:libembree4.so.4
node tools/car.mjs
```


## 重新导出神社与车站

以下命令需要 ImageMagick。导出用于离线检查，浏览器运行时使用原有的实例化模型。更新树木后可按前文导出叶片遮罩，再重新运行山坡投影步骤。

```sh
python3 tools/hillside.py
node_modules/.bin/esbuild tools/prune.ts --bundle --platform=node --outfile=/tmp/prune.cjs
node /tmp/prune.cjs
node_modules/.bin/esbuild tools/rays.ts --bundle --platform=node --outfile=/tmp/rays.cjs
node /tmp/rays.cjs
python3 tools/filter.py
node_modules/.bin/esbuild tools/landmarks.ts --bundle --platform=node --outfile=/tmp/landmarks.cjs
node /tmp/landmarks.cjs /tmp/aokaedeguchi.glb
```

## 已知边界

- 可步行范围沿站台、路面、石阶和庭院设置。人物脚下使用连续高度曲面，无法走进草坡、轨道、神社室内和未开放的林地。边界与模型使用简化碰撞体，转角和路边仍有提前受阻的可能。
- 近景叶片、树根、坡地和灯笼仍有重复的程序化轮廓。普通林段与神社植被采用分档近远景，部分侧向和快速转头时能看出替换。新林段的较远模型、反射和枝影为近似，无法达到实拍精度。
- 30 秒预览结束时从开头重播。完整交互版沿闭合轨道自然返回，不在 30 秒处重置。
- 运行测试使用 CPU 软件光栅化。当前没有独立显卡、手机真机或触摸屏帧率数据。系统无法创建 WebGL 2 上下文时会自动切换到视频，视频不支持步行。
