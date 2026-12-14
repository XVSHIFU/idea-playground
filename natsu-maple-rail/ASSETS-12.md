# 光影与人间　·　12.0 人物和影像来源

三名近景人物都随项目提供预制模型。游玩、构建和运行测试无需下载人体库或安装 Blender。

## 人体数据

- 来自 [MakeHuman Community / MPFB 2 数据目录](https://github.com/makehumancommunity/mpfb2/tree/0bf1118c5918b60c6f86c7ad7f05fa3cf1012613/src/mpfb/data)。版本固定在 0bf1118c5918b60c6f86c7ad7f05fa3cf1012613。
- `3dobjs/base.obj` 的头部和手部面片以及关节参考点。原文件列名的 2020 年权利人为 Data Collection AB、Joel Palmius 和 Jonas Hauquier。
- MakeHuman / MPFB 团队的 `targets/macrodetails/` 中，青年用 asian-male-young.target.gz，店员用 asian-female-young.target.gz，中年用 asian-male-young.target.gz 与 asian-male-old.target.gz 按 39% 和 61% 混合。
- [上游许可 C 节](https://github.com/makehumancommunity/mpfb2/blob/0bf1118c5918b60c6f86c7ad7f05fa3cf1012613/LICENSE.md#c-the-license-for-the-bundled-assets) 将基础网格与变形目标列入 CC0 1.0。可修改并随公开源码和成品模型再分发。[资产声明全文](MPFB-CC0.md)。没有嵌入插件程序、第三方商店资产或人物照片。
- 本次直接读取上述数据，用 Python 和 Three.js 修形及导出，没有运行 Blender 插件。原始网格截取、手指收拢、拇指间距和掌弧在 `tools/anatomy.py` 中。脸型、眼周、嘴唇、手掌方向与指缘在 `tools/face.ts` 中处理。

## 本项目制作

下列部分由本项目在 11.1 上制作或修改，随仓库源文件与浏览器版本提供。上游人体的 CC0 声明仅描述所用人体数据。

| 部分 | 制作和复用方式 |
| --- | --- |
| 发型、眼睑、发束、眉眼 | 本项目的 tools/face.ts、src/portrait.ts 与顶点颜色。没有外购发型、眼球和皮肤贴图 |
| 上衣、袖口、围裙、裤鞋、帆布包、表带、折伞 | src/traveller.ts 和 src/tailor.ts 参数化缝制、分段截面、蒙皮与材质。包底压缩、肩带和手随姿势改变 |
| 步态、落座、提包、转头、眨眼、理货 | src/footfall.ts、src/traveller.ts、src/people.ts。使用本项目骨架、落脚目标和实时关节计算，未使用动捕包。GLB 存骨骼、绑定、材质和几何，动作由游戏驱动 |
| 青年、店员、中年 | public/mori/daytrip.glb.gz、counter.glb.gz、return.glb.gz。使用 Three.js 的 GLTFExporter 生成并压缩。远处路人沿用简化形体 |
| 近景补充、对照图和试映 | 既有的车厢、石阶、港口、风场和音响代码。public/print/twelve-*、public/film/guest12.mp4 和 aisle12.mp4 来自本项目实际三维回放。声音由原有音频系统混合，没有另配音乐 |

[早期材料、声音、字体和依赖记录见 README](README.md)。本轮没有引入新的运行时依赖。

## 重新生成模型

在项目目录完成 `npm ci`。另备 Python 3 与 NumPy。下面的命令把上游数据放入临时目录，重建三个压缩模型。重建会覆盖这三个生成物。

```bash
work=$(mktemp -d)
git clone --filter=blob:none --no-checkout https://github.com/makehumancommunity/mpfb2.git "$work/mpfb2"
git -C "$work/mpfb2" checkout 0bf1118c5918b60c6f86c7ad7f05fa3cf1012613 -- src/mpfb/data/3dobjs/base.obj src/mpfb/data/targets/macrodetails
python3 tools/anatomy.py "$work/mpfb2" > "$work/heads.json"
node_modules/.bin/esbuild tools/export-life.ts --bundle --platform=node --format=esm --packages=external --outfile=.export.mjs
node .export.mjs "$work/heads.json"
rm .export.mjs
npm test
npm run build
```
