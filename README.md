# 就差一点

按住，松手。纯静态小游戏，无后端、无依赖、无构建。

- 本地预览：`npm run dev` ，打开终端里打印的地址（默认 5173，被占用会自动顺延）
- 直达某个场景：`?s=milktea | charge | toast | boss | balloon | park | hair | cat | sleep | lift`
- 部署：把仓库导入 Vercel 直接 Deploy，或运行 `npx vercel`（配置在 `vercel.json`，输出目录 `public`）
- 改了文案要重跑字体裁剪：`sh scripts/font.sh <SmileySans-Oblique.ttf>`

结构：`js/kit.js` 绘制内核，`js/scenes/*` 每个文件一个场景，`js/main.js` 规则与输入，`js/audio.js` 合成音效，`js/meta.js` 文案。

「超过 xx% 的人」由 `main.js` 里的 `beat()` 按固定曲线估算，不是真实玩家数据。

字体：得意黑（Smiley Sans，SIL OFL 1.1）的裁剪版，许可见 `public/fonts/OFL.txt`。
