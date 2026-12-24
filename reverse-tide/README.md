# 逆潮

[在线体验](https://xvshifu.github.io/idea-playground/projects/reverse-tide/) · [单文件入口](index.html)

一头鲸鱼散成 98,368 粒墨。只改一个像素，整片海还能回到原样吗？

![《逆潮》开场画面](../idea-hub/public/previews/reverse-tide.png)

先点「原样往返」，看看这幅画如何散开又重聚。再选「改一粒」，在画面上点一下。等潮水退回去，按住画面就能与没动过的版本对照。选「找回这一粒」，让它回到改动发生的那一步。

拖动刻度尺可以提前选点。点题字旁的红印，能翻看 [160 次实验的记录](observation/steps.csv)，也能任选一次重新演算。试试第 45 步和第 46 步。两次落点相同，蓝色值都从 120 变成 121，最后发生变化的像素却相差 26,902 个。

## 怎么倒推

每粒墨占 4 × 4 个像素。取相邻四粒，把蓝色值加起来，按奇偶性决定换位的方向。接着整行或整列平移，下一步再错开分组。倒推时先撤销平移，四粒墨的总和没有改变，因而能从当前画面算出该往哪边转回去。返回第 0 步后才用底稿核对结果。

## 运行与维护

下载 `index.html` 即可离线打开。页面内嵌了[鲸鱼底稿](art/whale.png)、计算程序和实验数据，无需后台、存档或外部请求。点「原理」可以减少动态效果。

在此目录运行 `node build.mjs` 重新打包。修改 [C 源码](src/tide.c) 后，用支持 WebAssembly 的 Clang 和 `node build.mjs --compile` 重编计算程序。底稿由 imagegen 生成，[生成提示见此](art/print.md)。

- `node test/verify.cjs` 检查像素守恒、往返和修复。用 `node test/sweep.cjs` 重算曲线。两者都使用 FFmpeg 解码底稿。
- `python test/browser.py chrome` 通过 Playwright 和本机 Chrome 验证离线操作。
