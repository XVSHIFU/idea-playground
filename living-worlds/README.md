# 万物生长 · 十卷微缩世界

[进入专题](https://xvshifu.github.io/idea-playground/projects/living-worlds/)　|　[从第一卷连播](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/01-jiangnan.html?play=1&tour=1)

十个独立的 Three.js 场景，共 101 个生长阶段。按原速播放的动画合计 10 分 44 秒，另有卷间停留和加载时间。每卷均可单独打开。

| 卷次 | 作品 | 阶段 | 时长 | 进入作品 |
| --- | --- | ---: | ---: | --- |
| 卷一 | 一滴江南 · 烟雨春汀 | 7 | 0:38 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/01-jiangnan.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/01-jiangnan.html) |
| 卷二 | 鲸落万物生 | 7 | 0:42 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/02-whale.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/02-whale.html) |
| 卷三 | 发条之城 | 7 | 0:42 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/03-clockwork.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/03-clockwork.html) |
| 卷四 | 树上人间 · 从一颗种子开始 | 9 | 1:00 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/04-tree.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/04-tree.html) |
| 卷五 | 山有千层 | 8 | 0:42 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/05-terraces.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/05-terraces.html) |
| 卷六 | 开往春天的列车 · 1992 春风站 | 9 | 1:00 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/06-spring.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/06-spring.html) |
| 卷七 | 纸上长安 | 11 | 1:16 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/07-changan.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/07-changan.html) |
| 卷八 | 雨滴地下城 | 13 | 1:22 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/08-underground.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/08-underground.html) |
| 卷九 | 星尘造物 | 14 | 1:30 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/09-stardust.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/09-stardust.html) |
| 卷十 | 会旅行的岛 | 16 | 1:52 | [观看生长](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/10-island.html?play=1) · [自由探索](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/10-island.html) |

## 圣诞特别篇

**[今晚，星星坐火车](https://xvshifu.github.io/idea-playground/projects/living-worlds/worlds/christmas.html)**  ·  [仓库内的独立页面](worlds/christmas.html)

点「启程」，跟着小熊坐 38 秒的环山列车。点「去玩雪」，在雪地点按或拖动三次堆好雪人，再点一下换装。切换到「扔雪球」，点铃铛或拖动瞄准，松手投出。

特别篇独立于正篇。十卷连播仍在《会旅行的岛》结束。通过特别篇封面左上角的「返回专题」可回到车票。

## 怎样看

- **观看生长**从第一步开始。可以暂停、倒放、变速，也可以直接点击时间轴上的阶段。
- **自由探索**从完整世界开始。拖动旋转，滚轮或双指缩放。取景菜单和画面中的按钮会随场景变化。
- **十卷连播**在每卷结束后停留片刻，再进入下一卷。点击左侧「连播」可退出连播。最后一卷播完后留在海岛。
- 点左侧「目录」可换卷或回到专题对应位置。按 H 隐藏或恢复界面。

## 本地运行

使用支持 WebGL 2 的浏览器。可直接打开本目录中的 `index.html`，也可以从仓库根目录执行 `npm start`，在游乐场点击专题入口。

- `worlds/` 收录最终版的独立页面，内嵌各自的模型生成、渲染、交互和动画逻辑。
- `visit.js` 维护卷序、封面索引和跨卷导航。独立页面以 `?play=1` 开始生长，加上 `&tour=1` 启动连播。
- `art/` 使用实际场景截图和 Ma Shan Zheng 字体子集。授权说明见 [OFL.txt](art/OFL.txt)。Three.js 许可保留在各卷页面中。
